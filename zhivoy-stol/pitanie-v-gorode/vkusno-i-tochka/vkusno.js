document.addEventListener("DOMContentLoaded", () => {
  let isPro = localStorage.getItem("app_isPro") === "true";
  updateProUI(isPro);

  const FOOD_GROUPS = {
    veg: "🥦",
    fruit: "🍎",
    grain: "🌾",
    protein: "🍗",
    dairy: "🥛",
    fat: "🧈",
    drink: "💧",
    sauce: "🥫",
    sweet: "🍬",
    ready: "🍱",
  };

  if (!window.App || !App.DB || !App.DB.Places || !App.DB.Places.vkusno) {
    console.error("Ошибка: База данных App.DB не загружена.");
    return;
  }

  const DEFAULT_NORMS = {
    kcal: 2300,
    prot: 115,
    fat: 77,
    carbs: 288,
    vegPortions: 4,
    source: "default",
  };

  const GOAL_LABELS = {
    maintain: "Сохранить вес",
    lose: "Снизить вес",
    gain: "Увеличить вес",
  };

  let NORMS = { ...DEFAULT_NORMS };
  let INDIVIDUAL_META = null;
  let HAS_INDIVIDUAL = false;

  try {
    const saved = JSON.parse(
      localStorage.getItem("vkusno_individual_norms") || "null",
    );
    if (saved && saved.prot && saved.fat && saved.carbs) {
      HAS_INDIVIDUAL = true;
      INDIVIDUAL_META = saved;
      NORMS = {
        kcal: Math.round(saved.kcal || DEFAULT_NORMS.kcal),
        prot: Math.round(saved.prot),
        fat: Math.round(saved.fat),
        carbs: Math.round(saved.carbs),
        vegPortions: 4,
        source: "individual",
      };
    }
  } catch (e) {
    console.warn("Не удалось прочитать индивидуальные нормы:", e);
  }

  function applyThresholds(n) {
    n.protMin = Math.round(n.prot * 0.7);
    n.protMax = Math.round(n.prot * 1.3);
    n.fatMin = Math.round(n.fat * 0.7);
    n.fatMax = Math.round(n.fat * 1.2);
    n.carbMin = Math.round(n.carbs * 0.7);
    n.carbMax = Math.round(n.carbs * 1.25);
  }
  applyThresholds(DEFAULT_NORMS);
  applyThresholds(NORMS);
  if (HAS_INDIVIDUAL) applyThresholds(NORMS);

  const vkusnoMenu = App.DB.Places.vkusno.menu;
  let selectedDishes = [];

  const round1 = (n) => Math.round((Number(n) || 0) * 10) / 10;

  const SEL_KEY = "vkusno_selected_ids";

  function persistSelection() {
    try {
      localStorage.setItem(
        SEL_KEY,
        JSON.stringify(selectedDishes.map((d) => d.id)),
      );
    } catch (e) {
      /* ignore */
    }
  }

  // ==========================================
  // ЧАСТЫЕ ЗАКАЗЫ
  // ==========================================
  const FREQ_KEY = "vkusno_frequent_orders";

  function getFrequentOrders() {
    try {
      return JSON.parse(localStorage.getItem(FREQ_KEY) || "{}");
    } catch (e) {
      return {};
    }
  }

  function saveFrequentOrders(data) {
    localStorage.setItem(FREQ_KEY, JSON.stringify(data));
  }

  function selectionSignature(ids) {
    return [...ids].sort().join(",");
  }

  function registerSelectionSave(ids) {
    if (!ids || ids.length === 0) return 0;
    const store = getFrequentOrders();
    const sig = selectionSignature(ids);
    if (!store[sig]) store[sig] = { ids: [...ids].sort(), count: 0 };
    store[sig].count += 1;
    store[sig].last = Date.now();
    saveFrequentOrders(store);
    return store[sig].count;
  }

  // Восстановление выбора: сначала из #profile=, иначе из localStorage
  let restoredFromHash = false;
  if (window.location.hash.includes("#profile=")) {
    try {
      const encoded = window.location.hash.split("#profile=")[1];
      const decoded = JSON.parse(decodeURIComponent(escape(atob(encoded))));
      if (decoded.dishes && Array.isArray(decoded.dishes)) {
        decoded.dishes.forEach((id) => {
          const dish = vkusnoMenu.find((d) => d.id === id);
          if (dish && !selectedDishes.some((d) => d.id === id))
            selectedDishes.push(dish);
        });
        restoredFromHash = true;
      }
      try {
        history.replaceState(
          null,
          "",
          window.location.pathname + window.location.search,
        );
      } catch (e) {
        /* file:// — не критично */
      }
    } catch (e) {
      console.error("Ошибка чтения профиля из ссылки:", e);
    }
  }

  if (!restoredFromHash) {
    try {
      const savedIds = JSON.parse(localStorage.getItem(SEL_KEY) || "[]");
      if (Array.isArray(savedIds)) {
        savedIds.forEach((id) => {
          const dish = vkusnoMenu.find((d) => d.id === id);
          if (dish && !selectedDishes.some((d) => d.id === id))
            selectedDishes.push(dish);
        });
      }
    } catch (e) {
      /* ignore */
    }
  }

  // ==========================================
  // 1. ОТРИСОВКА МЕНЮ
  // ==========================================
  const datalist = document.getElementById("food-list");
  if (datalist) {
    vkusnoMenu.forEach((dish) => {
      const option = document.createElement("option");
      option.value = dish.name;
      datalist.appendChild(option);
    });
  }

  const searchInput = document.getElementById("food-search");
  if (searchInput) {
    searchInput.addEventListener("change", (e) => {
      const selectedName = e.target.value;
      const dish = vkusnoMenu.find((d) => d.name === selectedName);
      if (dish) {
        if (!selectedDishes.some((d) => d.id === dish.id)) {
          selectedDishes.push(dish);
          updateTray();
          const menuBtn = document.querySelector(
            `.menu-btn[data-id="${dish.id}"]`,
          );
          if (menuBtn) menuBtn.classList.add("active");
        }
        searchInput.value = "";
      }
    });
  }

  // 2. Пресеты с раскрывающимися вариантами
  const presets = [
    {
      id: "filling",
      name: "🍔 Сытный обед",
      variants: [
        {
          name: "Классика: бургер + картофель + кола",
          items: ["v_big_hit", "v_fries_m", "v_cola"],
        },
        {
          name: "Без колы: бургер + картофель",
          items: ["v_big_hit", "v_fries_m"],
        },
        { name: "Бургер + салат", items: ["v_big_hit", "v_salad_caesar"] },
      ],
    },
    {
      id: "snack",
      name: "🍗 Перекус",
      variants: [
        { name: "Наггетсы + картофель", items: ["v_nuggets_6", "v_fries_s"] },
        { name: "Только наггетсы", items: ["v_nuggets_6"] },
        { name: "Картофель + салат", items: ["v_fries_s", "v_salad_caesar"] },
      ],
    },
    {
      id: "morning",
      name: "🍳 Утренний",
      variants: [
        {
          name: "Маффин + капучино",
          items: ["v_muffin_egg_cheese", "v_cappuccino"],
        },
        { name: "Только маффин", items: ["v_muffin_egg_cheese"] },
        {
          name: "Маффин + сок",
          items: ["v_muffin_egg_cheese", "v_juice_apple"],
        },
      ],
    },
    {
      id: "light",
      name: "🥗 Легкий",
      variants: [
        {
          name: "Салат + яблочный сок",
          items: ["v_salad_caesar", "v_juice_apple"],
        },
        { name: "Только салат", items: ["v_salad_caesar"] },
        { name: "Салат + капучино", items: ["v_salad_caesar", "v_cappuccino"] },
      ],
    },
  ];

  function addItemsToSelection(ids) {
    ids.forEach((id) => {
      const dish = vkusnoMenu.find((d) => d.id === id);
      if (dish && !selectedDishes.some((d) => d.id === id)) {
        selectedDishes.push(dish);
        const menuBtn = document.querySelector(`.menu-btn[data-id="${id}"]`);
        if (menuBtn) menuBtn.classList.add("active");
      }
    });
    updateTray();
  }

  const presetsRow = document.getElementById("presets-row");
  const variantsPanel = document.getElementById("preset-variants-panel");
  let openPresetId = null;

  function renderPresetVariants(preset, triggerBtn) {
    if (!variantsPanel) return;
    if (openPresetId === preset.id) {
      variantsPanel.style.display = "none";
      variantsPanel.innerHTML = "";
      if (triggerBtn) triggerBtn.classList.remove("open");
      openPresetId = null;
      return;
    }
    if (presetsRow)
      presetsRow
        .querySelectorAll(".preset-btn")
        .forEach((b) => b.classList.remove("open"));
    openPresetId = preset.id;
    if (triggerBtn) triggerBtn.classList.add("open");
    variantsPanel.innerHTML = "";
    preset.variants.forEach((variant) => {
      const vBtn = document.createElement("button");
      vBtn.className = "preset-variant-btn";
      vBtn.type = "button";
      vBtn.innerText = variant.name;
      vBtn.addEventListener("click", () => {
        addItemsToSelection(variant.items);
        variantsPanel.style.display = "none";
        variantsPanel.innerHTML = "";
        if (triggerBtn) triggerBtn.classList.remove("open");
        openPresetId = null;
      });
      variantsPanel.appendChild(vBtn);
    });
    variantsPanel.style.display = "flex";
  }

  if (presetsRow) {
    presets.forEach((preset) => {
      const btn = document.createElement("button");
      btn.className = "preset-btn";
      btn.innerText = preset.name;
      btn.dataset.presetId = preset.id;
      btn.type = "button";
      btn.addEventListener("click", () => renderPresetVariants(preset, btn));
      presetsRow.appendChild(btn);
    });
  }

  // 3. Повторить прошлый заказ
  const lastOrderBtn = document.getElementById("repeat-last-btn");
  if (lastOrderBtn) {
    const savedOrder = localStorage.getItem("last_app_order");
    if (savedOrder) {
      lastOrderBtn.style.display = "block";
      lastOrderBtn.addEventListener("click", () =>
        addItemsToSelection(JSON.parse(savedOrder)),
      );
    }
  }

  // Отрисовка кнопок меню
  vkusnoMenu.forEach((dish) => {
    const btn = document.createElement("button");
    btn.className = "menu-btn";
    btn.dataset.id = dish.id;
    btn.type = "button";

    const groups = dish.groups || [];
    const groupEmojis = groups.map((g) => FOOD_GROUPS[g] || "🍽️").join("");
    const hasDetails =
      window.App && App.MENU_DETAILS && App.MENU_DETAILS[dish.id];

    let dropHtml = "";
    let infoBtnHtml = "";
    if (hasDetails) {
      const detail = App.MENU_DETAILS[dish.id];
      dropHtml = `<span class="clean-label-drop drop-${detail.clean_label}" title="Чистота состава"></span>`;
      infoBtnHtml = `<span class="info-btn" data-id="${dish.id}" title="Подробнее о составе">i</span>`;
    }

    btn.innerHTML = `
            <span>${groupEmojis} ${dish.name}</span> 
            <div style="display:flex; align-items:center; gap:5px;">
                ${dropHtml}
                ${infoBtnHtml}
            </div>
        `;

    const infoBtn = btn.querySelector(".info-btn");
    if (infoBtn) {
      infoBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openDishModal(dish.id, dish.name);
      });
    }

    btn.addEventListener("click", () => toggleDish(dish, btn));
    const catContainer = document.getElementById(`cat-${dish.category}`);
    if (catContainer) catContainer.appendChild(btn);
  });

  selectedDishes.forEach((dish) => {
    const btn = document.querySelector(`.menu-btn[data-id="${dish.id}"]`);
    if (btn) btn.classList.add("active");
  });

  if (selectedDishes.length > 0) {
    updateTray();
  } else {
    // обновить счётчик и пустой список
    const countEl = document.getElementById("selection-count");
    if (countEl) countEl.textContent = "0";
    persistSelection();
  }

  // ==========================================
  // ЧАСТЫЕ ЗАКАЗЫ
  // ==========================================
  function applySelection(ids, clearFirst = true) {
    if (clearFirst) {
      selectedDishes = [];
      document
        .querySelectorAll(".menu-btn.active")
        .forEach((b) => b.classList.remove("active"));
    }
    ids.forEach((id) => {
      const dish = vkusnoMenu.find((d) => d.id === id);
      if (dish && !selectedDishes.some((d) => d.id === id)) {
        selectedDishes.push(dish);
        const menuBtn = document.querySelector(`.menu-btn[data-id="${id}"]`);
        if (menuBtn) menuBtn.classList.add("active");
      }
    });
    updateTray();
  }

  function renderFrequentOrders() {
    const row = document.getElementById("frequent-row");
    const container = document.getElementById("frequent-container");
    if (!row || !container) return;
    const store = getFrequentOrders();
    const items = Object.values(store)
      .filter((item) => item.count > 3)
      .sort((a, b) => b.count - a.count);
    row.innerHTML = "";
    if (items.length === 0) {
      container.style.display = "none";
      return;
    }
    container.style.display = "block";
    items.forEach((item) => {
      const btn = document.createElement("button");
      btn.className = "preset-btn frequent-preset";
      btn.type = "button";
      const names = item.ids.map((id) => {
        const dish = vkusnoMenu.find((d) => d.id === id);
        return dish ? dish.name : id;
      });
      const shortNames =
        names.slice(0, 2).join(" + ") +
        (names.length > 2 ? ` + ещё ${names.length - 2}` : "");
      btn.innerText = `⭐ ${shortNames} (×${item.count})`;
      btn.title = names.join(" + ");
      btn.addEventListener("click", () => applySelection(item.ids, true));
      row.appendChild(btn);
    });
  }

  renderFrequentOrders();

  // ==========================================
  // 2. ЛОГИКА ВЫБОРА
  // ==========================================
  function toggleDish(dish, btn) {
    const index = selectedDishes.findIndex((d) => d.id === dish.id);
    if (index === -1) {
      selectedDishes.push(dish);
      btn.classList.add("active");
    } else {
      selectedDishes.splice(index, 1);
      btn.classList.remove("active");
    }
    updateTray();
  }

  function clearAllSelection() {
    selectedDishes = [];
    document
      .querySelectorAll(".menu-btn.active")
      .forEach((b) => b.classList.remove("active"));
    if (variantsPanel) {
      variantsPanel.style.display = "none";
      variantsPanel.innerHTML = "";
    }
    if (presetsRow)
      presetsRow
        .querySelectorAll(".preset-btn")
        .forEach((b) => b.classList.remove("open"));
    openPresetId = null;
    updateTray();
  }

  const clearAllBtn = document.getElementById("clear-all-btn");
  if (clearAllBtn) clearAllBtn.addEventListener("click", clearAllSelection);

  // ==========================================
  // 3. ОБНОВЛЕНИЕ ПОДНОСА, БЖУ И РЕКОМЕНДАЦИЙ
  // ==========================================
  function updateTray() {
    let totalKcal = 0,
      totalP = 0,
      totalF = 0,
      totalC = 0;
    let totalProteinServings = 0;
    let junkCount = 0;
    let totalVeggiePortions = 0;

    selectedDishes.forEach((dish) => {
      if (dish.macros) {
        totalKcal += dish.macros.kcal;
        totalP += dish.macros.p;
        totalF += dish.macros.f;
        totalC += dish.macros.c;
      }
      if (dish.servings && dish.servings.veggies)
        totalVeggiePortions += dish.servings.veggies;
      else if (dish.green > 0) totalVeggiePortions += 0.2;
      if (dish.servings && dish.servings.protein)
        totalProteinServings += dish.servings.protein;
      if (dish.junk) junkCount++;
    });

    const fillVeg = Math.min(
      (totalVeggiePortions / NORMS.vegPortions) * 100,
      100,
    );
    const fillProt = Math.min((totalP / NORMS.prot) * 100, 100);
    const fillCarbs = Math.min((totalC / NORMS.carbs) * 100, 100);

    const trayEl = document.getElementById("tray-circle");
    if (trayEl) {
      trayEl.style.setProperty("--fill-veg", round1(fillVeg) + "%");
      trayEl.style.setProperty("--fill-protein", round1(fillProt) + "%");
      trayEl.style.setProperty("--fill-carbs", round1(fillCarbs) + "%");
    }

    const vegContainer = document.getElementById("tray-veg");
    const proteinContainer = document.getElementById("tray-protein");
    const carbsContainer = document.getElementById("tray-carbs");
    if (vegContainer && proteinContainer && carbsContainer) {
      vegContainer.innerHTML = "";
      proteinContainer.innerHTML = "";
      carbsContainer.innerHTML = "";
      const groupsInVeg = new Set(),
        groupsInProtein = new Set(),
        groupsInCarbs = new Set();
      selectedDishes.forEach((dish) => {
        const groups = dish.groups || [];
        groups.forEach((g) => {
          const emoji = FOOD_GROUPS[g] || "🍽️";
          if (g === "veg" || g === "fruit") groupsInVeg.add(emoji);
          else if (g === "protein" || g === "dairy") groupsInProtein.add(emoji);
          else if (g === "grain" || g === "sweet") groupsInCarbs.add(emoji);
        });
        if (groups.includes("sauce")) groupsInProtein.add(FOOD_GROUPS["sauce"]);
      });
      groupsInVeg.forEach(
        (e) => (vegContainer.innerHTML += `<span>${e}</span>`),
      );
      groupsInProtein.forEach(
        (e) => (proteinContainer.innerHTML += `<span>${e}</span>`),
      );
      groupsInCarbs.forEach(
        (e) => (carbsContainer.innerHTML += `<span>${e}</span>`),
      );
    }

    const pR = round1(totalP),
      fR = round1(totalF),
      cR = round1(totalC),
      kcalR = round1(totalKcal);

    function updateMacroIndicator(
      indId,
      statusId,
      fillId,
      value,
      norm,
      min,
      max,
      label,
    ) {
      const ind = document.getElementById(indId);
      const statusEl = document.getElementById(statusId);
      const fillEl = document.getElementById(fillId);
      if (!ind) return;
      if (selectedDishes.length === 0) {
        ind.style.display = "none";
        return;
      }
      ind.style.display = "block";
      const percent = Math.min((value / norm) * 100, 100);
      if (fillEl) fillEl.style.width = round1(percent) + "%";
      if (!statusEl) return;
      let text, color, barColor;
      if (value < min) {
        text = `${label}: ${value} г — мало`;
        color = "#607260";
        barColor = "#9e9e9e";
      } else if (value <= max) {
        text = `${label}: ${value} г — норма`;
        color = "#2e7d32";
        barColor = "#4caf50";
      } else {
        text = `${label}: ${value} г — много`;
        color = "#d84315";
        barColor = "#f44336";
      }
      statusEl.innerHTML = text;
      statusEl.style.color = color;
      if (fillEl) fillEl.style.backgroundColor = barColor;
    }

    updateMacroIndicator(
      "prot-indicator",
      "prot-status-text",
      "prot-bar-fill",
      pR,
      NORMS.prot,
      NORMS.protMin,
      NORMS.protMax,
      "Белки",
    );
    updateMacroIndicator(
      "fats-indicator",
      "fats-status-text",
      "fats-bar-fill",
      fR,
      NORMS.fat,
      NORMS.fatMin,
      NORMS.fatMax,
      "Жиры",
    );
    updateMacroIndicator(
      "carb-indicator",
      "carb-status-text",
      "carb-bar-fill",
      cR,
      NORMS.carbs,
      NORMS.carbMin,
      NORMS.carbMax,
      "Углеводы",
    );

    const protNormLabel = document.getElementById("prot-norm-label");
    const fatNormLabel = document.getElementById("fat-norm-label");
    const carbNormLabel = document.getElementById("carb-norm-label");
    if (protNormLabel) protNormLabel.textContent = `Норма: ${NORMS.prot} г`;
    if (fatNormLabel) fatNormLabel.textContent = `Норма: ${NORMS.fat} г`;
    if (carbNormLabel) carbNormLabel.textContent = `Норма: ${NORMS.carbs} г`;

    // Индивидуальный блок
    const indBox = document.getElementById("individual-norm-box");
    if (indBox) {
      if (HAS_INDIVIDUAL && INDIVIDUAL_META) {
        const goalLabel = GOAL_LABELS[INDIVIDUAL_META.goal] || "—";
        indBox.style.display = "block";
        indBox.innerHTML = `
                    <div class="bju-ind-title">
                        Ваша индивидуальная норма
                        <a href="bju-calc.html" class="bju-link">(Изменить)</a> ·
                        <a href="#" id="reset-individual-norms" class="bju-link">Сбросить к средним</a>
                    </div>
                    <div>Цель: <b>${goalLabel}</b> • ИМТ: <b>${INDIVIDUAL_META.bmi ?? "—"}</b> (${INDIVIDUAL_META.bmiText || "—"})</div>
                    <div>Калорийность: <b>${NORMS.kcal} ккал</b> • БЖУ: <b>${NORMS.prot} / ${NORMS.fat} / ${NORMS.carbs} г</b></div>
                `;
        const resetLink = document.getElementById("reset-individual-norms");
        if (resetLink) {
          resetLink.addEventListener("click", (e) => {
            e.preventDefault();
            localStorage.removeItem("vkusno_individual_norms");
            HAS_INDIVIDUAL = false;
            INDIVIDUAL_META = null;
            NORMS = { ...DEFAULT_NORMS };
            applyThresholds(NORMS);
            updateTray();
          });
        }
      } else {
        indBox.style.display = "none";
        indBox.innerHTML = "";
      }
    }

    const pKcal = pR * 4,
      fKcal = fR * 9,
      cKcal = cR * 4;
    const macroKcal = pKcal + fKcal + cKcal;
    let pctP = 0,
      pctF = 0,
      pctC = 0;
    if (macroKcal > 0) {
      pctP = Math.round((pKcal / macroKcal) * 100);
      pctF = Math.round((fKcal / macroKcal) * 100);
      pctC = Math.max(0, 100 - pctP - pctF);
    }
    const ratioText =
      macroKcal > 0 ? `${pctP}% : ${pctF}% : ${pctC}%` : "0% : 0% : 0%";

    const normMacroKcal = NORMS.prot * 4 + NORMS.fat * 9 + NORMS.carbs * 4;
    let normRatioText = "20% : 30% : 50%";
    if (HAS_INDIVIDUAL && normMacroKcal > 0) {
      const np = Math.round(((NORMS.prot * 4) / normMacroKcal) * 100);
      const nf = Math.round(((NORMS.fat * 9) / normMacroKcal) * 100);
      const nc = Math.max(0, 100 - np - nf);
      normRatioText = `${np}% : ${nf}% : ${nc}%`;
    }

    const macrosDisplay = document.getElementById("macros-display");
    if (macrosDisplay) {
      if (selectedDishes.length === 0) {
        macrosDisplay.style.display = "none";
      } else {
        macrosDisplay.style.display = "block";
        macrosDisplay.innerHTML = `
                    <div class="bju-header">
                        <span>Итого по чеку:</span>
                        <span>${kcalR} ккал</span>
                    </div>
                    <div class="bju-macros">
                        <span>Б: ${pR}г (${pctP}%)</span>
                        <span>Ж: ${fR}г (${pctF}%)</span>
                        <span>У: ${cR}г (${pctC}%)</span>
                    </div>
                    <div class="bju-ratio-box">
                        <div class="ratio-row">
                            <span>Ваше соотношение (по калориям):</span>
                            <span class="ratio-value">${ratioText}</span>
                        </div>
                        <div class="ratio-row">
                            <span>Норма (по калориям):</span>
                            <span class="ratio-value normal-ratio">${normRatioText}</span>
                        </div>
                    </div>
                `;
      }
    }

    // Счётчик на кнопке (без innerHTML, чтобы не мигало)
    const countEl = document.getElementById("selection-count");
    if (countEl) countEl.textContent = String(selectedDishes.length);

    const selectionList = document.getElementById("selection-list");
    if (selectionList) {
      if (selectedDishes.length === 0) {
        selectionList.innerHTML =
          '<li style="color: #888; text-align: center; padding: 10px 0;">Список пока пуст. Добавьте блюда из меню.</li>';
      } else {
        selectionList.innerHTML = selectedDishes
          .map(
            (dish) => `
                    <li class="selection-item">
                        <span>${dish.name}</span>
                        <button class="remove-item-btn" data-id="${dish.id}" title="Удалить" type="button">×</button>
                    </li>
                `,
          )
          .join("");
      }
    }

    document.querySelectorAll(".remove-item-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const idToRemove = btn.dataset.id;
        const index = selectedDishes.findIndex((d) => d.id === idToRemove);
        if (index !== -1) selectedDishes.splice(index, 1);
        const menuBtn = document.querySelector(
          `.menu-btn[data-id="${idToRemove}"]`,
        );
        if (menuBtn) menuBtn.classList.remove("active");
        updateTray();
      });
    });

    // Рекомендации
    const adviceList = document.getElementById("bridge-advice-list");
    let adviceRows = [];

    if (pR < NORMS.protMin)
      adviceRows.push(["Белка мало", "Рыба, яйца, творог, бобовые"]);
    else if (pR > NORMS.protMax)
      adviceRows.push(["Белка много", "Выбирайте овощи и зелень"]);

    if (cR < NORMS.carbMin)
      adviceRows.push(["Углеводов мало", "Гречка, овсянка, хлеб"]);
    else if (cR > NORMS.carbMax)
      adviceRows.push(["Углеводов много", "Овощи вместо гарнира"]);

    if (fR < NORMS.fatMin)
      adviceRows.push(["Жиров мало", "Растительное масло, орехи, авокадо"]);
    else if (fR > NORMS.fatMax)
      adviceRows.push(["Жиров много", "Избегайте жирной пищи"]);
    else adviceRows.push(["Жиров достаточно", "Избегайте жирной пищи"]);

    if (junkCount >= 1)
      adviceRows.push(["Сладкий десерт / напиток", "Вода или чай без сахара"]);
    if (selectedDishes.some((d) => d.groups && d.groups.includes("sauce")))
      adviceRows.push(["Много соуса", "Свежие овощи и зелень"]);
    adviceRows.push(["Всегда", "Овощной салат и фрукты"]);

    const adviceHtml = adviceRows
      .map(
        ([cond, act]) => `
            <div class="advice-row">
                <span class="advice-condition">${cond}</span>
                <span class="advice-arrow">→</span>
                <span class="advice-action">${act}</span>
            </div>
        `,
      )
      .join("");
    if (adviceList) adviceList.innerHTML = adviceHtml;

    persistSelection();

    const greenScore = Math.round(totalVeggiePortions * 20);
    if (isPro) saveToHistory(selectedDishes, greenScore);
  }

  // ==========================================
  // 4. PRO
  // ==========================================
  window.App = window.App || {};
  App.buyPro = function () {
    if (confirm("Это демо-версия оплаты. Активировать PRO?")) {
      localStorage.setItem("app_isPro", "true");
      updateProUI(true);
      alert("✅ PRO активирован!");
    }
  };

  function updateProUI(proStatus) {
    isPro = proStatus;
    const lock = document.getElementById("pro-lock");
    const content = document.getElementById("pro-content");
    if (!lock || !content) return;
    if (isPro) {
      lock.style.display = "none";
      content.style.display = "block";
      renderHistory();
    } else {
      lock.style.display = "block";
      content.style.display = "none";
    }
  }

  function saveToHistory(dishes, greenScore) {
    const today = new Date().toISOString().split("T")[0];
    let history = JSON.parse(localStorage.getItem("app_week_history") || "{}");
    history[today] = { dishes: dishes.map((d) => d.name), green: greenScore };
    localStorage.setItem("app_week_history", JSON.stringify(history));
    renderHistory();
  }

  function renderHistory() {
    const history = JSON.parse(
      localStorage.getItem("app_week_history") || "{}",
    );
    const tracker = document.getElementById("week-tracker");
    const advice = document.getElementById("home-advice");
    if (!tracker || !advice) return;
    let daysCount = Object.keys(history).length;
    let totalGreen = 0;
    tracker.innerHTML = `<h4>Вы посетили ресторан ${daysCount} раз(а) за неделю.</h4>`;
    for (let date in history) {
      totalGreen += history[date].green || 0;
      tracker.innerHTML += `<div class="day-record">📅 ${date}: ${history[date].green > 20 ? "🟢" : "🔴"} (Блюд: ${history[date].dishes.length})</div>`;
    }
    if (daysCount > 0) {
      const avgGreen = Math.round(totalGreen / daysCount);
      advice.innerHTML =
        avgGreen < 20
          ? `<b>💡 Совет:</b> В среднем за визит вы не добираете овощи. В следующий раз обязательно берите морковные палочки.`
          : `<b>💡 Совет:</b> Вы отлично балансируете фастфуд!`;
    }
  }

  // ==========================================
  // 5. МОДАЛЬНОЕ ОКНО ДЕТАЛЕЙ
  // ==========================================
  function openDishModal(dishId, dishName) {
    const details =
      window.App && App.MENU_DETAILS ? App.MENU_DETAILS[dishId] : null;
    const modal = document.getElementById("dish-modal");
    if (!modal) return;
    document.getElementById("modal-dish-name").textContent = dishName;

    const meta = document.getElementById("modal-dish-meta");
    const cleanSection = document.getElementById("modal-clean-label-section");
    const compSection = document.getElementById("modal-composition-section");
    const allergSection = document.getElementById("modal-allergens-section");
    const additSection = document.getElementById("modal-additives-section");

    if (details) {
      let cleanLabelText = "Натуральный состав",
        cleanColor = "drop-green";
      if (details.clean_label === "yellow") {
        cleanLabelText = "Стандартные добавки";
        cleanColor = "drop-yellow";
      }
      if (details.clean_label === "grey") {
        cleanLabelText = "Есть синтетические компоненты";
        cleanColor = "drop-grey";
      }
      meta.innerHTML = `<b>Вес:</b> ${details.weight || "—"} г`;
      document.getElementById("modal-clean-label").innerHTML = `
                <div class="clean-label-badge">
                    <span class="clean-label-drop ${cleanColor}"></span>
                    ${cleanLabelText}
                </div>`;
      compSection.style.display = "block";
      document.getElementById("modal-dish-composition").textContent =
        details.composition || "Состав не указан.";
      if (details.allergens && details.allergens.length > 0) {
        allergSection.style.display = "block";
        document.getElementById("modal-dish-allergens").innerHTML =
          details.allergens
            .map((a) => `<span class="tag-allergen">${a}</span>`)
            .join("");
      } else allergSection.style.display = "none";
      if (details.additives && details.additives.length > 0) {
        additSection.style.display = "block";
        document.getElementById("modal-dish-additives").innerHTML =
          details.additives
            .map((a) => `<span class="tag-additive">${a}</span>`)
            .join("");
      } else additSection.style.display = "none";
    } else {
      meta.innerHTML = "";
      cleanSection.style.display = "none";
      compSection.style.display = "block";
      document.getElementById("modal-dish-composition").textContent =
        "Подробная информация о составе для этого блюда пока не добавлена.";
      allergSection.style.display = "none";
      additSection.style.display = "none";
    }

    modal.style.display = "flex";
    const closeBtn = document.getElementById("close-dish-modal");
    closeBtn.onclick = () => (modal.style.display = "none");
    modal.onclick = (e) => {
      if (e.target === modal) modal.style.display = "none";
    };
  }

  // ==========================================
  // УПРАВЛЕНИЕ МОДАЛЬНЫМ ОКНОМ ВЫБОРА
  // ==========================================
  const openSelectionBtn = document.getElementById("open-selection-btn");
  const selectionModal = document.getElementById("selection-modal");
  const closeSelectionBtn = document.getElementById("close-selection-modal");

  if (openSelectionBtn && selectionModal)
    openSelectionBtn.addEventListener(
      "click",
      () => (selectionModal.style.display = "flex"),
    );
  if (closeSelectionBtn && selectionModal)
    closeSelectionBtn.addEventListener(
      "click",
      () => (selectionModal.style.display = "none"),
    );
  if (selectionModal)
    selectionModal.addEventListener("click", (e) => {
      if (e.target === selectionModal) selectionModal.style.display = "none";
    });

  // ==========================================
  // СОХРАНЕНИЕ ВЫБОРА
  // ==========================================
  const saveProfileBtn = document.getElementById("save-profile-btn");
  const toastEl = document.getElementById("toast-message");

  function showToast(message) {
    if (!toastEl) return;
    toastEl.innerText = message;
    toastEl.classList.add("show");
    setTimeout(() => toastEl.classList.remove("show"), 3000);
  }

  if (saveProfileBtn) {
    saveProfileBtn.addEventListener("click", () => {
      if (selectedDishes.length === 0) {
        showToast("Сначала выберите блюда!");
        return;
      }
      const ids = selectedDishes.map((d) => d.id);
      const saveCount = registerSelectionSave(ids);
      renderFrequentOrders();
      const encoded = btoa(
        unescape(encodeURIComponent(JSON.stringify({ dishes: ids }))),
      );
      const baseUrl = window.location.href.split("#")[0];
      const link = baseUrl + "#profile=" + encoded;
      navigator.clipboard
        .writeText(link)
        .then(() => {
          showToast(
            saveCount > 3
              ? `Выбор сохранён (${saveCount} раз) — добавлен в «Частые заказы». Ссылка скопирована для доступа к заказам с других устройств.`
              : "Выбор сохранён! Ссылка скопирована для доступа к заказам с других устройств.",
          );
        })
        .catch(() => {
          prompt("Скопируйте ссылку для сохранения выбора вручную:", link);
        });
    });
  }
});
