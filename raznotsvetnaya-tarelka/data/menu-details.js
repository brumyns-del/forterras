window.App = window.App || {};

App.MENU_DETAILS = {
    // --- БУРГЕРЫ ---
    'v_cheeseburger': { weight: 109, allergens: ['глютен', 'молоко', 'горчица', 'соя', 'яйца', 'кунжут'], additives: [], clean_label: 'green', composition: 'Булочка, бифштекс, сыр Чеддер, кетчуп, огурец, лук, горчичный соус, приправа.' },
    'v_double_cheeseburger': { weight: 158, allergens: ['глютен', 'молоко', 'горчица', 'кунжут', 'соя', 'яйца'], additives: [], clean_label: 'green', composition: 'Булочка, 2 бифштекса, сыр Чеддер, кетчуп, огурец, лук, горчичный соус.' },
    'v_hamburger': { weight: 97, allergens: ['глютен', 'горчица', 'молоко', 'кунжут'], additives: [], clean_label: 'green', composition: 'Булочка, бифштекс, кетчуп, огурец, лук, горчичный соус.' },
    'v_fish_burger': { weight: 130, allergens: ['глютен', 'яйцо', 'рыба', 'молоко', 'горчица', 'соя', 'сельдерей', 'ракообразные', 'кунжут', 'диоксид серы'], additives: ['Е1422', 'Е1420', 'Е450i', 'Е500ii', 'Е415', 'Е412'], clean_label: 'yellow', composition: 'Филе минтая в панировке, булочка, соус Тар-Тар, сыр Чеддер.' },
    'v_double_fish': { weight: 191, allergens: ['глютен', 'яйцо', 'рыба', 'молоко', 'горчица'], additives: ['Е1422', 'Е1420', 'Е450i', 'Е500ii', 'Е415', 'Е412'], clean_label: 'yellow', composition: '2 филе минтая в панировке, булочка, соус Тар-Тар, сыр Чеддер.' },
    'v_chickenburger': { weight: 127, allergens: ['глютен', 'яйцо', 'горчица', 'молоко'], additives: [], clean_label: 'green', composition: 'Булочка, котлета куриная, соус Традиционный, салат Айсберг.' },
    'v_grand': { weight: 193, allergens: ['глютен', 'кунжут', 'молоко', 'горчица', 'яйца'], additives: [], clean_label: 'green', composition: 'Бифштекс, булочка с кунжутом, сыр Чеддер, кетчуп, огурцы, лук, горчичный соус.' },
    'v_double_grand': { weight: 272, allergens: ['глютен', 'кунжут', 'молоко', 'горчица', 'яйца'], additives: [], clean_label: 'green', composition: '2 бифштекса, булочка с кунжутом, сыр Чеддер, кетчуп, огурцы, лук.' },
    'v_grand_deluxe': { weight: 240, allergens: ['глютен', 'кунжут', 'молоко', 'горчица', 'яйцо', 'соя', 'сельдерей'], additives: [], clean_label: 'green', composition: 'Бифштекс, булочка, сыр Чеддер, помидор, кетчуп, соус, салат, огурцы, лук.' },
    'v_chicken_premier': { weight: 221, allergens: ['глютен', 'молоко', 'яйцо', 'кунжут', 'горчица', 'соя', 'арахис'], additives: [], clean_label: 'yellow', composition: 'Котлета куриная панированная, булочка с кунжутом, помидор, салат, соус, сыр, кетчуп, бекон.' },
    'v_big_special': { weight: 326, allergens: ['глютен', 'яйцо', 'молоко', 'кунжут', 'горчица', 'соя'], additives: [], clean_label: 'yellow', composition: 'Бифштекс, булочка с кунжутом, сыр Эмменталь, помидор, соус Биг Спешиал, салат, лук.' },
    'v_double_big_special': { weight: 433, allergens: ['глютен', 'яйцо', 'молоко', 'кунжут', 'горчица'], additives: [], clean_label: 'yellow', composition: '2 бифштекса, булочка с кунжутом, сыр Эмменталь, помидор, соус Биг Спешиал, салат, лук.' },
    'v_big_special_jr': { weight: 222, allergens: ['глютен', 'яйцо', 'молоко', 'кунжут', 'горчица'], additives: [], clean_label: 'yellow', composition: 'Бифштекс, булочка с кунжутом, сыр Эмменталь, помидор, соус, салат, лук.' },
    'v_chicken_hit': { weight: 190, allergens: ['глютен', 'яйцо', 'кунжут', 'горчица', 'молоко'], additives: [], clean_label: 'yellow', composition: 'Котлета куриная панированная, булочка с кунжутом, соус Традиционный, салат.' },
    'v_big_hit': { weight: 216, allergens: ['глютен', 'молоко', 'яйцо', 'горчица', 'кунжут'], additives: [], clean_label: 'green', composition: 'Булочка с кунжутом, 2 бифштекса, соус Биг Хит, салат, сыр Чеддер, огурцы, лук.' },
    'v_double_big_hit': { weight: 284, allergens: ['глютен', 'молоко', 'яйцо', 'горчица', 'кунжут'], additives: [], clean_label: 'green', composition: 'Булочка с кунжутом, 4 бифштекса, соус Биг Хит, салат, сыр Чеддер, огурцы, лук.' },
    'v_big_chicken': { weight: 313, allergens: ['глютен', 'яйцо', 'молоко', 'горчица', 'кунжут'], additives: [], clean_label: 'yellow', composition: 'Куриное филе в панировке, булочка с кунжутом, сыр Эмменталь, помидор, соус, салат.' },
    'v_big_chicken_sesame': { weight: 321, allergens: ['глютен', 'яйцо', 'молоко', 'кунжут', 'соя'], additives: [], clean_label: 'yellow', composition: 'Куриное филе в панировке, булочка с кунжутом, сыр, помидор, соус PIKADOR, салат, бекон.' },
    'v_triple_cheese': { weight: 202, allergens: ['глютен', 'молоко', 'горчица', 'яйцо'], additives: [], clean_label: 'green', composition: '3 бифштекса, булочка, 3 вида сыра, кетчуп, огурцы, лук.' },
    'v_big_special_3_cheese': { weight: 344, allergens: ['глютен', 'яйцо', 'молоко', 'кунжут', 'горчица'], additives: [], clean_label: 'yellow', composition: 'Бифштекс, булочка, сыр Эмменталь, сыр Гауда, сыр Чеддер Гурме, помидор, салат, соус, лук.' },
    'v_molang_beef': { weight: 230, allergens: ['глютен', 'молоко', 'яйцо'], additives: [], clean_label: 'yellow', composition: 'Бифштекс, булочка, соус PIKADOR, сыр Эмменталь, салат, помидор.' },
    'v_molang_chicken': { weight: 231, allergens: ['глютен', 'молоко', 'яйцо'], additives: [], clean_label: 'yellow', composition: 'Котлета куриная, булочка, соус PIKADOR, сыр Эмменталь, салат, помидор.' },
    'v_big_hit_bacon': { weight: 221, allergens: ['глютен', 'молоко', 'яйцо', 'горчица', 'кунжут'], additives: [], clean_label: 'green', composition: 'Булочка с кунжутом, 2 бифштекса, соус Биг Хит, салат, сыр, огурцы, бекон, лук.' },
    'v_chicken_breast': { weight: 92, allergens: ['глютен'], additives: [], clean_label: 'green', composition: 'Куриное филе в панировке, во фритюре.' },

    // --- РОЛЛЫ ---
    'v_caesar_roll': { weight: 195, allergens: ['глютен', 'яйцо', 'молоко', 'горчица'], additives: [], clean_label: 'yellow', composition: 'Куриные стрипсы, лепешка, соус Традиционный, салат, помидор, сыр.' },
    'v_big_special_roll': { weight: 226, allergens: ['глютен', 'молоко', 'яйцо', 'горчица'], additives: [], clean_label: 'yellow', composition: '2 бифштекса, лепешка, помидор, сыр Эмменталь, соус Биг Спешиал, салат, лук.' },
    'v_shrimp_roll': { weight: 160, allergens: ['глютен', 'соя', 'кунжут', 'ракообразные'], additives: ['Е1422', 'Е270', 'Е330', 'Е260', 'Е415'], clean_label: 'grey', composition: 'Креветки в панировке, лепешка, соус Soya sesame, салат.' },
    'v_curry_roll': { weight: 197, allergens: ['глютен', 'яйцо', 'молоко', 'горчица'], additives: [], clean_label: 'yellow', composition: 'Куриные стрипсы, лепешка, соус Тай-Карри, салат, помидор, сыр.' },
    'v_big_special_roll_3_cheese': { weight: 265, allergens: ['глютен', 'молоко', 'яйцо', 'горчица'], additives: [], clean_label: 'yellow', composition: '2 бифштекса, лепешка, помидор, сыр Эмменталь, салат, сыр Гауда, сыр Чеддер Гурме, соус, лук.' },

    // --- КАРТОФЕЛЬ ---
    'v_fries_s': { weight: 76, allergens: [], additives: ['E450i'], clean_label: 'green', composition: 'Картофель, масло подсолнечное, декстроза, стабилизатор E450i, соль.' },
    'v_fries_m': { weight: 110, allergens: [], additives: ['E450i'], clean_label: 'green', composition: 'Картофель, масло подсолнечное, декстроза, стабилизатор E450i, соль.' },
    'v_fries_l': { weight: 147, allergens: [], additives: ['E450i'], clean_label: 'green', composition: 'Картофель, масло подсолнечное, декстроза, стабилизатор E450i, соль.' },
    'v_fries_double': { weight: 220, allergens: [], additives: ['E450i'], clean_label: 'green', composition: 'Картофель, масло подсолнечное, декстроза, стабилизатор E450i, соль.' },
    'v_country_potato_m': { weight: 165, allergens: [], additives: ['Е1412', 'Е450i', 'Е500ii', 'Е551', 'Е415'], clean_label: 'yellow', composition: 'Картофель, масло, панировочная смесь (загуститель, мука, соль, крахмал, специи, стабилизатор).' },
    'v_country_potato_l': { weight: 220, allergens: [], additives: ['Е1412', 'Е450i', 'Е500ii', 'Е551', 'Е415'], clean_label: 'yellow', composition: 'Картофель, масло, панировочная смесь.' },
    'v_country_potato_double': { weight: 330, allergens: [], additives: ['Е1412', 'Е450i', 'Е500ii', 'Е551', 'Е415'], clean_label: 'yellow', composition: 'Картофель, масло, панировочная смесь.' },

    // --- СТАРТЕРЫ ---
    'v_nuggets_4': { weight: 72, allergens: ['глютен', 'сельдерей'], additives: [], clean_label: 'yellow', composition: 'Наггетсы 4 шт., жареные во фритюре.' },
    'v_nuggets_6': { weight: 107, allergens: ['глютен', 'сельдерей'], additives: [], clean_label: 'yellow', composition: 'Наггетсы 6 шт., жареные во фритюре.' },
    'v_nuggets_9': { weight: 161, allergens: ['глютен', 'сельдерей'], additives: [], clean_label: 'yellow', composition: 'Наггетсы 9 шт., жареные во фритюре.' },
    'v_shrimps_4': { weight: 68, allergens: ['глютен', 'соя', 'ракообразные'], additives: [], clean_label: 'yellow', composition: 'Креветки в панировке 4 шт., жареные во фритюре.' },
    'v_shrimps_6': { weight: 102, allergens: ['глютен', 'соя', 'ракообразные'], additives: [], clean_label: 'yellow', composition: 'Креветки в панировке 6 шт., жареные во фритюре.' },
    'v_wings_3': { weight: 75, allergens: ['глютен'], additives: [], clean_label: 'yellow', composition: 'Куриные крылышки 3 шт., жареные во фритюре.' },
    'v_strips_3': { weight: 99, allergens: ['глютен', 'молоко'], additives: [], clean_label: 'yellow', composition: 'Куриные стрипсы 3 шт., жареные во фритюре.' },
    'v_snack_box': { weight: 196, allergens: ['глютен', 'сельдерей', 'молоко'], additives: [], clean_label: 'yellow', composition: 'Куриные стрипсы (2 шт.), наггетсы (3 шт.), картофель фри (мал.).' },
    'v_mozzarella': { weight: 84, allergens: ['глютен', 'молоко'], additives: ['Е202', 'Е331', 'Е452', 'Е340'], clean_label: 'grey', composition: 'Сыр Моцарелла, мука, крахмал, соль, дрожжевой экстракт, ароматизаторы, загустители, масло.' },
    'v_corn_dogs': { weight: 96, allergens: ['глютен', 'яйцо', 'молоко'], additives: ['Е500ii', 'Е161b', 'Е450i'], clean_label: 'grey', composition: 'Сосиски из индейки, сухари панировочные, мука, крахмал, молоко, сахар, соль, меланж.' },
    'v_cheese_medallions': { weight: 57, allergens: ['молоко', 'глютен'], additives: ['Е330', 'Е331', 'Е452', 'Е340', 'Е202'], clean_label: 'grey', composition: 'Сыр термизированный с ароматом малины, мука, крахмал, вода, сахар, соль, ароматизаторы, загустители.' },

    // --- САЛАТЫ ---
    'v_salad_veg': { weight: 94, allergens: [], additives: ['Е579'], clean_label: 'green', composition: 'Салат Айсберг, томаты Черри, маслины без косточек.' },
    'v_salad_caesar': { weight: 156, allergens: ['глютен', 'молоко', 'соя'], additives: [], clean_label: 'yellow', composition: 'Куриные стрипсы, салат Айсберг, томаты Черри, тертый сыр.' },
    'v_salad_caesar_shrimp': { weight: 141, allergens: ['глютен', 'молоко', 'соя'], additives: [], clean_label: 'yellow', composition: 'Креветки в панировке, салат Айсберг, томаты Черри, тертый сыр.' },

    // --- ЗАВТРАКИ ---
    'v_muffin_egg_cheese': { weight: 116, allergens: ['глютен', 'яйцо', 'молоко'], additives: [], clean_label: 'yellow', composition: 'Маффин, яйцо жареное, сыр Чеддер, масло.' },
    'v_muffin_egg_ham': { weight: 156, allergens: ['глютен', 'яйцо', 'молоко'], additives: [], clean_label: 'yellow', composition: 'Маффин, яйцо, ветчина, сыр Чеддер, масло.' },
    'v_muffin_egg_bacon': { weight: 121, allergens: ['глютен', 'яйцо', 'молоко'], additives: [], clean_label: 'yellow', composition: 'Маффин, яйцо, бекон, сыр Чеддер, масло.' },
    'v_muffin_egg_pork': { weight: 159, allergens: ['глютен', 'яйцо', 'молоко'], additives: [], clean_label: 'yellow', composition: 'Маффин, яйцо, котлета свиная, сыр Чеддер, масло.' },
    'v_muffin_pork': { weight: 114, allergens: ['глютен', 'молоко'], additives: [], clean_label: 'yellow', composition: 'Маффин, котлета свиная, сыр Чеддер, масло.' },
    'v_fresh_muffin': { weight: 154, allergens: ['глютен', 'яйцо', 'молоко'], additives: [], clean_label: 'yellow', composition: 'Маффин, котлета свиная, помидор, сыр, салат, соус.' },
    'v_chicken_fresh_muffin': { weight: 148, allergens: ['глютен', 'яйцо', 'горчица'], additives: [], clean_label: 'yellow', composition: 'Маффин, котлета куриная, помидор, салат, соус.' },
    'v_omeletter_bacon': { weight: 130, allergens: ['глютен', 'яйцо', 'молоко'], additives: [], clean_label: 'yellow', composition: 'Маффин, омлет, сыр Чеддер, кетчуп, бекон.' },
    'v_fresh_roll': { weight: 209, allergens: ['глютен', 'горчица', 'яйцо'], additives: [], clean_label: 'yellow', composition: 'Лепешка, омлет, котлета свиная, соус с хреном, салат, помидор, сыр.' },
    'v_chicken_fresh_roll': { weight: 232, allergens: ['глютен', 'горчица', 'яйцо'], additives: [], clean_label: 'yellow', composition: 'Лепешка, омлет, стрипсы, соус с хреном, салат, помидор, сыр.' },
    'v_morning_roll': { weight: 222, allergens: ['глютен', 'яйцо', 'молоко'], additives: [], clean_label: 'yellow', composition: 'Лепешка, омлет, котлета свиная, оладушек, сыр, кетчуп, бекон.' },

    // --- ОМЛЕТЫ И ЯИЧНИЦЫ ---
    'v_omelet': { weight: 149, allergens: ['глютен', 'яйцо', 'молоко'], additives: [], clean_label: 'yellow', composition: 'Омлет, маффин, масло.' },
    'v_omelet_bacon': { weight: 157, allergens: ['глютен', 'яйцо', 'молоко'], additives: [], clean_label: 'yellow', composition: 'Омлет, маффин, бекон, масло.' },
    'v_omelet_ham': { weight: 189, allergens: ['глютен', 'яйцо', 'молоко'], additives: [], clean_label: 'yellow', composition: 'Омлет, маффин, ветчина, масло.' },
    'v_omelet_cheese': { weight: 173, allergens: ['глютен', 'яйцо', 'молоко'], additives: [], clean_label: 'yellow', composition: 'Омлет, маффин, сыр Чеддер, масло.' },
    'v_scrambled_eggs': { weight: 149, allergens: ['глютен', 'яйцо', 'молоко'], additives: [], clean_label: 'yellow', composition: '2 жареных яйца, маффин, масло.' },
    'v_scrambled_eggs_bacon': { weight: 157, allergens: ['глютен', 'яйцо', 'молоко'], additives: [], clean_label: 'yellow', composition: '2 жареных яйца, маффин, бекон, масло.' },
    'v_scrambled_eggs_ham': { weight: 189, allergens: ['глютен', 'яйцо', 'молоко'], additives: [], clean_label: 'yellow', composition: '2 жареных яйца, маффин, ветчина, масло.' },
    'v_scrambled_eggs_cheese': { weight: 173, allergens: ['глютен', 'яйцо', 'молоко'], additives: [], clean_label: 'yellow', composition: '2 жареных яйца, маффин, сыр Чеддер, масло.' },
    'v_pancakes': { weight: 105, allergens: ['глютен', 'яйцо', 'молоко'], additives: [], clean_label: 'yellow', composition: 'Мука, меланж, вода, сахар, соль, сухое молоко, масло.' },
    'v_toast_cheese': { weight: 70, allergens: ['глютен', 'молоко'], additives: [], clean_label: 'yellow', composition: 'Булочка, сыр плавленый Чеддер.' },

    // --- ПИРОЖКИ ---
    'v_pie_raspberry': { weight: 79, allergens: ['глютен', 'соя'], additives: ['Е306', 'Е536', 'Е172', 'Е1442'], clean_label: 'grey', composition: 'Тесто, начинка ягодная, начинка термостабильная, глазурь.' },
    'v_pie_cherry': { weight: 80, allergens: ['глютен'], additives: ['Е306', 'Е536', 'Е1442'], clean_label: 'grey', composition: 'Тесто, начинка вишневая, глазурь.' },
    'v_pie_forest': { weight: 79, allergens: ['глютен', 'молоко', 'яйцо'], additives: ['Е306', 'Е536', 'Е1442'], clean_label: 'grey', composition: 'Тесто, начинка творожная с ягодами, глазурь.' },

    // --- МОРОЖЕНОЕ ---
    'v_icecream_caramel': { weight: 175, allergens: ['молоко'], additives: [], clean_label: 'yellow', composition: 'Смесь молочная, топпинг Карамель.' },
    'v_icecream_chocolate': { weight: 173, allergens: ['молоко'], additives: [], clean_label: 'yellow', composition: 'Смесь молочная, топпинг Шоколад.' },
    'v_icecream_strawberry': { weight: 172, allergens: ['молоко'], additives: [], clean_label: 'yellow', composition: 'Смесь молочная, топпинг Клубника.' },
    'v_icecream_cone': { weight: 98, allergens: ['молоко', 'глютен'], additives: ['Е471', 'Е412'], clean_label: 'grey', composition: 'Смесь молочная, вафельный рожок.' },
    'v_icecream_deluxe_chocolate': { weight: 201, allergens: ['молоко', 'глютен'], additives: [], clean_label: 'yellow', composition: 'Смесь молочная, топпинг Шоколад, печенье.' },
    'v_icecream_deluxe_caramel': { weight: 203, allergens: ['молоко', 'глютен'], additives: [], clean_label: 'yellow', composition: 'Смесь молочная, топпинг Карамель, печенье.' },
    'v_icecream_deluxe_strawberry': { weight: 200, allergens: ['молоко', 'глютен'], additives: [], clean_label: 'yellow', composition: 'Смесь молочная, топпинг Клубника, печенье.' },
    'v_icecream_maracuja': { weight: 173, allergens: ['молоко'], additives: ['Е412', 'Е440'], clean_label: 'grey', composition: 'Смесь молочная, наполнитель Маракуйя.' },
    'v_icecream_deluxe_blueberry': { weight: 199, allergens: ['молоко', 'глютен'], additives: ['Е1442'], clean_label: 'grey', composition: 'Смесь молочная, топпинг Черника, печенье.' },

    // --- ГОРЯЧИЕ НАПИТКИ ---
    'v_tea_green': { weight: 300, allergens: [], additives: [], clean_label: 'green', composition: 'Вода, чай зеленый.' },
    'v_tea_black': { weight: 300, allergens: [], additives: [], clean_label: 'green', composition: 'Вода, чай черный.' },
    'v_tea_earl_grey': { weight: 300, allergens: [], additives: [], clean_label: 'green', composition: 'Вода, чай черный с бергамотом.' },
    'v_espresso_double': { weight: 70, allergens: [], additives: [], clean_label: 'green', composition: 'Вода, кофе.' },
    'v_americano': { weight: 300, allergens: [], additives: [], clean_label: 'green', composition: 'Вода, кофе.' },
    'v_cappuccino': { weight: 300, allergens: ['молоко'], additives: [], clean_label: 'green', composition: 'Молоко, кофе.' },
    'v_latte': { weight: 300, allergens: ['молоко'], additives: [], clean_label: 'green', composition: 'Молоко, кофе.' },
    'v_flat_white': { weight: 300, allergens: ['молоко'], additives: [], clean_label: 'green', composition: 'Молоко, кофе.' },
    'v_glaze_coffee': { weight: 280, allergens: ['молоко'], additives: [], clean_label: 'yellow', composition: 'Кофе, смесь молочная.' },
    'v_cappuccino_popcorn': { weight: 324, allergens: ['молоко'], additives: [], clean_label: 'yellow', composition: 'Молоко, кофе, сироп.' },
    'v_latte_popcorn': { weight: 324, allergens: ['молоко'], additives: [], clean_label: 'yellow', composition: 'Молоко, кофе, сироп.' },
    'v_alpine_punch': { weight: 330, allergens: [], additives: [], clean_label: 'grey', composition: 'Вода, концентрат.' },

    // --- ХОЛОДНЫЕ НАПИТКИ ---
    'v_tea_lpton_lemon': { weight: 400, allergens: [], additives: ['Е330', 'Е211'], clean_label: 'grey', composition: 'Вода, лёд, сироп Липтон.' },
    'v_tea_lpton_green': { weight: 400, allergens: [], additives: ['Е330', 'Е211'], clean_label: 'grey', composition: 'Вода, лёд, сироп Липтон.' },
    'v_cola': { weight: 400, allergens: [], additives: ['Е150d', 'Е338'], clean_label: 'grey', composition: 'Вода, лёд, сироп Кола.' },
    'v_cola_zero': { weight: 400, allergens: [], additives: ['Е150d', 'Е338'], clean_label: 'grey', composition: 'Вода, лёд, сироп Кола без сахара.' },
    'v_orange': { weight: 400, allergens: [], additives: ['Е330', 'Е950'], clean_label: 'grey', composition: 'Вода, лёд, концентрат Апельсин.' },
    'v_lemon_lime': { weight: 400, allergens: [], additives: ['Е330', 'Е950'], clean_label: 'grey', composition: 'Вода, лёд, концентрат Лимон-Лайм.' },
    'v_juice_apple': { weight: 400, allergens: [], additives: [], clean_label: 'green', composition: 'Вода, сок яблочный.' },
    'v_juice_orange': { weight: 400, allergens: [], additives: [], clean_label: 'green', composition: 'Вода, сок апельсиновый.' },
    'v_fizz_cherry': { weight: 400, allergens: [], additives: ['Е338'], clean_label: 'grey', composition: 'Вода, лёд, концентрат Кола-Вишня.' },

    // --- МОЛОЧНЫЕ КОКТЕЙЛИ ---
    'v_milkshake_strawberry': { weight: 400, allergens: ['молоко'], additives: [], clean_label: 'yellow', composition: 'Смесь молочная, сироп клубничный.' },
    'v_milkshake_vanilla': { weight: 400, allergens: ['молоко'], additives: [], clean_label: 'yellow', composition: 'Смесь молочная, сироп ванильный.' },
    'v_milkshake_chocolate': { weight: 400, allergens: ['молоко'], additives: [], clean_label: 'yellow', composition: 'Смесь молочная, сироп шоколадный.' },
    'v_milkshake_cherry': { weight: 300, allergens: ['молоко'], additives: ['Е163'], clean_label: 'yellow', composition: 'Смесь молочная, наполнитель Черешня.' },
    // --- ОСТАЛЬНЫЕ ЗАВТРАКИ ---
    'v_syrniki': {
        weight: 120,
        allergens: ['глютен', 'молоко', 'яйцо', 'соя'],
        additives: ['Е500ii'],
        clean_label: 'yellow',
        composition: 'Творог 9%, сахар, мука пшеничная, сухари панировочные (мука, крахмал, соль, разрыхлитель), меланж яичный, соль, ароматизатор ваниль.'
    },
    'v_big_breakfast': {
        weight: 192,
        allergens: ['глютен', 'яйцо', 'молоко'],
        additives: [],
        clean_label: 'green',
        composition: 'Омлет (меланж яичный, масло сливочное), маффин, котлета свиная, масло.'
    },
    'v_potato_pancake': {
        weight: 44,
        allergens: ['кунжут', 'молоко', 'глютен', 'диоксид серы'],
        additives: ['E450i'],
        clean_label: 'yellow',
        composition: 'Картофель, масло пальмовое, лук репчатый сушеный, соль, стабилизатор E450i, декстроза.'
    },
    'v_big_breakfast_sausage': {
        weight: 209,
        allergens: ['глютен', 'яйцо', 'молоко', 'орехи', 'соя', 'горчица', 'сельдерей', 'кунжут', 'арахис'],
        additives: [],
        clean_label: 'yellow',
        composition: 'Омлет, сосиски из индейки, маффин, масло сливочное.'
    },
    'v_fresh_roll_sausage': {
        weight: 226,
        allergens: ['глютен', 'горчица', 'яйцо', 'молоко', 'орехи'],
        additives: [],
        clean_label: 'yellow',
        composition: 'Сосиски из индейки, лепешка, омлет, соус горчичный с хреном, салат, помидор, сыр.'
    },
    'v_omelet_sausage': {
        weight: 209,
        allergens: ['глютен', 'яйцо', 'молоко', 'орехи'],
        additives: [],
        clean_label: 'yellow',
        composition: 'Омлет, сосиски из индейки, маффин, масло сливочное.'
    },
    'v_scrambled_eggs_sausage': {
        weight: 209,
        allergens: ['глютен', 'яйцо', 'молоко', 'орехи'],
        additives: [],
        clean_label: 'yellow',
        composition: '2 жареных яйца, сосиски из индейки, маффин, масло сливочное.'
    },

    // --- ТОРТЫ И ПИРОЖНЫЕ ---
    'v_cheesecake_strawberry': {
        weight: 115,
        allergens: ['глютен', 'яйцо', 'молоко', 'соя', 'орехи', 'арахис'],
        additives: ['Е427е', 'Е475', 'Е433', 'Е200', 'Е211', 'Е160а', 'Е330', 'Е450i', 'Е500i'],
        clean_label: 'grey',
        composition: 'Клубника, сыр творожный, мука, сахар, меланж, маргарин (с Е-добавками), молоко, сироп, масло, крахмал, желток, желатин, краситель кармин.'
    },
    'v_tort_chocolate': {
        weight: 112,
        allergens: ['глютен', 'яйцо', 'молоко', 'диоксид серы', 'арахис', 'кунжут', 'орехи'],
        additives: ['Е1414', 'Е471', 'Е450i', 'Е500ii', 'Е466', 'Е160а', 'Е322'],
        clean_label: 'grey',
        composition: 'Сахар, сливки, вода, шоколадные чипсы (с эмульгатором), мука, меланж, масло, смесь для кондитерских изделий (с Е-добавками), темный шоколад, какао, масло сливочное, патока.'
    },
    'v_tvorozhnik': {
        weight: 70,
        allergens: ['молоко', 'яйцо', 'соя', 'глютен', 'орехи', 'кунжут'],
        additives: [],
        clean_label: 'yellow',
        composition: 'Творог 5%, молоко, закваска, волокна, мука, сахар, маргарин, меланж, уксус, разрыхлитель, ароматизатор.'
    },
    'v_potato_cake': {
        weight: 60,
        allergens: ['глютен', 'яйцо', 'молоко', 'соя', 'арахис', 'орехи', 'кунжут'],
        additives: ['Е476'],
        clean_label: 'yellow',
        composition: 'Шоколадная масса, масло сливочное, сгущенное молоко, мука, сахар, меланж, масло, какао, шоколад, молоко сухое, патока, разрыхлители, ароматизатор.'
    },
    'v_macarons': {
        weight: 16,
        allergens: ['молоко', 'яйцо', 'орехи', 'соя', 'арахис'],
        additives: ['Е1442', 'Е407', 'Е160а', 'Е476'],
        clean_label: 'grey',
        composition: 'Миндальная мука, сахар, белок, белая шоколадная масса, сыр творожный, пюре фруктовое, красители (свекольный, каротины, уголь растительный).'
    },
    'v_cheesecake_classic': {
        weight: 125,
        allergens: ['глютен', 'молоко', 'яйцо', 'соя', 'диоксид серы', 'арахис', 'орехи', 'кунжут'],
        additives: ['Е1442', 'Е407', 'Е306', 'Е476', 'Е319', 'Е450i', 'Е500ii'],
        clean_label: 'grey',
        composition: 'Сыр творожный, сливки, меланж, сахар, мука, патока, маргарин, крахмал, молоко, смесь для кондитерских изделий, соль, ароматизатор.'
    },
    'v_tart_cherry': {
        weight: 120,
        allergens: ['молоко', 'яйцо', 'глютен', 'соя', 'арахис', 'орехи'],
        additives: ['Е322', 'Е476', 'Е500ii', 'Е450i', 'Е471'],
        clean_label: 'grey',
        composition: 'Вишня, молоко, мука, сахар, маргарин (с эмульгаторами), шоколад темный, п/ф для желирования, глазурь, меланж, какао, крахмал, смесь сухая.'
    },
    'v_cheesecake_sansebastian': {
        weight: 90,
        allergens: ['молоко', 'яйцо', 'глютен', 'соя', 'арахис', 'орехи'],
        additives: [],
        clean_label: 'yellow',
        composition: 'Сыр сливочный, молоко, меланж, сахар, мука, спред растительно-жировой, крахмал, желток, кислота, консервант, соль.'
    },
    'v_apple_pie': {
        weight: 145,
        allergens: ['глютен', 'яйцо', 'молоко', 'соя', 'орехи', 'арахис'],
        additives: ['Е330', 'Е332', 'Е202', 'Е427с', 'Е475', 'Е433', 'Е200', 'Е160а', 'Е1422', 'Е1414', 'Е401', 'Е450iii', 'Е339ii', 'Е516', 'Е500ii', 'Е450i', 'Е1520'],
        clean_label: 'grey',
        composition: 'Яблоки, мука, полуфабрикат для желирования, сахар, маргарин, вода, меланж, сок, виноград, комплексная добавка, смесь сухая для крема, смесь сухая, желатин, корица, загустители, крахмал, разрыхлители, соль.'
    },
    'v_raspberry_tartlet': {
        weight: 120,
        allergens: ['глютен', 'молоко', 'яйцо', 'соя', 'арахис', 'орехи', 'горчица', 'кунжут', 'рыба', 'сельдерей'],
        additives: ['Е202', 'Е322', 'Е476', 'Е471', 'Е450i', 'Е500ii'],
        clean_label: 'grey',
        composition: 'Малина, мука, сахар, маргарин, молоко, шоколадная масса, крем на растительных маслах, пудра, меланж, желток, сливки, масло, добавка для желирования, краситель, стабилизаторы.'
    },
    'v_nuts_condensed_milk': {
        weight: 88,
        allergens: ['молоко', 'глютен', 'яйцо', 'кунжут', 'орехи', 'соя', 'арахис', 'диоксид серы'],
        additives: ['Е330'],
        clean_label: 'yellow',
        composition: 'Молоко сгущенное, мука, маргарин, сахарная пудра, меланж, сливки, разрыхлитель, вода, комплексная добавка, ароматизатор.'
    },
    'v_cupcake_caramel': {
        weight: 95,
        allergens: ['глютен', 'яйцо', 'молоко', 'соя', 'орехи', 'арахис'],
        additives: ['Е1412'],
        clean_label: 'yellow',
        composition: 'Сыр творожный, сахар, мука, ирис, меланж, масло сливочное, масло подсолнечное, крем сливочный, патока, пудра, молоко сгущенное, карамельная начинка, молоко сухое, разрыхлители, соль, сок лимона, семена ванили.'
    },
    'v_tropical_cake': {
        weight: 90,
        allergens: ['глютен', 'молоко', 'яйцо', 'соя', 'арахис', 'кунжут', 'орехи'],
        additives: [],
        clean_label: 'grey',
        composition: 'Молоко сгущенное, сыр творожный, вода, сахар, меланж, молоко, мука, пюре фруктовое, белый шоколад, кокосовое масло, желатин, крахмал, масло, красители (куркумин, хлорофиллы), разрыхлитель, уксус.'
    },
    'v_profiterole_caramel': {
        weight: 40,
        allergens: ['молоко', 'яйцо', 'глютен', 'соя', 'арахис', 'кунжут', 'орехи'],
        additives: [],
        clean_label: 'yellow',
        composition: 'Молоко, меланж, сливки, мука, вода, масло сливочное, сахар, молоко сгущенное, шоколад молочный, патока, желатин, соль.'
    },

    // --- ВЫПЕЧКА ---
    'v_croissant': {
        weight: 62,
        allergens: ['глютен', 'соя', 'молоко', 'яйцо', 'орехи', 'арахис', 'сельдерей', 'горчица', 'кунжут', 'люпин', 'аспартам', 'рыба', 'ракообразные'],
        additives: ['Е472е', 'Е412', 'Е415', 'Е300', 'Е920'],
        clean_label: 'yellow',
        composition: 'Мука, масло сливочное, вода, меланж, дрожжи, сахар, молоко, сухое молоко, соль, улучшитель (клейковина, эмульгатор, антиокислитель, ферменты).'
    },
    'v_croissant_classic': {
        weight: 68,
        allergens: ['глютен', 'молоко', 'яйцо', 'соя', 'орехи', 'сельдерей', 'рыба', 'горчица', 'кунжут', 'сульфиты', 'ракообразные', 'моллюски'],
        additives: ['Е472е', 'Е412', 'Е415', 'Е300', 'Е920', 'Е471', 'Е407', 'Е339ii'],
        clean_label: 'yellow',
        composition: 'Мука, вода, масло сливочное, сахар, соль, дрожжи, улучшитель (клейковина, эмульгатор, загустители, антиокислитель, ферменты), крем на растительных маслах (вода, масло, белок, крахмал, эмульгатор, стабилизатор, регулятор, краситель), декстроза.'
    },
    'v_cookie_chocolate': {
        weight: 70,
        allergens: ['глютен', 'яйцо', 'молоко', 'орехи', 'арахис', 'кунжут', 'соя'],
        additives: ['Е450i', 'Е500ii'],
        clean_label: 'yellow',
        composition: 'Мука, жир кондитерский, меланж, коричневый сахар, сахар, инвертный сироп, шоколад молочный, шоколад белый, шоколад темный, какао, пекарский порошок, разрыхлитель, соль.'
    },
    'v_cookie_raspberry': {
        weight: 75,
        allergens: ['глютен', 'яйцо', 'молоко', 'соя', 'диоксид серы', 'арахис', 'орехи'],
        additives: [],
        clean_label: 'yellow',
        composition: 'Мука, маргарин, сахар коричневый, шоколад белый, сахар, продукты яичные, сыворотка, малина, разрыхлитель, соль, ароматизатор.'
    },
    'v_croissant_chocolate': {
        weight: 72,
        allergens: ['глютен', 'яйцо', 'молоко', 'соя', 'орехи', 'арахис', 'кунжут'],
        additives: ['Е472с', 'Е475', 'Е200', 'Е211', 'Е160а', 'Е330', 'Е471', 'Е433', 'Е322', 'Е920', 'Е1414', 'Е401', 'Е339ii', 'Е450iii', 'Е202', 'Е516'],
        clean_label: 'grey',
        composition: 'Тесто (мука, вода, маргарин, дрожжи, сахар, меланж, соль, улучшитель), начинка (декстроза, вода, сгущенное молоко, влагоудерживающий агент, сахар, фундук, загустители, жир, какао, эмульгаторы, ароматизаторы, консервант, краситель), пралине, какао, смесь сухая, мука, масло, сахар, миндальная мука, крахмал, посыпка, крем.'
    }
};