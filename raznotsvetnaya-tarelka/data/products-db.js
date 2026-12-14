/* ============================================================================
   ГЛОБАЛЬНАЯ БАЗА ДАННЫХ ПРОЕКТА (150+ чистых продуктов)
   ========================================================================== */
window.App = window.App || {};

App.DB = {
    // 1. СПРАВОЧНИК ПРОДУКТОВ
    Products: {
        // --- ОВОЩИ И ЗЕЛЕНЬ (Овощи) ---
        'veg_spinach': { name: 'Шпинат', category: 'vegetables', group: 'Овощи и зелень', color: 'green' },
        'veg_broccoli': { name: 'Брокколи', category: 'vegetables', group: 'Овощи и зелень', color: 'green' },
        'veg_cucumber': { name: 'Огурец', category: 'vegetables', group: 'Овощи и зелень', color: 'green' },
        'veg_zucchini': { name: 'Кабачок', category: 'vegetables', group: 'Овощи и зелень', color: 'green' },
        'veg_cabbage': { name: 'Капуста белокочанная', category: 'vegetables', group: 'Овощи и зелень', color: 'green' },
        'veg_avocado': { name: 'Авокадо', category: 'vegetables', group: 'Овощи и зелень', color: 'green' },
        'veg_celery': { name: 'Сельдерей', category: 'vegetables', group: 'Овощи и зелень', color: 'green' },
        'veg_asparagus': { name: 'Спаржа', category: 'vegetables', group: 'Овощи и зелень', color: 'green' },
        'veg_lettuce': { name: 'Салат листовой', category: 'vegetables', group: 'Овощи и зелень', color: 'green' },
        'veg_peas': { name: 'Горошек зелёный', category: 'vegetables', group: 'Овощи и зелень', color: 'green' },
        'veg_beans': { name: 'Стручковая фасоль', category: 'vegetables', group: 'Овощи и зелень', color: 'green' },
        'veg_artichoke': { name: 'Артишок', category: 'vegetables', group: 'Овощи и зелень', color: 'green' },
        'veg_tomato': { name: 'Томат', category: 'vegetables', group: 'Овощи и зелень', color: 'red' },
        'veg_pepper_red': { name: 'Перец болгарский красный', category: 'vegetables', group: 'Овощи и зелень', color: 'red' },
        'veg_radish': { name: 'Редис', category: 'vegetables', group: 'Овощи и зелень', color: 'red' },
        'veg_chili': { name: 'Перец чили', category: 'vegetables', group: 'Овощи и зелень', color: 'red' },
        'veg_carrot': { name: 'Морковь', category: 'vegetables', group: 'Овощи и зелень', color: 'orange' },
        'veg_pumpkin': { name: 'Тыква', category: 'vegetables', group: 'Овощи и зелень', color: 'orange' },
        'veg_sweet_potato': { name: 'Батат', category: 'vegetables', group: 'Овощи и зелень', color: 'orange' },
        'veg_pepper_yellow': { name: 'Перец болгарский жёлтый', category: 'vegetables', group: 'Овощи и зелень', color: 'yellow' },
        'veg_corn': { name: 'Кукуруза', category: 'vegetables', group: 'Овощи и зелень', color: 'yellow' },
        'veg_beet': { name: 'Свёкла', category: 'vegetables', group: 'Овощи и зелень', color: 'purple' },
        'veg_eggplant': { name: 'Баклажан', category: 'vegetables', group: 'Овощи и зелень', color: 'purple' },
        'veg_cabbage_red': { name: 'Капуста краснокочанная', category: 'vegetables', group: 'Овощи и зелень', color: 'purple' },
        'veg_onion': { name: 'Лук репчатый', category: 'vegetables', group: 'Овощи и зелень', color: 'white' },
        'veg_garlic': { name: 'Чеснок', category: 'vegetables', group: 'Овощи и зелень', color: 'white' },
        'veg_cauliflower': { name: 'Цветная капуста', category: 'vegetables', group: 'Овощи и зелень', color: 'white' },
        'veg_turnip': { name: 'Репа', category: 'vegetables', group: 'Овощи и зелень', color: 'white' },
        'veg_mushroom': { name: 'Шампиньоны', category: 'vegetables', group: 'Овощи и зелень', color: 'brown' },
        'veg_oyster_mush': { name: 'Вешенки', category: 'vegetables', group: 'Овощи и зелень', color: 'brown' },

        // --- ФРУКТЫ И ЯГОДЫ ---
        'fruit_apple': { name: 'Яблоко', category: 'vegetables', group: 'Фрукты', color: 'red' },
        'fruit_strawberry': { name: 'Земляника', category: 'vegetables', group: 'Фрукты', color: 'red' },
        'fruit_cherry': { name: 'Вишня', category: 'vegetables', group: 'Фрукты', color: 'red' },
        'fruit_watermelon': { name: 'Арбуз', category: 'vegetables', group: 'Фрукты', color: 'red' },
        'fruit_pomegranate': { name: 'Гранат', category: 'vegetables', group: 'Фрукты', color: 'red' },
        'fruit_raspberry': { name: 'Малина', category: 'vegetables', group: 'Фрукты', color: 'red' },
        'fruit_orange': { name: 'Апельсин', category: 'vegetables', group: 'Фрукты', color: 'orange' },
        'fruit_mandarin': { name: 'Мандарин', category: 'vegetables', group: 'Фрукты', color: 'orange' },
        'fruit_apricot': { name: 'Абрикос', category: 'vegetables', group: 'Фрукты', color: 'orange' },
        'fruit_peach': { name: 'Персик', category: 'vegetables', group: 'Фрукты', color: 'orange' },
        'fruit_persimmon': { name: 'Хурма', category: 'vegetables', group: 'Фрукты', color: 'orange' },
        'fruit_banana': { name: 'Банан', category: 'vegetables', group: 'Фрукты', color: 'yellow' },
        'fruit_lemon': { name: 'Лимон', category: 'vegetables', group: 'Фрукты', color: 'yellow' },
        'fruit_pineapple': { name: 'Ананас', category: 'vegetables', group: 'Фрукты', color: 'yellow' },
        'fruit_kiwi': { name: 'Киви', category: 'vegetables', group: 'Фрукты', color: 'green' },
        'fruit_pear': { name: 'Груша', category: 'vegetables', group: 'Фрукты', color: 'green' },
        'fruit_lime': { name: 'Лайм', category: 'vegetables', group: 'Фрукты', color: 'green' },
        'fruit_grape': { name: 'Виноград тёмный', category: 'vegetables', group: 'Фрукты', color: 'purple' },
        'fruit_blueberry': { name: 'Голубика', category: 'vegetables', group: 'Фрукты', color: 'purple' },
        'fruit_plum': { name: 'Слива', category: 'vegetables', group: 'Фрукты', color: 'purple' },
        'fruit_blackberry': { name: 'Ежевика', category: 'vegetables', group: 'Фрукты', color: 'purple' },
        'fruit_currant': { name: 'Смородина чёрная', category: 'vegetables', group: 'Фрукты', color: 'purple' },

        // --- ПРОРОСТКИ И МИКРОЗЕЛЕНЬ ---
        'sprout_sunflower': { name: 'Подсолнечник (проростки)', category: 'vegetables', group: 'Проростки и микрозелень', color: 'yellow' },
        'sprout_flax': { name: 'Льняное семя', category: 'vegetables', group: 'Проростки и микрозелень', color: 'brown' },
        'sprout_pumpkin': { name: 'Тыквенные семечки', category: 'vegetables', group: 'Проростки и микрозелень', color: 'green' },
        'sprout_alfalfa': { name: 'Люцерна (проростки)', category: 'vegetables', group: 'Проростки и микрозелень', color: 'green' },
        'sprout_broccoli': { name: 'Брокколи (проростки)', category: 'vegetables', group: 'Проростки и микрозелень', color: 'green' },

        // --- БЕЛКИ ---
        'prot_egg': { name: 'Яйцо куриное', category: 'protein', group: 'Яйца', color: 'white' },
        'prot_chicken': { name: 'Курица (грудка)', category: 'protein', group: 'Птица', color: 'white' },
        'prot_turkey': { name: 'Индейка (филе)', category: 'protein', group: 'Птица', color: 'white' },
        'prot_beef': { name: 'Говядина (нежирная)', category: 'protein', group: 'Красное мясо', color: 'red' },
        'prot_lamb': { name: 'Баранина', category: 'protein', group: 'Красное мясо', color: 'red' },
        'prot_salmon': { name: 'Лосось', category: 'protein', group: 'Рыба и морепродукты', color: 'red' },
        'prot_tuna': { name: 'Тунец', category: 'protein', group: 'Рыба и морепродукты', color: 'red' },
        'prot_cod': { name: 'Треска (белая рыба)', category: 'protein', group: 'Рыба и морепродукты', color: 'white' },
        'prot_shrimp': { name: 'Креветки', category: 'protein', group: 'Рыба и морепродукты', color: 'orange' },
        'prot_tofu': { name: 'Тофу', category: 'protein', group: 'Бобовые и орехи', color: 'white' },
        'prot_lentils': { name: 'Чечевица', category: 'protein', group: 'Бобовые и орехи', color: 'brown' },
        'prot_chickpeas': { name: 'Нут', category: 'protein', group: 'Бобовые и орехи', color: 'yellow' },
        'prot_beans': { name: 'Фасоль красная', category: 'protein', group: 'Бобовые и орехи', color: 'red' },
        'prot_walnut': { name: 'Грецкий орех', category: 'protein', group: 'Бобовые и орехи', color: 'brown' },
        'prot_almond': { name: 'Миндаль', category: 'protein', group: 'Бобовые и орехи', color: 'brown' },
        'prot_cashew': { name: 'Кешью', category: 'protein', group: 'Бобовые и орехи', color: 'brown' },
        'prot_yogurt': { name: 'Йогурт натуральный', category: 'protein', group: 'Молочные продукты', color: 'white' },
        'prot_cheese': { name: 'Сыр твёрдый', category: 'protein', group: 'Молочные продукты', color: 'yellow' },
        'prot_cottage': { name: 'Творог 5%', category: 'protein', group: 'Молочные продукты', color: 'white' },

        // --- УГЛЕВОДЫ ---
        'carb_buckwheat': { name: 'Гречка', category: 'carbs', group: 'Крупы', color: 'brown' },
        'carb_rice_brown': { name: 'Рис бурый', category: 'carbs', group: 'Крупы', color: 'brown' },
        'carb_rice_wild': { name: 'Рис дикий', category: 'carbs', group: 'Крупы', color: 'purple' },
        'carb_oatmeal': { name: 'Овсянка', category: 'carbs', group: 'Крупы', color: 'brown' },
        'carb_quinoa': { name: 'Киноа', category: 'carbs', group: 'Крупы', color: 'yellow' },
        'carb_bulgur': { name: 'Булгур', category: 'carbs', group: 'Крупы', color: 'yellow' },
        'carb_bread': { name: 'Хлеб цельнозерновой', category: 'carbs', group: 'Хлеб', color: 'brown' },
        'carb_bread_rye': { name: 'Хлеб ржаной', category: 'carbs', group: 'Хлеб', color: 'brown' },
        'carb_potato': { name: 'Картофель', category: 'carbs', group: 'Крахмалистые корнеплоды', color: 'yellow' },
        'carb_pasta': { name: 'Макароны из твёрдых сортов', category: 'carbs', group: 'Переработанные продукты', color: 'yellow' },

        // --- ЖИРЫ ---
        'fat_olive': { name: 'Оливковое масло', category: 'fats', group: 'Полезные жиры', color: 'green' },
        'fat_flaxseed': { name: 'Льняное масло', category: 'fats', group: 'Полезные жиры', color: 'yellow' },
        'fat_butter': { name: 'Сливочное масло 82%', category: 'fats', group: 'Полезные жиры', color: 'yellow' },
        'fat_ghee': { name: 'Топлёное масло (гхи)', category: 'fats', group: 'Полезные жиры', color: 'yellow' },
        'fat_coconut': { name: 'Кокосовое масло', category: 'fats', group: 'Полезные жиры', color: 'white' },
        'fat_fish': { name: 'Рыбий жир', category: 'fats', group: 'Полезные жиры', color: 'orange' },

        // --- ВОДА ---
        'water_plain': { name: 'Вода питьевая', category: 'water', group: 'Вода и напитки', color: 'white' },
        'water_coffee': { name: 'Кофе', category: 'water', group: 'Вода и напитки', color: 'brown' },
        'water_cocoa': { name: 'Цикорий', category: 'water', group: 'Вода и напитки', color: 'brown' },
        'water_green_tea': { name: 'Зелёный чай', category: 'water', group: 'Вода и напитки', color: 'green' },
        'water_black_tea': { name: 'Чёрный чай', category: 'water', group: 'Вода и напитки', color: 'brown' },
        'water_matcha': { name: 'Матча', category: 'water', group: 'Вода и напитки', color: 'green' },
        'water_karkade': { name: 'Чай каркаде', category: 'water', group: 'Вода и напитки', color: 'red' },

        // --- СЛАДКОЕ И ВРЕДНОЕ ---
        'sweet_honey': { name: 'Мёд', category: 'sweets', group: 'Сладкое', color: 'yellow' },
        'sweet_chocolate': { name: 'Шоколад тёмный 70%', category: 'sweets', group: 'Сладкое', color: 'brown' },
        'sweet_dates': { name: 'Финики', category: 'sweets', group: 'Сладкое', color: 'brown' },
        'harm_soda': { name: 'Газировка сладкая', category: 'harmful', group: 'Нежелательно', color: 'red' },
        'harm_chips': { name: 'Чипсы', category: 'harmful', group: 'Нежелательно', color: 'yellow' },
        'harm_fastfood': { name: 'Фастфуд', category: 'harmful', group: 'Нежелательно', color: 'orange' },
        'harm_sausage': { name: 'Колбаса варёная', category: 'harmful', group: 'Нежелательно', color: 'red' }
    },

    // 2. МАГАЗИНЫ И АССОРТИМЕНТ
    Stores: {
        'store_pyaterochka': {
            name: 'Пятёрочка',
            assortment: [
                { productId: 'fat_olive', price: 450 },
                { productId: 'fat_butter', price: 180 },
                { productId: 'water_plain', price: 30 },
                { productId: 'water_coffee', price: 250 },
                { productId: 'prot_egg', price: 120 },
                { productId: 'veg_tomato', price: 90 }
            ]
        }
    },

    // 3. ТОЧКИ ПИТАНИЯ (Фундамент для "Вкусно и точка")
    Places: {
        'vkusno': {
            name: 'Вкусно — и точка',
            menu: [
                // --- БУРГЕРЫ ---
                { id: 'v_cheeseburger', name: 'Чизбургер', category: 'burger', groups: ['protein', 'grain', 'dairy', 'sauce'], green: 2, protein: true, junk: false, dye: false, macros: { kcal: 291, p: 14, f: 11, c: 33 }, servings: { protein: 1, carbs: 1 } },
                { id: 'v_double_cheeseburger', name: 'Двойной Чизбургер', category: 'burger', groups: ['protein', 'grain', 'dairy', 'sauce'], green: 2, protein: true, junk: false, dye: false, macros: { kcal: 416, p: 24, f: 21, c: 34 }, servings: { protein: 2, carbs: 1 } },
                { id: 'v_hamburger', name: 'Гамбургер', category: 'burger', groups: ['protein', 'grain', 'sauce'], green: 2, protein: true, junk: false, dye: false, macros: { kcal: 252, p: 12, f: 8.2, c: 33 }, servings: { protein: 1, carbs: 1 } },
                { id: 'v_fish_burger', name: 'Фиш Бургер', category: 'burger', groups: ['protein', 'grain', 'dairy', 'sauce'], green: 0, protein: true, junk: false, dye: false, macros: { kcal: 327, p: 13, f: 13, c: 40 }, servings: { protein: 1, carbs: 1.5 } },
                { id: 'v_double_fish', name: 'Двойной Фиш Бургер', category: 'burger', groups: ['protein', 'grain', 'dairy', 'sauce'], green: 0, protein: true, junk: false, dye: false, macros: { kcal: 464, p: 22, f: 20, c: 50 }, servings: { protein: 2, carbs: 2 } },
                { id: 'v_chickenburger', name: 'Чикенбургер', category: 'burger', groups: ['protein', 'grain', 'veg', 'sauce'], green: 5, protein: true, junk: false, dye: false, macros: { kcal: 331, p: 10, f: 14, c: 40 }, servings: { protein: 1, carbs: 1.5 } },
                { id: 'v_grand', name: 'Гранд', category: 'burger', groups: ['protein', 'grain', 'dairy', 'sauce'], green: 2, protein: true, junk: false, dye: false, macros: { kcal: 478, p: 30, f: 22, c: 38 }, servings: { protein: 2, carbs: 1.5 } },
                { id: 'v_double_grand', name: 'Двойной Гранд', category: 'burger', groups: ['protein', 'grain', 'dairy', 'sauce'], green: 2, protein: true, junk: false, dye: false, macros: { kcal: 671, p: 48, f: 35, c: 40 }, servings: { protein: 3, carbs: 1.5 } },
                { id: 'v_grand_deluxe', name: 'Гранд Де Люкс', category: 'burger', groups: ['protein', 'grain', 'dairy', 'veg', 'sauce'], green: 8, protein: true, junk: false, dye: false, macros: { kcal: 546, p: 30, f: 28, c: 43 }, servings: { protein: 2, carbs: 1.5, veggies: 0.5 } },
                { id: 'v_chicken_premier', name: 'Чикен Премьер', category: 'burger', groups: ['protein', 'grain', 'dairy', 'veg', 'sauce'], green: 8, protein: true, junk: false, dye: false, macros: { kcal: 476, p: 22, f: 20, c: 52 }, servings: { protein: 1.5, carbs: 2, veggies: 0.5 } },
                { id: 'v_big_special', name: 'Биг Спешиал', category: 'burger', groups: ['protein', 'grain', 'dairy', 'veg', 'sauce'], green: 8, protein: true, junk: false, dye: false, macros: { kcal: 756, p: 41, f: 42, c: 52 }, servings: { protein: 2.5, carbs: 2, veggies: 0.5 } },
                { id: 'v_double_big_special', name: 'Двойной Биг Спешиал', category: 'burger', groups: ['protein', 'grain', 'dairy', 'veg', 'sauce'], green: 8, protein: true, junk: false, dye: false, macros: { kcal: 1042, p: 67, f: 63, c: 52 }, servings: { protein: 4, carbs: 2, veggies: 0.5 } },
                { id: 'v_big_special_jr', name: 'Биг Спешиал Джуниор', category: 'burger', groups: ['protein', 'grain', 'dairy', 'veg', 'sauce'], green: 5, protein: true, junk: false, dye: false, macros: { kcal: 545, p: 30, f: 30, c: 38 }, servings: { protein: 2, carbs: 1.5 } },
                { id: 'v_chicken_hit', name: 'Чикен Хит', category: 'burger', groups: ['protein', 'grain', 'veg', 'sauce'], green: 5, protein: true, junk: false, dye: false, macros: { kcal: 445, p: 19, f: 19, c: 50 }, servings: { protein: 1.5, carbs: 2 } },
                { id: 'v_big_hit', name: 'Биг Хит', category: 'burger', groups: ['protein', 'grain', 'veg', 'sauce'], green: 5, protein: true, junk: false, dye: false, macros: { kcal: 503, p: 25, f: 25, c: 45 }, servings: { protein: 2, carbs: 1.5 } },
                { id: 'v_double_big_hit', name: 'Двойной Биг Хит', category: 'burger', groups: ['protein', 'grain', 'veg', 'sauce'], green: 5, protein: true, junk: false, dye: false, macros: { kcal: 676, p: 40, f: 37, c: 46 }, servings: { protein: 3, carbs: 1.5 } },
                { id: 'v_big_chicken', name: 'Биг Чикен Бургер', category: 'burger', groups: ['protein', 'grain', 'dairy', 'veg', 'sauce'], green: 8, protein: true, junk: false, dye: false, macros: { kcal: 678, p: 37, f: 32, c: 58 }, servings: { protein: 2.5, carbs: 2, veggies: 0.5 } },
                { id: 'v_big_chicken_sesame', name: 'Биг Чикен Бургер Кунжутный', category: 'burger', groups: ['protein', 'grain', 'dairy', 'veg', 'sauce'], green: 8, protein: true, junk: false, dye: false, macros: { kcal: 735, p: 39, f: 37, c: 59 }, servings: { protein: 2.5, carbs: 2, veggies: 0.5 } },
                { id: 'v_triple_cheese', name: 'Тройной Чизбургер Три Сыра', category: 'burger', groups: ['protein', 'grain', 'dairy', 'sauce'], green: 2, protein: true, junk: false, dye: false, macros: { kcal: 538, p: 34, f: 29, c: 34 }, servings: { protein: 3, carbs: 1 } },
                { id: 'v_big_special_3_cheese', name: 'Биг Спешиал Три Сыра', category: 'burger', groups: ['protein', 'grain', 'dairy', 'veg', 'sauce'], green: 8, protein: true, junk: false, dye: false, macros: { kcal: 779, p: 46, f: 43, c: 51 }, servings: { protein: 3, carbs: 2, veggies: 0.5 } },
                { id: 'v_molang_beef', name: 'Моланг Бургер', category: 'burger', groups: ['protein', 'grain', 'dairy', 'veg', 'sauce'], green: 5, protein: true, junk: false, dye: false, macros: { kcal: 555, p: 30, f: 32, c: 36 }, servings: { protein: 2, carbs: 1.5, veggies: 0.5 } },
                { id: 'v_molang_chicken', name: 'Моланг Бургер с курицей', category: 'burger', groups: ['protein', 'grain', 'dairy', 'veg', 'sauce'], green: 5, protein: true, junk: false, dye: false, macros: { kcal: 512, p: 23, f: 25, c: 48 }, servings: { protein: 2, carbs: 1.5, veggies: 0.5 } },
                { id: 'v_big_hit_bacon', name: 'Биг Хит Бекон', category: 'burger', groups: ['protein', 'grain', 'dairy', 'veg', 'sauce'], green: 5, protein: true, junk: false, dye: false, macros: { kcal: 525, p: 26, f: 27, c: 45 }, servings: { protein: 2, carbs: 1.5 } },
                { id: 'v_chicken_breast', name: 'Куриная грудка', category: 'starter', groups: ['protein'], green: 0, protein: true, junk: false, dye: false, macros: { kcal: 210, p: 22, f: 10, c: 7 }, servings: { protein: 1 } },

                // --- РОЛЛЫ ---
                { id: 'v_caesar_roll', name: 'Цезарь Ролл', category: 'roll', groups: ['protein', 'grain', 'veg', 'sauce'], green: 8, protein: true, junk: false, dye: false, macros: { kcal: 429, p: 17, f: 22, c: 41 }, servings: { protein: 1.5, carbs: 1.5, veggies: 0.5 } },
                { id: 'v_big_special_roll', name: 'Биг Спешиал Ролл', category: 'roll', groups: ['protein', 'grain', 'dairy', 'veg', 'sauce'], green: 8, protein: true, junk: false, dye: false, macros: { kcal: 487, p: 25, f: 28, c: 33 }, servings: { protein: 2, carbs: 1.5, veggies: 0.5 } },
                { id: 'v_shrimp_roll', name: 'Шримп Ролл', category: 'roll', groups: ['protein', 'grain', 'veg', 'sauce'], green: 8, protein: true, junk: false, dye: false, macros: { kcal: 397, p: 14, f: 17, c: 46 }, servings: { protein: 1.5, carbs: 1.5, veggies: 0.5 } },
                { id: 'v_curry_roll', name: 'Чикен Карри ролл', category: 'roll', groups: ['protein', 'grain', 'veg', 'sauce'], green: 8, protein: true, junk: false, dye: false, macros: { kcal: 426, p: 18, f: 20, c: 44 }, servings: { protein: 1.5, carbs: 1.5, veggies: 0.5 } },
                { id: 'v_big_special_roll_3_cheese', name: 'Биг Спешиал ролл Три сыра', category: 'roll', groups: ['protein', 'grain', 'dairy', 'veg', 'sauce'], green: 8, protein: true, junk: false, dye: false, macros: { kcal: 548, p: 30, f: 33, c: 33 }, servings: { protein: 2, carbs: 1.5, veggies: 0.5 } },

                // --- ЗАКУСКИ (КАРТОФЕЛЬ) ---
                { id: 'v_fries_s', name: 'Картофель фри (мал.)', category: 'snack', groups: ['grain', 'fat'], green: 0, protein: false, junk: false, dye: false, macros: { kcal: 220, p: 2.6, f: 10, c: 28 }, servings: { carbs: 1 } },
                { id: 'v_fries_m', name: 'Картофель фри (сред.)', category: 'snack', groups: ['grain', 'fat'], green: 0, protein: false, junk: false, dye: false, macros: { kcal: 318, p: 3.7, f: 15, c: 40 }, servings: { carbs: 1.5 } },
                { id: 'v_fries_l', name: 'Картофель фри (бол.)', category: 'snack', groups: ['grain', 'fat'], green: 0, protein: false, junk: false, dye: false, macros: { kcal: 425, p: 5, f: 20, c: 53 }, servings: { carbs: 2 } },
                { id: 'v_fries_double', name: 'Картофель фри Двойной', category: 'snack', groups: ['grain', 'fat'], green: 0, protein: false, junk: false, dye: false, macros: { kcal: 636, p: 7.5, f: 30, c: 80 }, servings: { carbs: 3 } },
                { id: 'v_country_potato_m', name: 'Картофель по-деревенски (сред.)', category: 'snack', groups: ['grain', 'fat'], green: 0, protein: false, junk: false, dye: false, macros: { kcal: 331, p: 4.6, f: 15, c: 42 }, servings: { carbs: 1.5 } },
                { id: 'v_country_potato_l', name: 'Картофель по-деревенски (бол.)', category: 'snack', groups: ['grain', 'fat'], green: 0, protein: false, junk: false, dye: false, macros: { kcal: 441, p: 6.2, f: 20, c: 57 }, servings: { carbs: 2 } },
                { id: 'v_country_potato_double', name: 'Картофель по-деревенски Двойной', category: 'snack', groups: ['grain', 'fat'], green: 0, protein: false, junk: false, dye: false, macros: { kcal: 766, p: 9.2, f: 38, c: 97 }, servings: { carbs: 3 } },

                // --- СТАРТЕРЫ ---
                { id: 'v_nuggets_4', name: 'Наггетсы (4 шт.)', category: 'starter', groups: ['protein', 'grain'], green: 0, protein: true, junk: false, dye: false, macros: { kcal: 178, p: 11, f: 9.2, c: 12 }, servings: { protein: 1 } },
                { id: 'v_nuggets_6', name: 'Наггетсы (6 шт.)', category: 'starter', groups: ['protein', 'grain'], green: 0, protein: true, junk: false, dye: false, macros: { kcal: 264, p: 17, f: 14, c: 19 }, servings: { protein: 1.5 } },
                { id: 'v_nuggets_9', name: 'Наггетсы (9 шт.)', category: 'starter', groups: ['protein', 'grain'], green: 0, protein: true, junk: false, dye: false, macros: { kcal: 397, p: 25, f: 21, c: 28 }, servings: { protein: 2 } },
                { id: 'v_shrimps_4', name: 'Креветки (4 шт.)', category: 'starter', groups: ['protein', 'grain'], green: 0, protein: true, junk: false, dye: false, macros: { kcal: 170, p: 9.3, f: 8.5, c: 14 }, servings: { protein: 0.5 } },
                { id: 'v_shrimps_6', name: 'Креветки (6 шт.)', category: 'starter', groups: ['protein', 'grain'], green: 0, protein: true, junk: false, dye: false, macros: { kcal: 256, p: 14, f: 12, c: 21 }, servings: { protein: 1 } },
                { id: 'v_wings_3', name: 'Куриные крылышки (3 шт.)', category: 'starter', groups: ['protein', 'fat'], green: 0, protein: true, junk: false, dye: false, macros: { kcal: 280, p: 17, f: 18, c: 12 }, servings: { protein: 1.5 } },
                { id: 'v_strips_3', name: 'Куриные стрипсы (3 шт.)', category: 'starter', groups: ['protein', 'grain'], green: 0, protein: true, junk: false, dye: false, macros: { kcal: 223, p: 14, f: 10, c: 19 }, servings: { protein: 1 } },
                { id: 'v_snack_box', name: 'Снэк Бокс', category: 'starter', groups: ['protein', 'grain', 'fat'], green: 0, protein: true, junk: false, dye: false, macros: { kcal: 500, p: 20, f: 24, c: 49 }, servings: { protein: 1.5, carbs: 2 } },
                { id: 'v_mozzarella', name: 'Сырные палочки Моцарелла', category: 'starter', groups: ['dairy', 'grain', 'fat'], green: 0, protein: true, junk: false, dye: false, macros: { kcal: 258, p: 13, f: 9.2, c: 30 }, servings: { protein: 1, carbs: 1 } },
                { id: 'v_corn_dogs', name: 'Корн-доги мини', category: 'starter', groups: ['protein', 'grain', 'fat'], green: 0, protein: true, junk: false, dye: false, macros: { kcal: 215, p: 8.6, f: 12, c: 19 }, servings: { protein: 0.5, carbs: 1 } },
                { id: 'v_cheese_medallions', name: 'Сырные медальоны', category: 'starter', groups: ['dairy', 'grain', 'sweet'], green: 0, protein: false, junk: true, dye: true, macros: { kcal: 176, p: 7.4, f: 6.8, c: 21 }, servings: { carbs: 1 } },

                // --- САЛАТЫ ---
                { id: 'v_salad_veg', name: 'Салат овощной', category: 'salad', groups: ['veg'], green: 50, protein: false, junk: false, dye: false, macros: { kcal: 36, p: 1.1, f: 2.5, c: 2.3 }, servings: { veggies: 1.5 } },
                { id: 'v_salad_caesar', name: 'Салат Цезарь', category: 'salad', groups: ['veg', 'protein', 'sauce'], green: 40, protein: true, junk: false, dye: false, macros: { kcal: 189, p: 14, f: 9.5, c: 12 }, servings: { protein: 1, veggies: 1.5 } },
                { id: 'v_salad_caesar_shrimp', name: 'Салат Цезарь с креветками', category: 'salad', groups: ['veg', 'protein', 'sauce'], green: 40, protein: true, junk: false, dye: false, macros: { kcal: 177, p: 11, f: 9.1, c: 13 }, servings: { protein: 1, veggies: 1.5 } },

                // --- ЗАВТРАКИ ---
                { id: 'v_muffin_egg_cheese', name: 'Маффин с яйцом и сыром', category: 'breakfast', groups: ['protein', 'grain', 'dairy'], green: 0, protein: true, junk: false, dye: false, macros: { kcal: 285, p: 14, f: 11, c: 32 }, servings: { protein: 1, carbs: 1 } },
                { id: 'v_muffin_egg_ham', name: 'Маффин с яйцом и ветчиной', category: 'breakfast', groups: ['protein', 'grain', 'dairy'], green: 0, protein: true, junk: false, dye: false, macros: { kcal: 324, p: 21, f: 12, c: 33 }, servings: { protein: 1.5, carbs: 1 } },
                { id: 'v_muffin_egg_bacon', name: 'Маффин с яйцом и беконом', category: 'breakfast', groups: ['protein', 'grain', 'dairy'], green: 0, protein: true, junk: false, dye: false, macros: { kcal: 306, p: 15, f: 13, c: 32 }, servings: { protein: 1, carbs: 1 } },
                { id: 'v_muffin_egg_pork', name: 'Маффин с яйцом и свиной котлетой', category: 'breakfast', groups: ['protein', 'grain', 'dairy'], green: 0, protein: true, junk: false, dye: false, macros: { kcal: 417, p: 23, f: 22, c: 32 }, servings: { protein: 1.5, carbs: 1 } },
                { id: 'v_muffin_pork', name: 'Маффин со свиной котлетой', category: 'breakfast', groups: ['protein', 'grain', 'dairy'], green: 0, protein: true, junk: false, dye: false, macros: { kcal: 347, p: 17, f: 17, c: 32 }, servings: { protein: 1.5, carbs: 1 } },
                { id: 'v_fresh_muffin', name: 'Фреш Маффин', category: 'breakfast', groups: ['protein', 'grain', 'veg', 'sauce'], green: 5, protein: true, junk: false, dye: false, macros: { kcal: 368, p: 18, f: 18, c: 34 }, servings: { protein: 1.5, carbs: 1, veggies: 0.5 } },
                { id: 'v_chicken_fresh_muffin', name: 'Чикен Фреш Маффин', category: 'breakfast', groups: ['protein', 'grain', 'veg', 'sauce'], green: 5, protein: true, junk: false, dye: false, macros: { kcal: 324, p: 12, f: 11, c: 43 }, servings: { protein: 1, carbs: 1.5 } },
                { id: 'v_omeletter_bacon', name: 'Омлеттер с беконом и сыром', category: 'breakfast', groups: ['protein', 'grain', 'dairy'], green: 0, protein: true, junk: false, dye: false, macros: { kcal: 291, p: 15, f: 11, c: 32 }, servings: { protein: 1, carbs: 1 } },
                { id: 'v_fresh_roll', name: 'Фреш Ролл', category: 'breakfast', groups: ['protein', 'grain', 'veg', 'sauce'], green: 5, protein: true, junk: false, dye: false, macros: { kcal: 493, p: 21, f: 32, c: 30 }, servings: { protein: 2, carbs: 1, veggies: 0.5 } },
                { id: 'v_chicken_fresh_roll', name: 'Чикен Фреш Ролл', category: 'breakfast', groups: ['protein', 'grain', 'veg', 'sauce'], green: 5, protein: true, junk: false, dye: false, macros: { kcal: 450, p: 22, f: 28, c: 40 }, servings: { protein: 2, carbs: 1.5 } },
                { id: 'v_morning_roll', name: 'Утренний Ролл', category: 'breakfast', groups: ['protein', 'grain', 'veg', 'sauce'], green: 5, protein: true, junk: false, dye: false, macros: { kcal: 541, p: 24, f: 30, c: 44 }, servings: { protein: 2, carbs: 1.5 } },

                // --- ОМЛЕТЫ ---
                { id: 'v_omelet', name: 'Омлет', category: 'omelette', groups: ['protein', 'grain', 'dairy'], green: 0, protein: true, junk: false, dye: false, macros: { kcal: 316, p: 18, f: 13, c: 32 }, servings: { protein: 1.5, carbs: 1 } },
                { id: 'v_omelet_bacon', name: 'Омлет с беконом', category: 'omelette', groups: ['protein', 'grain', 'dairy'], green: 0, protein: true, junk: false, dye: false, macros: { kcal: 348, p: 19, f: 16, c: 32 }, servings: { protein: 1.5, carbs: 1 } },
                { id: 'v_omelet_ham', name: 'Омлет с ветчиной', category: 'omelette', groups: ['protein', 'grain', 'dairy'], green: 0, protein: true, junk: false, dye: false, macros: { kcal: 355, p: 24, f: 14, c: 32 }, servings: { protein: 2, carbs: 1 } },
                { id: 'v_omelet_cheese', name: 'Омлет с сыром', category: 'omelette', groups: ['protein', 'grain', 'dairy'], green: 0, protein: true, junk: false, dye: false, macros: { kcal: 394, p: 22, f: 19, c: 33 }, servings: { protein: 1.5, carbs: 1 } },
                { id: 'v_scrambled_eggs', name: 'Яичница', category: 'omelette', groups: ['protein', 'grain', 'dairy'], green: 0, protein: true, junk: false, dye: false, macros: { kcal: 316, p: 18, f: 13, c: 32 }, servings: { protein: 1.5, carbs: 1 } },
                { id: 'v_scrambled_eggs_bacon', name: 'Яичница с беконом', category: 'omelette', groups: ['protein', 'grain', 'dairy'], green: 0, protein: true, junk: false, dye: false, macros: { kcal: 348, p: 19, f: 16, c: 32 }, servings: { protein: 1.5, carbs: 1 } },
                { id: 'v_scrambled_eggs_ham', name: 'Яичница с ветчиной', category: 'omelette', groups: ['protein', 'grain', 'dairy'], green: 0, protein: true, junk: false, dye: false, macros: { kcal: 355, p: 24, f: 14, c: 32 }, servings: { protein: 2, carbs: 1 } },
                { id: 'v_scrambled_eggs_cheese', name: 'Яичница с сыром', category: 'omelette', groups: ['protein', 'grain', 'dairy'], green: 0, protein: true, junk: false, dye: false, macros: { kcal: 394, p: 22, f: 19, c: 33 }, servings: { protein: 1.5, carbs: 1 } },
                { id: 'v_pancakes', name: 'Блины', category: 'omelette', groups: ['grain', 'dairy'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 197, p: 7.9, f: 6.3, c: 27 }, servings: { carbs: 1.5 } },
                { id: 'v_toast_cheese', name: 'Тост с сыром', category: 'omelette', groups: ['grain', 'dairy'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 220, p: 8.2, f: 7.7, c: 30 }, servings: { carbs: 1.5 } },

                // --- ПИРОЖКИ ---
                { id: 'v_pie_raspberry', name: 'Пирожок Фондан-малина', category: 'pie', groups: ['sweet', 'grain', 'fruit'], green: 0, protein: false, junk: true, dye: true, macros: { kcal: 272, p: 3.2, f: 16, c: 40 }, servings: { carbs: 1.5 } },
                { id: 'v_pie_cherry', name: 'Пирожок с вишневой начинкой', category: 'pie', groups: ['sweet', 'grain', 'fruit'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 290, p: 2.4, f: 12, c: 43 }, servings: { carbs: 1.5 } },
                { id: 'v_pie_forest', name: 'Пирожок Лесные Ягоды-кремчиз', category: 'pie', groups: ['sweet', 'grain', 'fruit'], green: 0, protein: false, junk: true, dye: true, macros: { kcal: 271, p: 3.1, f: 14, c: 33 }, servings: { carbs: 1.5 } },

                // --- МОРОЖЕНОЕ ---
                { id: 'v_icecream_caramel', name: 'Мороженое Карамель', category: 'icecream', groups: ['dairy', 'sweet', 'fat'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 312, p: 5.2, f: 6.7, c: 58 }, servings: { carbs: 2 } },
                { id: 'v_icecream_chocolate', name: 'Мороженое Шоколад', category: 'icecream', groups: ['dairy', 'sweet', 'fat'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 308, p: 5.7, f: 9.3, c: 49 }, servings: { carbs: 1.5 } },
                { id: 'v_icecream_strawberry', name: 'Мороженое Клубника', category: 'icecream', groups: ['dairy', 'sweet', 'fat'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 256, p: 4.8, f: 4.9, c: 48 }, servings: { carbs: 1.5 } },
                { id: 'v_icecream_cone', name: 'Мороженое в вафельном рожке', category: 'icecream', groups: ['dairy', 'sweet', 'grain'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 164, p: 3.8, f: 3.6, c: 29 }, servings: { carbs: 1 } },
                { id: 'v_icecream_deluxe_chocolate', name: 'Айс Де Люкс Шоколад', category: 'icecream', groups: ['dairy', 'sweet', 'fat'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 371, p: 7.0, f: 11, c: 60 }, servings: { carbs: 2 } },
                { id: 'v_icecream_deluxe_caramel', name: 'Айс Де Люкс Карамель', category: 'icecream', groups: ['dairy', 'sweet', 'fat'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 374, p: 6.5, f: 8.6, c: 68 }, servings: { carbs: 2 } },
                { id: 'v_icecream_deluxe_strawberry', name: 'Айс Де Люкс Клубника', category: 'icecream', groups: ['dairy', 'sweet', 'fat'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 318, p: 6.1, f: 6.8, c: 58 }, servings: { carbs: 2 } },
                { id: 'v_icecream_maracuja', name: 'Мороженое Маракуйя', category: 'icecream', groups: ['dairy', 'sweet', 'fruit'], green: 0, protein: false, junk: true, dye: true, macros: { kcal: 260, p: 4.5, f: 4.8, c: 50 }, servings: { carbs: 1.5 } },
                { id: 'v_icecream_deluxe_blueberry', name: 'Айс Де Люкс Черника', category: 'icecream', groups: ['dairy', 'sweet', 'fat'], green: 0, protein: false, junk: true, dye: true, macros: { kcal: 308, p: 5.6, f: 6.6, c: 56 }, servings: { carbs: 2 } },

                // --- ГОРЯЧИЕ НАПИТКИ ---
                { id: 'v_tea_green', name: 'Чай зеленый', category: 'hot-drink', groups: ['drink'], green: 0, protein: false, junk: false, dye: false, macros: { kcal: 0, p: 0, f: 0, c: 0 }, servings: {} },
                { id: 'v_tea_black', name: 'Чай чёрный', category: 'hot-drink', groups: ['drink'], green: 0, protein: false, junk: false, dye: false, macros: { kcal: 0, p: 0, f: 0, c: 0 }, servings: {} },
                { id: 'v_tea_earl_grey', name: 'Чай черный Эрл Грей', category: 'hot-drink', groups: ['drink'], green: 0, protein: false, junk: false, dye: false, macros: { kcal: 0, p: 0, f: 0, c: 0 }, servings: {} },
                { id: 'v_espresso_double', name: 'Двойной эспрессо', category: 'hot-drink', groups: ['drink'], green: 0, protein: false, junk: false, dye: false, macros: { kcal: 2, p: 0.2, f: 0.1, c: 0.2 }, servings: {} },
                { id: 'v_americano', name: 'Американо', category: 'hot-drink', groups: ['drink'], green: 0, protein: false, junk: false, dye: false, macros: { kcal: 7, p: 0.6, f: 0.2, c: 0.6 }, servings: {} },
                { id: 'v_cappuccino', name: 'Капучино', category: 'hot-drink', groups: ['drink', 'dairy'], green: 0, protein: false, junk: false, dye: false, macros: { kcal: 71, p: 3.6, f: 3.8, c: 5.6 }, servings: {} },
                { id: 'v_latte', name: 'Латте', category: 'hot-drink', groups: ['drink', 'dairy'], green: 0, protein: false, junk: false, dye: false, macros: { kcal: 122, p: 6.2, f: 6.5, c: 9.6 }, servings: {} },
                { id: 'v_flat_white', name: 'Флэт Уайт', category: 'hot-drink', groups: ['drink', 'dairy'], green: 0, protein: false, junk: false, dye: false, macros: { kcal: 101, p: 5.2, f: 5.4, c: 8.0 }, servings: {} },
                { id: 'v_glaze_coffee', name: 'Кофе глясе', category: 'hot-drink', groups: ['drink', 'dairy', 'sweet'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 123, p: 3.6, f: 3.3, c: 20 }, servings: { carbs: 1 } },
                { id: 'v_cappuccino_popcorn', name: 'Капучино Попкорн', category: 'hot-drink', groups: ['drink', 'dairy', 'sweet'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 199, p: 6.0, f: 6.0, c: 30 }, servings: { carbs: 1 } },
                { id: 'v_latte_popcorn', name: 'Латте Попкорн', category: 'hot-drink', groups: ['drink', 'dairy', 'sweet'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 208, p: 6.5, f: 6.5, c: 31 }, servings: { carbs: 1 } },
                { id: 'v_alpine_punch', name: 'Альпийский Пунш', category: 'hot-drink', groups: ['drink', 'sweet'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 98, p: 0.1, f: 0, c: 24 }, servings: { carbs: 1 } },

                // --- ПРОХЛАДИТЕЛЬНЫЕ НАПИТКИ ---
                { id: 'v_tea_lpton_lemon', name: 'Чай Липтон лимонный', category: 'cold-drink', groups: ['drink', 'sweet'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 67, p: 0, f: 0, c: 17 }, servings: { carbs: 1 } },
                { id: 'v_tea_lpton_green', name: 'Чай Липтон зеленый', category: 'cold-drink', groups: ['drink', 'sweet'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 67, p: 0, f: 0, c: 17 }, servings: { carbs: 1 } },
                { id: 'v_cola', name: 'Добрый Кола', category: 'cold-drink', groups: ['drink', 'sweet'], green: 0, protein: false, junk: true, dye: true, macros: { kcal: 106, p: 0, f: 0, c: 27 }, servings: { carbs: 1.5 } },
                { id: 'v_cola_zero', name: 'Добрый Кола без сахара', category: 'cold-drink', groups: ['drink'], green: 0, protein: false, junk: false, dye: true, macros: { kcal: 0.75, p: 0, f: 0, c: 0.25 }, servings: {} },
                { id: 'v_orange', name: 'Добрый Апельсин', category: 'cold-drink', groups: ['drink', 'sweet'], green: 0, protein: false, junk: true, dye: true, macros: { kcal: 48, p: 0, f: 0, c: 12 }, servings: { carbs: 1 } },
                { id: 'v_lemon_lime', name: 'Добрый Лимон-Лайм', category: 'cold-drink', groups: ['drink', 'sweet'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 47.5, p: 0, f: 0, c: 12 }, servings: { carbs: 1 } },
                { id: 'v_juice_apple', name: 'Сок яблочный', category: 'cold-drink', groups: ['drink', 'fruit'], green: 10, protein: false, junk: false, dye: false, macros: { kcal: 144, p: 0, f: 0, c: 34 }, servings: { veggies: 1 } },
                { id: 'v_juice_orange', name: 'Сок апельсиновый', category: 'cold-drink', groups: ['drink', 'fruit'], green: 10, protein: false, junk: false, dye: false, macros: { kcal: 140, p: 0, f: 0, c: 26 }, servings: { veggies: 1 } },
                { id: 'v_fizz_cherry', name: 'Физз Черноголовка Вишня', category: 'cold-drink', groups: ['drink', 'sweet'], green: 0, protein: false, junk: true, dye: true, macros: { kcal: 113, p: 0, f: 0, c: 28 }, servings: { carbs: 1 } },

                // --- МОЛОЧНЫЕ КОКТЕЙЛИ ---
                { id: 'v_milkshake_strawberry', name: 'Коктейль клубничный', category: 'milkshake', groups: ['drink', 'dairy', 'sweet'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 232, p: 5.5, f: 4.5, c: 42 }, servings: { carbs: 1.5 } },
                { id: 'v_milkshake_vanilla', name: 'Коктейль ванильный', category: 'milkshake', groups: ['drink', 'dairy', 'sweet'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 229, p: 5.4, f: 4.5, c: 42 }, servings: { carbs: 1.5 } },
                { id: 'v_milkshake_chocolate', name: 'Коктейль шоколадный', category: 'milkshake', groups: ['drink', 'dairy', 'sweet'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 231, p: 5.8, f: 4.8, c: 41 }, servings: { carbs: 1.5 } },
                { id: 'v_milkshake_cherry', name: 'Коктейль Черешня', category: 'milkshake', groups: ['drink', 'dairy', 'sweet'], green: 0, protein: false, junk: true, dye: true, macros: { kcal: 216, p: 5.3, f: 4.4, c: 39 }, servings: { carbs: 1.5 } },
                // --- ОСТАЛЬНЫЕ ЗАВТРАКИ ---
                { id: 'v_syrniki', name: 'Сырники', category: 'omelette', groups: ['dairy', 'sweet', 'grain'], green: 0, protein: true, junk: true, dye: false, macros: { kcal: 221, p: 18, f: 2.6, c: 31 }, servings: { protein: 1.5, carbs: 1 } },
                { id: 'v_big_breakfast', name: 'Большой завтрак', category: 'omelette', groups: ['protein', 'grain', 'fat'], green: 0, protein: true, junk: false, dye: false, macros: { kcal: 448, p: 26, f: 24, c: 32 }, servings: { protein: 2, carbs: 1 } },
                { id: 'v_potato_pancake', name: 'Картофельный Оладушек', category: 'snack', groups: ['grain', 'fat'], green: 0, protein: false, junk: false, dye: false, macros: { kcal: 94, p: 1.7, f: 5, c: 9.9 }, servings: { carbs: 0.5 } },
                { id: 'v_big_breakfast_sausage', name: 'Большой завтрак с сосисками', category: 'omelette', groups: ['protein', 'grain', 'fat'], green: 0, protein: true, junk: false, dye: false, macros: { kcal: 446, p: 27, f: 23, c: 32 }, servings: { protein: 2, carbs: 1 } },
                { id: 'v_fresh_roll_sausage', name: 'Фреш Ролл с сосисками', category: 'breakfast', groups: ['protein', 'grain', 'veg', 'sauce'], green: 5, protein: true, junk: false, dye: false, macros: { kcal: 491, p: 22, f: 31, c: 30 }, servings: { protein: 1.5, carbs: 1, veggies: 0.5 } },
                { id: 'v_omelet_sausage', name: 'Омлет с сосисками', category: 'omelette', groups: ['protein', 'grain', 'fat'], green: 0, protein: true, junk: false, dye: false, macros: { kcal: 446, p: 27, f: 23, c: 32 }, servings: { protein: 2, carbs: 1 } },
                { id: 'v_scrambled_eggs_sausage', name: 'Яичница с сосисками', category: 'omelette', groups: ['protein', 'grain', 'fat'], green: 0, protein: true, junk: false, dye: false, macros: { kcal: 446, p: 27, f: 23, c: 32 }, servings: { protein: 2, carbs: 1 } },

                // --- ТОРТЫ И ПИРОЖНЫЕ ---
                { id: 'v_cheesecake_strawberry', name: 'Клубничный чизкейк', category: 'pie', groups: ['sweet', 'dairy', 'fat'], green: 0, protein: false, junk: true, dye: true, macros: { kcal: 296, p: 4.8, f: 15, c: 35 }, servings: { carbs: 1.5 } },
                { id: 'v_tort_chocolate', name: 'Торт Шоколадный', category: 'pie', groups: ['sweet', 'grain', 'fat'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 419, p: 4.5, f: 25, c: 45 }, servings: { carbs: 2 } },
                { id: 'v_tvorozhnik', name: 'Творожник', category: 'pie', groups: ['sweet', 'dairy', 'grain'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 197, p: 6, f: 9, c: 23 }, servings: { carbs: 1 } },
                { id: 'v_potato_cake', name: 'Пирожное Картошка', category: 'pie', groups: ['sweet', 'fat'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 341, p: 3.6, f: 22, c: 33 }, servings: { carbs: 1.5 } },
                { id: 'v_macarons', name: 'Макарони (набор)', category: 'pie', groups: ['sweet'], green: 0, protein: false, junk: true, dye: true, macros: { kcal: 68, p: 1.3, f: 2.7, c: 9.4 }, servings: { carbs: 0.5 } },
                { id: 'v_cheesecake_classic', name: 'Чизкейк классический', category: 'pie', groups: ['sweet', 'dairy', 'fat'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 426, p: 7.5, f: 26, c: 40 }, servings: { carbs: 2 } },
                { id: 'v_tart_cherry', name: 'Шоколадный тарт с вишней', category: 'pie', groups: ['sweet', 'grain', 'fruit'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 298, p: 4.1, f: 11, c: 46 }, servings: { carbs: 1.5 } },
                { id: 'v_cheesecake_sansebastian', name: 'Чизкейк Сан-Себастьян', category: 'pie', groups: ['sweet', 'dairy', 'fat'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 233, p: 4.2, f: 15, c: 20 }, servings: { carbs: 1 } },
                { id: 'v_apple_pie', name: 'Премиальный яблочный пирог', category: 'pie', groups: ['sweet', 'grain', 'fruit'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 285, p: 2.9, f: 9.3, c: 47 }, servings: { carbs: 1.5 } },
                { id: 'v_raspberry_tartlet', name: 'Малиновая тарталетка', category: 'pie', groups: ['sweet', 'fruit', 'grain'], green: 0, protein: false, junk: true, dye: true, macros: { kcal: 311, p: 4.2, f: 16, c: 38 }, servings: { carbs: 1.5 } },
                { id: 'v_nuts_condensed_milk', name: 'Орешки со сгущенным молоком', category: 'pie', groups: ['sweet', 'grain'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 356, p: 6.1, f: 9.8, c: 59 }, servings: { carbs: 2 } },
                { id: 'v_cupcake_caramel', name: 'Капкейк Соленая карамель', category: 'pie', groups: ['sweet', 'dairy', 'fat'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 388, p: 4.3, f: 25, c: 37 }, servings: { carbs: 1.5 } },
                { id: 'v_tropical_cake', name: 'Пирожное Тропический подарок', category: 'pie', groups: ['sweet', 'fruit'], green: 0, protein: false, junk: true, dye: true, macros: { kcal: 225, p: 5.4, f: 9, c: 31 }, servings: { carbs: 1 } },
                { id: 'v_profiterole_caramel', name: 'Пирожное Профитроль карамельный', category: 'pie', groups: ['sweet', 'dairy'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 155, p: 3.2, f: 9.6, c: 14 }, servings: { carbs: 1 } },

                // --- ВЫПЕЧКА ---
                { id: 'v_croissant', name: 'Круассан', category: 'pie', groups: ['grain', 'fat'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 213, p: 4.3, f: 12, c: 22 }, servings: { carbs: 1 } },
                { id: 'v_croissant_classic', name: 'Круассан классический', category: 'pie', groups: ['grain', 'fat'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 232, p: 4.1, f: 12, c: 28 }, servings: { carbs: 1 } },
                { id: 'v_cookie_chocolate', name: 'Печенье шоколадное', category: 'pie', groups: ['sweet', 'grain'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 310, p: 4.1, f: 15, c: 40 }, servings: { carbs: 1.5 } },
                { id: 'v_cookie_raspberry', name: 'Печенье Малина-Белый шоколад', category: 'pie', groups: ['sweet', 'grain', 'fruit'], green: 0, protein: false, junk: true, dye: true, macros: { kcal: 332, p: 3.8, f: 13, c: 49 }, servings: { carbs: 1.5 } },
                { id: 'v_croissant_chocolate', name: 'Шоколадный круассан', category: 'pie', groups: ['sweet', 'grain', 'fat'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 274, p: 4.7, f: 14, c: 33 }, servings: { carbs: 1.5 } }
            ]
        }
    }
};