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

    // ==========================================
    // 1. ОТРИСОВКА МЕНЮ
    // ==========================================
    // Отрисовка меню
    // Отрисовка меню
    vkusnoMenu.forEach(dish => {
        const btn = document.createElement('button');
        btn.className = 'menu-btn';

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
            trayEl.style.setProperty('--fill-veg', fillVeg + '%');
            trayEl.style.setProperty('--fill-protein', fillProt + '%');
            trayEl.style.setProperty('--fill-carbs', fillCarbs + '%');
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

            fatsBarFill.style.width = fatPercent + '%';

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

        // --- 3.4. РАСЧЕТ БЖУ ---
        let ratioText = "0 : 0 : 0";
        if (totalP > 0) {
            ratioText = `1 : ${(totalF / totalP).toFixed(1)} : ${(totalC / totalP).toFixed(1)}`;
        } else if (totalF > 0) {
            ratioText = `0 : 1 : ${(totalC / totalF).toFixed(1)}`;
        } else if (totalC > 0) {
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
                    <span>${totalKcal} ккал</span>
                </div>
                <div class="bju-macros">
                    <span>Б: ${totalP}г</span>
                    <span>Ж: ${totalF}г</span>
                    <span>У: ${totalC}г</span>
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

        // --- 3.5. ЧЕСТНАЯ ОЦЕНКА И МОСТ ---
        const bridgeSection = document.getElementById('bridge-section');

        if (selectedDishes.length === 0) {
            trayTip.innerHTML = 'Выберите блюда, чтобы получить совет по балансу.';
            trayTip.className = 'smart-tip';
            if (bridgeSection) bridgeSection.style.display = 'none';
            return;
        }

        trayTip.style.display = 'none';
        if (bridgeSection) bridgeSection.style.display = 'block';

        const orderList = document.getElementById('bridge-order-list');
        if (orderList) {
            orderList.innerHTML = selectedDishes.map(d => `<li>${d.name}</li>`).join('');
        }

        const missingProt = Math.max(0, 115 - totalP);
        const missingCarbs = Math.max(0, 291 - totalC);

        const adviceList = document.getElementById('bridge-advice-list');
        let adviceHtml = '';

        if (missingProt > 20) {
            adviceHtml += `<div class="advice-row"><span class="advice-condition">Белка мало или нет:</span><span class="advice-action">🥩 Рыба, яйца, творог, бобовые</span></div>`;
        } else if (totalProteinServings > 0 && junkCount === 0) {
            adviceHtml += `<div class="advice-row"><span class="advice-condition">Белок есть, но однообразный:</span><span class="advice-action">🫘 Добавьте бобовые или рыбу</span></div>`;
        }

        if (missingCarbs > 50) {
            adviceHtml += `<div class="advice-row"><span class="advice-condition">Углеводов мало:</span><span class="advice-action">🌾 Гречка, овсянка, хлеб</span></div>`;
        } else if (totalCarbs > 200) {
            adviceHtml += `<div class="advice-row"><span class="advice-condition">Углеводов много:</span><span class="advice-action">🥦 Овощи вместо гарнира</span></div>`;
        }

        if (totalF < 40) {
            adviceHtml += `<div class="advice-row"><span class="advice-condition">Жиров мало:</span><span class="advice-action">🧈 Растительное масло, авокадо</span></div>`;
        } else {
            adviceHtml += `<div class="advice-row"><span class="advice-condition">Жиров достаточно:</span><span class="advice-action">🚫 Избегайте жирной пищи</span></div>`;
        }

        if (junkCount >= 1) {
            adviceHtml += `<div class="advice-row"><span class="advice-condition">Был сладкий десерт/напиток:</span><span class="advice-action">💧 Вода или чай без сахара</span></div>`;
        }
        if (selectedDishes.some(d => d.groups && d.groups.includes('sauce'))) {
            adviceHtml += `<div class="advice-row"><span class="advice-condition">Много соуса и солёного:</span><span class="advice-action">🥒 Свежие овощи и зелень</span></div>`;
        }

        adviceHtml += `<div class="advice-row"><span class="advice-condition">Всегда:</span><span class="advice-action">🥗 Овощной салат и фрукты</span></div>`;

        if (adviceList) adviceList.innerHTML = adviceHtml;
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

        let daysCount = Object.keys(history).length;
        let totalGreen = 0;

        tracker.innerHTML = `<h4>Вы посетили ресторан ${daysCount} раз(а) за неделю.</h4>`;

        for (let date in history) {
            totalGreen += history[date].green;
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
});