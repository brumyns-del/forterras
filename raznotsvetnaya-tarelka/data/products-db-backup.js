window.App = window.App || {};

App.PLACES_BACKUP = {
    'vkusno': {
        name: 'Вкусно — и точка (Резерв)',
        menu: [
            // ====== ВЫПЕЧКА И ДЕСЕРТЫ ======
            { id: 'v_cookie_orange', name: 'Печенье Апельсин-миндаль', category: 'pie', groups: ['sweet', 'grain', 'fruit'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 305, p: 4.4, f: 14, c: 40 }, servings: { carbs: 1.5 } },
            { id: 'v_snail_caramel', name: 'Улитка с карамелью', category: 'pie', groups: ['sweet', 'grain', 'dairy'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 301, p: 4.5, f: 16, c: 34 }, servings: { carbs: 1.5 } },
            { id: 'v_croissant_ham_cheese', name: 'Круассан с ветчиной и сыром', category: 'pie', groups: ['protein', 'grain', 'dairy'], green: 0, protein: true, junk: false, dye: false, macros: { kcal: 331, p: 16, f: 19, c: 24 }, servings: { protein: 1, carbs: 1 } },
            { id: 'v_croissant_classic_ham_cheese', name: 'Круассан классический с ветчиной и сыром', category: 'pie', groups: ['protein', 'grain', 'dairy'], green: 0, protein: true, junk: false, dye: false, macros: { kcal: 350, p: 16, f: 19, c: 29 }, servings: { protein: 1, carbs: 1.5 } },
            { id: 'v_ciabatta_ham_cheese', name: 'Чиабатта с ветчиной и сыром', category: 'pie', groups: ['protein', 'grain', 'dairy', 'veg'], green: 5, protein: true, junk: false, dye: false, macros: { kcal: 398, p: 21, f: 13, c: 49 }, servings: { protein: 1.5, carbs: 2 } },

            // ====== ГОРЯЧИЕ НАПИТКИ ======
            { id: 'v_vienna_coffee', name: 'Венский Кофе', category: 'hot-drink', groups: ['drink', 'dairy', 'sweet'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 174, p: 1.8, f: 17, c: 3.8 }, servings: { carbs: 0.5 } },
            { id: 'v_raf', name: 'Молочный составной продукт Раф', category: 'hot-drink', groups: ['drink', 'dairy', 'sweet'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 285, p: 5.9, f: 21, c: 17 }, servings: { carbs: 1 } },
            { id: 'v_hot_chocolate', name: 'Горячий шоколад', category: 'hot-drink', groups: ['drink', 'dairy', 'sweet'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 345, p: 8.8, f: 20, c: 33 }, servings: { carbs: 1.5 } },
            { id: 'v_tea_jasmine', name: 'Чай Зеленый с жасмином', category: 'hot-drink', groups: ['drink'], green: 0, protein: false, junk: false, dye: false, macros: { kcal: 0, p: 0, f: 0, c: 0 }, servings: {} },
            { id: 'v_tea_thyme', name: 'Чай черный с чабрецом', category: 'hot-drink', groups: ['drink'], green: 0, protein: false, junk: false, dye: false, macros: { kcal: 0, p: 0, f: 0, c: 0 }, servings: {} },
            { id: 'v_tea_hugo', name: 'Чай Зеленый Хуго Коктейль', category: 'hot-drink', groups: ['drink'], green: 0, protein: false, junk: false, dye: false, macros: { kcal: 0, p: 0, f: 0, c: 0 }, servings: {} },
            { id: 'v_tea_lime_ginger', name: 'Чай зеленый лайм-имбирь', category: 'hot-drink', groups: ['drink'], green: 0, protein: false, junk: false, dye: false, macros: { kcal: 0, p: 0, f: 0, c: 0 }, servings: {} },
            { id: 'v_tea_tropic', name: 'Чай черный тропические фрукты', category: 'hot-drink', groups: ['drink'], green: 0, protein: false, junk: false, dye: false, macros: { kcal: 0, p: 0, f: 0, c: 0 }, servings: {} },
            { id: 'v_hot_choc_macadamia', name: 'Горячий шоколад Макадамия', category: 'hot-drink', groups: ['drink', 'dairy', 'sweet'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 386, p: 8.8, f: 20, c: 44 }, servings: { carbs: 2 } },
            { id: 'v_raf_lavender', name: 'Лавандовый Раф', category: 'hot-drink', groups: ['drink', 'dairy', 'sweet'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 326, p: 6.4, f: 22, c: 26 }, servings: { carbs: 1.5 } },
            { id: 'v_orange_bumble', name: 'Горячий Апельсиновый Бамбл', category: 'hot-drink', groups: ['drink', 'fruit', 'sweet'], green: 10, protein: false, junk: true, dye: false, macros: { kcal: 154, p: 0.4, f: 0.3, c: 38 }, servings: { carbs: 1.5 } },
            { id: 'v_matcha_coconut', name: 'Матча Латте Кокос', category: 'hot-drink', groups: ['drink', 'dairy'], green: 0, protein: false, junk: false, dye: false, macros: { kcal: 223, p: 8.3, f: 8.5, c: 28 }, servings: { carbs: 1.5 } },

            // ====== ХОЛОДНЫЕ НАПИТКИ ======
            { id: 'v_frappe_caramel', name: 'Фраппе Карамельный', category: 'cold-drink', groups: ['drink', 'dairy', 'sweet'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 290, p: 4.4, f: 14, c: 37 }, servings: { carbs: 2 } },
            { id: 'v_frappe_strawberry', name: 'Фраппе Клубничный', category: 'cold-drink', groups: ['drink', 'dairy', 'sweet'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 283, p: 3.3, f: 14, c: 36 }, servings: { carbs: 2 } },
            { id: 'v_ice_matcha_coconut', name: 'Айс Матча Кокос', category: 'cold-drink', groups: ['drink', 'dairy'], green: 0, protein: false, junk: false, dye: false, macros: { kcal: 334, p: 9.1, f: 20, c: 29 }, servings: { carbs: 1.5 } },
            { id: 'v_espresso_tonic', name: 'Эспрессо-тоник Гранат', category: 'cold-drink', groups: ['drink', 'sweet'], green: 0, protein: false, junk: true, dye: true, macros: { kcal: 107, p: 0.4, f: 0.3, c: 26 }, servings: { carbs: 1 } },
            { id: 'v_ice_cocoa', name: 'Айс Какао', category: 'cold-drink', groups: ['drink', 'dairy', 'sweet'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 324, p: 5.5, f: 16, c: 39 }, servings: { carbs: 1.5 } },
            { id: 'v_bubble_jasmine', name: 'Бабл милк Жасмин-виноград', category: 'cold-drink', groups: ['drink', 'dairy', 'sweet'], green: 0, protein: false, junk: true, dye: true, macros: { kcal: 268, p: 8.2, f: 8.2, c: 40 }, servings: { carbs: 2 } },
            { id: 'v_bubble_pomelo', name: 'Бабл-ти Розовый помело', category: 'cold-drink', groups: ['drink', 'sweet'], green: 0, protein: false, junk: true, dye: true, macros: { kcal: 162, p: 0, f: 0, c: 40 }, servings: { carbs: 2 } },

            // ====== РАСТИТЕЛЬНЫЕ НАПИТКИ ======
            { id: 'v_cappuccino_almond', name: 'Капучино Миндальный', category: 'hot-drink', groups: ['drink', 'dairy'], green: 0, protein: false, junk: false, dye: false, macros: { kcal: 30, p: 0.7, f: 1.6, c: 3.3 }, servings: { carbs: 0.5 } },
            { id: 'v_cappuccino_coconut', name: 'Капучино Кокосовый', category: 'hot-drink', groups: ['drink', 'dairy'], green: 0, protein: false, junk: false, dye: false, macros: { kcal: 40, p: 1.3, f: 1.7, c: 4.9 }, servings: { carbs: 0.5 } },
            { id: 'v_latte_almond', name: 'Латте Миндальный', category: 'hot-drink', groups: ['drink', 'dairy'], green: 0, protein: false, junk: false, dye: false, macros: { kcal: 47, p: 1.0, f: 2.5, c: 5.2 }, servings: { carbs: 0.5 } },
            { id: 'v_latte_coconut', name: 'Латте Кокосовый', category: 'hot-drink', groups: ['drink', 'dairy'], green: 0, protein: false, junk: false, dye: false, macros: { kcal: 63, p: 2.0, f: 2.7, c: 7.8 }, servings: { carbs: 0.5 } },
            { id: 'v_flat_white_almond', name: 'Флэт Уайт Миндальный', category: 'hot-drink', groups: ['drink', 'dairy'], green: 0, protein: false, junk: false, dye: false, macros: { kcal: 42, p: 0.9, f: 2.2, c: 4.6 }, servings: { carbs: 0.5 } },
            { id: 'v_flat_white_coconut', name: 'Флэт Уайт Кокосовый', category: 'hot-drink', groups: ['drink', 'dairy'], green: 0, protein: false, junk: false, dye: false, macros: { kcal: 56, p: 1.8, f: 2.3, c: 6.9 }, servings: { carbs: 0.5 } },
            { id: 'v_ice_coffee_almond', name: 'Айс Кофе Карамель Миндальный', category: 'cold-drink', groups: ['drink', 'dairy', 'sweet'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 90, p: 0.6, f: 1.3, c: 19 }, servings: { carbs: 1 } },
            { id: 'v_ice_coffee_coconut', name: 'Айс Кофе Карамель Кокосовый', category: 'cold-drink', groups: ['drink', 'dairy', 'sweet'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 96, p: 1.1, f: 1.4, c: 20 }, servings: { carbs: 1 } },

            // ====== СОУСЫ ======
            { id: 'v_sauce_ketchup', name: 'Кетчуп', category: 'sauce', groups: ['sauce', 'sweet'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 120, p: 1.5, f: 0.2, c: 27 }, servings: {} },
            { id: 'v_sauce_sweet_sour', name: 'Соус Кисло-Сладкий', category: 'sauce', groups: ['sauce', 'sweet'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 160, p: 0.5, f: 1.0, c: 38 }, servings: {} },
            // ====== СОУСЫ ======
            { id: 'v_sauce_mustard', name: 'Соус Горчичный', category: 'sauce', groups: ['sauce', 'fat'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 215, p: 2.0, f: 12, c: 23 }, servings: {} },
            { id: 'v_sauce_bbq', name: 'Соус Барбекю', category: 'sauce', groups: ['sauce', 'sweet'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 160, p: 0.5, f: 1.0, c: 36 }, servings: {} },
            { id: 'v_sauce_cheese', name: 'Соус Сырный', category: 'sauce', groups: ['sauce', 'dairy', 'fat'], green: 0, protein: false, junk: true, dye: true, macros: { kcal: 369, p: 2.0, f: 36, c: 7.6 }, servings: {} },
            { id: 'v_sauce_1000', name: 'Соус 1000 островов', category: 'sauce', groups: ['sauce', 'fat'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 310, p: 1.0, f: 29, c: 12 }, servings: {} },
            { id: 'v_sauce_sweet_chili', name: 'Соус Сладкий Чили', category: 'sauce', groups: ['sauce', 'sweet'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 170, p: 0.2, f: 0.1, c: 41 }, servings: {} },
            { id: 'v_sauce_chocolate', name: 'Соус Шоколадный', category: 'sauce', groups: ['sauce', 'sweet', 'dairy'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 280, p: 3.5, f: 3.5, c: 58 }, servings: {} },
            { id: 'v_sauce_curry', name: 'Соус Карри', category: 'sauce', groups: ['sauce', 'sweet'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 160, p: 0.5, f: 2, c: 35 }, servings: {} },
            { id: 'v_sauce_chili_lime', name: 'Соус Чили-Лайм', category: 'sauce', groups: ['sauce', 'sweet'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 140, p: 2.0, f: 0.5, c: 32 }, servings: {} },
            { id: 'v_sauce_caesar', name: 'Соус Цезарь', category: 'sauce', groups: ['sauce', 'dairy', 'fat'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 240, p: 2.5, f: 22, c: 7.0 }, servings: {} },
            { id: 'v_sauce_pizza', name: 'Соус Пицца', category: 'sauce', groups: ['sauce'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 90, p: 1.5, f: 2.0, c: 16.0 }, servings: {} },
            { id: 'v_sauce_tartar', name: 'Соус Тар-Тар', category: 'sauce', groups: ['sauce', 'fat'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 200, p: 0.5, f: 19, c: 6.0 }, servings: {} },
            { id: 'v_sauce_traditional', name: 'Соус Традиционный', category: 'sauce', groups: ['sauce', 'fat'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 340, p: 1.0, f: 32, c: 12 }, servings: {} },
            { id: 'v_sauce_big_hit', name: 'Соус Биг Хит', category: 'sauce', groups: ['sauce', 'fat'], green: 0, protein: false, junk: true, dye: true, macros: { kcal: 280, p: 1.0, f: 23, c: 10 }, servings: {} },
            { id: 'v_sauce_big_special', name: 'Соус Биг Спешиал', category: 'sauce', groups: ['sauce', 'fat'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 330, p: 2.0, f: 32, c: 9.0 }, servings: {} },
            { id: 'v_sauce_ketchup', name: 'Кетчуп', category: 'sauce', groups: ['sauce', 'sweet'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 120, p: 1.5, f: 0.3, c: 27 }, servings: {} },
            { id: 'v_condensed_mustard', name: 'Горчица', category: 'sauce', groups: ['sauce'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 70, p: 4.2, f: 4.5, c: 1.2 }, servings: {} },

            // ====== ТОППИНГИ И СИРОПЫ ======
            { id: 'v_topping_strawberry', name: 'Топпинг клубничный', category: 'sauce', groups: ['sweet'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 198, p: 0.4, f: 0.1, c: 48.3 }, servings: {} },
            { id: 'v_topping_chocolate', name: 'Топпинг шоколадный', category: 'sauce', groups: ['sweet', 'dairy'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 345, p: 2.6, f: 13.1, c: 53.3 }, servings: {} },
            { id: 'v_topping_caramel', name: 'Топпинг карамельный', category: 'sauce', groups: ['sweet', 'dairy'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 323, p: 2.0, f: 5.0, c: 67.4 }, servings: {} },
            { id: 'v_syrup_vanilla', name: 'Сироп ванильный', category: 'sauce', groups: ['sweet'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 258, p: 0, f: 0, c: 64.6 }, servings: {} },
            { id: 'v_syrup_caramel', name: 'Сироп карамельный', category: 'sauce', groups: ['sweet'], green: 0, protein: false, junk: true, dye: true, macros: { kcal: 244, p: 0, f: 0, c: 61.4 }, servings: {} },
            { id: 'v_syrup_cookie', name: 'Сироп Печенье с орехами', category: 'sauce', groups: ['sweet'], green: 0, protein: false, junk: true, dye: true, macros: { kcal: 240, p: 0, f: 0, c: 60 }, servings: {} },

            // ====== ДОБАВКИ (ADDON) ======
            { id: 'v_addon_beef', name: 'Бифштекс из говядины', category: 'addon', groups: ['protein'], green: 0, protein: true, junk: false, dye: false, macros: { kcal: 267, p: 24, f: 19, c: 0 }, servings: { protein: 1.5 } },
            { id: 'v_addon_bacon', name: 'Бекон жареный', category: 'addon', groups: ['protein', 'fat'], green: 0, protein: true, junk: false, dye: true, macros: { kcal: 480, p: 25, f: 50, c: 1 }, servings: { protein: 0.5 } },
            { id: 'v_addon_cheddar', name: 'Сыр Чеддер', category: 'addon', groups: ['dairy', 'fat'], green: 0, protein: false, junk: false, dye: true, macros: { kcal: 342, p: 19.8, f: 27.4, c: 4.0 }, servings: { protein: 0.5 } },
            { id: 'v_addon_emmental', name: 'Сыр Эмменталь', category: 'addon', groups: ['dairy', 'fat'], green: 0, protein: false, junk: false, dye: true, macros: { kcal: 342, p: 22, f: 27.4, c: 3.5 }, servings: { protein: 0.5 } },

            // ====== ЗАКУСКИ, ФРУКТЫ И ДЕСЕРТЫ ======
            { id: 'v_puree_apple', name: 'Яблочное пюре "Агуша"', category: 'salad', groups: ['fruit'], green: 20, protein: false, junk: false, dye: false, macros: { kcal: 56, p: 0, f: 0, c: 14 }, servings: { veggies: 1 } },
            { id: 'v_carrot_sticks', name: 'Морковные палочки', category: 'salad', groups: ['veg'], green: 40, protein: false, junk: false, dye: false, macros: { kcal: 35, p: 1.3, f: 0.1, c: 6.9 }, servings: { veggies: 1 } },
            { id: 'v_apple_slices', name: 'Яблочные дольки', category: 'salad', groups: ['fruit'], green: 30, protein: false, junk: false, dye: false, macros: { kcal: 47, p: 0.4, f: 0.4, c: 9.8 }, servings: { veggies: 1 } },
            { id: 'v_jam_strawberry', name: 'Джем клубничный', category: 'sauce', groups: ['sweet'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 240, p: 0, f: 0, c: 60 }, servings: {} },
            { id: 'v_honey', name: 'Мед', category: 'sauce', groups: ['sweet'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 297, p: 0, f: 0, c: 71 }, servings: {} },
            { id: 'v_olive_oil', name: 'Оливковое масло', category: 'sauce', groups: ['fat'], green: 0, protein: false, junk: false, dye: false, macros: { kcal: 82, p: 0, f: 9.13, c: 0 }, servings: {} },
            { id: 'v_mousse_raspberry', name: 'Малиновый мусс', category: 'pie', groups: ['sweet', 'dairy', 'fruit'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 229, p: 2.3, f: 13.3, c: 25.1 }, servings: { carbs: 1.5 } },
            { id: 'v_pastilles_fruit', name: 'Фруктовые пастилки', category: 'sweet', groups: ['sweet', 'fruit'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 330, p: 1.0, f: 0.1, c: 82.0 }, servings: { carbs: 1 } },
            { id: 'v_wasabi_balls', name: 'Хрустящие васаби-шарики', category: 'snack', groups: ['grain', 'fat'], green: 0, protein: false, junk: true, dye: true, macros: { kcal: 410, p: 6.5, f: 11, c: 71 }, servings: { carbs: 1.5 } },
            { id: 'v_whoopie_pie', name: 'Пирожное Вупи Пай', category: 'pie', groups: ['sweet', 'grain', 'fat'], green: 0, protein: false, junk: true, dye: true, macros: { kcal: 385, p: 3.6, f: 15, c: 59.3 }, servings: { carbs: 1.5 } },
            { id: 'v_seasoning_bbq', name: 'Приправа «Пикантное барбекю»', category: 'sauce', groups: ['sauce'], green: 0, protein: false, junk: true, dye: true, macros: { kcal: 290, p: 4.0, f: 3.0, c: 58 }, servings: {} },

            // ====== НАПИТКИ (БУТЫЛОЧНЫЕ) ======
            { id: 'v_water_still', name: 'Вода Черноголовка (негаз.)', category: 'cold-drink', groups: ['drink'], green: 0, protein: false, junk: false, dye: false, macros: { kcal: 0, p: 0, f: 0, c: 0 }, servings: {} },
            { id: 'v_water_sparkling', name: 'Вода Черноголовка (газ.)', category: 'cold-drink', groups: ['drink'], green: 0, protein: false, junk: false, dye: false, macros: { kcal: 0, p: 0, f: 0, c: 0 }, servings: {} },
            { id: 'v_cola_bottle', name: 'Добрый Кола (бутылка)', category: 'cold-drink', groups: ['drink', 'sweet'], green: 0, protein: false, junk: true, dye: true, macros: { kcal: 42, p: 0, f: 0, c: 10.6 }, servings: { carbs: 1.5 } },
            { id: 'v_cola_zero_bottle', name: 'Добрый Кола без сахара', category: 'cold-drink', groups: ['drink'], green: 0, protein: false, junk: false, dye: true, macros: { kcal: 0.3, p: 0, f: 0, c: 0.1 }, servings: {} },
            { id: 'v_lemon_lime_bottle', name: 'Добрый Лимон-Лайм', category: 'cold-drink', groups: ['drink', 'sweet'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 19, p: 0, f: 0, c: 4.6 }, servings: { carbs: 0.5 } },
            { id: 'v_orange_bottle', name: 'Добрый Апельсин', category: 'cold-drink', groups: ['drink', 'sweet'], green: 0, protein: false, junk: true, dye: true, macros: { kcal: 19, p: 0, f: 0, c: 4.6 }, servings: { carbs: 0.5 } },
            { id: 'v_lipton_lemon_bottle', name: 'Липтон Лимон', category: 'cold-drink', groups: ['drink', 'sweet'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 19, p: 0, f: 0, c: 4.6 }, servings: { carbs: 0.5 } },
            // ====== ДОБАВКИ, ТОППИНГИ И СИРОПЫ (Дополнение) ======
            { id: 'v_addon_milk', name: 'Молоко', category: 'addon', groups: ['dairy'], green: 0, protein: false, junk: false, dye: false, macros: { kcal: 62, p: 3.4, f: 3.2, c: 4.7 }, servings: {} },
            { id: 'v_addon_cookie_crumbs', name: 'Крошка печенья с какао', category: 'addon', groups: ['sweet', 'grain'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 440, p: 7.5, f: 14, c: 70 }, servings: {} },
            { id: 'v_addon_jalapeno', name: 'Перец Халапеньо', category: 'addon', groups: ['veg'], green: 10, protein: false, junk: false, dye: true, macros: { kcal: 17, p: 0.46, f: 0.22, c: 2.41 }, servings: {} },
            { id: 'v_topping_passionfruit', name: 'Топпинг Маракуйя', category: 'sauce', groups: ['sweet', 'fruit'], green: 5, protein: false, junk: true, dye: true, macros: { kcal: 216, p: 0.5, f: 0.08, c: 52.8 }, servings: {} },
            { id: 'v_topping_blueberry', name: 'Топпинг Черника', category: 'sauce', groups: ['sweet', 'fruit'], green: 5, protein: false, junk: true, dye: true, macros: { kcal: 190, p: 0.2, f: 0.2, c: 46.3 }, servings: {} },
            { id: 'v_syrup_macadamia', name: 'Сироп Макадамия', category: 'sauce', groups: ['sweet'], green: 0, protein: false, junk: true, dye: true, macros: { kcal: 210, p: 0, f: 0, c: 52 }, servings: {} },
            { id: 'v_syrup_popcorn', name: 'Сироп Попкорн', category: 'sauce', groups: ['sweet'], green: 0, protein: false, junk: true, dye: false, macros: { kcal: 0, p: 0, f: 0, c: 0 }, servings: {} }  
        ]
    }
};