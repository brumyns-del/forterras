document.addEventListener('DOMContentLoaded', () => {
    let isPro = localStorage.getItem('app_isPro') === 'true';
    updateProUI(isPro);

    // Словарь для эмодзи групп
    const FOOD_GROUPS = {
        veg: '🥦', fruit: '🍎', grain: '🌾', protein: '🍗', dairy: '🥛',
        fat: '🧈', drink: '💧', sauce: '🥫', sweet: '🍬', ready: '🍱'
    };

    // Проверка, загрузилась ли база данных
    if (!window.App || !App.DB || !App.DB.Places || !App.DB.Places.vkusno) {
        console.error("Ошибка: База данных App.DB не загружена.");
        return;
    }

    const vkusnoMenu = App.DB.Places.vkusno.menu;
    let selectedDishes = [];

    // Округление до 1 знака после запятой (для БЖУ)
    const round1 = (n) => Math.round((Number(n) || 0) * 10) / 10;

    // ==========================================
    // ЧАСТЫЕ ЗАКАЗЫ (localStorage)
    // ==========================================
    const FREQ_KEY = 'vkusno_frequent_orders';

    function getFrequentOrders() {
        try {
            return JSON.parse(localStorage.getItem(FREQ_KEY) || '{}');
        } catch (e) {
            return {};
        }
    }

    function saveFrequentOrders(data) {
        localStorage.setItem(FREQ_KEY, JSON.stringify(data));
    }

    function selectionSignature(ids) {
        return [...ids].sort().join(',');
    }

    function registerSelectionSave(ids) {
        if (!ids || ids.length === 0) return 0;
        const store = getFrequentOrders();
        const sig = selectionSignature(ids);
        if (!store[sig]) {
            store[sig] = { ids: [...ids].sort(), count: 0 };
        }
        store[sig].count += 1;
        store[sig].last = Date.now();
        saveFrequentOrders(store);
        return store[sig].count;
    }

    // Восстановление из ссылки
    if (window.location.hash.includes('#profile=')) {
        try {
            const encoded = window.location.hash.split('#profile=')[1];
            const decoded = JSON.parse(decodeURIComponent(escape(atob(encoded))));

            if (decoded.dishes && Array.isArray(decoded.dishes)) {
                decoded.dishes.forEach(id => {
                    const dish = vkusnoMenu.find(d => d.id === id);
                    if (dish && !selectedDishes.some(d => d.id === id)) {
                        selectedDishes.push(dish);
                    }
                });
            }
            try {
                history.replaceState(null, '', window.location.pathname + window.location.search);
            } catch (e) {
                // На file:// replaceState может быть запрещён — не критично
            }
        } catch (e) {
            console.error("Ошибка чтения профиля из ссылки:", e);
        }
    }

    // ==========================================
    // 1. ОТРИСОВКА МЕНЮ
    // ==========================================
    // 1. Заполняем поиск
    const datalist = document.getElementById('food-list');
    if (datalist) {
        vkusnoMenu.forEach(dish => {
            const option = document.createElement('option');
            option.value = dish.name;
            datalist.appendChild(option);
        });
    }

    // Обработка выбора из поиска
    const searchInput = document.getElementById('food-search');
    if (searchInput) {
        searchInput.addEventListener('change', (e) => {
            const selectedName = e.target.value;
            const dish = vkusnoMenu.find(d => d.name === selectedName);
            if (dish) {
                const isAlreadySelected = selectedDishes.some(d => d.id === dish.id);
                if (!isAlreadySelected) {
                    selectedDishes.push(dish);
                    updateTray();
                    const menuBtn = document.querySelector(`.menu-btn[data-id="${dish.id}"]`);
                    if (menuBtn) menuBtn.classList.add('active');
                }
                searchInput.value = '';
            }
        });
    }

    // 2. Пресеты с раскрывающимися вариантами
    const presets = [
        {
            id: 'filling',
            name: '🍔 Сытный обед',
            variants: [
                { name: 'Классика: бургер + картофель + кола', items: ['v_big_hit', 'v_fries_m', 'v_cola'] },
                { name: 'Без колы: бургер + картофель', items: ['v_big_hit', 'v_fries_m'] },
                { name: 'Бургер + салат', items: ['v_big_hit', 'v_salad_caesar'] }
            ]
        },
        {
            id: 'snack',
            name: '🍗 Перекус',
            variants: [
                { name: 'Наггетсы + картофель', items: ['v_nuggets_6', 'v_fries_s'] },
                { name: 'Только наггетсы', items: ['v_nuggets_6'] },
                { name: 'Картофель + салат', items: ['v_fries_s', 'v_salad_caesar'] }
            ]
        },
        {
            id: 'morning',
            name: '🍳 Утренний',
            variants: [
                { name: 'Маффин + капучино', items: ['v_muffin_egg_cheese', 'v_cappuccino'] },
                { name: 'Только маффин', items: ['v_muffin_egg_cheese'] },
                { name: 'Маффин + сок', items: ['v_muffin_egg_cheese', 'v_juice_apple'] }
            ]
        },
        {
            id: 'light',
            name: '🥗 Легкий',
            variants: [
                { name: 'Салат + яблочный сок', items: ['v_salad_caesar', 'v_juice_apple'] },
                { name: 'Только салат', items: ['v_salad_caesar'] },
                { name: 'Салат + капучино', items: ['v_salad_caesar', 'v_cappuccino'] }
            ]
        }
    ];

    function addItemsToSelection(ids) {
        ids.forEach(id => {
            const dish = vkusnoMenu.find(d => d.id === id);
            if (dish && !selectedDishes.some(d => d.id === id)) {
                selectedDishes.push(dish);
                const menuBtn = document.querySelector(`.menu-btn[data-id="${id}"]`);
                if (menuBtn) menuBtn.classList.add('active');
            }
        });
        updateTray();
    }

    const presetsRow = document.getElementById('presets-row');
    const variantsPanel = document.getElementById('preset-variants-panel');
    let openPresetId = null;

    function renderPresetVariants(preset, triggerBtn) {
        if (!variantsPanel) return;

        // Если этот же сценарий уже открыт — закрываем
        if (openPresetId === preset.id) {
            variantsPanel.style.display = 'none';
            variantsPanel.innerHTML = '';
            if (triggerBtn) triggerBtn.classList.remove('open');
            openPresetId = null;
            return;
        }

        // Сбрасываем подсветку у остальных кнопок
        if (presetsRow) {
            presetsRow.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('open'));
        }

        openPresetId = preset.id;
        if (triggerBtn) triggerBtn.classList.add('open');

        variantsPanel.innerHTML = '';
        preset.variants.forEach(variant => {
            const vBtn = document.createElement('button');
            vBtn.className = 'preset-variant-btn';
            vBtn.innerText = variant.name;
            vBtn.addEventListener('click', () => {
                addItemsToSelection(variant.items);
                variantsPanel.style.display = 'none';
                variantsPanel.innerHTML = '';
                if (triggerBtn) triggerBtn.classList.remove('open');
                openPresetId = null;
            });
            variantsPanel.appendChild(vBtn);
        });
        variantsPanel.style.display = 'flex';
    }

    if (presetsRow) {
        presets.forEach(preset => {
            const btn = document.createElement('button');
            btn.className = 'preset-btn';
            btn.innerText = preset.name;
            btn.dataset.presetId = preset.id;
            btn.type = 'button';
            btn.addEventListener('click', () => renderPresetVariants(preset, btn));
            presetsRow.appendChild(btn);
        });
    }

    // 3. Повторить прошлый заказ
    const lastOrderBtn = document.getElementById('repeat-last-btn');
    if (lastOrderBtn) {
        const savedOrder = localStorage.getItem('last_app_order');
        if (savedOrder) {
            lastOrderBtn.style.display = 'block';
            lastOrderBtn.addEventListener('click', () => {
                const ids = JSON.parse(savedOrder);
                addItemsToSelection(ids);
            });
        }
    }

    // Отрисовка кнопок меню
    vkusnoMenu.forEach(dish => {
        const btn = document.createElement('button');
        btn.className = 'menu-btn';
        btn.dataset.id = dish.id;

        // Эмодзи групп
        const groups = dish.groups || [];
        const groupEmojis = groups.map(g => FOOD_GROUPS[g] || '🍽️').join('');

        // Проверяем, есть ли данные для этого блюда
        const hasDetails = window.App && App.MENU_DETAILS && App.MENU_DETAILS[dish.id];

        let dropHtml = '';
        let infoBtnHtml = '';

        // Если данные есть, добавляем каплю и кнопку "i"
        if (hasDetails) {
            const detail = App.MENU_DETAILS[dish.id];
            dropHtml = `<span class="clean-label-drop drop-${detail.clean_label}" title="Чистота состава"></span>`;
            infoBtnHtml = `<span class="info-btn" data-id="${dish.id}" title="Подробнее о составе">i</span>`;
        }

        // Собираем кнопку (вставляем эмодзи, название, каплю и кнопку "i")
        btn.innerHTML = `
            <span>${groupEmojis} ${dish.name}</span> 
            <div style="display:flex; align-items:center; gap:5px;">
                ${dropHtml}
                ${infoBtnHtml}
            </div>
        `;

        // Навешиваем клик на кнопку информации
        const infoBtn = btn.querySelector('.info-btn');
        if (infoBtn) {
            infoBtn.addEventListener('click', (e) => {
                e.stopPropagation(); // Останавливаем клик, чтобы блюдо не добавилось на поднос
                openDishModal(dish.id, dish.name);
            });
        }

        // Клик по самой карточке (добавляет блюдо на поднос)
        btn.addEventListener('click', () => toggleDish(dish, btn));

        const catContainer = document.getElementById(`cat-${dish.category}`);
        if (catContainer) {
            catContainer.appendChild(btn);
        }
    });

    // Отмечаем восстановленные из ссылки блюда активными
    selectedDishes.forEach(dish => {
        const btn = document.querySelector(`.menu-btn[data-id="${dish.id}"]`);
        if (btn) btn.classList.add('active');
    });

    // Если выбор восстановлен из ссылки — сразу пересчитываем поднос
    if (selectedDishes.length > 0) {
        updateTray();
    }

    // ==========================================
    // ЧАСТЫЕ ЗАКАЗЫ: применение и отрисовка
    // ==========================================
    function applySelection(ids, clearFirst = true) {
        if (clearFirst) {
            selectedDishes = [];
            document.querySelectorAll('.menu-btn.active').forEach(b => b.classList.remove('active'));
        }
        ids.forEach(id => {
            const dish = vkusnoMenu.find(d => d.id === id);
            if (dish && !selectedDishes.some(d => d.id === id)) {
                selectedDishes.push(dish);
                const menuBtn = document.querySelector(`.menu-btn[data-id="${id}"]`);
                if (menuBtn) menuBtn.classList.add('active');
            }
        });
        updateTray();
    }

    function renderFrequentOrders() {
        const row = document.getElementById('frequent-row');
        const container = document.getElementById('frequent-container');
        if (!row || !container) return;

        const store = getFrequentOrders();
        const items = Object.values(store)
            .filter(item => item.count > 3)
            .sort((a, b) => b.count - a.count);

        row.innerHTML = '';
        if (items.length === 0) {
            container.style.display = 'none';
            return;
        }

        container.style.display = 'block';
        items.forEach(item => {
            const btn = document.createElement('button');
            btn.className = 'preset-btn frequent-preset';

            const names = item.ids.map(id => {
                const dish = vkusnoMenu.find(d => d.id === id);
                return dish ? dish.name : id;
            });
            const shortNames = names.slice(0, 2).join(' + ') + (names.length > 2 ? ` + ещё ${names.length - 2}` : '');
            btn.innerText = `⭐ ${shortNames} (×${item.count})`;
            btn.title = names.join(' + ');

            btn.addEventListener('click', () => {
                applySelection(item.ids, true);
            });
            row.appendChild(btn);
        });
    }

    renderFrequentOrders();

    // ==========================================
    // 2. ЛОГИКА ВЫБОРА БЛЮД
    // ==========================================
    function toggleDish(dish, btn) {
        const index = selectedDishes.findIndex(d => d.id === dish.id);
        if (index === -1) {
            selectedDishes.push(dish);
            btn.classList.add('active');
        } else {
            selectedDishes.splice(index, 1);
            btn.classList.remove('active');
        }
        updateTray();
    }

    // ==========================================
    // 3. ОБНОВЛЕНИЕ ПОДНОСА, БЖУ И МОСТА
    // ==========================================
    function updateTray() {
        const trayTip = document.getElementById('smart-tip');

        let totalKcal = 0, totalP = 0, totalF = 0, totalC = 0;
        let totalProteinServings = 0;
        let junkCount = 0;
        let totalVeggiePortions = 0;

        selectedDishes.forEach(dish => {
            if (dish.macros) {
                totalKcal += dish.macros.kcal;
                totalP += dish.macros.p;
                totalF += dish.macros.f;
                totalC += dish.macros.c;
            }
            if (dish.servings && dish.servings.veggies) {
                totalVeggiePortions += dish.servings.veggies;
            } else if (dish.green > 0) {
                totalVeggiePortions += 0.2;
            }
            if (dish.servings && dish.servings.protein) totalProteinServings += dish.servings.protein;
            if (dish.junk) junkCount++;
        });

        // --- 3.1. РАСЧЕТ ПРОЦЕНТОВ ЗАПОЛНЕНИЯ ---
        const targetProt = 115, targetCarbs = 291, targetVegPortions = 4;
        const fillVeg = Math.min((totalVeggiePortions / targetVegPortions) * 100, 100);
        const fillProt = Math.min((totalP / targetProt) * 100, 100);
        const fillCarbs = Math.min((totalC / targetCarbs) * 100, 100);

        const trayEl = document.getElementById('tray-circle');
        if (trayEl) {
            trayEl.style.setProperty('--fill-veg', round1(fillVeg) + '%');
            trayEl.style.setProperty('--fill-protein', round1(fillProt) + '%');
            trayEl.style.setProperty('--fill-carbs', round1(fillCarbs) + '%');
        }

        // --- 3.2. ОТРИСОВКА ЭМОДЗИ ---
        const vegContainer = document.getElementById('tray-veg');
        const proteinContainer = document.getElementById('tray-protein');
        const carbsContainer = document.getElementById('tray-carbs');

        if (vegContainer && proteinContainer && carbsContainer) {
            vegContainer.innerHTML = '';
            proteinContainer.innerHTML = '';
            carbsContainer.innerHTML = '';

            let groupsInVeg = new Set();
            let groupsInProtein = new Set();
            let groupsInCarbs = new Set();

            selectedDishes.forEach(dish => {
                const groups = dish.groups || [];
                groups.forEach(g => {
                    const emoji = FOOD_GROUPS[g] || '🍽️';
                    if (g === 'veg' || g === 'fruit') groupsInVeg.add(emoji);
                    else if (g === 'protein' || g === 'dairy') groupsInProtein.add(emoji);
                    else if (g === 'grain' || g === 'sweet') groupsInCarbs.add(emoji);
                });
                if (groups.includes('sauce')) groupsInProtein.add(FOOD_GROUPS['sauce']);
            });

            groupsInVeg.forEach(emoji => vegContainer.innerHTML += `<span>${emoji}</span>`);
            groupsInProtein.forEach(emoji => proteinContainer.innerHTML += `<span>${emoji}</span>`);
            groupsInCarbs.forEach(emoji => carbsContainer.innerHTML += `<span>${emoji}</span>`);
        }

        // --- 3.3. ВИЗУАЛИЗАЦИЯ ЖИРОВ ---
        const fatsIndicator = document.getElementById('fats-indicator');
        const fatsStatusText = document.getElementById('fats-status-text');
        const fatsBarFill = document.getElementById('fats-bar-fill');

        if (fatsIndicator && selectedDishes.length > 0) {
            fatsIndicator.style.display = 'block';
            const targetFat = 75;
            const fatPercent = Math.min((totalF / targetFat) * 100, 100);

            fatsBarFill.style.width = round1(fatPercent) + '%';

            if (totalF < 40) {
                fatsStatusText.innerHTML = 'Жиров мало';
                fatsStatusText.style.color = '#607260';
                fatsBarFill.style.backgroundColor = '#9e9e9e';
            } else if (totalF >= 40 && totalF <= 85) {
                fatsStatusText.innerHTML = 'Жиры в норме';
                fatsStatusText.style.color = '#2e7d32';
                fatsBarFill.style.backgroundColor = '#4caf50';
            } else {
                fatsStatusText.innerHTML = 'Жиров много';
                fatsStatusText.style.color = '#d84315';
                fatsBarFill.style.backgroundColor = '#f44336';
            }
        } else if (fatsIndicator) {
            fatsIndicator.style.display = 'none';
        }

        // --- 3.4. РАСЧЕТ БЖУ (с округлением до 1 знака) ---
        const pR = round1(totalP);
        const fR = round1(totalF);
        const cR = round1(totalC);
        const kcalR = round1(totalKcal);

        let ratioText = "0 : 0 : 0";
        if (pR > 0) {
            ratioText = `1 : ${(fR / pR).toFixed(1)} : ${(cR / pR).toFixed(1)}`;
        } else if (fR > 0) {
            ratioText = `0 : 1 : ${(cR / fR).toFixed(1)}`;
        } else if (cR > 0) {
            ratioText = `0 : 0 : 1`;
        }

        const macrosDisplay = document.getElementById('macros-display');
        const showMacrosCheckbox = document.getElementById('show-macros');
        if (showMacrosCheckbox) showMacrosCheckbox.onchange = updateTray;

        if (showMacrosCheckbox && showMacrosCheckbox.checked && macrosDisplay) {
            macrosDisplay.style.display = 'block';
            macrosDisplay.innerHTML = `
                <div class="bju-header">
                    <span>Итого по чеку:</span>
                    <span>${kcalR} ккал</span>
                </div>
                <div class="bju-macros">
                    <span>Б: ${pR}г</span>
                    <span>Ж: ${fR}г</span>
                    <span>У: ${cR}г</span>
                </div>
                <div class="bju-ratio-box">
                    <div class="ratio-row">
                        <span>Ваше соотношение:</span>
                        <span class="ratio-value">${ratioText}</span>
                    </div>
                    <div class="ratio-row">
                        <span>Норма:</span>
                        <span class="ratio-value normal-ratio">1 : 1 : 4</span>
                    </div>
                </div>
            `;
        } else if (macrosDisplay) {
            macrosDisplay.style.display = 'none';
        }

        // === ОБНОВЛЕНИЕ КНОПКИ И СПИСКА ВЫБОРА ===

        // 1. Обновляем текст на кнопке вверху
        const openBtn = document.getElementById('open-selection-btn');
        if (openBtn) {
            openBtn.innerHTML = `📋 Что выбрали сегодня: список и рекомендации (${selectedDishes.length})`;
        }

        // 2. Формируем список блюд с кнопками удаления
        const selectionList = document.getElementById('selection-list');
        if (selectionList) {
            if (selectedDishes.length === 0) {
                selectionList.innerHTML = '<li style="color: #888; text-align: center; padding: 10px 0;">Список пока пуст. Добавьте блюда из меню.</li>';
            } else {
                selectionList.innerHTML = selectedDishes.map(dish => `
                    <li class="selection-item">
                        <span>${dish.name}</span>
                        <button class="remove-item-btn" data-id="${dish.id}" title="Удалить">×</button>
                    </li>
                `).join('');
            }
        }

        // 3. Добавляем обработчики на кнопки удаления
        document.querySelectorAll('.remove-item-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const idToRemove = btn.dataset.id;

                // Удаляем из массива
                const index = selectedDishes.findIndex(d => d.id === idToRemove);
                if (index !== -1) {
                    selectedDishes.splice(index, 1);
                }

                // Убираем подсветку с кнопки в меню
                const menuBtn = document.querySelector(`.menu-btn[data-id="${idToRemove}"]`);
                if (menuBtn) menuBtn.classList.remove('active');

                // Перерисовываем всё
                updateTray();
            });
        });

        // 4. Формируем рекомендации в 2 столбца: Анализ → Добавьте позже
        const adviceList = document.getElementById('bridge-advice-list');
        let adviceRows = [];

        const missingProt = Math.max(0, 115 - totalP);
        const missingCarbs = Math.max(0, 291 - totalC);

        if (missingProt > 20) {
            adviceRows.push(['Белка мало', 'Рыба, яйца, творог, бобовые']);
        } else if (totalProteinServings > 0 && junkCount === 0) {
            adviceRows.push(['Белок однообразный', 'Бобовые или рыба']);
        }

        if (missingCarbs > 50) {
            adviceRows.push(['Углеводов мало', 'Гречка, овсянка, хлеб']);
        } else if (totalC > 200) {
            adviceRows.push(['Углеводов много', 'Овощи вместо гарнира']);
        }

        if (totalF < 40) {
            adviceRows.push(['Жиров мало', 'Растительное масло, авокадо']);
        } else {
            adviceRows.push(['Жиров достаточно', 'Избегайте жирной пищи']);
        }

        if (junkCount >= 1) {
            adviceRows.push(['Сладкий десерт / напиток', 'Вода или чай без сахара']);
        }

        if (selectedDishes.some(d => d.groups && d.groups.includes('sauce'))) {
            adviceRows.push(['Много соуса', 'Свежие овощи и зелень']);
        }

        adviceRows.push(['Всегда', 'Овощной салат и фрукты']);

        const adviceHtml = adviceRows.map(([cond, act]) => `
            <div class="advice-row">
                <span class="advice-condition">${cond}</span>
                <span class="advice-arrow">→</span>
                <span class="advice-action">${act}</span>
            </div>
        `).join('');

        if (adviceList) adviceList.innerHTML = adviceHtml;

        const greenScore = Math.round(totalVeggiePortions * 20);
        if (isPro) saveToHistory(selectedDishes, greenScore);
    }

    // ==========================================
    // 4. ЛОГИКА PRO
    // ==========================================
    window.App = window.App || {};
    App.buyPro = function () {
        if (confirm("Это демо-версия оплаты. Активировать PRO?")) {
            localStorage.setItem('app_isPro', 'true');
            updateProUI(true);
            alert("✅ PRO активирован!");
        }
    };

    function updateProUI(proStatus) {
        isPro = proStatus;
        const lock = document.getElementById('pro-lock');
        const content = document.getElementById('pro-content');
        if (isPro) {
            lock.style.display = 'none';
            content.style.display = 'block';
            renderHistory();
        } else {
            lock.style.display = 'block';
            content.style.display = 'none';
        }
    }

    function saveToHistory(dishes, greenScore) {
        const today = new Date().toISOString().split('T')[0];
        let history = JSON.parse(localStorage.getItem('app_week_history') || '{}');
        history[today] = { dishes: dishes.map(d => d.name), green: greenScore };
        localStorage.setItem('app_week_history', JSON.stringify(history));
        renderHistory();
    }

    function renderHistory() {
        const history = JSON.parse(localStorage.getItem('app_week_history') || '{}');
        const tracker = document.getElementById('week-tracker');
        const advice = document.getElementById('home-advice');
        if (!tracker || !advice) return;

        let daysCount = Object.keys(history).length;
        let totalGreen = 0;

        tracker.innerHTML = `<h4>Вы посетили ресторан ${daysCount} раз(а) за неделю.</h4>`;

        for (let date in history) {
            totalGreen += (history[date].green || 0);
            tracker.innerHTML += `<div class="day-record">📅 ${date}: ${history[date].green > 20 ? '🟢' : '🔴'} (Блюд: ${history[date].dishes.length})</div>`;
        }

        if (daysCount > 0) {
            const avgGreen = Math.round(totalGreen / daysCount);
            if (avgGreen < 20) {
                advice.innerHTML = `<b>💡 Совет:</b> В среднем за визит вы не добираете овощи. В следующий раз обязательно берите морковные палочки.`;
            } else {
                advice.innerHTML = `<b>💡 Совет:</b> Вы отлично балансируете фастфуд!`;
            }
        }
    }

    // ==========================================
    // 5. МОДАЛЬНОЕ ОКНО ДЕТАЛЕЙ
    // ==========================================
    function openDishModal(dishId, dishName) {
        const details = window.App && App.MENU_DETAILS ? App.MENU_DETAILS[dishId] : null;
        const modal = document.getElementById('dish-modal');

        if (!modal) return;

        // Заполняем данные
        document.getElementById('modal-dish-name').textContent = dishName;

        const meta = document.getElementById('modal-dish-meta');
        const cleanSection = document.getElementById('modal-clean-label-section');
        const compSection = document.getElementById('modal-composition-section');
        const allergSection = document.getElementById('modal-allergens-section');
        const additSection = document.getElementById('modal-additives-section');

        if (details) {
            // 1. Вес и Чистота
            let cleanLabelText = 'Натуральный состав';
            let cleanColor = 'drop-green';
            if (details.clean_label === 'yellow') { cleanLabelText = 'Стандартные добавки'; cleanColor = 'drop-yellow'; }
            if (details.clean_label === 'grey') { cleanLabelText = 'Есть синтетические компоненты'; cleanColor = 'drop-grey'; }

            meta.innerHTML = `<b>Вес:</b> ${details.weight || '—'} г`;
            document.getElementById('modal-clean-label').innerHTML = `
                <div class="clean-label-badge">
                    <span class="clean-label-drop ${cleanColor}"></span>
                    ${cleanLabelText}
                </div>
            `;

            // 2. Ингредиенты
            compSection.style.display = 'block';
            document.getElementById('modal-dish-composition').textContent = details.composition || 'Состав не указан.';

            // 3. Аллергены
            if (details.allergens && details.allergens.length > 0) {
                allergSection.style.display = 'block';
                document.getElementById('modal-dish-allergens').innerHTML = details.allergens.map(a => `<span class="tag-allergen">${a}</span>`).join('');
            } else {
                allergSection.style.display = 'none';
            }

            // 4. Добавки (Е-шки)
            if (details.additives && details.additives.length > 0) {
                additSection.style.display = 'block';
                document.getElementById('modal-dish-additives').innerHTML = details.additives.map(a => `<span class="tag-additive">${a}</span>`).join('');
            } else {
                additSection.style.display = 'none';
            }

        } else {
            // Если данных нет
            meta.innerHTML = '';
            cleanSection.style.display = 'none';
            compSection.style.display = 'block';
            document.getElementById('modal-dish-composition').textContent = 'Подробная информация о составе для этого блюда пока не добавлена.';
            allergSection.style.display = 'none';
            additSection.style.display = 'none';
        }

        // Показываем окно
        modal.style.display = 'flex';

        // Обработчик закрытия
        const closeBtn = document.getElementById('close-dish-modal');
        closeBtn.onclick = () => modal.style.display = 'none';

        // Закрытие по клику на фон
        modal.onclick = (e) => {
            if (e.target === modal) modal.style.display = 'none';
        };
    }

    // ==========================================
    // УПРАВЛЕНИЕ МОДАЛЬНЫМ ОКНОМ ВЫБОРА
    // ==========================================
    const openSelectionBtn = document.getElementById('open-selection-btn');
    const selectionModal = document.getElementById('selection-modal');
    const closeSelectionBtn = document.getElementById('close-selection-modal');

    if (openSelectionBtn && selectionModal) {
        openSelectionBtn.addEventListener('click', () => {
            selectionModal.style.display = 'flex';
        });
    }

    if (closeSelectionBtn && selectionModal) {
        closeSelectionBtn.addEventListener('click', () => {
            selectionModal.style.display = 'none';
        });
    }

    if (selectionModal) {
        selectionModal.addEventListener('click', (e) => {
            if (e.target === selectionModal) selectionModal.style.display = 'none';
        });
    }

    // ==========================================
    // СОХРАНЕНИЕ ВЫБОРА
    // ==========================================
    const saveProfileBtn = document.getElementById('save-profile-btn');
    const toastEl = document.getElementById('toast-message');

    function showToast(message) {
        if (!toastEl) return;
        toastEl.innerText = message;
        toastEl.classList.add('show');
        setTimeout(() => toastEl.classList.remove('show'), 3000);
    }

    if (saveProfileBtn) {
        saveProfileBtn.addEventListener('click', () => {
            if (selectedDishes.length === 0) {
                showToast('Сначала выберите блюда!');
                return;
            }

            const ids = selectedDishes.map(d => d.id);
            const saveCount = registerSelectionSave(ids);
            renderFrequentOrders();

            const dataToSave = {
                dishes: ids
            };

            const jsonStr = JSON.stringify(dataToSave);
            const encoded = btoa(unescape(encodeURIComponent(jsonStr)));

            const baseUrl = window.location.href.split('#')[0];
            const link = baseUrl + '#profile=' + encoded;

            navigator.clipboard.writeText(link).then(() => {
                if (saveCount > 3) {
                    showToast(`Выбор сохранён (${saveCount} раз) — добавлен в «Частые заказы». Ссылка скопирована.`);
                } else {
                    showToast('Выбор сохранён! Ссылка скопирована.');
                }
            }).catch(err => {
                prompt('Скопируйте ссылку для сохранения выбора вручную:', link);
            });
        });
    }
});