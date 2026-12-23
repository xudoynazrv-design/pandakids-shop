(() => {
  "use strict";
  const CFG = window.SHOP_CONFIG || {};
  const tg = window.Telegram && window.Telegram.WebApp;
  const IN_TG = !!(tg && tg.initData);
  const APP_V = 108;
  const DEMO = !CFG.API_URL;
  const $ = (s) => document.querySelector(s);
  const app = $("#app");
  const root = document.documentElement;

  // ---------- Tillar ----------
  const LANGS = [["uz", "O‘zbekcha", "UZ"], ["ru", "Русский", "RU"], ["en", "English", "EN"]];
  const T = {
    hi: ["Assalomu alaykum", "Здравствуйте", "Hello"],
    shop: ["do‘koni", "магазин", "store"],
    search_ph: ["Kalyaska, taglik, o‘yinchoq...", "Коляска, подгузники, игрушки...", "Stroller, diapers, toys..."],
    all: ["Hammasi", "Все", "All"],
    sale: ["🔥 Chegirmalar", "🔥 Скидки", "🔥 Sale"],
    popular: ["⭐ Ko‘p sotilgan", "⭐ Хиты продаж", "⭐ Best sellers"],
    sections: ["Bo‘limlar", "Разделы", "Categories"],
    for_you: ["✨ Siz uchun", "✨ Для вас", "✨ For you"], picks: ["💡 Sizga yoqishi mumkin", "💡 Вам может понравиться", "💡 You may like"],
    results: ["Qidiruv natijasi", "Результаты поиска", "Search results"],
    nothing: ["Hech narsa topilmadi", "Ничего не найдено", "Nothing found"],
    pcs: ["ta", "шт", "items"],
    soon_cat: ["Bu bo‘limdagi mahsulotlar tez orada qo‘shiladi.<br>Do‘konda bor-yo‘qligi va narxini adminlardan so‘rang.", "Товары этого раздела скоро появятся.<br>О наличии и цене спросите у админов.", "Products in this category are coming soon.<br>Ask our admins about availability and price."],
    add_cart: ["＋ Savatga", "＋ В корзину", "＋ Add to cart"],
    ask_price: ["Narxini so‘rang", "Цена по запросу", "Ask for price"],
    soon: ["Tez kunda", "Скоро", "Coming soon"],
    video: ["▶ Video", "▶ Видео", "▶ Video"],
    video_btn: ["To‘liq video obzorni ko‘ring", "Смотрите полный видеообзор", "Watch the full video review"],
    video_sub: ["Instagram'da ochiladi", "Откроется в Instagram", "Opens in Instagram"],
    cart: ["Savat", "Корзина", "Cart"], clear: ["Tozalash", "Очистить", "Clear"],
    cart_empty: ["Savat bo‘sh", "Корзина пуста", "Your cart is empty"], cart_empty_h: ["Keling, birga to‘ldiramiz! 🧸", "Давайте наполним её вместе! 🧸", "Let's fill it together! 🧸"],
    bd_title: ["🏅 Yutuqlarim", "🏅 Мои награды", "🏅 My badges"], start: ["Xaridni boshlash", "Начать покупки", "Start shopping"],
    goods: ["Mahsulotlar", "Товары", "Items"], delivery: ["Yetkazib berish", "Доставка", "Delivery"], agreed: ["kelishiladi", "по договорённости", "by agreement"], total: ["Jami", "Итого", "Total"],
    checkout: ["Rasmiylashtirish", "Оформление", "Checkout"], your_name: ["Ismingiz", "Ваше имя", "Your name"], name: ["Ism", "Имя", "Name"],
    phone: ["Telefon raqam", "Номер телефона", "Phone number"], how_get: ["Olish usuli", "Способ получения", "How to receive"],
    pick_store: ["Qaysi filialdan olib ketasiz?", "Из какого филиала заберёте?", "Which store will you pick up from?"], pick_store_err: ["Filialni tanlang", "Выберите филиал", "Choose a store"],
    deliv: ["📦 BTS pochta orqali", "📦 Почтой BTS", "📦 Via BTS post"], pickup: ["🏬 Do‘kondan olib ketish", "🏬 Самовывоз", "🏬 Pick up in store"],
    address: ["Manzil: viloyat, tuman va BTS filiali", "Адрес: область, район и отделение BTS", "Address: region, district and BTS office"], addr_ph: ["Masalan: Farg‘ona viloyati, Quva tumani, BTS filiali", "Например: Ферганская обл., Кувинский р-н, отделение BTS", "E.g.: Fergana region, Quva district, BTS office"],
    bts_note: ["📦 To‘lovdan keyin mahsulotni BTS pochta orqali jo‘natamiz — uni o‘zingizga yaqin BTS filialidan olasiz. To‘lov oldindan, kartaga o‘tkazma bilan.", "📦 После оплаты отправим товар почтой BTS — вы заберёте его в ближайшем отделении BTS. Оплата заранее, переводом на карту.", "📦 After payment we ship via BTS post — you pick it up at your nearest BTS office. Prepayment by card transfer."],
    bts: ["BTS pochta", "Почта BTS", "BTS post"], pre_card: ["💳 Kartaga o‘tkazma (oldindan)", "💳 Перевод на карту (предоплата)", "💳 Card transfer (prepaid)"],
    payment: ["To‘lov", "Оплата", "Payment"], cash: ["💵 Naqd", "💵 Наличные", "💵 Cash"], card: ["💳 Kartaga o‘tkazma", "💳 Перевод на карту", "💳 Card transfer"],
    comment: ["Izoh (ixtiyoriy)", "Комментарий (необязательно)", "Comment (optional)"], comment_ph: ["Rangi, qo‘ng‘iroq vaqti...", "Цвет, время звонка...", "Color, call time..."],
    thanks: ["Rahmat!", "Спасибо!", "Thank you!"], accepted: ["Buyurtmangiz qabul qilindi", "Ваш заказ принят", "Your order has been received"],
    op_call: ["Operatorimiz tez orada siz bilan bog‘lanadi.", "Наш оператор скоро свяжется с вами.", "Our operator will contact you soon."],
    to_home: ["Bosh sahifaga", "На главную", "Home"], my_orders: ["Buyurtmalarim", "Мои заказы", "My orders"],
    nt_h: ["Bildirishnomalar", "Уведомления", "Notifications"], nt_empty: ["Hozircha bildirishnoma yo‘q. Buyurtma holati va yangiliklar shu yerda chiqadi.", "Пока нет уведомлений. Здесь появятся статус заказа и новости.", "No notifications yet. Order updates and news will appear here."],
    nt_new: ["yangi", "новое", "new"], nt_open: ["Ochish", "Открыть", "Open"], nt_order: ["Buyurtmani ko‘rish", "Посмотреть заказ", "View order"], nt_prod: ["Mahsulotni ko‘rish", "Посмотреть товар", "View product"], nt_shop: ["Do‘konni ochish", "Открыть магазин", "Open shop"], nt_cart: ["Savatni ochish", "Открыть корзину", "Open cart"], nt_gone: ["Bu mahsulot hozir do‘konda yo‘q", "Этого товара сейчас нет", "This product is unavailable now"],
    n_home: ["Bosh", "Главная", "Home"], n_cats: ["Bo‘limlar", "Каталог", "Catalog"], n_cart: ["Savat", "Корзина", "Cart"], n_orders: ["Buyurtmalar", "Заказы", "Orders"], n_profile: ["Profil", "Профиль", "Profile"],
    refresh: ["Yangilash", "Обновить", "Refresh"], retry: ["Qayta urinish", "Повторить", "Retry"], loading: ["Yuklanmoqda...", "Загрузка...", "Loading..."],
    open_in_tg: ["Buyurtmalaringizni ko‘rish uchun do‘konni Telegram'dagi bot orqali oching.", "Откройте магазин через бота в Telegram, чтобы увидеть заказы.", "Open the store via the Telegram bot to see your orders."],
    no_orders: ["Hali buyurtma bermagansiz", "У вас пока нет заказов", "No orders yet"],
    profile: ["Profil", "Профиль", "Profile"], guest: ["Mehmon", "Гость", "Guest"], no_phone: ["Raqam tasdiqlanmagan", "Номер не подтверждён", "Phone not confirmed"],
    invite: ["Do‘stlarni taklif qiling", "Пригласите друзей", "Invite friends"], invite_sub: ["Panda Kids botini ulashing", "Поделитесь ботом Panda Kids", "Share the Panda Kids bot"],
    adm_admins: ["👮 Adminlar", "👮 Админы", "👮 Admins"], adm_bk: ["💾 Zaxira nusxa", "💾 Резервная копия", "💾 Backup"],
    adm_u_ph: ["@username", "@username", "@username"], adm_add_b: ["＋ Qo‘shish", "＋ Добавить", "＋ Add"],
    adm_u_hint: ["Yangi admin Telegram username'ini yozing. U botga birinchi kirganda shu akkauntga bog‘lanadi — username boshqaga o‘tsa ham begona odam admin bo‘lolmaydi. O‘zingizni o‘chira olmaysiz. Har bir o‘zgarish admin guruhiga yoziladi.", "Введите Telegram username нового админа. При первом входе он привязывается к этому аккаунту. Себя удалить нельзя. Каждое изменение пишется в группу админов.", "Enter the new admin's Telegram username. It binds to that account on first login. You can't remove yourself. Every change is posted to the admin group."],
    adm_bound: ["✅ kirgan", "✅ входил", "✅ logged in"], adm_unbound: ["⏳ hali kirmagan", "⏳ ещё не входил", "⏳ not yet"], adm_me: ["siz", "вы", "you"],
    adm_del_q: ["Adminlikdan olinsinmi?", "Убрать из админов?", "Remove this admin?"],
    bk_hint: ["Har yakshanba kechasi butun jadval (buyurtmalar, mijozlar, mahsulotlar) Google Drive'dagi alohida papkaga nusxalanadi. Oxirgi 8 ta nusxa saqlanadi.", "Каждое воскресенье ночью вся таблица копируется в отдельную папку Google Drive. Хранятся последние 8 копий.", "Every Sunday night the whole sheet is copied to a separate Google Drive folder. The last 8 copies are kept."],
    bk_last: ["Oxirgi nusxa", "Последняя копия", "Last copy"], bk_none: ["hali yo‘q", "ещё нет", "none yet"], bk_now: ["💾 Hozir nusxa olish", "💾 Сделать копию сейчас", "💾 Back up now"],
    bk_folder: ["📁 Papkani ochish", "📁 Открыть папку", "📁 Open folder"], bk_done: ["✅ Nusxa olindi", "✅ Копия создана", "✅ Backed up"],
    trek_go: ["🚚 Posilkam qayerda?", "🚚 Где посылка?", "🚚 Track parcel"], trek_copy: ["📋 Nusxalash", "📋 Копировать", "📋 Copy"],
    cd_left: ["⏰ Aksiya tugashiga", "⏰ До конца акции", "⏰ Sale ends in"], cd_day: ["kun", "дн", "d"], cd_end: ["Aksiya tugadi", "Акция закончилась", "Sale ended"],
    f_saleend: ["⏰ Aksiya tugash vaqti (ixtiyoriy)", "⏰ Конец акции (необязательно)", "⏰ Sale end (optional)"],
    h_sale: ["Eski narx yozilgan bo‘lsa, mahsulotda sanoq chiqadi. Vaqt tugaganda narx o‘zi eski narxga qaytadi.", "Если указана старая цена, на товаре появится таймер. Когда время выйдет, цена сама вернётся к старой.", "With an old price set, a countdown shows. When it ends the price returns to the old one."],
    sup_t: ["🛠 Botda muammo bo‘lsa", "🛠 Проблема с ботом?", "🛠 Problem with the bot?"],
    sup_h: ["Ilova ochilmasa, buyurtma o‘tmasa yoki biror narsa ishlamasa — qo‘ng‘iroq qiling, yordam beramiz.", "Если приложение не открывается, заказ не проходит или что-то не работает — позвоните, поможем.", "If the app won't open, an order fails or something doesn't work — call us and we'll help."],
    kid_t: ["👶 Farzandim", "👶 Мой ребёнок", "👶 My child"], kid_l: ["Tug‘ilgan oyi va yili", "Месяц и год рождения", "Birth month and year"],
    kid_h: ["6 oylik, 1 yosh, 2 yosh... bo‘lganda shu yoshga mos mahsulotlar haqida bir marta xabar beramiz.", "Когда ребёнку исполнится 6 мес, 1 год, 2 года... сообщим о подходящих товарах.", "At 6 months, 1 year, 2 years... we will tell you about suitable products."],
    kid_saved: ["✅ Saqlandi", "✅ Сохранено", "✅ Saved"], kid_del: ["O‘chirish", "Удалить", "Remove"],
    my_info: ["👤 Ma’lumotlarim", "👤 Мои данные", "👤 My details"], my_addr: ["📍 Manzilim (yetkazib berish uchun)", "📍 Мой адрес (для доставки)", "📍 My address (for delivery)"],
    autofill: ["Bu ma’lumotlar buyurtma berishda avtomatik to‘ldiriladi.", "Эти данные подставятся при оформлении заказа.", "These details are filled in automatically at checkout."],
    pay_methods: ["💳 To‘lov usullari", "💳 Способы оплаты", "💳 Payment methods"], pay_val: ["Naqd · Kartaga o‘tkazma", "Наличные · Перевод на карту", "Cash · Card transfer"],
    help: ["Yordam", "Помощь", "Help"], settings: ["⚙️ Sozlamalar", "⚙️ Настройки", "⚙️ Settings"], language: ["🌐 Til", "🌐 Язык", "🌐 Language"], theme: ["🎨 Mavzu", "🎨 Тема", "🎨 Theme"],
    th_day: ["☀️ Kun", "☀️ День", "☀️ Day"], th_night: ["🌙 Tun", "🌙 Ночь", "🌙 Night"], th_season: ["Fasl", "Сезон", "Season"],
    contacts: ["📍 Aloqa va manzillar", "📍 Контакты и адреса", "📍 Contacts and addresses"], phones: ["☎️ Telefonlar", "☎️ Телефоны", "☎️ Phones"],
    admins: ["💬 Adminlar", "💬 Админы", "💬 Admins"], follow: ["🌐 Bizni kuzating", "🌐 Мы в соцсетях", "🌐 Follow us"], on_map: ["🗺 Xaritada", "🗺 На карте", "🗺 On map"],
    store: ["Do‘kon", "Магазин", "Store"], fill_red: ["Iltimos, qizil joylarni to‘ldiring", "Пожалуйста, заполните красные поля", "Please fill in the red fields"],
    send_fail: ["Yuborib bo‘lmadi. Internetni tekshirib, qayta bosing.", "Не удалось отправить. Проверьте интернет и попробуйте снова.", "Couldn't send. Check your connection and try again."],
    sending: ["Yuborilmoqda...", "Отправка...", "Sending..."], order_btn: ["Buyurtma berish", "Оформить заказ", "Place order"], to_checkout: ["Rasmiylashtirish →", "Оформить →", "Checkout →"],
    reviews: ["⭐ Izohlar", "⭐ Отзывы", "⭐ Reviews"], no_reviews: ["Hali izoh yo‘q. Birinchi bo‘lib fikr bildiring!", "Отзывов пока нет. Будьте первым!", "No reviews yet. Be the first!"],
    your_review: ["Fikringizni yozing", "Напишите отзыв", "Write your review"], review_ph: ["Mahsulot sizga yoqdimi? Sifati, o‘lchami, yetkazib berish...", "Понравился товар? Качество, размер, доставка...", "Did you like it? Quality, size, delivery..."],
    send: ["Yuborish", "Отправить", "Send"], pick_stars: ["Yulduzchani tanlang", "Выберите оценку", "Choose a rating"], review_ok: ["Rahmat! Izohingiz qo‘shildi ⭐", "Спасибо! Отзыв добавлен ⭐", "Thanks! Your review was added ⭐"],
    review_tg: ["Izoh qoldirish uchun do‘konni Telegram'da oching.", "Чтобы оставить отзыв, откройте магазин в Telegram.", "Open the store in Telegram to leave a review."],
    lang_changed: ["Til: O‘zbekcha", "Язык: русский", "Language: English"],
    faq: ["Ko‘p so‘raladigan savollar", "Частые вопросы", "Frequently asked questions"], write_admin: ["✍️ Adminga yozish", "✍️ Написать админу", "✍️ Message admin"],
    // admin
    adm: ["🛠 Admin panel", "🛠 Админ-панель", "🛠 Admin panel"], adm_add: ["➕ Mahsulot qo‘shish", "➕ Добавить товар", "➕ Add product"], adm_edit: ["✏️ Tahrirlash", "✏️ Изменить", "✏️ Edit"],
    adm_del: ["🗑 O‘chirish", "🗑 Удалить", "🗑 Delete"], adm_sold: ["❌ Tugadi", "❌ Нет в наличии", "❌ Sold out"], adm_back: ["✅ Sotuvga qaytarish", "✅ В продажу", "✅ Back in stock"],
    adm_pop: ["⭐ Mashhur", "⭐ Хит", "⭐ Popular"], adm_unpop: ["☆ Mashhurdan olish", "☆ Убрать из хитов", "☆ Unmark popular"],
    adm_cat_add: ["➕ Bo‘lim qo‘shish", "➕ Добавить раздел", "➕ Add category"], adm_sub_add: ["➕ Ichki bo‘lim", "➕ Подраздел", "➕ Subcategory"], adm_cat_edit: ["✏️ Bo‘limni tahrirlash", "✏️ Изменить раздел", "✏️ Edit category"],
    adm_banners: ["🖼 Bannerlar", "🖼 Баннеры", "🖼 Banners"], adm_banner_add: ["➕ Banner qo‘shish", "➕ Добавить баннер", "➕ Add banner"], adm_sheet: ["📊 Jadvalni ochish", "📊 Открыть таблицу", "📊 Open spreadsheet"],
    f_name: ["Nomi", "Название", "Name"], f_cat: ["Bo‘lim", "Раздел", "Category"], f_price: ["Narx (so‘m)", "Цена (сум)", "Price (sum)"], f_old: ["Eski narx — chegirma uchun (ixtiyoriy)", "Старая цена — для скидки (необязательно)", "Old price — for a discount (optional)"],
    f_desc: ["Tavsif", "Описание", "Description"], f_video: ["Instagram video havolasi (ixtiyoriy)", "Ссылка на видео в Instagram (необязательно)", "Instagram video link (optional)"],
    f_photos: ["Rasmlar (bir nechta bo‘lishi mumkin)", "Фото (можно несколько)", "Photos (several allowed)"], f_add_photo: ["📷 Rasm qo‘shish", "📷 Добавить фото", "📷 Add photo"],
    f_avail: ["Sotuvda bor", "В наличии", "In stock"], f_popular: ["Ko‘p sotilgan (bosh sahifada)", "Хит продаж (на главной)", "Best seller (on home)"],
    f_icon: ["Belgi (emoji)", "Значок (эмодзи)", "Icon (emoji)"], f_cat2: ["2-bo‘lim (ixtiyoriy)", "2-й раздел (необязательно)", "2nd category (optional)"], f_parent: ["Qaysi bo‘lim ichida", "Внутри раздела", "Inside category"], f_top: ["— Asosiy bo‘lim —", "— Основной раздел —", "— Top level —"],
    f_title: ["Sarlavha", "Заголовок", "Title"], f_text: ["Matn", "Текст", "Text"], f_link: ["Havola (Instagram, aksiya...)", "Ссылка (Instagram, акция...)", "Link (Instagram, promo...)"], f_image: ["Rasm", "Изображение", "Image"],
    f_ai: ["✨ Nom va tavsifni AI o‘zi yozsin (rasmga qarab)", "✨ ИИ сам напишет название и описание (по фото)", "✨ AI writes the name and description (from the photo)"],
    h_ai: ["Nomni oddiy yozing, tavsifni bo‘sh qoldiring — saqlaganda AI nomni chiroyli qiladi va to‘liq tavsif yozadi. Video havola bo‘lsa, tavsif boshida «🎬 Video obzori bor» chiqadi.", "Напишите простое название, описание оставьте пустым — ИИ всё сделает при сохранении.", "Type a simple name, leave the description empty — AI does the rest on save."],
    ai_btn: ["✨ AI bilan hozir yozish", "✨ Написать с ИИ сейчас", "✨ Write with AI now"], ai_busy: ["✨ AI yozmoqda...", "✨ ИИ пишет...", "✨ AI is writing..."], ai_done: ["✨ Tayyor — tekshirib, saqlang", "✨ Готово — проверьте и сохраните", "✨ Done — check and save"],
    save: ["💾 Saqlash", "💾 Сохранить", "💾 Save"], saving: ["Saqlanmoqda...", "Сохранение...", "Saving..."], saved: ["✅ Saqlandi", "✅ Сохранено", "✅ Saved"], deleted: ["🗑 O‘chirildi", "🗑 Удалено", "🗑 Deleted"],
    confirm_del: ["Rostdan o‘chirilsinmi? Buni qaytarib bo‘lmaydi.", "Удалить? Это нельзя отменить.", "Delete? This cannot be undone."],
    hide: ["🙈 Yashirish", "🙈 Скрыть", "🙈 Hide"], new_product: ["Yangi mahsulot", "Новый товар", "New product"], edit_product: ["Mahsulotni tahrirlash", "Изменить товар", "Edit product"],
    cat_form: ["Bo‘lim", "Раздел", "Category"], banner_form: ["Banner", "Баннер", "Banner"], adm_hint: ["O‘zgarishlar do‘konda darhol ko‘rinadi.", "Изменения сразу видны в магазине.", "Changes appear in the store right away."],
    up_h: ["🧺 Buni ham olasizmi?", "🧺 Возьмёте ещё?", "🧺 Add this too?"], also_h: ["🤝 Birga olishadi", "🤝 Покупают вместе", "🤝 Bought together"],
    wrap_t: ["🎁 Sovg‘a qilib o‘rash", "🎁 Подарочная упаковка", "🎁 Gift wrap"], wrap_free: ["bepul", "бесплатно", "free"], wrap_line: ["🎁 Sovg‘a o‘rash", "🎁 Упаковка", "🎁 Gift wrap"],
    wrap_sub: ["Chiroyli qadoqlab, ichiga tabrik yozuvini qo‘yamiz", "Красиво упакуем и вложим открытку", "We wrap it nicely and add a greeting card"],
    wrap_note: ["✍️ Tabrik yozuvi (ixtiyoriy)", "✍️ Текст открытки (необязательно)", "✍️ Greeting card text (optional)"], wrap_ph: ["Masalan: Tug‘ilgan kuning muborak, Ali! 🎉", "Например: С днём рождения, Али! 🎉", "e.g. Happy birthday, Ali! 🎉"],
    b_set: ["📦 To‘plam", "📦 Набор", "📦 Set"], set_in: ["📦 To‘plam ichida", "📦 В наборе", "📦 In this set"], sets_h: ["📦 Tayyor to‘plamlar", "📦 Готовые наборы", "📦 Ready sets"],
    set_save: ["Alohida olsangiz {a} — to‘plamda {s} tejaysiz 🔥", "По отдельности {a} — в наборе экономия {s} 🔥", "Separately {a} — you save {s} with the set 🔥"],
    f_set: ["📦 To‘plam tarkibi (ixtiyoriy)", "📦 Состав набора (необязательно)", "📦 Set contents (optional)"], set_pick: ["+ Mahsulot qo‘shish…", "+ Добавить товар…", "+ Add product…"],
    h_set: ["Bir nechta mahsulotni bitta to‘plam qilib, arzonroq narxda soting. Narxni yuqorida o‘zingiz yozasiz. Tarkibdagi biror mahsulot tugasa, to‘plam ham o‘zi «tugagan» bo‘ladi; buyurtmada tarkibdagilar ombordan ayiriladi.",
      "Продавайте несколько товаров одним набором дешевле. Цену укажите выше. Если товар из набора закончится, набор тоже станет «нет в наличии»; при заказе остатки списываются.",
      "Sell several products as one cheaper set. Set the price above. If an item runs out, the set becomes unavailable; ordered items are deducted from stock."],
    set_sum: ["Alohida narxi jami: {a}", "Отдельно в сумме: {a}", "Separately in total: {a}"],
    gift_left: ["Yana {s} qo‘shsangiz — {g} 🎁", "Добавьте ещё {s} — {g} 🎁", "Add {s} more — {g} 🎁"], gift_ok: ["🎉 Tabriklaymiz! Sizga {g}", "🎉 Поздравляем! Вам {g}", "🎉 Congrats! You get {g}"],
    rv_photo: ["📷 Rasm qo‘shish", "📷 Добавить фото", "📷 Add photo"], rv_photo_x: ["Rasmni olib tashlash", "Убрать фото", "Remove photo"],
    rv_bonus: ["🎁 Mahsulot rasmi bilan izoh qoldirsangiz — {b}lik promokod sovg‘a!", "🎁 Оставьте отзыв с фото товара — промокод на {b} в подарок!", "🎁 Leave a review with a photo — get a {b} promo code!"],
    sold_w: ["Bu hafta {n} ta sotildi", "{n} шт. продано за неделю", "{n} sold this week"],
    rv_chan: ["📢 Eng yaxshi fikrlar Panda Kids kanalida chiqadi!", "📢 Лучшие отзывы публикуем в канале Panda Kids!", "📢 The best reviews are featured on the Panda Kids channel!"],
    rv_bonus2: ["🎁 Izoh qoldirsangiz — {b}lik promokod sovg‘a!", "🎁 Оставьте отзыв — промокод на {b} в подарок!", "🎁 Leave a review — get a {b} promo code!"],
    rv_bonus_ok: ["🎁 Bonus promokod botga yuborildi!", "🎁 Бонусный промокод отправлен в бот!", "🎁 Bonus promo code sent to the bot!"],
    adm_srch: ["🔍 Qidiruvlar"], srch_h: ["Mijozlar ilovada nimani qidirgani. «Topolmadi» ro‘yxatidagi narsalarni olib kelish yoki mahsulot nomiga qo‘shish kerak. Har dushanba hisobot guruhga ham keladi."],
    deal_h: ["⚡ Kun mahsuloti", "⚡ Товар дня", "⚡ Deal of the day"], deal_sub: ["Faqat bugun shu narxda!", "Только сегодня по этой цене!", "Today only at this price!"],
    ball_use: ["🪙 Ballarni ishlatish", "🪙 Использовать баллы", "🪙 Use points"], ball_have: ["Sizda {b} ball bor (1 ball = 1 so‘m)", "У вас {b} баллов (1 балл = 1 сум)", "You have {b} points (1 point = 1 sum)"],
    ball_line: ["🪙 Ball", "🪙 Баллы", "🪙 Points"], ball_my: ["🪙 Ballarim", "🪙 Мои баллы", "🪙 My points"],
    ball_h: ["Har to‘langan xariddan {p}% ball qaytadi. Keyingi xaridda «Rasmiylashtirish»da ishlatasiz.", "С каждой оплаченной покупки возвращается {p}% баллами. Используйте их при оформлении.", "Get {p}% back in points on every paid order. Use them at checkout."],
    img_busy: ["📷 Rasm tahlil qilinmoqda...", "📷 Анализ фото...", "📷 Analyzing photo..."], img_res: ["📷 Rasm bo‘yicha: {w}", "📷 По фото: {w}", "📷 By photo: {w}"],
    img_none: ["O‘xshash mahsulot topilmadi. Nomini yozib qidirib ko‘ring.", "Похожих товаров нет. Попробуйте поиск по названию.", "No similar products. Try searching by name."], img_x: ["✕ Yopish", "✕ Закрыть", "✕ Close"],
    ask_t: ["🎁 Sizni yaxshiroq bilaylik", "🎁 Давайте познакомимся", "🎁 Let's get to know you"],
    ask_h: ["Tug‘ilgan kuningizda sovg‘a chegirma, farzandingiz yoshiga mos mahsulotlar haqida xabar beramiz.", "Подарим скидку на день рождения и подскажем товары по возрасту ребёнка.", "We'll gift you a birthday discount and suggest products for your child's age."],
    ask_bd: ["🎂 Tug‘ilgan kuningiz", "🎂 Ваш день рождения", "🎂 Your birthday"], ask_kid: ["👶 Farzandingiz tug‘ilgan oy va yil", "👶 Месяц и год рождения ребёнка", "👶 Child's birth month and year"],
    ask_later: ["Keyinroq", "Позже", "Later"],
    sub_v: ["📢 Kanalimizga obuna bo‘ling — yangi mahsulot va chegirmalarni birinchi bo‘lib ko‘rasiz|🎁 Aksiya va sovg‘alar avval kanalda e’lon qilinadi — obuna bo‘lib qo‘ying|👥 Guruhimizda ota-onalar maslahatlashadi — qo‘shiling, savolingizga tez javob olasiz|🔥 Eng arzon narxlar va yangi kelgan mahsulotlar — kanalimizda",
      "📢 Подпишитесь на наш канал — новинки и скидки первыми|🎁 Акции и подарки сначала объявляются в канале|👥 В нашей группе родители советуются — присоединяйтесь|🔥 Лучшие цены и новинки — в нашем канале",
      "📢 Follow our channel — see new items and discounts first|🎁 Sales and gifts are announced in the channel first|👥 Parents share tips in our group — join us|🔥 Best prices and new arrivals — in our channel"],
    sub_h: ["Obuna bo‘lib qo‘ysangiz, hech narsani o‘tkazib yubormaysiz 🐼", "Подпишитесь, чтобы ничего не пропустить 🐼", "Subscribe so you never miss anything 🐼"],
    sub_ch: ["📢 Kanalga obuna bo‘lish", "📢 Подписаться на канал", "📢 Join channel"], sub_gr: ["👥 Guruhga qo‘shilish", "👥 Вступить в группу", "👥 Join group"], ask_ok: ["Rahmat! Ma'lumotlaringiz saqlandi 🎁", "Спасибо! Сохранено 🎁", "Thanks! Saved 🎁"],
    adm_people: ["📈 Foydalanuvchilar"], pp_h: ["Botga kirgan hamma odam: qachon qo‘shilgan, oxirgi marta qachon ilovani ochgan, necha marta kirgan, telefoni, tug‘ilgan kuni, farzand yoshi va xaridlari."],
    pp_all: ["Hammasi"], pp_today: ["Bugun kirgan"], pp_new: ["Yangi (7 kun)"], pp_buy: ["Xaridor"], pp_nobuy: ["Xarid qilmagan"],
    bg_fail: ["⚠️ Saqlanmadi", "⚠️ Не сохранено", "⚠️ Not saved"], bg_wait: ["⏳ Saqlanmoqda — ilovani 5 soniya yopmang", "⏳ Сохраняется — не закрывайте 5 секунд", "⏳ Saving — keep the app open 5 seconds"],
    rv_count: ["ta izoh", "отзывов", "reviews"], demo: ["🧪 Namuna rejim: buyurtmalar hech qayerga yuborilmaydi.", "🧪 Демо-режим: заказы никуда не отправляются.", "🧪 Demo mode: orders are not sent anywhere."],
    net_err: ["Katalogni yuklab bo‘lmadi.<br>Internetni tekshirib, qayta oching.", "Не удалось загрузить каталог.<br>Проверьте интернет.", "Couldn't load the catalog.<br>Check your connection."],
    new_arr: ["🆕 Yangi kelganlar", "🆕 Новинки", "🆕 New arrivals"], b_new: ["Yangi", "Новинка", "New"],
    favs: ["❤️ Sevimlilar", "❤️ Избранное", "❤️ Favorites"], fav_empty: ["Hali hech narsa saqlanmagan.<br>Mahsulotdagi ♡ belgisini bosing.", "Пока пусто.<br>Нажмите ♡ на товаре.", "Nothing saved yet.<br>Tap ♡ on a product."],
    fav_add: ["❤️ Sevimlilarga qo‘shildi", "❤️ Добавлено в избранное", "❤️ Added to favorites"], fav_rm: ["Sevimlilardan olindi", "Удалено из избранного", "Removed from favorites"],
    similar: ["👀 Buni ham ko‘rishadi", "👀 Смотрят также", "👀 You may also like"],
    gift_btn: ["🎁 Sovg‘a tanlashga yordam", "🎁 Помощь в выборе подарка", "🎁 Gift finder"], gift_sub: ["Yosh, kim uchun va byudjetni tanlang — mosini topamiz", "Выберите возраст, для кого и бюджет — подберём", "Pick age, who it's for and budget — we'll find it"],
    gift_h: ["🎁 Sovg‘a tanlash", "🎁 Выбор подарка", "🎁 Gift finder"], gift_age: ["👶 Necha yosh?", "👶 Возраст?", "👶 Age?"], gift_who: ["👧👦 Kim uchun?", "👧👦 Для кого?", "👧👦 For whom?"],
    gift_girl: ["👧 Qiz bola", "👧 Девочка", "👧 Girl"], gift_boy: ["👦 O‘g‘il bola", "👦 Мальчик", "👦 Boy"], gift_any: ["🤝 Farqi yo‘q", "🤝 Не важно", "🤝 Any"],
    gift_bud: ["💰 Byudjet", "💰 Бюджет", "💰 Budget"], gift_res: ["✨ Sizga mos sovg‘alar", "✨ Подходящие подарки", "✨ Matching gifts"], gift_none: ["Mos sovg‘a topilmadi — byudjet yoki yoshni o‘zgartiring", "Ничего не нашлось — измените бюджет или возраст", "Nothing found — change budget or age"], by_age: ["👶 Yosh bo‘yicha", "👶 По возрасту", "👶 By age"],
    f_new: ["🆕 Yangi keldi (bosh sahifada ko‘rinadi)", "🆕 Новинка (на главной)", "🆕 New arrival (on home)"], f_ages: ["Qaysi yosh uchun (bir nechtasi mumkin)", "Для какого возраста (можно несколько)", "Age (several allowed)"],
    adm_orders: ["📦 Buyurtmalarni boshqarish", "📦 Управление заказами", "📦 Manage orders"], adm_settings: ["⚙️ Do‘kon sozlamalari", "⚙️ Настройки магазина", "⚙️ Store settings"],
    trek: ["BTS trek raqami", "Трек-номер BTS", "BTS tracking number"], status: ["Holat", "Статус", "Status"],
    st_hint: ["Holat o‘zgarsa, mijozga bot o‘zi xabar yuboradi.", "При смене статуса бот сам уведомит клиента.", "The bot notifies the customer when the status changes."],
    trek_l: ["🔢 Trek", "🔢 Трек", "🔢 Tracking"],
    n_admin: ["Admin", "Админ", "Admin"], adm_prods: ["🗂 Mahsulotlar", "🗂 Товары", "🗂 Products"], adm_cats: ["📂 Bo‘limlar", "📂 Разделы", "📂 Categories"],
    adm_guide: ["❓ Qo‘llanma", "❓ Инструкция", "❓ Guide"], adm_new_orders: ["yangi buyurtma", "новых заказов", "new orders"],
    adm_out: ["tugagan", "нет в наличии", "sold out"], adm_total: ["mahsulot", "товаров", "products"], adm_search: ["Mahsulot nomi...", "Название товара...", "Product name..."],
    h_photos: ["Birinchi rasm — asosiy (kartada ko‘rinadi). ★ bosib asosiy qilasiz. 2–5 ta rasm qo‘ying: yorug‘ joyda, oddiy fonda, mahsulot to‘liq ko‘rinsin.", "Первое фото — главное. ★ — сделать главным. 2–5 фото, светлый простой фон.", "The first photo is the main one. Tap ★ to make main. 2–5 photos, bright plain background."],
    h_price: ["Faqat raqam, bo‘sh joysiz: 250000. Narx yozilmasa, mijozga «Narxini so‘rang» chiqadi.", "Только цифры: 250000. Без цены покажется «Цена по запросу».", "Digits only: 250000. Without a price, «Ask for price» is shown."],
    h_old: ["Chegirma qilish uchun: bu yerga ESKI narxni, yuqoriga YANGI narxni yozing. Kartada −% belgisi chiqadi.", "Для скидки: здесь СТАРАЯ цена, выше — НОВАЯ. На карточке появится −%.", "For a discount: OLD price here, NEW price above. A −% badge appears."],
    h_video: ["Instagram'da Reels'ni oching → ⋯ yoki ➤ → «Havolani nusxalash» → shu yerga joylang.", "Откройте Reels в Instagram → ⋯ или ➤ → «Копировать ссылку» → вставьте сюда.", "Open the Reel in Instagram → ⋯ or ➤ → «Copy link» → paste here."],
    h_desc: ["Yoshi, o‘lchami, rangi, materiali, nima bilan keladi — qisqa va aniq. Rus/ingliz tiliga o‘zi tarjima qilinadi.", "Возраст, размер, цвет, материал, комплектация. Перевод — автоматически.", "Age, size, color, material, what's included. Translated automatically."],
    h_banner: ["Rasm eni bo‘yidan ~2,3 barobar uzun bo‘lsin (masalan 1200×520). Rasm bo‘lmasa, rangli fon chiqadi.", "Ширина изображения ~2,3× высоты (напр. 1200×520). Без фото — цветной фон.", "Image ~2.3× wider than tall (e.g. 1200×520). Without image — a colored background."],
    main_img: ["★ Asosiy", "★ Главное", "★ Main"],
    share_text: ["Panda Kids — bolalar uchun hamma narsa bir joyda 🐼", "Panda Kids — всё для детей в одном месте 🐼", "Panda Kids — everything for kids in one place 🐼"],
    share: ["📤 Ulashish", "📤 Поделиться", "📤 Share"], share_p: ["Mana bu mahsulotga qarang 👇", "Посмотри этот товар 👇", "Check this out 👇"],
    ask: ["💬 Savol berish", "💬 Задать вопрос", "💬 Ask a question"], ask_ph: ["Masalan: boshqa rangi bormi? Necha yoshgacha?", "Например: есть другой цвет? До какого возраста?", "E.g.: other colors? Up to what age?"],
    q_ok: ["Savolingiz yuborildi ✅ Javob botga keladi", "Вопрос отправлен ✅ Ответ придёт в бот", "Question sent ✅ The answer will come to the bot"], cancel: ["Bekor qilish", "Отмена", "Cancel"],
    left_s: ["{n} ta qoldi", "Осталось {n}", "{n} left"],
    left_n: ["Faqat {n} ta qoldi", "Осталось {n} шт.", "Only {n} left"], max_stock: ["Omborda bundan ko‘p yo‘q", "Больше нет в наличии", "No more in stock"],
    s_def: ["Tavsiya", "Рекомендуемые", "Recommended"], s_cheap: ["Arzonroq", "Дешевле", "Cheapest"], s_exp: ["Qimmatroq", "Дороже", "Most expensive"], s_new: ["Yangilari", "Новые", "Newest"],
    f_sale: ["🔥 Chegirma", "🔥 Скидки", "🔥 On sale"], f_any: ["Har qanday narx", "Любая цена", "Any price"],
    recent: ["👀 Siz ko‘rganlar", "👀 Вы смотрели", "👀 Recently viewed"],
    payme_pay: ["💳 Payme orqali to‘lash", "💳 Оплатить через Payme", "💳 Pay with Payme"],
    click_pay: ["💳 Click orqali to‘lash", "💳 Оплатить через Click", "💳 Pay with Click"], click_h: ["Click ilovasida bir bosishda to‘laysiz — to‘lov o‘zi tasdiqlanadi", "Оплата в приложении Click в одно касание — подтверждается автоматически", "Pay in the Click app in one tap — confirmed automatically"],
    rcpt_send: ["📸 To‘lov chekini yuborish", "📸 Отправить чек об оплате", "📸 Send payment receipt"], rcpt_again: ["📸 Chek yuborilgan ✅ · qayta yuborish", "📸 Чек отправлен ✅ · ещё раз", "📸 Receipt sent ✅ · resend"],
    rcpt_ok: ["Chek yuborildi ✅ Tekshirib tasdiqlaymiz", "Чек отправлен ✅ Проверим и подтвердим", "Receipt sent ✅ We'll confirm it soon"], rcpt_busy: ["Chek yuborilmoqda...", "Отправка чека...", "Sending receipt..."],
    f_stock: ["Omborda nechta bor (ixtiyoriy)"], h_stock: ["Son yozsangiz: har sotuvda o‘zi kamayadi, 0 bo‘lsa «Tugadi» bo‘ladi, 2 tadan kam qolsa guruhga eslatma keladi, mijozga «Faqat N ta qoldi» ko‘rinadi. Buyurtma bekor qilinsa, soni qaytadi. Bo‘sh qoldirsangiz — son hisoblanmaydi."],
    adm_clients: ["👥 Mijozlar bazasi"], adm_tpl: ["⚡ Tez javoblar"], rep_day: ["Bugun"], rep_week: ["7 kun"], rep_month: ["Shu oy"],
    dm_btn: ["Bot orqali", "Через бота", "Via bot"], dm_sent: ["Admin guruhiga yuborildi — o‘sha xabarga «Reply» qilib yozing, bot mijozga yetkazadi", "Отправлено в группу админов — ответьте (Reply) на то сообщение, бот передаст клиенту", "Sent to the admin group — reply to that message, the bot will deliver it"],
    cl_orders: ["ta buyurtma"], cl_paid: ["to‘langan"], cl_total: ["mijoz xarid qilgan"], cl_repeat: ["qayta xarid qilgan"], cl_users: ["botdagi foydalanuvchi"], cl_search: ["Ism, telefon yoki @username..."],
    tpl_hint: ["Mijoz botga yozganda yoki mahsulot haqida savol berganda, admin guruhida shu tugmalar chiqadi — bosilsa javob mijozga darhol boradi. {karta} o‘rniga karta raqami, {telefon} o‘rniga telefon qo‘yiladi."],
    tpl_name: ["Tugma nomi (qisqa)"], tpl_text: ["Javob matni"], tpl_add: ["➕ Shablon qo‘shish"],
    rep_auto2: ["Avtomatik: kunlik — har kuni 22:00 da, haftalik — har dushanba 09:00 da, oylik — har oyning 1-kuni 09:00 da admin guruhiga o‘zi keladi."],
    notify_me: ["🔔 Kelganda xabar bering", "🔔 Сообщить о поступлении", "🔔 Notify me"], notify_on: ["✅ Kelganda xabar beramiz", "✅ Сообщим о поступлении", "✅ We'll notify you"],
    notify_short: ["🔔 Kelganda ayting", "🔔 Сообщить", "🔔 Notify me"], notify_sub: ["Mahsulot qaytsa, botda xabar keladi. Bekor qilish uchun yana bosing.", "Когда товар появится, бот напишет вам. Нажмите ещё раз, чтобы отменить.", "The bot will message you when it's back. Tap again to cancel."],
    notify_ok: ["Kelganda xabar beramiz 🔔", "Сообщим, когда появится 🔔", "We'll let you know 🔔"], notify_off: ["Bekor qilindi", "Отменено", "Cancelled"],
    promo: ["🎟 Promokod", "🎟 Промокод", "🎟 Promo code"], promo_ph: ["Promokodni yozing", "Введите промокод", "Enter promo code"], apply: ["Qo‘llash", "Применить", "Apply"],
    promo_rm: ["Olib tashlash", "Убрать", "Remove"], discount: ["Chegirma", "Скидка", "Discount"], to_pay: ["To‘lanadi", "К оплате", "To pay"], promo_ok: ["Promokod qo‘llandi ✅", "Промокод применён ✅", "Promo code applied ✅"],
    ref_disc: ["🎁 Do‘st taklifi", "🎁 Приглашение друга", "🎁 Friend invite"],
    region: ["Viloyat", "Область", "Region"], pick_region: ["Viloyatni tanlang", "Выберите область", "Choose a region"],
    address2: ["Tuman va BTS filiali", "Район и отделение BTS", "District and BTS office"], addr_ph2: ["Masalan: Quva tumani, markaziy BTS filiali", "Например: Кувинский р-н, центральное отделение BTS", "E.g.: Quva district, central BTS office"],
    bts_est: ["🚚 Taxminiy BTS narxi", "🚚 Примерно за BTS", "🚚 Approx. BTS cost"], bts_days: ["yetib borish", "доставка", "delivery"],
    repeat: ["🔁 Yana buyurtma berish", "🔁 Повторить заказ", "🔁 Order again"], repeat_ok: ["Savatga qo‘shildi", "Добавлено в корзину", "Added to cart"],
    repeat_miss: ["Ba’zi mahsulotlar hozir yo‘q", "Некоторых товаров сейчас нет", "Some items are unavailable now"], repeat_none: ["Bu mahsulotlar hozir yo‘q", "Этих товаров сейчас нет", "These items are unavailable now"],
    ref_title: ["🎁 Do‘stni taklif qiling", "🎁 Пригласите друга", "🎁 Invite a friend"],
    ref_how: ["Havolangizni do‘stingizga yuboring. Do‘stingiz birinchi xaridida {f} chegirma oladi{m}. U to‘lov qilgach, sizga {b}lik promokod beramiz 🎁", "Отправьте ссылку другу. Друг получит скидку {f} на первую покупку{m}. Когда он оплатит заказ, вы получите промокод на {b} 🎁", "Send your link to a friend. They get {f} off their first order{m}. Once they pay, you get a {b} promo code 🎁"],
    ref_min_t: [" ({m}dan oshgan xaridga)", " (при покупке от {m})", " (orders from {m})"],
    ref_link: ["Sizning havolangiz", "Ваша ссылка", "Your link"], ref_share: ["📤 Do‘stlarga yuborish", "📤 Отправить друзьям", "📤 Share with friends"], ref_copy: ["📋 Nusxa olish", "📋 Копировать", "📋 Copy"],
    copied: ["Nusxa olindi", "Скопировано", "Copied"], ref_invited: ["Taklif qilinganlar", "Приглашено", "Invited"], ref_paid: ["Xarid qilganlar", "Купили", "Purchased"],
    ref_codes: ["Sizning bonus promokodlaringiz", "Ваши бонусные промокоды", "Your bonus promo codes"], ref_until: ["gacha", "до", "until"],
    ref_offer: ["🎁 Do‘stingiz taklifi: birinchi xaridga {f} chegirma{m}!", "🎁 По приглашению друга: скидка {f} на первую покупку{m}!", "🎁 Friend invite: {f} off your first order{m}!"],
    ref_text: ["Panda Kids — bolalar do‘koni 🐼 Shu havola orqali kirsangiz, birinchi xaridga chegirma olasiz:", "Panda Kids — детский магазин 🐼 По этой ссылке — скидка на первую покупку:", "Panda Kids — kids' store 🐼 Use this link to get a discount on your first order:"],
    ref_off: ["Do‘st taklifi hozircha o‘chirilgan.", "Приглашения сейчас отключены.", "Invites are turned off for now."],
    adm_promos: ["🎟 Promokodlar"], adm_report: ["📊 Kunlik hisobot"], adm_bts: ["🚚 BTS narxlari"], adm_ref: ["🤝 Do‘st taklifi (referal)"],
    p_kod: ["Kod (lotin harf va raqam, masalan BAHOR10)"], p_turi: ["Chegirma turi"], p_foiz: ["Foiz (%)"], p_summa: ["Summa (so‘m)"], p_qiymat: ["Chegirma qiymati"],
    p_min: ["Minimal xarid summasi (so‘m, ixtiyoriy)"], p_max: ["Eng ko‘p chegirma (so‘m, foiz uchun, ixtiyoriy)"], p_limit: ["Jami necha marta ishlatiladi (bo‘sh = cheksiz)"],
    p_yangi: ["Faqat birinchi xarid uchun"], p_muddat: ["Tugash sanasi (ixtiyoriy)"], p_faol: ["Faol (ishlayapti)"], p_izoh: ["Izoh (faqat siz ko‘rasiz)"],
    p_used: ["marta ishlatildi"], promo_new: ["➕ Yangi promokod"], promo_personal: ["shaxsiy (referal bonus)"], p_on: ["✅ faol"], p_off: ["⏸ o‘chiq"],
    h_promo: ["Promokodni faqat adminlar shu yerda qo‘shadi. Faol promokod bo‘lmasa, savatda «Promokod» maydoni umuman chiqmaydi. Har mijoz bitta promokodni faqat 1 marta ishlata oladi."],
    rep_send: ["📤 Guruhga hozir yuborish"], rep_auto: ["Bu hisobot har kuni soat 22:00 da admin guruhiga o‘zi yuboriladi."],
    bts_hint: ["Narxni BTS kalkulyatoridan tekshirib yozing (bts.uz yoki 1230). Bo‘sh qolsa, mijozga narx ko‘rsatilmaydi — faqat izoh chiqadi."], bts_price: ["Narx, so‘m"], bts_days_l: ["Muddat: 2–3 kun"],
    ref_adm_hint: ["Har mijozning profilida shaxsiy havola bor. Do‘sti shu havola orqali botga kirib birinchi xaridini qilsa — do‘stga chegirma, to‘lov «To‘landi» bo‘lgach taklif qilganga bonus promokod (bot o‘zi yuboradi). Summalarni «Do‘kon sozlamalari»da o‘zgartirasiz."],
    ref_top: ["Eng ko‘p taklif qilganlar"], waiting_n: ["kutmoqda"],
    bd_t: ["🎂 Tug‘ilgan kunim", "🎂 Мой день рождения", "🎂 My birthday"],
    bd_h: ["Tug‘ilgan kuningiz arafasida sizga {p}% chegirma sovg‘a qilamiz 🎁 (bir marta kiritiladi)", "Накануне дня рождения подарим скидку {p}% 🎁 (указывается один раз)", "We'll gift you {p}% off before your birthday 🎁 (set once)"],
    bd_day: ["Kun", "День", "Day"], bd_mon: ["Oy", "Месяц", "Month"], bd_saved: ["Saqlandi 🎂", "Сохранено 🎂", "Saved 🎂"],
    bd_set: ["Kiritilgan: {d} ✅", "Указано: {d} ✅", "Saved: {d} ✅"],
    bd_ask: ["🎂 Tug‘ilgan kuningizni kiriting — sizga sovg‘a chegirma tayyorlaymiz", "🎂 Укажите день рождения — подготовим скидку-подарок", "🎂 Add your birthday — we'll prepare a gift discount"],
    months: ["Yanvar,Fevral,Mart,Aprel,May,Iyun,Iyul,Avgust,Sentabr,Oktabr,Noyabr,Dekabr", "Январь,Февраль,Март,Апрель,Май,Июнь,Июль,Август,Сентябрь,Октябрь,Ноябрь,Декабрь", "January,February,March,April,May,June,July,August,September,October,November,December"],
    my_codes: ["🎁 Sizning promokodlaringiz:", "🎁 Ваши промокоды:", "🎁 Your promo codes:"],
    ct_t: ["🏆 Tanlov: eng ko‘p do‘st taklif qilganlarga sovg‘a!", "🏆 Конкурс: подарки тем, кто пригласит больше друзей!", "🏆 Contest: prizes for top inviters!"],
    ct_me: ["Sizda: {n} ta · o‘rningiz: {r}", "У вас: {n} · место: {r}", "You: {n} · rank: {r}"],
    ct_until: ["Tugaydi: {d}", "До: {d}", "Ends: {d}"],
    ct_rule_telefon: ["Do‘stingiz botga kirib, telefon raqamini tasdiqlasa hisoblanadi", "Засчитывается, когда друг подтвердит номер в боте", "Counts when your friend verifies their phone in the bot"],
    ct_rule_royxat: ["Do‘stingiz havola orqali botga kirsa hisoblanadi", "Засчитывается, когда друг зайдёт по ссылке", "Counts when your friend joins via your link"],
    ct_rule_xarid: ["Do‘stingiz xarid qilib to‘lasa hisoblanadi", "Засчитывается, когда друг оплатит покупку", "Counts when your friend pays for a purchase"],
    ct_prize: ["{i}-o‘rin: {p}", "{i} место: {p}", "Place {i}: {p}"],
    adm_zf: ["📥 Kassadan import"], adm_np: ["📷 Rasmsiz mahsulotlar"],
    adm_bday: ["🎂 Tug‘ilgan kunlar"], adm_earn: ["💰 Mening ulushim"], adm_contest: ["🏆 Referal tanlovi"], adm_bc: ["📣 Xabar yuborish"],
    pk_band: ["📍 Oldindan to‘lab band qilish", "📍 Предоплата и бронь", "📍 Prepay & reserve"],
    pk_shop: ["💵 Do‘konda to‘layman", "💵 Оплачу в магазине", "💵 Pay in store"],
    pk_band_h: ["To‘lov tasdiqlangach mahsulotni tayyorlab qo‘yamiz va QR-kod yuboramiz. Do‘konga kelib, QR-kodni ko‘rsatasiz. {m} ichida to‘lanmasa, band o‘zi bekor bo‘ladi.", "После оплаты мы подготовим товар и пришлём QR-код — покажите его в магазине. Если не оплатить за {m}, бронь отменится.", "Once paid, we prepare your items and send a QR code — show it in the store. If unpaid within {m}, the reservation is cancelled."],
    pk_shop_h: ["Mahsulot band qilinmaydi — do‘konga kelganingizda bor bo‘lsa olasiz.", "Товар не бронируется — купите в магазине, если он будет в наличии.", "Items are not reserved — buy in store if still in stock."],
    pk_hours: [" soat", " ч", " h"], pk_mins: [" daqiqa", " мин", " min"],
    pk_done: ["📍 Band qilindi!", "📍 Забронировано!", "📍 Reserved!"],
    pk_doing: ["📍 Band qilinyapti…", "📍 Бронируем…", "📍 Reserving…"], ord_doing: ["Buyurtma yuborilmoqda…", "Отправляем заказ…", "Sending your order…"],
    pk_nocard: ["Karta raqamini operatorimiz yuboradi. {m} ichida to‘lab, chekni yuboring:", "Номер карты пришлёт оператор. Оплатите в течение {m} и отправьте чек:", "Our operator will send the card number. Pay within {m} and send the receipt:"],
    pk_pay: ["{m} ichida kartaga to‘lab, chekni yuboring:", "Оплатите на карту в течение {m} и отправьте чек:", "Pay by card within {m} and send the receipt:"],
    pk_left: ["⏳ To‘lov uchun qoldi:", "⏳ Осталось на оплату:", "⏳ Time left to pay:"],
    pk_prep: ["🧺 To‘lov qabul qilindi — mahsulotni tayyorlayapmiz. Tayyor bo‘lganda shu yerda QR-kod chiqadi.", "🧺 Оплата получена — готовим товар. Когда будет готово, здесь появится QR-код.", "🧺 Payment received — we're preparing your items. A QR code will appear here when ready."],
    pk_ready: ["✅ Tayyor! Do‘konda shu QR-kodni ko‘rsating", "✅ Готово! Покажите этот QR-код в магазине", "✅ Ready! Show this QR code in the store"],
    pk_code: ["Kod", "Код", "Code"],
    pk_steps: ["Band,To‘landi,Tayyor,Olindi", "Бронь,Оплачено,Готово,Получено", "Reserved,Paid,Ready,Picked up"],
    pk_stock: ["✅ Do‘konda bor: {n} ta", "✅ В магазине: {n} шт", "✅ In store: {n} pcs"],
    pk_avail: ["✅ Do‘konda bor", "✅ Есть в магазине", "✅ In stock"],
    pk_size: ["📏 O‘lchamni tanlang", "📏 Выберите размер", "📏 Choose size"],
    pk_sizes: ["📏 {n} o‘lcham", "📏 {n} размера", "📏 {n} sizes"],
    pk_age: ["👶 Yoshini tanlang", "👶 Выберите возраст", "👶 Choose age"], pk_ages: ["👶 {n} xil yosh", "👶 {n} возраста", "👶 {n} ages"],
    pk_taste: ["😋 Ta’mini tanlang", "😋 Выберите вкус", "😋 Choose flavor"], pk_tastes: ["😋 {n} xil ta’m", "😋 {n} вкуса", "😋 {n} flavors"],
    pk_color: ["🎨 Rangni tanlang", "🎨 Выберите цвет", "🎨 Choose color"], pk_model: ["🧸 Modelni tanlang", "🧸 Выберите модель", "🧸 Choose a model"], pk_multi: ["Bir nechta xilini birga olsa bo‘ladi: tanlang → savatga, keyin boshqasini tanlang", "Можно взять несколько видов: выберите → в корзину, затем другой", "You can take several: pick → add to cart, then pick another"],
    pk_colors: ["🎨 {n} rang", "🎨 {n} цвета", "🎨 {n} colors"],
    pk_out: ["tugagan", "нет в наличии", "out of stock"],
    pk_pick: ["Avval rangni tanlang 👇", "Сначала выберите цвет 👇", "Choose a color first 👇"],
    f_colors: ["Ranglar", "Цвета", "Colors"], h_colors: ["Vergul bilan: «Yashil, Kulrang, Sariq». Tugagan rangni pastda bosing — mijozga «tugagan» bo‘lib ko‘rinadi.", "Через запятую. Нажмите на цвет ниже, чтобы отметить «нет в наличии».", "Comma separated. Tap a color below to mark it out of stock."],
    pk_kg: ["Bola vazni (kg)", "Вес ребёнка (кг)", "Baby weight (kg)"],
    pk_kg_fit: ["Mos o‘lcham belgilandi ✅", "Подходящий размер отмечен ✅", "Matching size marked ✅"],
    pk_kg_none: ["Bu vaznga mos o‘lcham topilmadi", "Нет размера для этого веса", "No size for this weight"],
    pk_only: ["📍 Oldindan to‘lab band qilish faqat shu bo‘limlar uchun: {c}. Ulardan boshqa mahsulot savatda bo‘lsa, band qilinmaydi.", "📍 Бронь с предоплатой доступна только для разделов: {c}. Если в корзине есть другие товары, бронь недоступна.", "📍 Prepay & reserve is only for: {c}. With other items in the cart it is unavailable."],
    pk_band_btn: ["📍 Band qilish", "📍 Забронировать", "📍 Reserve"],
    adm_pack: ["🧾 Qadoqlash varag‘i"], adm_scan: ["🔫 Skaner: kirim"], adm_profit: ["💵 Foyda"], adm_staff: ["🧑‍🔧 Hodimlar"],
    f_cost: ["💵 Tannarx (faqat adminlar ko‘radi)"], h_cost: ["Mahsulotni necha so‘mga olgansiz. Hisobotda sof foyda shundan hisoblanadi; mijozlar va hodimlar ko‘rmaydi."],
    cost_m: ["Foyda: {p} ({m}%)"],
    staff_h: ["Hodim faqat buyurtmalar, qadoqlash varag‘i, QR bilan berish va skaner bilan kirimni ko‘radi. Narxlar, tannarx, sozlamalar, hisobot va mijozlar bazasi unga ko‘rinmaydi. Hodim username’i bo‘lishi va botga /start bosishi kerak."],
    staff_ph: ["@sotuvchi_username"], staff_mode: ["🧑‍🔧 Hodim rejimi: faqat buyurtmalar, qadoqlash va ombor kirimi"],
    pack_h: ["Qadoqlanadigan buyurtmalarni belgilang — bot PDF varaq yuboradi: kimga, manzil, mahsulotlar (☐ belgilash uchun), tabrik yozuvi. Uni kompyuterdan yoki telefondan chop etasiz."],
    pack_btn: ["📄 PDF qilib yuborish ({n} ta)"], pack_sent: ["📄 PDF botga yuborildi"], pack_none: ["Qadoqlanadigan buyurtma yo‘q"], pack_all: ["Hammasini belgilash"],
    sc_h: ["Shtrix-kodni kamera bilan skanerlang, qo‘l skaneri bilan o‘qiting yoki raqamini yozing. Mahsulot topilsa — kelgan sonini yozib, omborga qo‘shasiz."],
    sc_cam: ["📷 Kamera bilan skanerlash"], sc_ph: ["Shtrix-kod: 4600000000000"], sc_find: ["Topish"], sc_add: ["📥 Omborga qo‘shish (+{n})"], sc_sub: ["➖ Ayirish (−{n})"],
    sc_done: ["✅ Omborga qo‘shildi"], sc_nf: ["Yoki do‘konda bor mahsulotga bog‘lang — keyingi safar darrov taniydi:"],
    sc_link: ["🔗 Bog‘lash"], sc_look: ["Internetdagi shtrix-kod bazalaridan qidirilmoqda…"], sc_web: ["🌐 Internet bazasida topildi:"],
    sc_noweb: ["🌐 Internet bazalarida topilmadi (ko‘p o‘yinchoqlarda shunday). Yangi mahsulot qiling: rasmga oling — AI nom va tavsif yozadi."],
    sc_new: ["➕ Yangi mahsulot (shu kod bilan)"], sc_linked: ["✅ Kod bog‘landi"], sc_now: ["Hozir omborda: {n}"], sc_nocam: ["Kamerani ochib bo‘lmadi. Kodni qo‘lda yozing yoki qo‘l skaneridan foydalaning."],
    pf_h: ["To‘langan buyurtmalar bo‘yicha. Tannarxni mahsulot tahrirlashda yozasiz."], pf_rev: ["Tushum"], pf_cost: ["Tannarx"], pf_profit: ["Sof foyda"], pf_orders: ["To‘langan buyurtma"],
    pf_nocost: ["⚠️ {n} ta buyurtmada tannarxi yozilmagan mahsulot bor ({s}) — foydaga qo‘shilmadi"], pf_noprods: ["📝 {n} ta mahsulotga tannarx yozilmagan"], pf_top: ["🏆 Eng foydali mahsulotlar"],
    adm_qr: ["📷 QR: mahsulot berish"], adm_qr_scan: ["📷 QR-kodni skanerlash"], adm_qr_ph: ["Raqam va kod: 1023 482913"], adm_qr_find: ["Topish"],
    adm_qr_give: ["✅ Mijozga berildi"], adm_qr_h: ["Mijoz ko‘rsatgan QR-kodni skanerlang (yoki buyurtma raqami va kodni yozing). To‘langan bo‘lsa — mahsulotni berib, tugmani bosing."],
    adm_dup: ["📋 Nusxa (boshqa o‘lcham)"], f_group: ["O‘lchamlar guruhi"], h_group: ["Bir mahsulotning o‘lchamlari (masalan Huggies Elite Soft 1, 2, 3…) bir xil guruh nomida bo‘lsa, do‘konda bitta kartochka bo‘lib chiqadi."],
    f_variant: ["O‘lcham / variant"], h_variant: ["Masalan: «3 (6–10 kg)». Kg yozilsa, mijoz bola vaznini kiritib mos o‘lchamni topadi."],
  };
  const FAQ = [
    [["🛒 Qanday buyurtma beraman?", "🛒 Как оформить заказ?", "🛒 How do I order?"],
     ["Mahsulotni tanlab «Savatga» bosing → Savat → «Rasmiylashtirish» → ism, telefon va manzilni yozing → «Buyurtma berish». Operatorimiz siz bilan bog‘lanib, buyurtmani tasdiqlaydi.",
      "Выберите товар и нажмите «В корзину» → Корзина → «Оформить» → укажите имя, телефон и адрес → «Оформить заказ». Оператор свяжется с вами и подтвердит заказ.",
      "Pick a product and tap «Add to cart» → Cart → «Checkout» → enter your name, phone and address → «Place order». Our operator will call you to confirm."]],
    [["💳 To‘lov qanday?", "💳 Как оплатить?", "💳 How do I pay?"],
     ["BTS pochta orqali jo‘natishda to‘lov oldindan, kartaga o‘tkazma bilan. Do‘kondan o‘zingiz olib ketsangiz — naqd yoki karta.", "При отправке почтой BTS — предоплата переводом на карту. При самовывозе — наличными или картой.", "For BTS shipping — prepayment by card transfer. For in-store pickup — cash or card."]],
    [["📦 Yetkazib berish (BTS pochta)", "📦 Доставка (почта BTS)", "📦 Delivery (BTS post)"],
     ["1. Buyurtma berasiz, operatorimiz bog‘lanadi. 2. To‘lov qilasiz. 3. Mahsulotni BTS pochta orqali manzilingizga jo‘natamiz. 4. Uni o‘zingizga yaqin BTS filialidan olasiz. Xohlasangiz, do‘kondan o‘zingiz ham olib ketishingiz mumkin.",
      "1. Вы оформляете заказ, оператор связывается с вами. 2. Вы оплачиваете. 3. Мы отправляем товар почтой BTS. 4. Вы забираете его в ближайшем отделении BTS. Также можно забрать самому в магазине.",
      "1. You place an order and our operator contacts you. 2. You pay. 3. We ship it via BTS post. 4. You pick it up at your nearest BTS office. You can also pick it up in our store."]],
    [["🧾 Buyurtmam qayerda?", "🧾 Где мой заказ?", "🧾 Where is my order?"],
     ["Pastdagi «Buyurtmalar» bo‘limida har bir buyurtmangiz holati ko‘rinadi. Tasdiqlansa yoki bekor qilinsa, bot sizga xabar yuboradi.",
      "Статус каждого заказа виден в разделе «Заказы» внизу. Бот сообщит, когда заказ подтвердят или отменят.",
      "Each order's status is shown in «Orders» at the bottom. The bot will message you when it's confirmed or cancelled."]],
    [["❓ Kerakli mahsulot yo‘q bo‘lsa", "❓ Нужного товара нет", "❓ Can't find a product"],
     ["Botga mahsulot nomini yoki rasmini yuboring — admin do‘konda bor-yo‘qligini aytadi.", "Отправьте боту название или фото товара — админ подскажет, есть ли он в магазине.", "Send the product name or a photo to the bot — an admin will tell you if it's in stock."]],
    [["⭐ Izoh qanday qoldiriladi?", "⭐ Как оставить отзыв?", "⭐ How to leave a review?"],
     ["Mahsulotni oching → pastda «Izohlar» → yulduzcha tanlab, fikringizni yozing.", "Откройте товар → внизу «Отзывы» → выберите оценку и напишите отзыв.", "Open a product → «Reviews» at the bottom → pick stars and write your review."]],
    [["🌐 Til va mavzu", "🌐 Язык и тема", "🌐 Language and theme"],
     ["Yuqoridagi 🌐 tugmasi tilni, ☀️/🌙 tugmasi mavzuni (Kun yoki Tun) almashtiradi. Profil bo‘limida ham bor.", "Кнопка 🌐 вверху меняет язык, ☀️/🌙 — тему (День или Ночь). Они есть и в профиле.", "The 🌐 button at the top switches language, ☀️/🌙 switches theme (Day or Night). Also in Profile."]],
  ];

  const S = {
    products: [], cats: [], banners: [], reviews: {}, tr: { ru: {}, en: {} }, settings: {}, cart: load("pk_cart", {}), pick: load("pk_pick", {}), view: "home", hist: [], cat: "", sub: "", q: "",
    form: Object.assign({ name: "", phone: "", delivery: "yetkazish", address: "", comment: "", payment: "naqd" }, load("pk_form", {})),
    sending: false, orderNo: "", sheetId: null, me: load("pk_me", null), meFresh: false, meLoading: false, meError: "",
    lang: load("pk_lang", ""), theme: load("pk_theme2", null), favs: load("pk_favs", []), age: "", ao: null, as: null, feedN: 12, rv: { stars: 0, text: "", busy: false }, ed: null, ce: null, be: null, saving: false, waits: [], promo: { code: "", input: "" }, X: {}, pe: null, sort: "", fsale: false, fprice: "", recent: load("pk_recent", []), ask: null, rp: "day",
  };
  if (!LANGS.some((l) => l[0] === S.lang)) S.lang = "uz"; // yangi kirgan odamga doim o'zbekcha
  const LI = () => Math.max(0, LANGS.findIndex((l) => l[0] === S.lang));
  const t = (k) => (T[k] ? T[k][LI()] || T[k][0] : k);
  const tx = (s) => { s = String(s || ""); if (S.lang === "uz" || !s) return s; const m = S.tr[S.lang] || {}; return m[s.trim()] || s; };
  const BOT = CFG.BOT_USERNAME || "pandakidsuzbot";
  const isAdmin = () => !!(S.me && S.me.admin);
  const isStaff = () => !!(S.me && S.me.staff && !S.me.admin);
  const isTeam = () => isAdmin() || isStaff();
  const AGES = ["0–6 oy", "6–12 oy", "1–3 yosh", "3–6 yosh", "6+ yosh"];
  const AGE_L = { "0–6 oy": ["0–6 oy", "0–6 мес", "0–6 mo"], "6–12 oy": ["6–12 oy", "6–12 мес", "6–12 mo"], "1–3 yosh": ["1–3 yosh", "1–3 года", "1–3 yrs"], "3–6 yosh": ["3–6 yosh", "3–6 лет", "3–6 yrs"], "6+ yosh": ["6+ yosh", "6+ лет", "6+ yrs"] };
  const ageL = (a) => (AGE_L[a] || [a])[LI()] || a;
  const isFav = (id) => S.favs.includes(id);

  function load(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} if (k === "pk_cart") cartSync(); }
  function cartSync() {
    if (DEMO || !IN_TG) return;
    clearTimeout(cartSync._t);
    cartSync._t = setTimeout(() => {
      const cur = JSON.stringify(S.cart || {});
      if (localStorage.getItem("pk_cart_sent") === cur) return;
      api({ action: "cart", items: S.cart || {} }).then(() => { try { localStorage.setItem("pk_cart_sent", cur); } catch (e) {} }).catch(() => {});
    }, 2500);
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
  function money(n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " " + ["so‘m", "сум", "sum"][LI()]; }
  function imgUrl(u, w) {
    if (!u) return "";
    const m = String(u).match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=|thumbnail\?id=)([\w-]{20,})/);
    if (!m) return u;
    if (CFG.CATALOG_URL) return CFG.CATALOG_URL.replace(/\/catalog$/, "") + "/img?id=" + m[1] + "&w=" + (w || 800); // Cloudflare keshi (KV)
    const d = "https://drive.google.com/thumbnail?id=" + m[1] + "&sz=w" + (w || 800);
    // CDN (wsrv.nl): kichik webp, keshda turadi; ishlamasa Drive'ning o'ziga qaytadi (default=)
    return "https://wsrv.nl/?url=" + encodeURIComponent(d) + "&w=" + (w || 800) + "&we&output=webp&q=80&default=" + encodeURIComponent(d);
  }
  // Bo'sh sahifa pandalari: Worker orqali (telefonda 1 yil keshda), ilova ochilganda oldindan yuklanadi
  const EMP = {"cart": "1B6Q9ZmJoFKypZMivCTTRtrRBrGrh072A", "fav": "1lsd0i2INs4yUK_iWRp5GGf6UvRfCNgcj", "orders": "1ypBx89xSuRDB0M5hApQgNVCCT4THiYzb", "search": "1U-kDtOxUISxAjFgYDpAw_6TIIMWpdXER", "net": "1ctjmRyI21Sil3jTOGGkLAy8nSsxPwwXi"};
  const empPic = (k) => imgUrl("https://drive.google.com/file/d/" + EMP[k] + "/view", 360);
  setTimeout(() => { Object.keys(EMP).forEach((k) => { const i = new Image(); i.src = empPic(k); }); }, 3000);
  function haptic(k) { try { IN_TG && tg.HapticFeedback.impactOccurred(k || "light"); } catch (e) {} }
  function toast(msg) {
    const el = $("#toast"); el.textContent = msg; el.classList.remove("hidden");
    clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.add("hidden"), 2400);
  }
  const note = () => tx(S.settings.delivery_note || CFG.DELIVERY_NOTE || "");
  const phone = () => S.settings.phone || CFG.PHONE || "";
  const kId = (k) => String(k || "").split("::")[0], kCol = (k) => { const i = String(k || "").indexOf("::"); return i < 0 ? "" : String(k).slice(i + 2); };
  const byId = (id) => { const k = kId(id); return S.products.find((p) => p.id === k); };
  const canBuy = (p) => p && p.available && p.price > 0;
  // ---- O'lchamlar (variant) guruhi ----
  const grpOf = (p) => (p && p.group ? S.products.filter((x) => x.group === p.group) : [p]);
  function uniq(list) {
    const rep = {};
    list.forEach((p) => { if (p.group && (!rep[p.group] || (!rep[p.group].available && p.available))) rep[p.group] = p; });
    return list.filter((p) => !p.group || rep[p.group] === p);
  }
  // Rang variantlari: guruhdagi hamma variant rang nomi bo'lsa — "Rang" tanlovi + rang nuqtasi
  const COLS = [[/to.?q\s*sariq|orange|apelsin|оранж/i, "#f08a2b"], [/to.?q\s*yashil|тёмно.?зел/i, "#2f5d3f"], [/to.?q\s*ko.?k|navy|тёмно.?син/i, "#1f3a6b"], [/havo\s*rang|голуб/i, "#8ec5f0"], [/kulrang|серый|grey|gray/i, "#9aa0a6"], [/qora|чёрн|черн|black/i, "#26262a"], [/\boq\b|бел|white/i, "#f4f4f2"], [/bej|беж|beige|krem/i, "#d9c7a7"], [/jigarrang|коричн|brown|coffee|kofe/i, "#7b5135"], [/xaki|khaki|хаки/i, "#8f8a5c"], [/yashil|зел|green/i, "#3f8f5a"], [/ko.?k|син|blue/i, "#3b6fd1"], [/pushti|розов|pink/i, "#f2a7c3"], [/qizil|красн|red/i, "#d23b3b"], [/sariq|жёлт|желт|yellow/i, "#f2c230"], [/binafsha|фиолет|purple/i, "#8a5cc7"], [/kumush|серебр|silver/i, "#c0c4c8"], [/oltin|золот|gold/i, "#c9a54a"]];
  const colorOf = (v) => { const c = COLS.find((x) => x[0].test(String(v || ""))); return c ? c[1] : ""; };
  const parseCols = (v) => String(v || "").split(/[,;\n]+/).map((x) => x.trim()).filter(Boolean).slice(0, 16).map((x) => ({ n: x.replace(/^[-–—]\s*/, ""), on: !/^[-–—]/.test(x) })).filter((c) => c.n);
  const colOn = (p) => (p && p.colors ? p.colors.filter((c) => c.on) : []);
  const needColor = (p) => colOn(p).length > 1 && !colOn(p).some((c) => c.n === S.pick[p.id]);
  const pickedColor = (p) => { const on = colOn(p); return on.some((c) => c.n === S.pick[p.id]) ? S.pick[p.id] : on.length === 1 ? on[0].n : ""; };
  // Savat kaliti: bir nechta rang/model bo'lsa har biri alohida qator («id::Model») — mijoz 2–3 xilini birga olishi mumkin
  const ck = (p) => colOn(p).length > 1 && pickedColor(p) ? p.id + "::" + pickedColor(p) : p.id;
  const inCartOf = (p) => Object.keys(S.cart).filter((k) => kId(k) === p.id);
  const isModels = (p) => p.colors && p.colors.length > 1 && (p.images || []).length >= p.colors.length && p.colors.filter((c) => !colorOf(c.n)).length * 2 > p.colors.length;
  function colorsHtml(p) {
    if (!p.colors || !p.colors.length) return "";
    const cur = pickedColor(p), isM = isModels(p);
    return `<div class="vars" id="pk-cols"><div class="lbl">${t(isM ? "pk_model" : "pk_color")}${cur ? ": " + esc(tx(cur)) : ""}</div><div class="v-chips">${p.colors.map((c, ci) => `<button class="v-chip ${c.n === cur ? "on" : ""} ${c.on ? "" : "off"}" ${c.on ? `data-col="${esc(c.n)}"` : "disabled"}><b>${isM ? `<img class="v-th" src="${esc(imgUrl(p.images[ci], 120))}" alt="">` : `<i class="v-dot" style="background:${colorOf(c.n) || "#ccc"}"></i>`}${esc(tx(c.n))}${S.cart[p.id + "::" + c.n] ? ` <span class="v-q">×${S.cart[p.id + "::" + c.n]}</span>` : ""}</b>${c.on ? "" : `<small>${t("pk_out")}</small>`}</button>`).join("")}</div>${colOn(p).length > 1 && p.price > 0 ? `<div class="hint">🛍 ${t("pk_multi")}</div>` : ""}</div>`;
  }
  const szKey = (g, many) => { const p = g[0] || {}; const k = !/Sut aralashmalari/.test(p.category || "") ? "pk_size" : /bo.tqa|kasha/i.test(p.name || "") ? "pk_taste" : "pk_age"; return many ? k + "s" : k; };
  const isColorGrp = (g) => g.length > 1 && g.every((x) => x.variant && colorOf(x.variant) && !kgRange(x.variant));
  function kgRange(v) {
    const s0 = String(v || ""), f = (x) => parseFloat(String(x).replace(",", "."));
    let m = s0.match(/(\d+(?:[.,]\d+)?)\s*[-–—]\s*(\d+(?:[.,]\d+)?)\s*(?:kg|кг)/i); if (m) return [f(m[1]), f(m[2])];
    m = s0.match(/(\d+(?:[.,]\d+)?)\s*(?:kg|кг)?\s*\+|(\d+(?:[.,]\d+)?)\s*(?:kg|кг)\s*(?:dan|va undan|\+)/i); if (m && /kg|кг/i.test(s0)) return [f(m[1] || m[2]), 99];
    return null;
  }
  // ---- Aqlli qidiruv: kirill/lotin, sinonimlar, xato yozish ----
  const CYR = { а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "j", з: "z", и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "x", ц: "s", ч: "ch", ш: "sh", щ: "sh", ъ: "", ы: "i", ь: "", э: "e", ю: "yu", я: "ya", ў: "o", қ: "q", ғ: "g", ҳ: "h" };
  const sn = (x) => String(x || "").toLowerCase().replace(/[‘’`ʻʼ'"]/g, "").replace(/[а-яёўқғҳ]/g, (c) => (c in CYR ? CYR[c] : c)).replace(/[^a-z0-9]+/g, " ").trim();
  const SYN = [["taglik", "pampers", "pamper", "pamperz", "podguznik", "podguzniki", "trusik", "trusiki", "diaper", "huggies"], ["kalyaska", "kolyaska", "aravacha", "stroller"],
    ["xodunok", "hodunok", "yurgich", "walker"], ["lyulka", "beshik", "krovatka", "karavot", "manej"], ["soska", "emizik", "pustishka", "pustushka", "sosochka"],
    ["butilka", "butilochka", "shisha", "bottle"], ["salfetka", "salfetki", "wipes"], ["oyinchoq", "igrushka", "igrushki", "toy"], ["kiyim", "odejda", "clothes", "kombinezon"],
    ["vanna", "vannochka", "chomiltirish", "kupanie"], ["avtokreslo", "kreslo", "carseat"], ["krem", "krema", "cream"], ["shampun", "shampoo"], ["sut", "smes", "smesi", "formula"]].map((g) => g.map(sn));
  function lev(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 9;
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) { const cur = [i]; for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
    return prev[b.length];
  }
  const near = (w, x) => w.startsWith(x) || (x.length >= 4 && lev(w.slice(0, x.length + 1), x) <= (x.length >= 7 ? 2 : 1)) || (x.length >= 4 && lev(w, x) <= (x.length >= 7 ? 2 : 1));
  function hayOf(p) {
    if (!p._h) { p._h = sn([p.name, tx(p.name), p.category, tx(p.category), p.description, p.variant, p.group].join(" ")); p._w = Array.from(new Set(p._h.split(" "))); p._n = sn(p.name + " " + tx(p.name)); }
    return p;
  }
  // Qidiruv tahlili: yozib bo'lgach (1,5 s) bir marta yuboriladi; bir so'z bir marta
  function logSearch() {
    clearTimeout(logSearch._t);
    logSearch._t = setTimeout(() => {
      const q = S.q.trim().toLowerCase();
      if (q.length < 2 || DEMO) return;
      const seen = logSearch._s || (logSearch._s = new Set());
      if (seen.has(q)) return; seen.add(q);
      api({ action: "search", q: q, n: search(q).length }).catch(() => {});
    }, 1500);
  }
  function search(q) {
    const raw = q.trim(), digits = raw.replace(/\s/g, "");
    if (/^\d{6,}$/.test(digits)) { const b = S.products.filter((p) => p.barcode && p.barcode.includes(digits)); if (b.length) return b; }
    const toks = sn(raw).split(" ").filter(Boolean);
    if (!toks.length) return [];
    const alts = toks.map((tk) => { const g = SYN.find((gr) => gr.some((w) => w === tk || (tk.length >= 3 && w.startsWith(tk)) || (tk.length >= 4 && lev(w, tk) <= 1))); return g ? Array.from(new Set([tk].concat(g))) : [tk]; });
    const out = [];
    S.products.forEach((p) => {
      hayOf(p); let score = 0;
      const ok = alts.every((al) => {
        let best = 0;
        al.forEach((x, i) => { const o = i === 0 ? 2 : 0; let v = 0; if (p._n.includes(x)) v = 4 + o; else if (p._h.includes(x)) v = 2 + o; else if (p._w.some((w) => near(w, x))) v = 1 + o; if (v > best) best = v; });
        score += best; return best > 0;
      });
      if (ok) out.push([score, p]);
    });
    return out.sort((a, b) => b[0] - a[0]).map((x) => x[1]);
  }
  const BRANDS = ["Huggies", "Pampers", "Molfix", "Libero", "Merries", "Moony", "Goo.N", "Sleepy", "Evy Baby", "Joonies", "Mepsi", "Bella", "Chicco", "Philips Avent", "Avent", "Pigeon", "Canpol", "NUK", "Tommee Tippee", "Lovular", "Babyhit", "Carrello", "Tutis", "Anex", "Cybex", "Peg Perego", "Lego", "Fisher-Price", "Johnson's", "Sanosan", "Bubchen", "Mustela", "Hipp", "Nestle", "Nutrilon", "Bebelac", "Kitekat"];
  const BRN = BRANDS.map((b) => [b, sn(b)]);
  function brandOf(p) { if (p._b === undefined) { const n = " " + sn(p.name) + " "; const f = BRN.find(([, k]) => n.includes(" " + k + " ")); p._b = f ? (f[0] === "Avent" ? "Philips Avent" : f[0]) : ""; } return p._b; }
  function brandBar(list) {
    const bs = Array.from(new Set(list.map(brandOf).filter(Boolean)));
    if (bs.length < 2 && !S.brand) return "";
    return `<div class="cats subs">${["", ...bs].map((b) => `<button class="chip sm ${S.brand === b ? "on" : ""}" data-brand="${esc(b)}">${b ? "🏷 " + esc(b) : "🏷 " + t("all")}</button>`).join("")}</div>`;
  }
  const bandOn = () => !!(S.settings.band && S.settings.band.on);
  // Band qilish faqat ruxsat etilgan bo'limlar uchun (bo'sh ro'yxat = hamma mahsulot)
  const bandCats = () => (S.settings.band && S.settings.band.cats) || [];
  const bandOk = () => !bandCats().length || Object.keys(S.cart).every((id) => { const p = byId(id); return p && bandCats().some((c) => inCat(p, c)); });
  const bandUse = () => bandOn() && bandOk();
  const minsTxt = (m) => (m >= 60 && m % 60 === 0 ? m / 60 + t("pk_hours") : m + t("pk_mins"));
  const norm = (c) => String(c || "").toLowerCase().replace(/[‘’`ʻ]/g, "'").trim();
  const EMOJI = { "kalyaskalar": "👶", "lyulkalar": "🛏️", "cho'miltirish": "🛁", "xodunoklar": "🚶", "o'yinchoqlar": "🧸", "kiyimlar": "👕", "ovqatlanish": "🍼", "gigiyena": "🧷" };
  const catOf = (name) => S.cats.find((c) => norm(c.name) === norm(name));
  const emo = (name) => { const c = catOf(name); return (c && c.icon) || EMOJI[norm(name)] || (c && c.parent ? emo(c.parent) : "🎁"); };
  const tops = () => S.cats.filter((c) => !c.parent);
  const topsVis = () => tops().filter((c) => S.products.some((p) => inCat(p, c.name))); // mijozga bo'sh bo'lim ko'rinmaydi
  const subsOf = (name) => S.cats.filter((c) => norm(c.parent) === norm(name));
  const inCat = (p, name) => (p.cats || [p.category]).some((k) => norm(k) === norm(name) || subsOf(name).some((s) => norm(s.name) === norm(k)));

  // ---------- Server ----------
  async function api(body, keep, ms, url) {
    const ac = !keep && window.AbortController ? new AbortController() : null, tm = ac ? setTimeout(() => ac.abort(), ms || 60000) : 0;
    let txt;
    try { const r = await fetch(url || CFG.API_URL, { method: "POST", keepalive: !!keep, signal: ac ? ac.signal : undefined, headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(Object.assign({ initData: IN_TG ? tg.initData : "" }, body)) }); txt = await r.text(); } // javob matni ham shu chegara ichida (yarim yo'lda qotib qolmasin)
    catch (e) { clearTimeout(tm); throw new Error(e && e.name === "AbortError" ? "Server javob bermadi. «Yangilash»ni bosing." : "Internet bilan muammo. Qayta urining."); }
    clearTimeout(tm);
    let res; try { res = JSON.parse(txt); } catch (e) { res = { ok: false, error: "Server band. Birozdan keyin qayta urining." }; }
    if (!res.ok) throw new Error(res.error || "Xatolik");
    return res;
  }

  // ---------- Katalog ----------
  function setCatalog(data) {
    S.products = (data.products || []).map((p) => {
      const images = (Array.isArray(p.images) && p.images.length ? p.images : [p.image]).filter(Boolean).map(String);
      return {
        id: String(p.id), name: String(p.name || ""), category: String(p.category || "Boshqa").split(",")[0].trim() || "Boshqa", cats: String(p.category || "Boshqa").split(",").map((x) => x.trim()).filter(Boolean),
        price: Number(p.price) || 0, old_price: Number(p.old_price) || 0, images: images, image: imgUrl(images[0], 600),
        description: String(p.description || ""), available: p.available !== false, popular: !!p.popular,
        colors: (Array.isArray(p.colors) ? p.colors : []).map((c) => ({ n: String(c.n || ""), on: c.on !== false })).filter((c) => c.n),
        video: /^https?:\/\//.test(String(p.video || "")) ? String(p.video) : "",
        isNew: !!p.isNew, ages: Array.isArray(p.ages) ? p.ages.map(String) : [],
        stock: p.stock == null || p.stock === "" ? null : Number(p.stock) || 0,
        sale_end: Number(p.sale_end) > Date.now() && Number(p.old_price) > Number(p.price) ? Number(p.sale_end) : 0,
        group: String(p.group || ""), variant: String(p.variant || ""), barcode: String(p.barcode || ""), deal: !!p.deal,
      };
    }).filter((p) => p.id && p.name);
    { const gp = {}; S.products.forEach((p) => { if (p.group) (gp[p.group] = gp[p.group] || new Set()).add(p.price); });
      S.products.forEach((p) => { if (p.group && gp[p.group].size > 1) p.group += " · " + p.price; }); } // narxi har xil — alohida
    const cats = [];
    (data.categories || []).forEach((c) => { if (!cats.some((x) => norm(x.name) === norm(c.name))) cats.push({ name: String(c.name), icon: String(c.icon || ""), img: String(c.img || ""), parent: String(c.parent || "") }); });
    S.products.forEach((p) => { if (!cats.some((x) => norm(x.name) === norm(p.category))) cats.push({ name: p.category, icon: "", parent: "" }); });
    S.cats = cats;
    S.banners = (data.banners || []).map((b) => ({ k: b.k, image: imgUrl(b.image, 1200), title: String(b.title || ""), text: String(b.text || ""), category: String(b.category || ""), link: String(b.link || "") }));
    S.reviews = data.reviews || {};
    S.sold = data.sold || {};
    if (S.favs.length && Date.now() - (load("pk_favsync", 0) || 0) > 864e5) favSync();
    S.also = data.also || {};
    S.tr = data.tr || {};
    S.settings = data.settings || {};
    Object.keys(S.cart).forEach((id) => { if (!canBuy(byId(id))) delete S.cart[id]; });
    save("pk_cart", S.cart);
  }

  async function fetchCatalog(fresh) {
    fresh = fresh === true;
    if (DEMO) { setCatalog(window.DEMO_CATALOG || { products: [] }); render(); return; }
    const cached = load("pk_catalog", null), lg = S.lang; // faqat tanlangan til tarjimasi yuklanadi (katalog 3 baravar yengil)
    if (cached && !S.products.length) { setCatalog(cached); render(); }
    else if (!S.products.length) app.innerHTML = `<div class="skel"><div class="sk sk-search"></div><div class="sk sk-ban"></div><div class="sk-row">${"<div class='sk sk-chip'></div>".repeat(4)}</div><div class="sk-grid">${"<div class='sk-card'><div class='sk sk-img'></div><div class='sk sk-t'></div><div class='sk sk-t s'></div><div class='sk sk-p'></div></div>".repeat(4)}</div></div>`;
    try {
      // Tez yo'l: Cloudflare Worker (keshdan ~0,2 s); ishlamasa Apps Script'ning o'zi
      let data = null;
      if (CFG.CATALOG_URL) {
        try {
          const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 6000);
          const r0 = await fetch(CFG.CATALOG_URL + "?l=" + lg + (cached && cached.v && cached.l === lg ? "&v=" + cached.v : "") + (fresh ? "&fresh=1&t=" + Date.now() : ""), { signal: ctl.signal });
          clearTimeout(tm); data = await r0.json(); if (!data.ok) data = null;
        } catch (e) { data = null; }
      }
      if (!data) { const r = await fetch(CFG.API_URL + "?action=catalog&t=" + Date.now()); data = await r.json(); }
      if (!data.ok) throw new Error(data.error || "katalog");
      if (data.same) data = cached; // serverda o'zgarish yo'q
      if (S.lang !== lg) return fetchCatalog(); // yuklanayotganda til almashtirildi
      // Katalog o'zgarmagan bo'lsa ekran qayta chizilmaydi (ilova ochilganda «qaltirash» shundan edi)
      const same = !fresh && cached && S.products.length && (data === cached || JSON.stringify(cached) === JSON.stringify(data));
      if (!same) { save("pk_catalog", data); setCatalog(data); render(); }
      if (S.sheetId) { if (!same) openSheet(S.sheetId); }
      else if (!fetchCatalog._dl) { fetchCatalog._dl = 1; const qs = new URLSearchParams(location.search);
        // t.me/<bot>/shop?startapp=p_<id> — kanal izohidagi «Narxini ko'rish» (/start bosmagan odam ham to'g'ri mahsulotga tushadi)
        const sp = String((IN_TG && tg.initDataUnsafe && tg.initDataUnsafe.start_param) || "");
        const pid = qs.get("p") || (/^p_/.test(sp) ? sp.slice(2) : "");
        if (pid && byId(pid)) { openSheet(pid); if (qs.get("rev")) setTimeout(() => { const x = $("#rv-text"); if (x) x.scrollIntoView({ block: "center", behavior: "smooth" }); }, 500); }
        else if (qs.get("promo")) { S.promo.input = String(qs.get("promo")).toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 30); go("cart"); toast("🎁 " + S.promo.input); }
        else if (qs.get("go") === "cart") go("cart");
        else if (qs.get("go") === "orders") go("orders");
        else if (qs.get("go") === "notes") go("notes");
        else if (qs.get("reorder")) { S.pendingReorder = String(qs.get("reorder")); tryReorder(); }
        else if (qs.get("go") === "bday") { go("profile"); setTimeout(() => { const x = $("#bd-box"); if (x) x.scrollIntoView({ block: "center", behavior: "smooth" }); }, 600); }
        else if (qs.get("age") && AGES.includes(qs.get("age"))) { S.age = qs.get("age"); go("age"); }
        else if (IN_TG && tg.initDataUnsafe && tg.initDataUnsafe.start_param === "admorders") { let n = 0; const w = setInterval(() => { if (isTeam()) { clearInterval(w); go("admorders"); } else if (++n > 60) clearInterval(w); }, 250); } }
    } catch (e) {
      if (!S.products.length) { app.innerHTML = `<div class="empty"><img class="emp" src="${empPic("net")}" alt="">${t("net_err")}<br><br><button class="chip" id="retry">${t("retry")}</button></div>`; $("#retry").onclick = () => fetchCatalog(true); }
    }
  }

  // ---------- Savat ----------
  const count = () => Object.values(S.cart).reduce((a, b) => a + b, 0);
  const total = () => Object.entries(S.cart).reduce((s, [id, q]) => s + (byId(id) ? byId(id).price * q : 0), 0);
  function setQty(id, q) {
    const sp = byId(id);
    // qoldiq soni bo'yicha cheklov yo'q — hamma narsa «bor»
    if (q > (S.cart[id] || 0)) bump(sp, 4);
    if (q <= 0) delete S.cart[id]; else S.cart[id] = Math.min(q, 99);
    save("pk_cart", S.cart); haptic(); render();
    if (S.sheetId) openSheet(S.sheetId, true);
  }

  // ---------- Kichik bloklar ----------
  function buyBlock(p, big) {
    if (!big && grpOf(p).length > 1 && grpOf(p).some(canBuy)) return `<button class="add" data-open="${esc(p.id)}">${t(isColorGrp(grpOf(p)) ? "pk_color" : szKey(grpOf(p)))}</button>`;
    if (!big && p.available && canBuy(p) && colOn(p).length > 1) { const n = inCartOf(p).reduce((a, k) => a + S.cart[k], 0); return `<button class="add" data-open="${esc(p.id)}">${n ? "✓ " + n + " " + t("pcs") : t(isModels(p) ? "pk_model" : "pk_color")}</button>`; }
    if (!p.available) { const on = S.waits.includes(p.id); return `<button class="add notify ${on ? "on" : ""}" data-wait="${esc(p.id)}">${on ? (big ? t("notify_on") : "✅") : t(big ? "notify_me" : "notify_short")}</button>${big ? `<div class="hint" style="text-align:center">${t("notify_sub")}</div>` : ""}`; }
    if (!canBuy(p)) return `<button class="add" disabled>${t("ask_price")}</button>`;
    const key = ck(p), q = S.cart[key] || 0;
    if (!q) return `<button class="add" data-add="${esc(key)}">${t("add_cart")}</button>`;
    return `<div class="step"><button data-dec="${esc(key)}">−</button><b>${q}</b><button data-inc="${esc(key)}">+</button></div>`;
  }
  function badges(p) {
    let b = "";
    if (!p.available) b = `<span class="badge soon">${t("soon")}</span>`;
    else if (p.old_price > p.price && p.price > 0) b = `<span class="badge">−${Math.round((1 - p.price / p.old_price) * 100)}%</span>`;
    else if (p.bundle && p.bundle.length) b = `<span class="badge new">${t("b_set")}</span>`;
    else if (p.isNew) b = `<span class="badge new">🆕 ${t("b_new")}</span>`;
    return b; // rasm ustida faqat bitta kichik belgi; video va "N ta qoldi" — rasm ostida (tags)
  }
  function tags(p) {
    const left = ""; // «N ta qoldi» ko'rsatilmaydi — mijozga qoldiq soni shart emas
    const v = p.video ? `<span class="ptag vid">${t("video")}</span>` : "";
    return v || left ? `<div class="tags">${v}${left}</div>` : "";
  }
  const fallback = (p) => `onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'emo',textContent:'${emo(p.category)}'}))"`;
  // Kartochkadagi rasmlar: guruhda har variantdan bittadan, bo'lmasa mahsulotning o'z rasmlari (5 tagacha)
  function cardPics(p) {
    const g = grpOf(p);
    if (g.length > 1) { const v = [p].concat(g.filter((x) => x.id !== p.id)).filter((x) => x.image).slice(0, 5); if (v.length > 1) return v.map((x) => ({ s: x.image, id: x.id })); }
    return (p.images || []).slice(0, 5).map((u) => ({ s: imgUrl(u, 600), id: p.id })).filter((x) => x.s);
  }
  function cardPic(p) {
    const it = cardPics(p); if (it.length < 2) return pic(p);
    // 2-rasmdan boshlab faqat barmoq tekkanda yuklanadi — internet tejaladi
    return `<div class="pic cg-wrap"><div class="gal cg">${it.map((x, i) => `<img ${i ? "data-s" : "src"}="${esc(x.s)}" data-pid="${esc(x.id)}" alt="" ${i ? "" : `loading="lazy" ${fallback(p)}`}>`).join("")}</div>${badges(p)}<div class="cdots">${it.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div>${heart(p)}</div>`;
  }
  const cgLoad = (e) => { const g = e.target.closest && e.target.closest(".cg"); if (g) g.querySelectorAll("img[data-s]").forEach((m) => { m.src = m.dataset.s; m.removeAttribute("data-s"); }); };
  ["touchstart", "pointerover", "wheel"].forEach((ev) => document.addEventListener(ev, cgLoad, { passive: true }));
  function pic(p) {
    const inner = p.image ? `<img src="${esc(p.image)}" alt="" loading="lazy" ${fallback(p)}>` : `<span class="emo">${emo(p.category)}</span>`;
    const nd = (p.images || []).length > 1 ? `<div class="cdots">${p.images.slice(0, 5).map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div>` : "";
    return `<div class="pic">${inner}${badges(p)}${nd}${heart(p)}</div>`;
  }
  function heart(p) { return `<button class="heart ${isFav(p.id) ? "on" : ""}" data-fav="${esc(p.id)}">${isFav(p.id) ? "❤️" : "♡"}</button>`; }
  function gallery(p) {
    // Guruh (o'lcham/rang variantlari): hamma variant rasmlari bitta galereyada — surilganda o'lcham ham almashadi
    const g = grpOf(p);
    if (g.length > 1 && g.every((x) => (x.images || []).length)) {
      const it = []; g.forEach((x) => x.images.forEach((u) => { const s = imgUrl(u, 1000); if (s) it.push({ s, id: x.id }); }));
      if (it.length > 1 && it.length <= 40) return `<div class="pic gal-wrap"><div class="gal" data-grp>${it.map((x) => `<img src="${esc(x.s)}" data-pid="${esc(x.id)}" alt="" loading="lazy">`).join("")}</div>${badges(p)}
      <div class="dots">${it.length <= 14 ? it.map((x) => `<i class="${x.id === p.id ? "on" : ""}"></i>`).join("") : ""}</div>${heart(p)}</div>`;
    }
    const imgs = p.images.map((u) => imgUrl(u, 1000)).filter(Boolean);
    if (imgs.length < 2) return pic(Object.assign({}, p, { image: imgs[0] ? imgUrl(p.images[0], 1000) : "" }));
    return `<div class="pic gal-wrap"><div class="gal">${imgs.map((u) => `<img src="${esc(u)}" alt="" loading="lazy">`).join("")}</div>${badges(p)}
      <div class="dots">${imgs.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div>${heart(p)}</div>`;
  }
  const stars = (r) => { let s = ""; for (let i = 1; i <= 5; i++) s += `<span class="${r >= i - 0.25 ? "on" : ""}">★</span>`; return `<span class="stars">${s}</span>`; };
  function rateLine(p, big) {
    const rv = S.reviews[p.id];
    if (!rv || !rv.n) return big ? "" : `<div class="rate muted">☆ —</div>`;
    return `<div class="rate">${big ? stars(rv.avg) : "<b>★</b>"} <b>${rv.avg.toFixed(1)}</b> <span class="muted">(${rv.n}${big ? " " + t("rv_count") : ""})</span></div>`;
  }
  function priceHtml(p) {
    if (!(p.price > 0)) return `<div class="price" style="color:var(--muted);font-size:14px">—</div>`;
    // Chegirma: eski narx alohida qatorda (chizilgan, «so'm»siz), ostida qizil yangi narx
    const sale = p.old_price > p.price;
    return (sale ? `<div class="oldp"><s>${esc(money(p.old_price).replace(/\s*so.m$/i, ""))}</s></div>` : "") +
      `<div class="price${sale ? " sale" : ""}">${money(p.price)}</div>` +
      (p.sale_end ? `<div class="cd" data-cd="${p.sale_end}">${t("cd_left")} <b>${cdText(p.sale_end - Date.now())}</b></div>` : "");
  }
  function cdText(ms) {
    if (ms <= 0) return t("cd_end");
    const s = Math.floor(ms / 1000), d = Math.floor(s / 86400), p2 = (n) => String(n).padStart(2, "0");
    return (d ? d + " " + t("cd_day") + " " : "") + p2(Math.floor((s % 86400) / 3600)) + ":" + p2(Math.floor((s % 3600) / 60)) + ":" + p2(s % 60);
  }
  setInterval(() => {
    let ended = false;
    document.querySelectorAll("[data-cd2]").forEach((el) => { const b = el.querySelector("b"); if (b) b.textContent = cdText(Number(el.dataset.cd2) - Date.now()); });
    document.querySelectorAll("[data-cd]").forEach((el) => { const ms = Number(el.dataset.cd) - Date.now(); const b = el.querySelector("b"); if (b) b.textContent = cdText(ms); if (ms <= 0) ended = true; });
    if (ended && !setInterval._f) { setInterval._f = 1; setTimeout(() => { setInterval._f = 0; S.products.forEach((p) => { if (p.sale_end && p.sale_end <= Date.now()) p.sale_end = 0; }); fetchCatalog(true); }, 4000); }
  }, 1000);
  const soldLine = (p) => S.sold && S.sold[p.id] >= 2 ? `<div class="sold">🔥 ${t("sold_w").replace("{n}", S.sold[p.id])}</div>` : "";
  function card(p) {
    return `<div class="card" data-open="${esc(p.id)}">${cardPic(p)}<div class="info">${tags(p)}<div class="name">${esc(tx(p.name))}</div>${grpOf(p).length > 1 ? `<div class="vn">${isColorGrp(grpOf(p)) ? `<span class="v-dots">${grpOf(p).map((x) => `<i class="v-dot${x.available ? "" : " off"}" style="background:${colorOf(x.variant)}"></i>`).join("")}</span>` + t("pk_colors").replace("{n}", grpOf(p).length) : t(szKey(grpOf(p), 1)).replace("{n}", grpOf(p).length)}</div>` : ""}${rateLine(p)}${soldLine(p)}${priceHtml(p)}<div class="buy">${buyBlock(p)}</div></div></div>`;
  }
  function catTile(c) {
    const n = S.products.filter((p) => inCat(p, c.name)).length;
    return `<button class="tile rnd" data-cat="${esc(c.name)}"><span class="ti">${c.img ? `<img src="${esc(imgUrl(c.img, 300))}" alt="" loading="lazy">` : emo(c.name)}</span><b>${esc(tx(c.name))}</b>${n ? `<small>${n} ${t("pcs")}</small>` : ""}</button>`;
  }
  function header(title, extra) {
    return `<div class="top">${IN_TG ? "" : `<button class="back" data-back>←</button>`}<h1>${title}</h1>${extra || ""}${S.view === "notes" ? "" : bellHtml()}</div>`;
  }
  // ---------- 🔔 Bildirishnomalar ----------
  const notesOf = () => (S.me && Array.isArray(S.me.notes) ? S.me.notes : []);
  const notesNew = () => notesOf().filter((x) => x.ts > ((S.me && S.me.nread) || 0)).length;
  const bellIn = (n) => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/></svg>${n ? `<i>${n > 9 ? "9+" : n}</i>` : ""}`;
  function bellHtml(cls) { return IN_TG ? `<button class="bell ${cls || ""}" data-go="notes" aria-label="${esc(t("nt_h"))}">${bellIn(notesNew())}</button>` : ""; }
  function bellSync() { document.querySelectorAll(".bell").forEach((b) => { b.innerHTML = bellIn(notesNew()); }); }
  /** Sahifa ochilganda o'qilgan deb belgilash; «yangi» belgisi shu ochilishda ko'rinib turadi (S.nSeen). */
  function notesSeen() {
    const top = notesOf()[0];
    if (!top || top.ts <= (S.me.nread || 0)) return;
    S.me.nread = top.ts; save("pk_me", S.me);
    api({ action: "notes_read", ts: top.ts }, true).catch(() => {});
  }
  const noteDate = (ts) => { const d = new Date(ts), z = (n) => String(n).padStart(2, "0"), hm = z(d.getHours()) + ":" + z(d.getMinutes()); return d.toDateString() === new Date().toDateString() ? hm : `${z(d.getDate())}.${z(d.getMonth() + 1)} · ${hm}`; };
  function viewNotes() {
    const l = notesOf(), IC = { buyurtma: "🧾", keldi: "🎉", umumiy: "📣", xabar: "💬", eslatma: "⏰", sovga: "🎁" };
    const btn = (x) => x.b || (x.u === "orders" ? t("nt_order") : x.u === "cart" ? t("nt_cart") : x.u === "shop" ? t("nt_shop") : /^p:/.test(x.u) ? t("nt_prod") : t("nt_open"));
    return header("🔔 " + t("nt_h")) + `<div class="sec nts" style="padding-top:8px">${l.length ? l.map((x, i) => `<div class="nt ${x.ts > (S.nSeen || 0) ? "new" : ""}">
      <span class="nt-i">${IC[x.k] || "🔔"}</span><div class="nt-m"><small>${noteDate(x.ts)}${x.ts > (S.nSeen || 0) ? ` <em>${t("nt_new")}</em>` : ""}</small>
      ${x.im ? `<img src="${esc(imgUrl(x.im, 800))}" alt="" loading="lazy">` : ""}<p>${esc(x.t).replace(/\n/g, "<br>")}</p>${x.u ? `<button class="c-btn" data-note="${i}">${esc(btn(x))} ›</button>` : ""}</div></div>`).join("")
      : S.meLoading || (IN_TG && !S.me && !S.meError) ? `<div class="empty">${t("loading")}</div>` : `<div class="empty"><div class="big">🔔</div>${esc(S.meError || t("nt_empty"))}</div>`}</div>`;
  }

  // ---------- Banner karuseli (har 5 soniyada aylanadi, cheksiz: oxiridan keyin yana 1-banner) ----------
  // Tartib: [oxirgisining nusxasi, 1..n, birinchisining nusxasi]. Nusxaga yetganda sezdirmasdan asl bannerga sakraydi.
  function bannerHtml() {
    if (!S.banners.length) return "";
    const kind = (b) => /instagram\.com/.test(b.link) ? "ig" : /youtu\.?be/.test(b.link) ? "yt" : /t\.me\//.test(b.link) ? "tg" : "";
    const deco = (b, i) => ({ ig: "📸", yt: "▶️", tg: /guruh|chat|01$/i.test(b.title + b.link) ? "👥" : "📢" })[kind(b)] || (b.category ? emo(b.category) : ["🐼", "🎁", "🧸"][i % 3]);
    const one = (b, i) => `
      <button class="banner g${i % 4} ${kind(b)} ${b.image ? "has-img" : ""}" ${b.link ? `data-link="${esc(b.link)}"` : b.category ? `data-cat="${esc(b.category)}"` : ""}>
        ${b.image ? `<img src="${esc(b.image)}" alt="" loading="lazy">` : `<span class="b-deco">${deco(b, i)}</span>`}
        <div class="b-txt">${b.title ? `<b>${esc(tx(b.title))}</b>` : ""}${b.text ? `<span>${esc(tx(b.text))}</span>` : ""}</div></button>`;
    const n = S.banners.length, loop = n > 1;
    const list = S.banners.map((b, i) => one(b, i)).join("");
    return `<div class="carousel"><div class="banners${loop ? " loop" : ""}">${loop ? one(S.banners[n - 1], n - 1) : ""}${list}${loop ? one(S.banners[0], 0) : ""}</div>
      ${loop ? `<div class="dots">${S.banners.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div>` : ""}</div>`;
  }
  const bW = (el) => el.children[0].offsetWidth + 12;
  const bJump = (el, i) => { el.style.scrollSnapType = "none"; el.scrollLeft = i * bW(el); requestAnimationFrame(() => { el.style.scrollSnapType = ""; }); };
  let lastTouch = 0, bEnd = 0;
  // Yangi chizilgan karusel — 1-bannerga (nusxadan keyingisiga) qo'yiladi
  setInterval(() => { const el = $(".banners.loop:not([data-i])"); if (el && el.children[0] && el.children[0].offsetWidth) { el.dataset.i = "1"; bJump(el, 1); } }, 250);
  setInterval(() => {
    const el = $(".banners");
    if (!el || el.children.length < 2 || Date.now() - lastTouch < 6000 || document.hidden) return;
    const w = bW(el), i = Math.round(el.scrollLeft / w);
    if (el.classList.contains("loop")) return el.scrollTo({ left: (i + 1) * w, behavior: "smooth" });
    el.scrollTo({ left: i + 1 >= el.children.length ? 0 : (i + 1) * w, behavior: "smooth" });
  }, 5000);
  let gEnd = 0;
  document.addEventListener("scroll", (e) => {
    const el = e.target;
    if (!el.classList || !(el.classList.contains("banners") || el.classList.contains("gal"))) return;
    const w = el.children[0] ? el.children[0].offsetWidth + (el.classList.contains("banners") ? 12 : 0) : 1;
    const i = Math.round(el.scrollLeft / w);
    if (el.dataset.grp !== undefined) { clearTimeout(gEnd); gEnd = setTimeout(() => { const im = el.children[Math.round(el.scrollLeft / (el.clientWidth || 1))]; if (im && im.dataset.pid && im.dataset.pid !== S.sheetId && byId(im.dataset.pid)) { haptic("light"); openSheet(im.dataset.pid, true); } }, 160); }
    if (!el.classList.contains("loop")) return el.parentElement.querySelectorAll(".dots i, .cdots i").forEach((d, j) => d.classList.toggle("on", j === i));
    const n = el.children.length - 2;
    el.parentElement.querySelectorAll(".dots i").forEach((d, j) => d.classList.toggle("on", j === (i - 1 + n) % n));
    // Aylanish to'xtagach: nusxada turgan bo'lsa — asl bannerga sezdirmasdan o'tadi
    clearTimeout(bEnd);
    bEnd = setTimeout(() => { const k = Math.round(el.scrollLeft / bW(el)); if (k <= 0) bJump(el, n); else if (k >= n + 1) bJump(el, 1); }, 140);
  }, true);
  ["touchstart", "pointerdown"].forEach((ev) => document.addEventListener(ev, (e) => { if (e.target.closest && e.target.closest(".banners")) lastTouch = Date.now(); }, { passive: true }));
  // Mahsulot oynasi: rasmni chetiga qadar surilsa — guruhdagi keyingi/oldingi variant (rang/model/o'lcham) ochiladi
  let gsw = null;
  document.addEventListener("touchstart", (e) => {
    const w = e.target.closest && e.target.closest("#sheet .pic"); gsw = null;
    if (!w || !e.touches[0]) return;
    const g = w.querySelector(".gal"); // rasm bitta bo'lsa .gal yo'q — darrov variantga o'tadi
    gsw = { x: e.touches[0].clientX, y: e.touches[0].clientY, end: !g || g.scrollLeft + g.clientWidth >= g.scrollWidth - 2, start: !g || g.scrollLeft <= 2 };
  }, { passive: true });
  document.addEventListener("touchend", (e) => {
    const s0 = gsw; gsw = null;
    if (!s0 || !e.changedTouches[0]) return;
    const dx = e.changedTouches[0].clientX - s0.x, dy = e.changedTouches[0].clientY - s0.y;
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    const p = byId(S.sheetId), g = grpOf(p);
    if (!p || g.length < 2 || (dx < 0 && !s0.end) || (dx > 0 && !s0.start)) return;
    const i = g.findIndex((x) => x.id === p.id), n = g[(i + (dx < 0 ? 1 : -1) + g.length) % g.length];
    haptic(); openSheet(n.id, true);
  }, { passive: true });

  // ---------- Cheksiz lenta ----------
  // ---------- Shaxsiy tavsiya: mijoz nimani ko'rgan, sevgan, savatga solgan, olgan + bolasining yoshi ----------
  // Qiziqishlar telefonda saqlanadi (pk_int). Tartib sessiya boshida bir marta hisoblanadi — lenta surilganda o'zgarmaydi.
  const INT = Object.assign({ c: {}, g: {} }, load("pk_int", {}) || {});
  const topOf = (name) => { const c = catOf(name); return c && c.parent ? c.parent : name; };
  function bump(p, w) {
    if (!p) return;
    [p.category, topOf(p.category)].forEach((k, i) => { if (k) INT.c[k] = (INT.c[k] || 0) + (i ? w / 2 : w); });
    if (p.group) INT.g[p.group] = (INT.g[p.group] || 0) + w;
    const sum = Object.values(INT.c).reduce((a, b) => a + b, 0);
    if (sum > 400) { Object.keys(INT.c).forEach((k) => (INT.c[k] *= 0.7)); Object.keys(INT.g).forEach((k) => (INT.g[k] *= 0.7)); } // eski qiziqishlar asta unutiladi
    save("pk_int", INT);
  }
  function bumpCat(name) { if (!name) return; INT.c[name] = (INT.c[name] || 0) + 1; save("pk_int", INT); }
  function kidAge() {
    const m = String((S.kid != null ? S.kid : S.me && S.me.kid) || "").match(/^(\d{4})-(\d{2})/); if (!m) return "";
    const d = new Date(), mo = (d.getFullYear() - m[1]) * 12 + d.getMonth() + 1 - m[2];
    return mo < 0 ? "" : mo < 6 ? AGES[0] : mo < 12 ? AGES[1] : mo < 36 ? AGES[2] : mo < 72 ? AGES[3] : AGES[4];
  }
  const hasTaste = () => Object.keys(INT.c).length > 0 || !!kidAge();
  function taste(p) {
    const ka = kidAge(); let s = (INT.c[p.category] || 0) + (INT.c[topOf(p.category)] || 0) * 0.4 + (p.group ? (INT.g[p.group] || 0) * 0.3 : 0);
    if (ka && p.ages && p.ages.length) s += p.ages.includes(ka) ? 6 : -3;
    s += Math.min(5, S.sold[p.id] || 0) * 0.4 + (p.isNew ? 0.8 : 0) + (p.old_price > p.price ? 0.6 : 0);
    if (S.recent.includes(p.id)) s -= 4; // ko'rganini qayta-qayta tiqishtirmaymiz
    if (Object.keys(S.cart).some((k) => kId(k) === p.id)) s -= 8;
    return s;
  }
  function tasteSort(list) {
    const day = new Date().toDateString(); let h = 0; for (const ch of day) h = (h * 31 + ch.charCodeAt(0)) | 0;
    const rnd = (id) => { let x = h; for (const ch of id) x = (x * 33 + ch.charCodeAt(0)) | 0; return ((x >>> 0) % 1000) / 1000; };
    const seen = {}, sc = list.map((p) => ({ p, s: taste(p) + rnd(p.id) * 2 })).sort((a, b) => b.s - a.s)
      .map((x) => { const g = x.p.group; if (g) { seen[g] = (seen[g] || 0) + 1; if (seen[g] > 1) x.s -= 30 * (seen[g] - 1); } return x; }).sort((a, b) => b.s - a.s); // bir brenddan bitta o'lcham oldinda
    // xilma-xillik: ketma-ket bir bo'limdan 2 tadan ko'p chiqmasin
    const out = [], pool = sc.map((x) => x.p);
    while (pool.length) {
      const l1 = out[out.length - 1], l2 = out[out.length - 2];
      let i = pool.findIndex((p, j) => j < 8 && !(l1 && l2 && l1.category === p.category && l2.category === p.category));
      if (i < 0) i = 0; out.push(pool.splice(i, 1)[0]);
    }
    return out;
  }
  let FL = null, FLn = 0;
  function feedList() {
    if (FL && FLn === S.products.length) return FL;
    const a = uniq(S.products.filter((p) => p.available)), base = a.length ? a : uniq(S.products);
    FLn = S.products.length;
    if (!hasTaste()) return (FL = base);
    const pk = new Set(), srt = tasteSort(base); // «Sizga yoqishi mumkin» qatori olib tashlangan — eng moslari lenta boshida
    // «Sizga yoqishi mumkin»dagilar lentada qaytarilmaydi; 2 ta shaxsiy + 1 ta boshqa (ommabop/yangi) aralash — zerikarli bo'lmasin
    const mine = srt.filter((p) => !pk.has(p.id) && taste(p) > 1), other = base.filter((p) => !pk.has(p.id) && !mine.includes(p));
    FL = []; while (mine.length || other.length) { if (mine.length) FL.push(mine.shift()); if (mine.length) FL.push(mine.shift()); if (other.length) FL.push(other.shift()); }
    FL = FL.concat(base.filter((p) => pk.has(p.id))); return FL;
  }
  const oneGrp = () => { const g = new Set(); return (p) => { const k = (p.group || p.id).split(" · ")[0]; if (g.has(k)) return false; g.add(k); return true; }; };
  let PK = null;
  function picksList() { // «Sizga yoqishi mumkin» qatori — sessiya boshida bir marta
    if (PK && PK.n === S.products.length) return PK.l;
    const l = hasTaste() ? tasteSort(uniq(S.products.filter((p) => p.available && p.price > 0))).filter((p) => taste(p) > 1).filter(oneGrp()).slice(0, 12) : [];
    PK = { n: S.products.length, l }; return l;
  }
  function feedCards(from, to) {
    const l = feedList(); if (!l.length) return "";
    let h = ""; for (let i = from; i < to; i++) h += card(l[i % l.length]); return h;
  }
  let io = null;
  function watchFeed() {
    if (io) io.disconnect();
    const s = $("#more"); if (!s || !("IntersectionObserver" in window)) return;
    io = new IntersectionObserver((en) => {
      if (!en.some((x) => x.isIntersecting) || S.feedN >= 600) return;
      const g = $("#feed"); if (!g) return;
      g.insertAdjacentHTML("beforeend", feedCards(S.feedN, S.feedN + 10)); S.feedN += 10;
    }, { rootMargin: "600px" });
    io.observe(s);
  }

  // ---------- Bosh sahifa ----------
  function heroHtml() {
    const user = IN_TG && tg.initDataUnsafe && tg.initDataUnsafe.user;
    const hi = t("hi") + (user && user.first_name ? ", " + esc(user.first_name) : "") + "!";
    const th = themeNow();
    return `<div class="hero">
      <div class="hero-top"><img src="logo.png" alt="Panda Kids"><div class="hero-t"><div class="hero-hi">${hi}</div><div class="hero-name">${esc(CFG.SHOP_NAME || "Panda Kids")} ${t("shop")}</div></div>
        <div class="hero-btns"><button class="hb" data-lang-next>🌐 ${LANGS[LI()][2]}</button><button class="hb" data-theme-next>${th === "night" ? "🌙" : "☀️"}</button>${bellHtml("hb")}</div></div>
      <label class="search"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      <input id="q" type="search" placeholder="${esc(t("search_ph"))}" value="${esc(S.q)}" autocomplete="off">${S.settings.imgs && IN_TG ? `<span class="cam">📷<input type="file" id="img-q" accept="image/*" hidden></span>` : ""}</label>
    </div>`;
  }
  function dealHtml() {
    const p = S.products.find((x) => x.deal && x.sale_end > Date.now());
    if (!p) return "";
    return `<div class="sec deal"><div class="sec-h"><h2>${t("deal_h")}</h2><span>${t("deal_sub")}</span></div><div class="deal-in">${card(p)}</div></div>`;
  }
  function imgResHtml() {
    const r = S.isr;
    if (r.busy) return `<div class="sec"><div class="empty"><div class="big">🔎</div>${t("img_busy")}</div></div>`;
    const list = (r.ids || []).map(byId).filter(Boolean);
    return `<div class="sec"><div class="sec-h"><h2 style="font-size:17px">${esc(t("img_res").replace("{w}", r.what || ""))}</h2><button class="link" data-img-x>${t("img_x")}</button></div>
      ${r.err ? `<div class="empty"><div class="big">⚠️</div>${esc(r.err)}</div>` : list.length ? `<div class="grid">${list.map(card).join("")}</div>` : `<div class="empty"><div class="big">🔍</div>${t("img_none")}</div>`}</div>`;
  }
  function viewHome() {
    if (S.isr) return heroHtml() + imgResHtml();
    const q = S.q.trim().toLowerCase();
    if (q) {
      const found = search(q), list = filt(found);
      return heroHtml() + `<div class="sec"><div class="sec-h"><h2>${t("results")}</h2><span>${list.length} ${t("pcs")}</span></div>${brandBar(found)}${sortBar()}
        ${list.length ? `<div class="grid">${list.map(card).join("")}</div>` : `<div class="empty"><img class="emp" src="${empPic("search")}" alt="">${t("nothing")}${adminBtns()}</div>`}</div>`;
    }
    const sale = uniq(S.products.filter((p) => p.available && p.old_price > p.price && p.price > 0));
    const sets = S.products.filter((p) => p.available && p.bundle && p.bundle.length);
    const fresh = uniq(S.products.filter((p) => p.isNew));
    const ages = AGES.filter((a) => S.products.some((p) => p.ages.includes(a)));
    return heroHtml() + bannerHtml() + dealHtml() +
      `<div class="sec" style="padding-top:4px;padding-bottom:4px"><button class="gift-b" data-go="gift"><b>${t("gift_btn")}</b><small>${t("gift_sub")}</small></button></div>` +
      (DEMO ? `<div class="demo">${t("demo")}</div>` : "") +
      `<div class="cats">${topsVis().map((c) => `<button class="chip" data-cat="${esc(c.name)}">${emo(c.name)} ${esc(tx(c.name))}</button>`).join("")}</div>` +
      (recentList().length ? `<div class="sec"><div class="sec-h"><h2>${t("recent")}</h2></div><div class="row">${recentList().map(card).join("")}</div></div>` : "") +
      (sale.length ? rowSec(t("sale"), sale, "sale") : "") +
      (sets.length ? rowSec(t("sets_h"), sets, "sets") : "") +
      (fresh.length ? rowSec(t("new_arr"), fresh, "new") : "") +
      (ages.length ? `<div class="sec"><div class="sec-h"><h2>${t("by_age")}</h2></div><div class="ages">${ages.map((a) => `<button class="age-b" data-age-go="${esc(a)}">${esc(ageL(a))}</button>`).join("")}</div></div>` : "") +
      `<div class="sec"><div class="sec-h"><h2>📂 ${t("sections")}</h2><button class="link" data-go="cats">${t("all")} ›</button></div><div class="tiles">${topsVis().map(catTile).join("")}</div></div>` +
      `<div class="sec"><div class="sec-h"><h2>${t("for_you")}</h2></div><div class="grid" id="feed">${feedCards(0, S.feedN)}</div><div id="more" class="more">🐼</div></div>`;
  }
  const ROWN = 12;
  function rowSec(h, list, kind) {
    const more = list.length > ROWN ? `<button class="link" data-plist="${kind}">${t("all")} ›</button>` : "";
    return `<div class="sec"><div class="sec-h"><h2>${h}</h2>${more || `<span>${list.length} ${t("pcs")}</span>`}</div><div class="row">${list.slice(0, ROWN).map(card).join("")}</div></div>`;
  }
  function plistOf(k) {
    if (k === "sale") return [t("sale"), uniq(S.products.filter((p) => p.available && p.old_price > p.price && p.price > 0))];
    if (k === "sets") return [t("sets_h"), S.products.filter((p) => p.available && p.bundle && p.bundle.length)];
    return [t("new_arr"), uniq(S.products.filter((p) => p.isNew))];
  }
  function viewPlist() {
    const [hd, all] = plistOf(S.plk), list = filt(all);
    return header(hd, `<span class="muted">${list.length} ${t("pcs")}</span>`) + `<div class="sec" style="padding-top:8px">${sortBar()}<div class="grid">${list.slice(0, S.plN || 40).map(card).join("")}</div>${list.length > (S.plN || 40) ? `<button class="add" data-plmore>${t("all")} ↓</button>` : ""}</div>`;
  }
  function recentList() { return S.recent.map(byId).filter(Boolean).slice(0, 10); }
  const PRICES = [["", 0, Infinity], ["a", 0, 50000], ["b", 50000, 150000], ["c", 150000, 500000], ["d", 500000, 1000000], ["e", 1000000, Infinity]];
  const priceL = (k) => ({ a: "≤ 50 ming", b: "50–150 ming", c: "150–500 ming", d: "500 ming–1 mln", e: "1 mln +" }[k] || t("f_any"));
  function filt(list) {
    let a = list.slice();
    if (S.fsale) a = a.filter((p) => p.old_price > p.price && p.price > 0);
    const pr = PRICES.find((x) => x[0] === S.fprice);
    if (pr && pr[0]) a = a.filter((p) => p.price >= pr[1] && p.price < pr[2]);
    if (S.brand) a = a.filter((p) => brandOf(p) === S.brand);
    const av = (p) => (p.available ? 0 : 1);
    if (S.sort === "cheap") a.sort((x, y) => av(x) - av(y) || (x.price || 1e12) - (y.price || 1e12));
    else if (S.sort === "exp") a.sort((x, y) => av(x) - av(y) || y.price - x.price);
    else if (S.sort === "new") a.sort((x, y) => av(x) - av(y) || (y.isNew ? 1 : 0) - (x.isNew ? 1 : 0));
    else a.sort((x, y) => av(x) - av(y));
    return uniq(a);
  }
  function sortBar() {
    return `<div class="sortbar"><select id="sort-sel">${[["", "s_def"], ["cheap", "s_cheap"], ["exp", "s_exp"], ["new", "s_new"]].map(([v, k]) => `<option value="${v}" ${S.sort === v ? "selected" : ""}>↕ ${t(k)}</option>`).join("")}</select>
      <select id="price-sel">${PRICES.map((x) => `<option value="${x[0]}" ${S.fprice === x[0] ? "selected" : ""}>💰 ${priceL(x[0])}</option>`).join("")}</select>
      <button class="chip sm ${S.fsale ? "on" : ""}" data-fsale>${t("f_sale")}</button></div>`;
  }
  function adminBar() {
    return `<div class="adm-bar"><b>${t("adm")}</b><div class="c-btns">
      <button class="c-btn" data-ed-new="">${t("adm_add")}</button><button class="c-btn" data-ce-new="">${t("adm_cat_add")}</button>
      <button class="c-btn" data-be-new>${t("adm_banner_add")}</button></div></div>`;
  }

  // ---------- Bo'limlar ----------
  function viewCats() {
    return header("📂 " + t("sections")) + `<div class="sec" style="padding-top:6px"><div class="tiles">${topsVis().map(catTile).join("")}</div></div>` +
      (isAdmin() ? `<div class="sec"><button class="add" data-ce-new="">${t("adm_cat_add")}</button></div>` : "") + contactsHtml();
  }
  function viewCat() {
    const c = catOf(S.cat) || { name: S.cat, icon: "", parent: "" };
    const subs = subsOf(c.name);
    let list = S.products.filter((p) => inCat(p, c.name));
    if (S.sub) list = list.filter((p) => (p.cats || [p.category]).some((k) => norm(k) === norm(S.sub)));
    const ages = AGES.filter((a) => list.some((p) => p.ages.includes(a)));
    if (S.age && ages.includes(S.age)) list = list.filter((p) => p.ages.includes(S.age));
    const pre = list;
    list = filt(list);
    const target = S.sub || c.name;
    return header(emo(c.name) + " " + esc(tx(c.name)), `<span class="muted">${list.length} ${t("pcs")}</span>`) +
      (subs.length ? `<div class="cats subs"><button class="chip ${!S.sub ? "on" : ""}" data-sub="">${t("all")}</button>${subs.map((s) => `<button class="chip ${norm(S.sub) === norm(s.name) ? "on" : ""}" data-sub="${esc(s.name)}">${emo(s.name)} ${esc(tx(s.name))}</button>`).join("")}</div>` : "") +
      (ages.length ? `<div class="cats subs">${["", ...ages].map((a) => `<button class="chip sm ${S.age === a ? "on" : ""}" data-age="${esc(a)}">${a ? "👶 " + esc(ageL(a)) : "👶 " + t("all")}</button>`).join("")}</div>` : "") +
      (isAdmin() ? `<div class="adm-bar"><div class="c-btns"><button class="c-btn" data-ed-new="${esc(target)}">${t("adm_add")}</button>
        <button class="c-btn" data-ce-edit="${esc(target)}">${t("adm_cat_edit")}</button>${!c.parent && !S.sub ? `<button class="c-btn" data-ce-new="${esc(c.name)}">${t("adm_sub_add")}</button>` : ""}</div></div>` : "") +
      `<div class="sec" style="padding-top:8px">${brandBar(pre)}${sortBar()}${list.length ? `<div class="grid">${list.map(card).join("")}</div>`
        : `<div class="empty"><div class="big">${emo(target)}</div>${t("soon_cat")}${adminBtns()}</div>`}</div>`;
  }

  function viewAge() {
    const list = filt(S.products.filter((p) => p.ages.includes(S.age)));
    return header("👶 " + esc(ageL(S.age))) + `<div class="cats subs">${AGES.map((a) => `<button class="chip ${S.age === a ? "on" : ""}" data-age="${esc(a)}">${esc(ageL(a))}</button>`).join("")}</div>
      <div class="sec" style="padding-top:8px">${sortBar()}${list.length ? `<div class="grid">${list.map(card).join("")}</div>` : `<div class="empty"><img class="emp" src="${empPic("search")}" alt="">${t("nothing")}</div>`}</div>`;
  }
  // Sovg'a tanlash yordamchisi: yosh + kim uchun + byudjet → mos o'yinchoqlar (gigiyena/ovqatlanish kirmaydi)
  const GIFT_NO = ["Kalyaskalar", "Lyulkalar", "Manejlar", "Shezlong va belanchaklar", "Xodunoklar", "Ovqatlanish stulchalari", "Gigiyena", "Tagliklar", "Nam salfetkalar", "Krem va moylar", "Shampun va sovunlar", "Butilka va so'rg'ichlar", "Idish-tovoqlar", "Sut aralashmalari va bo'tqalar", "Sut aralashmalari va kashalar"];
  const GIFT_BOY = ["Mashinalar", "Pultli mashinalar", "Dron va vertolyotlar", "Poyezdlar", "Robotlar va transformerlar"];
  const GIFT_GIRL = ["Qo'g'irchoqlar", "Katta qo'g'irchoqlar", "Kichik qo'g'irchoqlar", "Chaqaloq qo'g'irchoqlar"];
  const GIFT_BUD = [["50", 50000], ["150", 150000], ["300", 300000], ["700", 700000], ["", Infinity]];
  const inAny = (p, names) => names.some((n) => inCat(p, n));
  function giftList() {
    const g = S.gf || {}, max = (GIFT_BUD.find((x) => x[0] === (g.bud || "")) || GIFT_BUD[4])[1];
    let a = S.products.filter((p) => p.available && p.price > 0 && p.price <= max && !inAny(p, GIFT_NO));
    if (g.age) a = a.filter((p) => !p.ages.length || p.ages.includes(g.age));
    if (g.who === "girl") a = a.filter((p) => !inAny(p, GIFT_BOY));
    if (g.who === "boy") a = a.filter((p) => !inAny(p, GIFT_GIRL) && !/kosmetika|go'zallik|taqinchoq|beauty|pony/i.test(p.name));
    const sc = (p) => (S.sold[p.id] || 0) * 10 + (p.popular ? 8 : 0) + (g.age && p.ages.includes(g.age) ? 5 : 0) + (g.who === "girl" && inAny(p, GIFT_GIRL) ? 4 : 0) + (g.who === "boy" && inAny(p, GIFT_BOY) ? 4 : 0) + p.price / max;
    return uniq(a.sort((x, y) => sc(y) - sc(x))).slice(0, 40);
  }
  function viewGift() {
    const g = S.gf = S.gf || {}, ch = (k, v, l) => `<button class="age-b ${(g[k] || "") === v ? "on" : ""}" data-gf="${k}|${esc(v)}">${esc(l)}</button>`;
    const list = giftList();
    return header(t("gift_h")) + `<div class="sec" style="padding-top:8px">
      <div class="lbl">${t("gift_age")}</div><div class="ages">${ch("age", "", t("gift_any"))}${AGES.map((a) => ch("age", a, ageL(a))).join("")}</div>
      <div class="lbl" style="margin-top:12px">${t("gift_who")}</div><div class="ages">${ch("who", "girl", t("gift_girl"))}${ch("who", "boy", t("gift_boy"))}${ch("who", "", t("gift_any"))}</div>
      <div class="lbl" style="margin-top:12px">${t("gift_bud")}</div><div class="ages">${GIFT_BUD.map((b) => ch("bud", b[0], b[0] ? "≤ " + b[0] + " ming" : t("f_any"))).join("")}</div></div>
      <div class="sec"><div class="sec-h"><h2>${t("gift_res")}</h2><span>${list.length} ${t("pcs")}</span></div>${list.length ? `<div class="grid">${list.map(card).join("")}</div>` : `<div class="empty"><div class="big">🎁</div>${t("gift_none")}</div>`}</div>`;
  }
  // «Birga olishadi»: buyurtmalardan kam bo'lsa — mos bo'limlardan to'ldiriladi (kalyaskaga shezlong, butilka...)
  const COMPL = { "Kalyaskalar": ["Shezlong va belanchaklar", "Lyulkalar", "Butilka va so'rg'ichlar", "Chaqaloq o'yinchoqlari"], "Lyulkalar": ["Kalyaskalar", "Shezlong va belanchaklar", "Chaqaloq o'yinchoqlari"],
    "Shezlong va belanchaklar": ["Kalyaskalar", "Chaqaloq o'yinchoqlari", "Butilka va so'rg'ichlar"], "Velosipedlar": ["O'yinchoqlar", "Mashinalar"],
    "Ovqatlanish": ["Idish-tovoqlar", "Butilka va so'rg'ichlar", "Sut aralashmalari va bo'tqalar"], "Sut aralashmalari va bo'tqalar": ["Butilka va so'rg'ichlar", "Tagliklar", "Idish-tovoqlar"],
    "Tagliklar": ["Gigiyena", "Sut aralashmalari va bo'tqalar"], "Qo'g'irchoqlar": ["Rolli o'yinlar", "Kitob va daftarlar"],
    "Kitob va daftarlar": ["Rivojlantiruvchi o'yinlar"], "Mashinalar": ["O'yinchoqlar", "Rivojlantiruvchi o'yinlar"], "Gigiyena": ["Tagliklar", "Krem va moylar"] };
  function complFor(p) {
    const c = catOf(p.category), top = c && c.parent ? c.parent : p.category, want = COMPL[top] || COMPL[p.category] || [];
    const out = [];
    want.forEach((n) => S.products.filter((x) => x.available && x.price > 0 && x.id !== p.id && inCat(x, n) && !out.includes(x))
      .sort((a, b) => ((S.sold[b.id] || 0) - (S.sold[a.id] || 0)) || (b.popular - a.popular)).slice(0, 2).forEach((x) => out.push(x)));
    return out;
  }
  function viewFavs() {
    const list = S.favs.map(byId).filter(Boolean);
    return header(t("favs")) + `<div class="sec" style="padding-top:8px">${list.length ? `<div class="grid">${list.map(card).join("")}</div>` : `<div class="empty"><img class="emp" src="${empPic("fav")}" alt="">${t("fav_empty")}</div>`}</div>`;
  }
  function favSync() {
    if (!IN_TG || DEMO) return;
    clearTimeout(favSync._t);
    favSync._t = setTimeout(() => { api({ action: "fav", ids: S.favs.slice(0, 60) }).then(() => save("pk_favsync", Date.now())).catch(() => {}); }, 2000);
  }
  function toggleFav(id) {
    const on = isFav(id);
    S.favs = on ? S.favs.filter((x) => x !== id) : [id].concat(S.favs).slice(0, 200);
    save("pk_favs", S.favs); favSync(); if (!on) bump(byId(id), 3); haptic(on ? "light" : "medium"); toast(on ? t("fav_rm") : t("fav_add"));
    render(); if (S.sheetId) openSheet(S.sheetId, true);
  }
  // ---------- Admin: buyurtmalar va sozlamalar ----------
  async function loadAdm(kind, quiet) {
    const k = kind === "orders" ? "ao" : "as", ck = "pk_c_" + k;
    const mk = (res) => kind === "orders" ? { list: res.orders, statuses: res.statuses, ed: {} } : { list: res.settings, values: {} };
    if (!quiet) { const c = load(ck, null); S[k] = c ? mk(c) : { loading: true }; render(); }
    try {
      const res = await api({ action: "admin", op: kind === "orders" ? "orders" : "settings_get" });
      save(ck, res);
      const old = S[k] || {}, n = mk(res);
      if (old.ed) n.ed = old.ed; if (old.values) n.values = old.values; // tahrir qilinayotgani yo'qolmasin
      S[k] = n;
    } catch (e) { if (!S[k] || S[k].loading) S[k] = { err: e.message || "Error" }; }
    render();
  }
  function viewAdmOrders() {
    const a = S.ao || {};
    const head = header(t("adm_orders"), `<button class="link" data-adm-reload="orders">${t("refresh")}</button>`);
    if (a.loading) return head + `<div class="empty"><div class="big">⏳</div>${t("loading")}</div>`;
    if (a.err) return head + `<div class="empty"><div class="big">⚠️</div>${esc(a.err)}</div>`;
    if (!a.list || !a.list.length) return head + `<div class="empty"><img class="emp" src="${empPic("orders")}" alt="">${t("no_orders")}</div>`;
    return head + `<div class="muted" style="padding:0 16px 8px">${t("st_hint")}</div>` + a.list.map((o) => {
      const e = a.ed[o.no] || { status: o.status, trek: o.trek };
      const changed = e.status !== o.status || e.trek !== o.trek;
      return `<div class="order">
        <div class="o-top"><b>№${esc(o.no)} · ${esc(o.name)}</b><span class="st ${statusCls(o.status)}">${esc(o.status)}</span></div>
        <div class="muted">${esc(o.date)} · ${esc(o.delivery)} · ${esc(o.payment)}</div>
        ${o.address ? `<div class="muted">📍 ${esc(o.address)}</div>` : ""}
        <div class="o-items">${esc(o.items).replace(/\n/g, "<br>")}</div>
        ${o.comment ? `<div class="muted">💬 ${esc(o.comment)}</div>` : ""}
        <div class="o-tot">${money(o.total)}</div>
        <div class="c-btns">${o.phone ? `<a class="c-btn" href="tel:${esc(o.phone.replace(/[^+\d]/g, ""))}">📞 ${esc(o.phone)}</a>` : ""}${/^@\w+/.test(o.username) ? `<a class="c-btn" href="https://t.me/${esc(o.username.slice(1))}" data-tg>✍️ ${esc(o.username)}</a>` : o.tid ? `<button class="c-btn" data-dm="${esc(o.tid)}" data-dmn="${esc(o.name)}" data-dmno="${esc(o.no)}">✉️ ${t("dm_btn")}</button>` : ""}</div>
        <div class="lbl" style="margin-top:10px">${t("status")}</div>
        <div class="st-pick">${a.statuses.map((x) => `<button class="${e.status === x ? "on" : ""}" data-ost="${esc(x)}" data-no="${esc(o.no)}">${esc(x)}</button>`).join("")}</div>
        <div class="f" style="margin-top:8px"><input data-otrek="${esc(o.no)}" value="${esc(e.trek)}" placeholder="${esc(t("trek"))}"></div>
        ${changed ? `<button class="add" style="margin-top:8px" data-osave="${esc(o.no)}" ${S.saving ? "disabled" : ""}>${t("save")}</button>` : ""}
      </div>`;
    }).join("");
  }
  // ---------- Sozlama maydonlari: yoqish tugmasi, soat va hafta kuni tanlagichlari ----------
  const SF_HOUR = ["vazifa_soat", "guruh_eslatma_soat", "savol_soat", "kun_savoli_soat", "tanlov_top_soat"];
  const SF_DAY = ["haftalik_kun", "top5_kun", "savol_kuni"];
  const WD = ["Du", "Se", "Cho", "Pa", "Ju", "Sha", "Ya"];
  const hh = (n) => String(n).padStart(2, "0") + ":00";
  const sfOn = (v) => /^(ha|yes|true|1|да)$/i.test(String(v).trim());
  const sfLabel = (l) => String(l || "").replace(/:\s*ha \/ yo'q.*$/i, "").replace(/\s*\(masalan[^)]*\)/gi, "").replace(/:?\s*1 = dushanba[^,.]*yakshanba(, 0 = o'chiq)?\.?/i, "").replace(/\s*\(1 = dushanba[^)]*\)/i, "").trim();
  const helpB = (k) => `<button class="qh" data-help="${esc(k)}">?</button>`;
  function sfield(k, rawLabel, v) {
    const label = sfLabel(rawLabel) + "\u0000";
    const L = (x) => esc(String(x).replace("\u0000", "")) + helpB(k);
    if (/ha \/ yo'q/i.test(rawLabel)) {
      const on = sfOn(v);
      return `<div class="sw2"><span class="sw2-l">${L(label)}</span><button class="tgl${on ? " on" : ""}" data-chip="${esc(k)}" data-v="${on ? "yo'q" : "ha"}"><i></i><b>${on ? "Yoqilgan" : "O'chirilgan"}</b></button></div>`;
    }
    if (SF_HOUR.includes(k)) {
      const cur = Math.round(Number(v)) || 0;
      return `<div class="f"><label>${L(label)}</label><select data-as="${esc(k)}">${Array.from({ length: 24 }, (_, i) => `<option value="${i}"${i === cur ? " selected" : ""}>${hh(i)}</option>`).join("")}</select></div>`;
    }
    if (k === "post_soat") {
      const set = String(v || "").split(/[^\d]+/).filter(Boolean).map(Number);
      return `<div class="f"><label>${L(label)} <small class="muted">(bir nechtasini tanlang)</small></label><div class="chips">${Array.from({ length: 17 }, (_, j) => j + 7).map((i) => `<button class="chip${set.includes(i) ? " on" : ""}" data-chip="${k}" data-multi="${i}">${hh(i)}</button>`).join("")}</div></div>`;
    }
    if (k === "tanlov_boshi" || k === "tanlov_ovoz" || k === "tanlov_oxiri") {
      const dv = String(v || "").replace(/^'/, "").trim().replace(" ", "T").slice(0, 16);
      return `<div class="f"><label>${L(label)}</label><input type="datetime-local" data-as="${esc(k)}" value="${esc(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(dv) ? dv : "")}"></div>`;
    }
    if (k === "tanlov_top") {
      const cur = /kanal/i.test(v) ? "kanal" : /admin/i.test(v) ? "admin" : "yo'q";
      return `<div class="f"><label>${L(label)}</label><div class="chips">${[["kanal", "📢 Kanalga"], ["admin", "👮 Faqat adminga"], ["yo'q", "O'chiq"]].map(([x, n]) => `<button class="chip${cur === x ? " on" : ""}" data-chip="${k}" data-v="${x}">${n}</button>`).join("")}</div></div>`;
    }
    if (k === "tun_soat") {
      const m = String(v || "23-7").match(/(\d+)\D+(\d+)/) || [0, 23, 7];
      const sel = (side, cur) => `<select data-tun="${side}">${Array.from({ length: 24 }, (_, i) => `<option value="${i}"${i === Number(cur) ? " selected" : ""}>${hh(i)}</option>`).join("")}</select>`;
      return `<div class="f"><label>${L(label)}</label><div class="tun-row">${sel("a", m[1])}<span>dan</span>${sel("b", m[2])}<span>gacha</span></div></div>`;
    }
    if (SF_DAY.includes(k)) {
      const cur = Math.round(Number(v)) || 0;
      return `<div class="f"><label>${L(label)}</label><div class="chips">${WD.map((d, i) => `<button class="chip${cur === i + 1 ? " on" : ""}" data-chip="${k}" data-v="${i + 1}">${d}</button>`).join("")}${k === "savol_kuni" ? `<button class="chip${!cur ? " on" : ""}" data-chip="${k}" data-v="0">O'chiq</button>` : ""}</div></div>`;
    }
    if (/^\d{1,3}$/.test(String(v).trim()) && !/tel|karta|raqam|_id/.test(k)) {
      return `<div class="f"><label>${L(label)}</label><div class="stp"><button class="c-btn" data-stp="${esc(k)}" data-d="-1">−</button><b>${esc(v)}</b><button class="c-btn" data-stp="${esc(k)}" data-d="1">+</button></div></div>`;
    }
    return null;
  }
  // Qidiruv: yorliq yoki kalitda so'z bormi
  const asMatch = (k, l) => { const q = String(S.asq || "").trim().toLowerCase(); return !q || (k + " " + l).toLowerCase().includes(q); };
  const asSearch = () => `<div class="f" style="margin-bottom:4px"><input id="asq" value="${esc(S.asq || "")}" placeholder="🔍 Sozlamani qidirish…"></div>`;
  let asT = 0;
  function asAuto() {
    clearTimeout(asT);
    asT = setTimeout(() => {
      if (!S.as) return;
      const vals = Object.assign({}, S.as.values); if (!Object.keys(vals).length) return;
      adminCall({ op: "settings_save", values: vals }, "✓ Saqlandi", null, () => { (S.as.list || []).forEach((x) => { if (x.key in vals) x.value = vals[x.key]; }); S.as.values = {}; S.as.log = null; });
    }, 500);
  }
  // O'zgarishlar tarixi (ikkala sozlamalar oynasida)
  function asLogBox(a) {
    if (!a.log && !a.logL) { a.logL = 1; api({ action: "admin", op: "set_log" }).then((r) => { a.log = r.list; a.logL = 0; render(); }).catch(() => {}); }
    const by = {}; (a.list || []).forEach((x) => { by[x.key] = x; });
    const fmtT = (ms) => { const d = new Date(ms); return String(d.getDate()).padStart(2, "0") + "." + String(d.getMonth() + 1).padStart(2, "0") + " " + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); };
    return `<details class="logbox"><summary>🕘 O'zgarishlar tarixi</summary>${(a.log || []).length ? a.log.map((x) => `<div class="lg"><small class="muted">${fmtT(x.t)} · ${esc(x.by)}</small><div><b>${esc(sfLabel((by[x.k] || {}).label || x.k).slice(0, 50))}</b>: ${esc(x.o || "—")} → ${esc(x.v || "—")}</div></div>`).join("") : `<div class="muted">Hali o'zgarish yo'q</div>`}</details>`;
  }
  function viewAdmSettings() {
    const a = S.as || {};
    const head = header(t("adm_settings"));
    if (a.loading) return head + `<div class="empty"><div class="big">⏳</div>${t("loading")}</div>`;
    if (a.err) return head + `<div class="empty"><div class="big">⚠️</div>${esc(a.err)}</div>`;
    if (!a.list) return head;
    const long = (k) => k === "salom_matni" || k === "yetkazish_izohi";
    return head + `<div class="form">${asSearch()}${a.list.filter((x) => asMatch(x.key, x.label)).map((x) => {
      const v = x.key in a.values ? a.values[x.key] : x.value;
      const sf = sfield(x.key, x.label, v); if (sf) return sf;
      return `<div class="f"><label>${esc(sfLabel(x.label))}${helpB(x.key)}</label>${long(x.key) ? `<textarea data-as="${esc(x.key)}" rows="4">${esc(v)}</textarea>` : `<input data-as="${esc(x.key)}" value="${esc(v)}">`}</div>`;
    }).join("")}
      ${String(S.asq || "").trim() ? "" : asLogBox(a)}
      <div class="muted" style="font-size:12px;margin-top:10px">✓ O'zgarishlar avtomatik saqlanadi. ${t("adm_hint")}</div></div>`;
  }

  // ---------- Guruh va kanal sozlamalari (qo'riqchi, tun rejimi, reyting, postlar) ----------
  const GRP_SET = [
    ["🛡 Guruh qo'riqchisi", "Havola, reklama, so'kinish va arabcha yozuv o'chiriladi; kirdi-chiqdi tozalanadi; begona botlar chiqariladi.", ["telegram_guruh", "guruh_himoya", "guruh_taklif", "ogoh_soniya", "havola_mute", "media_limit"]],
    ["🌙 Tungi sekin rejim", "Tunda har kim belgilangan vaqtda faqat 1 ta xabar yozadi.", ["tun_rejim", "tun_soat", "tun_sekin"]],
    ["🏆 Haftalik reyting", "Guruhga eng ko'p do'st qo'shganlar ro'yxati soat 10:00 da chiqadi.", ["haftalik_reyting", "haftalik_kun", "haftalik_sovga"]],
    ["📊 Kun savoli", "Har kuni guruhga so'rovnoma (10 xil, navbat bilan). Natijalar har dushanba 9:00 da hisobot guruhiga keladi.", ["kun_savoli", "kun_savoli_soat"]],
    ["🎉 Bayram postlari", "Bayramdan oldin post ustaxonasiga Gemini uchun rasm prompti, kanal va guruh matni keladi. Hayit sanalarini har yili tekshiring.", ["bayram_post", "bayram_oldin", "bayramlar"]],
    ["💬 Mijoz fikrlari", "4–5 yulduzli izoh admin guruhiga «📢 Kanalga chiqarish» tugmasi bilan keladi. Chiqsa, mijozga ham xabar boradi.", ["fikr_kanal"]],
    ["📣 Guruhni o'stirish", "Har kuni 10 xil shablondan biri chiqadi, «Do'stlarga yuborish» tugmasi bilan. Kechagisi o'chiriladi.", ["guruh_eslatma", "guruh_eslatma_soat"]],
    ["🙋 Savol-javob kuni", "Haftada bir kun e'lon chiqadi va pin qilinadi; shu kuni yangi a'zolar ham do'st qo'shmasdan yoza oladi.", ["savol_kuni", "savol_soat"]],
    ["📢 Kanal postlari", "Post ustaxonasi: «Yangi postlar» guruhida /postlar deb yozing.", ["post_narx", "izoh_narx", "post_soat", "post_hisobot", "top5_post", "top5_kun"]],
  ];
  function viewAdmGrp() {
    const a = S.as || {};
    const head = header("🛡 Guruh va kanal");
    if (a.loading) return head + `<div class="empty"><div class="big">⏳</div>${t("loading")}</div>`;
    if (a.err) return head + `<div class="empty"><div class="big">⚠️</div>${esc(a.err)}</div>`;
    if (!a.list) return head;
    const by = {}; a.list.forEach((x) => { by[x.key] = x; });
    const val = (k) => (k in a.values ? a.values[k] : (by[k] || {}).value) || "";
    const on = (v) => /^(ha|yes|true|1|да)$/i.test(String(v).trim());
    const DEF = { guruh_himoya: "ha", guruh_taklif: "3", havola_mute: "3", media_limit: "3", tun_rejim: "ha", tun_soat: "23-7", tun_sekin: "60", haftalik_reyting: "ha", haftalik_kun: "1", izoh_narx: "yo'q", guruh_eslatma: "ha", guruh_eslatma_soat: "12", savol_kuni: "3", kun_savoli: "ha", kun_savoli_soat: "16", bayram_post: "ha", bayram_oldin: "2", bayramlar: "2027-03-10 Ramazon hayiti; 2027-05-17 Qurbon hayiti", fikr_kanal: "ha", top5_post: "ha", ogoh_soniya: "40", post_narx: "yo'q", top5_kun: "5", savol_soat: "10", post_hisobot: "ha", post_soat: "10, 19" };
    const field = (k) => {
      const x = by[k]; if (!x) return "";
      const v = val(k) || DEF[k] || "";
      const label = sfLabel(x.label || k);
      const sf = sfield(k, x.label, v); if (sf) return sf;
      return `<div class="f"><label>${esc(label)}${helpB(k)}</label><input data-as="${esc(k)}" value="${esc(v)}"></div>`;
    };
    if (!a.st && !a.stL) { a.stL = 1; api({ action: "admin", op: "sys_status" }).then((r) => { a.st = r.list; render(); }).catch(() => {}); }
    if (!a.log && !a.logL) { a.logL = 1; api({ action: "admin", op: "set_log" }).then((r) => { a.log = r.list; a.logL = 0; render(); }).catch(() => {}); }
    const IC = { ok: "✅", warn: "⚠️", bad: "❌" };
    const stBox = `<div class="infobox st-box">${a.st ? a.st.map((x) => `<div>${IC[x[0]] || "•"} ${esc(x[1])}</div>`).join("") : "⏳ Holat tekshirilmoqda…"}</div>`;
    const TESTS = [["poll", "📊 Kun savoli"], ["grow", "📣 Guruh eslatmasi"], ["reply", "💬 Narx javobi"], ["report", "📈 Haftalik hisobot"], ["top5", "🏆 TOP-5 qoralama"]];
    const testBox = `<div class="lbl" style="margin-top:14px">🧪 Sinab ko'rish</div><div class="hint">Natija faqat sizga botda keladi, guruhga chiqmaydi.</div><div class="chips">${TESTS.map(([f, n]) => `<button class="chip" data-tf="${f}">${n}</button>`).join("")}</div>`;
    const logBox = asLogBox(a);
    const q = String(S.asq || "").trim();
    return head + `<div class="form">${q ? "" : stBox}${asSearch()}${GRP_SET.map(([title, hint, keys]) => { const ks = keys.filter((k) => asMatch(k, (by[k] || {}).label || "") || (q && title.toLowerCase().includes(q.toLowerCase()))); return ks.length ? `<div class="lbl" style="margin-top:14px">${esc(title)}</div>${q ? "" : `<div class="hint">${esc(hint)}</div>`}${ks.map(field).join("")}` : ""; }).join("")}
      ${q ? "" : testBox + logBox}
      <div class="muted" style="font-size:12px;margin-top:10px">✓ O'zgarishlar avtomatik saqlanadi va guruhda darrov ishlaydi.</div></div>`;
  }

  // ---------- 📸 Rasm tanlovi sozlamalari ----------
  const TV_SET = [
    ["📸 Asosiy", "Yoqing, mavzu va muddatni kiriting. E'lon, tasdiqlash va kanalga chiqarish: «Yangi postlar» guruhida /tanlov. Rasmlar ovozdan 15 daqiqa oldin o'zi chiqadi.", ["tanlov_faol", "tanlov_mavzu", "tanlov_boshi", "tanlov_ovoz", "tanlov_oxiri"]],
    ["🎁 Sovg'alar", "Yakunda bot TOP-5 ni sizga ko'rsatadi, siz tasdiqlagach g'oliblar kanalda e'lon qilinadi.", ["tanlov_sovga1", "tanlov_sovga2", "tanlov_sovga3", "tanlov_tabrik"]],
    ["📝 Ro'yxat", "Botda: ismi (noyob tanlov nomi) → farzand ismi → rasm → telefon. Har ariza admin tasdig'idan o'tadi.", ["tanlov_obuna", "tanlov_yopish", "tanlov_limit", "tanlov_ariza", "tanlov_shartlar"]],
    ["❤️ Ovoz va ball", "Ball = obunachilar ❤️ si + guruhga odam qo'shgani uchun ❤️. Kanaldan yoki guruhdan chiqib ketganlar ayiriladi.", ["tanlov_ovoz_soni", "tanlov_qoshish", "tanlov_guruh"]],
    ["📊 Xabarlar", "Kunlik TOP-3 va ishtirokchiga yangiliklar (yangi ❤️, o'rni, TOP-3 ga kirdi/tushdi).", ["tanlov_top", "tanlov_top_soat", "tanlov_xabar", "tanlov_joy_post", "tanlov_24", "tanlov_chegirma"]],
    ["🛡 Nakrutka", "Shubha sezilsa (tez ko'p ovoz, qo'shilganlar chiqib ketishi) — adminga dalillar bilan xabar yoki avtomatik chetlatish.", ["tanlov_shubha", "tanlov_chetlatish"]],
  ];
  function viewAdmTanlov() {
    const a = S.as || {};
    const head = header("📸 Rasm tanlovi");
    if (a.loading) return head + `<div class="empty"><div class="big">⏳</div>${t("loading")}</div>`;
    if (a.err) return head + `<div class="empty"><div class="big">⚠️</div>${esc(a.err)}</div>`;
    if (!a.list) return head;
    const by = {}; a.list.forEach((x) => { by[x.key] = x; });
    const DEF = { tanlov_faol: "yo'q", tanlov_mavzu: "Eng shirin tabassum", tanlov_obuna: "ha", tanlov_yopish: "3", tanlov_limit: "50", tanlov_ariza: "1", tanlov_ovoz_soni: "0", tanlov_qoshish: "3", tanlov_guruh: "@PandaKids01", tanlov_top: "kanal", tanlov_top_soat: "20", tanlov_xabar: "30", tanlov_shubha: "40", tanlov_chegirma: "5", tanlov_joy_post: "ha", tanlov_24: "ha", tanlov_chetlatish: "yo'q" };
    const val = (k) => (k in a.values ? a.values[k] : (by[k] || {}).value) || DEF[k] || "";
    const long = (k) => k === "tanlov_tabrik" || k === "tanlov_shartlar";
    const field = (k) => {
      const x = by[k]; if (!x) return "";
      const v = val(k), sf = sfield(k, x.label, v); if (sf) return sf;
      return `<div class="f"><label>${esc(sfLabel(x.label || k))}${helpB(k)}</label>${long(k) ? `<textarea data-as="${esc(k)}" rows="3">${esc(v)}</textarea>` : `<input data-as="${esc(k)}" value="${esc(v)}">`}</div>`;
    };
    if (!a.tv && !a.tvL) { a.tvL = 1; api({ action: "admin", op: "tanlov_info" }).then((r) => { a.tv = r.info; render(); }).catch(() => { a.tvL = 0; }); }
    const i = a.tv;
    const stBox = `<div class="infobox st-box">${i ? `<div>${i.done ? "🏁 Yakunlangan" : i.live ? "🟢 Davom etmoqda" : i.on ? "⏳ Hali boshlanmagan yoki vaqti kiritilmagan" : "⏸ O'chiq"}</div>
      <div>📝 ⏳ ${i.wait} kutmoqda · ✅ ${i.queue} navbatda · 📢 ${i.on_chan} kanalda · ❌ ${i.rej} · ⛔ ${i.out}</div>
      ${(i.top || []).map((x, n) => `<div>${["🥇", "🥈", "🥉", "4.", "5."][n]} ${esc(x.kid)} (№${x.no}, ${esc(x.name)}) — ${x.score} ❤️</div>`).join("")}` : "⏳ Holat tekshirilmoqda…"}</div>`;
    const q = String(S.asq || "").trim();
    return head + `<div class="form">${q ? "" : stBox}${asSearch()}${TV_SET.map(([title, hint, keys]) => { const ks = keys.filter((k) => asMatch(k, (by[k] || {}).label || "") || (q && title.toLowerCase().includes(q.toLowerCase()))); return ks.length ? `<div class="lbl" style="margin-top:14px">${esc(title)}</div>${q ? "" : `<div class="hint">${esc(hint)}</div>`}${ks.map(field).join("")}` : ""; }).join("")}
      ${q ? "" : asLogBox(a)}
      <div class="muted" style="font-size:12px;margin-top:10px">✓ O'zgarishlar avtomatik saqlanadi. Bot buyruqlari: «Yangi postlar» guruhida /tanlov — e'lon, ✅/❌ arizalar, kanalga chiqarish, TOP-10, yakunlash.</div></div>`;
  }

  // ---------- Admin bo'limi ----------
  function viewAdmQr() {
    const q = S.qr || (S.qr = {});
    const o = q.o;
    return header(t("adm_qr")) + `<div class="form"><div class="hint">${t("adm_qr_h")}</div>
      ${IN_TG && tg.showScanQrPopup ? `<button class="add big-btn" data-qr-scan>${t("adm_qr_scan")}</button>` : ""}
      <div class="promo-row" style="margin-top:10px"><input id="qr-in" value="${esc(q.input || "")}" placeholder="${esc(t("adm_qr_ph"))}"><button class="c-btn" data-qr-find ${q.busy ? "disabled" : ""}>${q.busy ? "…" : t("adm_qr_find")}</button></div>
      ${q.err ? `<div class="hint" style="color:#d33">${esc(q.err)}</div>` : ""}
      ${o ? `<div class="order" style="margin:12px 0 0"><div class="o-top"><b>№${esc(o.no)} · ${esc(o.name)}</b><span class="st ${statusCls(o.status)}">${esc(o.status)}</span></div>
        <div class="muted">📞 ${esc(o.phone)}</div><div class="o-items">${esc(o.items).replace(/\n/g, "<br>")}</div><div class="o-tot">${money(o.total)}</div>
        ${o.given ? `<div class="infobox">✅ Berilgan</div>` : o.paid ? `<button class="add big-btn" data-qr-give ${q.busy ? "disabled" : ""}>${t("adm_qr_give")}</button>` : `<div class="infobox" style="color:#d33">⚠️ To‘lanmagan — avval to‘lovni tekshiring</div>`}</div>` : ""}
    </div>`;
  }
  async function qrFind() {
    const q = S.qr; if (!q || !(q.input || "").trim()) return;
    q.busy = true; q.err = ""; q.o = null; render();
    try { const r = await api({ action: "admin", op: "pk_find", code: q.input.trim() }); q.o = r.order; haptic("medium"); } catch (e) { q.err = e.message || t("send_fail"); try { tg.HapticFeedback.notificationOccurred("error"); } catch (er) {} }
    q.busy = false; render();
  }
  function viewAdmin() {
    const a = S.ao && S.ao.list ? S.ao.list : null;
    const nNew = a ? a.filter((o) => o.status === "Yangi").length : "…";
    const out = S.products.filter((p) => !p.available).length;
    const tile = (attr, ico, label, sub) => `<button class="a-tile" ${attr}><span class="ai">${ico}</span><b>${label}</b>${sub ? `<small>${sub}</small>` : ""}</button>`;
    if (isStaff()) return header(t("adm")) + `<div class="sec" style="padding-top:4px"><div class="infobox" style="margin-bottom:12px">${t("staff_mode")}</div><div class="a-grid">
        ${tile('data-go="admorders"', "📦", t("adm_orders").replace(/^\S+\s/, ""), a ? nNew + " " + t("adm_new_orders") : "")}
        ${tile('data-go="admpack"', "🧾", t("adm_pack").replace(/^\S+\s/, ""))}
        ${tile('data-go="admscan"', "🔫", t("adm_scan").replace(/^\S+\s/, ""))}
        ${tile('data-go="admqr"', "📷", t("adm_qr").replace(/^\S+\s/, ""))}</div></div>`;
    return header(t("adm")) + `<div class="sec" style="padding-top:4px">
      <div class="stats"><div><b>${nNew}</b><span>${t("adm_new_orders")}</span></div><div><b>${S.products.length}</b><span>${t("adm_total")}</span></div><div><b>${out}</b><span>${t("adm_out")}</span></div></div>
      <div class="a-grid">
        ${tile('data-go="admorders"', "📦", t("adm_orders").replace(/^\S+\s/, ""), a ? nNew + " " + t("adm_new_orders") : "")}
        ${tile('data-go="admpack"', "🧾", t("adm_pack").replace(/^\S+\s/, ""))}
        ${tile('data-go="admscan"', "🔫", t("adm_scan").replace(/^\S+\s/, ""))}
        ${tile('data-go="admprofit"', "💵", t("adm_profit").replace(/^\S+\s/, ""))}
        ${tile('data-go="admqr"', "📷", t("adm_qr").replace(/^\S+\s/, ""))}
        ${tile('data-ed-new=""', "➕", t("adm_add").replace(/^\S+\s/, ""))}
        ${tile('data-go="admprods"', "🗂", t("adm_prods").replace(/^\S+\s/, ""), S.products.length + " " + t("pcs"))}
        ${tile('data-go="admcats"', "📂", t("adm_cats").replace(/^\S+\s/, ""), S.cats.length + " " + t("pcs"))}
        ${tile('data-go="admbanners"', "🖼", t("adm_banners").replace(/^\S+\s/, ""), S.banners.length + " " + t("pcs"))}
        ${tile('data-adm="settings"', "⚙️", t("adm_settings").replace(/^\S+\s/, ""))}
        ${tile('data-adm="grp"', "🛡", "Guruh va kanal")}
        ${tile('data-adm="tanlov"', "📸", "Rasm tanlovi")}
        ${tile('data-go="admreport"', "📊", t("adm_report").replace(/^\S+\s/, ""))}
        ${tile('data-go="admpeople"', "📈", t("adm_people").replace(/^\S+\s/, ""))}
        ${tile('data-go="admsearch"', "🔍", t("adm_srch").replace(/^\S+\s/, ""))}
        ${tile('data-go="admclients"', "👥", t("adm_clients").replace(/^\S+\s/, ""))}
        ${tile('data-go="admtpl"', "⚡", t("adm_tpl").replace(/^\S+\s/, ""))}
        ${tile('data-go="admpromos"', "🎟", t("adm_promos").replace(/^\S+\s/, ""))}
        ${tile('data-go="admref"', "🤝", t("adm_ref").replace(/^\S+\s/, ""))}
        ${tile('data-go="admzf"', "📥", t("adm_zf").replace(/^\S+\s/, ""))}
        ${tile('data-go="admnp"', "📷", t("adm_np").replace(/^\S+\s/, ""))}
        ${tile('data-go="admcontest"', "🏆", t("adm_contest").replace(/^\S+\s/, ""))}
        ${tile('data-go="admbday"', "🎂", t("adm_bday").replace(/^\S+\s/, ""))}
        ${tile('data-go="admbc"', "📣", t("adm_bc").replace(/^\S+\s/, ""))}
        ${tile('data-go="admearn"', "💰", t("adm_earn").replace(/^\S+\s/, ""))}
        ${tile('data-go="admbts"', "🚚", t("adm_bts").replace(/^\S+\s/, ""))}
        ${tile('data-go="admusers"', "👮", t("adm_admins").replace(/^\S+\s/, ""))}
        ${tile('data-go="admbackup"', "💾", t("adm_bk").replace(/^\S+\s/, ""))}
        ${tile('data-go="admguide"', "❓", t("adm_guide").replace(/^\S+\s/, ""))}
        <a class="a-tile" href="https://docs.google.com/spreadsheets/d/1c9SINinp7dN0n76ZRHnm77qYLpjpapB45z99psoR4m8" data-ext><span class="ai">📊</span><b>${t("adm_sheet").replace(/^\S+\s/, "")}</b></a>
      </div>
      <div class="muted" style="font-size:12px;margin-top:10px">${t("adm_hint")}</div></div>`;
  }
  function viewAdmProds() {
    const q = (S.aq || "").trim().toLowerCase();
    const list = S.products.filter((p) => !q || (p.name + " " + p.category).toLowerCase().includes(q));
    return header(t("adm_prods"), `<button class="link" data-ed-new="">＋</button>`) + `<div class="sec" style="padding-top:4px">
      <div class="f"><input id="aq" value="${esc(S.aq || "")}" placeholder="${esc(t("adm_search"))}" autocomplete="off"></div>
      ${list.map((p) => `<div class="ap-row">
        <div class="ap-pic" data-open="${esc(p.id)}">${p.image ? `<img src="${esc(imgUrl(p.images[0], 200))}" alt="">` : emo(p.category)}</div>
        <div class="ap-mid" data-open="${esc(p.id)}"><b>${esc(p.name)}</b><small>${esc(p.category)} · ${p.price > 0 ? money(p.price) : "—"}</small>
          <small>${p.available ? "✅" : "❌"}${p.popular ? " ⭐" : ""}${p.isNew ? " 🆕" : ""}${p.video ? " 🎬" : ""} · 🖼 ${p.images.length}${p.stock != null ? ` · 📦 ${p.stock} ta` : ""}${S.X.waits && S.X.waits.counts && S.X.waits.counts[p.id] ? ` · 🔔 ${S.X.waits.counts[p.id]} ${t("waiting_n")}` : ""}</small></div>
        <div class="ap-btns"><button class="c-btn" data-ed="${esc(p.id)}">✏️</button>
          <button class="c-btn ${p.available ? "" : "red"}" data-tog="bor" data-id="${esc(p.id)}" data-val="${p.available ? "" : "1"}">${p.available ? "❌" : "✅"}</button></div>
      </div>`).join("") || `<div class="empty">${t("nothing")}</div>`}</div>`;
  }
  function viewAdmCats() {
    const row = (c) => `<div class="ap-row"><div class="ap-pic">${emo(c.name)}</div><div class="ap-mid" data-cat="${esc(c.name)}"><b>${c.parent ? "› " : ""}${esc(c.name)}</b>
      <small>${S.products.filter((p) => inCat(p, c.name)).length} ${t("pcs")}</small></div>
      <div class="ap-btns"><button class="c-btn" data-ce-edit="${esc(c.name)}">✏️</button>${c.parent ? "" : `<button class="c-btn" data-ce-new="${esc(c.name)}" title="${esc(t("adm_sub_add"))}">＋</button>`}</div></div>`;
    return header(t("adm_cats")) + `<div class="sec" style="padding-top:4px">
      <button class="add" data-ce-new="" style="margin-bottom:12px">${t("adm_cat_add")}</button>
      ${tops().map((c) => row(c) + subsOf(c.name).map(row).join("")).join("")}</div>`;
  }
  function viewAdmBanners() {
    return header(t("adm_banners")) + `<div class="sec" style="padding-top:4px">
      <button class="add" data-be-new style="margin-bottom:12px">${t("adm_banner_add")}</button>
      ${S.banners.map((b) => `<div class="ap-row"><div class="ap-pic">${b.image ? `<img src="${esc(b.image)}" alt="">` : "🖼"}</div>
        <div class="ap-mid"><b>${esc(b.title || "—")}</b><small>${esc(b.text)}</small></div>
        <div class="ap-btns"><button class="c-btn" data-be-edit="${b.k}">✏️</button><button class="c-btn red" data-be-del="${b.k}">🗑</button></div></div>`).join("")}</div>`;
  }
  const GUIDE = [
    ["➕ Yangi mahsulot qo‘shish", "1) Pastda «Admin» → «Mahsulot qo‘shish». Yoki kerakli bo‘limga kiring (masalan Gigiyena → Tagliklar) va u yerdagi «➕ Mahsulot qo‘shish»ni bosing — bo‘lim o‘zi tanlanadi.\n2) «＋» katakchasini bosib rasm tanlang (telefon galereyasidan, bir yo‘la bir nechtasini).\n3) Nomi, bo‘limi, narxi va tavsifini yozing.\n4) Kerak bo‘lsa: video havola, «Yangi keldi», «Ko‘p sotilgan», yosh.\n5) «💾 Saqlash». Mahsulot darhol do‘konda chiqadi."],
    ["📷 Qanday rasm yaxshi?", "• Kunduzi, deraza yonida yoki yorug‘ joyda suratga oling.\n• Fon oddiy bo‘lsin (oq devor, stol).\n• Mahsulot to‘liq ko‘rinsin, kesilib qolmasin.\n• 2–5 ta rasm: oldidan, yonidan, ichidan, qutisi.\n• Birinchi rasm — asosiy, u kartada ko‘rinadi. Boshqasini asosiy qilish uchun uning ustidagi «★» ni bosing.\n• Rasmni olib tashlash — «✕»."],
    ["✏️ Tahrirlash", "Mahsulotni oching → «✏️ Tahrirlash». Yoki «Admin» → «Mahsulotlar» → ✏️. Narx, nom, rasm — hammasini o‘zgartirib «Saqlash» bosasiz."],
    ["❌ Tugadi / 🗑 O‘chirish", "Vaqtincha tugagan bo‘lsa — O‘CHIRMANG, «❌ Tugadi» bosing: mahsulot «Tez kunda» bo‘lib turadi, kelganda «✅ Sotuvga qaytarish».\nUmuman sotilmaydigan bo‘lsa — «🗑 O‘chirish» (qaytarib bo‘lmaydi)."],
    ["🔥 Chegirma qo‘yish", "Tahrirlashda «Eski narx» ga oldingi narxni (masalan 300000), «Narx» ga yangi narxni (250000) yozing. Kartada «−17%» chiqadi va mahsulot «Chegirmalar» qatoriga tushadi. Chegirmani olish uchun eski narxni o‘chiring."],
    ["🎬 Instagram video", "Instagram'da Reels'ni oching → «⋯» yoki «➤ ulashish» → «Havolani nusxalash» → mahsulot formasidagi «video» katagiga joylang. Mahsulotda «To‘liq video obzorni ko‘ring» tugmasi chiqadi."],
    ["📂 Bo‘lim va ichki bo‘lim", "«Admin» → «Bo‘limlar». «＋» — ichki bo‘lim qo‘shish (masalan Gigiyena ichiga «Tagliklar»). ✏️ — nomi, belgisi (emoji) yoki qaysi bo‘lim ichida turishini o‘zgartirish. Bo‘lim nomi o‘zgarsa, undagi mahsulotlar ham o‘zi ko‘chadi."],
    ["🖼 Banner (tepadagi reklama)", "«Admin» → «Bannerlar» → «Banner qo‘shish». Rasm (eni bo‘yidan ~2,3 barobar uzun), sarlavha, qisqa matn. «Havola» — bosilganda ochiladigan sahifa (Instagram post, aksiya). Yoki bo‘lim tanlang — bosilganda o‘sha bo‘lim ochiladi. Bannerlar har 5 soniyada aylanadi."],
    ["📦 Buyurtmalar va BTS trek", "«Admin» → «Buyurtmalar». Har buyurtmada mijoz telefoni va manzili bor.\nTartib: «Qabul qilindi» → to‘lov kelgach «To‘landi» → BTS'ga topshirgach «Jo‘natildi» + trek raqamini yozing → «Saqlash».\nHar o‘zgarishda mijozga bot o‘zi xabar yuboradi."],
    ["⭐ Izohlar", "Har yangi izoh admin guruhiga keladi. Yomon yoki reklama izohni guruhdagi «🙈 Yashirish» yoki mahsulot ichidagi «Yashirish» bilan yashirasiz."],
    ["⚙️ Sozlamalar", "«Admin» → «Do‘kon sozlamalari»: telefonlar, ish vaqti, karta raqami (BTS to‘lovi uchun mijozga o‘zi yuboriladi), yetkazib berish matni, botdagi salom matni, Instagram/YouTube/kanal/guruh."],
    ["🌐 Tarjima noto‘g‘ri chiqsa", "Matnni faqat o‘zbekcha yozasiz — rus va ingliz tiliga o‘zi o‘giriladi. Xato bo‘lsa: «📊 Jadval» → «Tarjimalar» varag‘ida o‘sha qatorni tuzating."],
    ["🔔 «Kelganda xabar bering»", "Mahsulot tugaganda («❌ Tugadi») mijozlar uning ostidagi «🔔 Kelganda xabar bering» tugmasini bosadi. Mahsulotni yana «✅ Sotuvga qaytarish» qilsangiz, bot FAQAT o‘sha bosganlarga o‘zi xabar yuboradi. Necha kishi kutayotgani «Mahsulotlar» ro‘yxatida 🔔 belgisi bilan ko‘rinadi."],
    ["🎟 Promokod", "«Admin» → «Promokodlar» → «Yangi promokod». Promokodni faqat adminlar qo‘shadi — avtomatik kod yo‘q. Kod (masalan BAHOR10), turi (foiz yoki so‘m), qiymati. Ixtiyoriy: minimal xarid, eng ko‘p chegirma, necha marta ishlatilishi, tugash sanasi, «faqat birinchi xarid».\nMaslahat: 5–10% yoki 20–50 ming so‘m, minimal xarid bilan (masalan 300 000 dan). Instagram/kanalda e’lon qiling, muddat qo‘ying — shoshiltiradi.\nTo‘xtatish uchun ✏️ → «Faol» belgisini olib tashlang."],
    ["🤝 Do‘st taklifi (referal)", "Har mijozda shaxsiy havola bor (Profil → «Do‘stni taklif qiling»). Do‘sti shu havola orqali kelib birinchi xaridini qilsa — do‘stga chegirma o‘zi qo‘llanadi. Siz buyurtmani «To‘landi» qilganingizda taklif qilganga bonus promokod bot orqali o‘zi boradi.\nSummalar: «Do‘kon sozlamalari» → ref_ qatorlari. «Admin» → «Do‘st taklifi»da kim ko‘p taklif qilgani ko‘rinadi."],
    ["🚚 BTS narxlari", "«Admin» → «BTS narxlari»: har viloyat uchun taxminiy narx va muddatni yozing (bts.uz kalkulyatori yoki 1230). Mijoz savatda viloyatni tanlaydi va taxminiy narxni ko‘radi. Bo‘sh qolsa, faqat izoh chiqadi."],
    ["📊 Kunlik hisobot", "Har kuni 22:00 da admin guruhiga o‘zi keladi: yangi foydalanuvchilar, kanal/guruh a’zolari, buyurtmalar, HAQIQIY sotuv (to‘langanlar), promokodlar, kutish ro‘yxati. Istalgan payt «Admin» → «Kunlik hisobot»da ko‘rasiz.\nMuhim: sotuv aniq chiqishi uchun to‘lov kelganda buyurtmani albatta «To‘landi» qiling."],
    ["📸 To‘lov cheki", "Kartaga to‘lagan mijoz «Buyurtmalarim»da «📸 To‘lov chekini yuborish»ni bosib chek rasmini yuboradi. Chek admin guruhiga «✅ To‘landi» va «❌ Chek noto‘g‘ri» tugmalari bilan keladi. Pul kelganini tekshirib «✅ To‘landi» bosing — buyurtma to‘langan bo‘ladi, mijozga xabar boradi, hisobotda sotuv bo‘lib chiqadi."],
    ["💬 Mahsulot haqida savol", "Mijoz mahsulot ichidagi «💬 Savol berish»ni bosib yozadi. Savol mahsulot nomi bilan admin guruhiga keladi. Javob: shu xabarga «Reply» qilib yozing yoki pastdagi tayyor javob tugmasini bosing."],
    ["⚡ Tez javoblar", "«Admin» → «Tez javoblar»: tayyor javob matnlari (Bor, Tugagan, Karta...). Mijoz yozganda admin guruhida shu tugmalar chiqadi — bitta bosish bilan javob ketadi. {karta} — karta raqami o‘rniga qo‘yiladi."],
    ["📦 Ombordagi son", "Mahsulot formasida «Omborda nechta bor» ga son yozing. Har buyurtmada o‘zi kamayadi, 0 bo‘lsa «Tugadi» bo‘ladi, 2 tadan kam qolsa guruhga eslatma keladi. Buyurtma bekor qilinsa, soni qaytadi. Yangi tovar kelsa — sonini yangilang (kutganlarga xabar o‘zi boradi)."],
    ["👥 Mijozlar bazasi", "«Admin» → «Mijozlar bazasi»: kim necha marta va qanchaga xarid qilgan, oxirgi xarid sanasi. Eng yaxshi mijozlar tepada. 📞 — qo‘ng‘iroq, ✍️ — Telegram'da yozish."],
    ["📤 Ulashish", "Mijoz mahsulotdagi «📤 Ulashish» bilan do‘stiga yuboradi. Do‘sti havolani bossa — bot o‘sha mahsulotni ochib beradi. Bu havola ham do‘st taklifi (referal) sifatida hisoblanadi."],
    ["🤖 Bot guruhda", "Guruhda kimdir «narxi qancha», «bormi» desa, bot o‘zi javob berib botga yo‘naltiradi. Buning uchun bot guruhda ADMIN bo‘lishi kerak."],
  ];
  function viewAdmGuide() {
    return header(t("adm_guide")) + `<div class="sec" style="padding-top:4px">${GUIDE.map((g, i) => `<details class="faq" ${i ? "" : "open"}><summary>${esc(g[0])}</summary><p style="white-space:pre-line">${esc(g[1])}</p></details>`).join("")}</div>`;
  }

  // ---------- Aloqa ----------
  const phones = (str) => String(str || "").split(/[,;\n]+/).map((x) => x.trim()).filter(Boolean);
  const telHref = (x) => "tel:" + x.replace(/[^+\d]/g, "");
  function adminBtns() {
    const a = S.settings.admins || [];
    if (!a.length) return "";
    return `<div class="c-btns">${a.map((u, i) => `<a class="c-btn" href="https://t.me/${esc(u)}" data-tg>✍️ ${a.length > 1 ? (i + 1) + "-admin" : "Admin"}: @${esc(u)}</a>`).join("")}</div>`;
  }
  function contactsHtml() {
    const st = S.settings.stores || [];
    const ph = phones(phone());
    if (!st.length && !ph.length && !(S.settings.admins || []).length && !(S.settings.socials || []).length) return "";
    return `<div class="sec"><div class="sec-h"><h2>${t("contacts")}</h2></div>
      ${st.map((d) => `<div class="store">
        <b>🏬 ${esc(tx(d.name) || t("store"))}</b>
        ${d.address ? `<div>${esc(tx(d.address))}</div>` : ""}
        ${d.landmark ? `<div class="muted">🧭 ${esc(tx(d.landmark))}</div>` : ""}
        ${d.hours ? `<div class="muted">🕘 ${esc(d.hours)}</div>` : ""}
        <div class="c-btns">
          ${phones(d.phone).map((x) => `<a class="c-btn" href="${esc(telHref(x))}">📞 ${esc(x)}</a>`).join("")}
          ${/^https?:/.test(d.location || "") ? `<a class="c-btn" href="${esc(d.location)}" data-ext>${t("on_map")}</a>` : ""}
        </div></div>`).join("")}
      ${ph.length ? `<div class="store"><b>${t("phones")}</b><div class="c-btns">${ph.map((x) => `<a class="c-btn" href="${esc(telHref(x))}">📞 ${esc(x)}</a>`).join("")}</div></div>` : ""}
      ${(S.settings.admins || []).length ? `<div class="store"><b>${t("admins")}</b>${adminBtns()}</div>` : ""}
      ${(S.settings.socials || []).length ? `<div class="store"><b>${t("follow")}</b><div class="c-btns">${S.settings.socials.map((x) => `<a class="c-btn" href="${esc(x.url)}" ${/^https:\/\/t\.me\//.test(x.url) ? "data-tg" : "data-ext"}>${esc(x.icon)} ${esc(x.label)}</a>`).join("")}</div></div>` : ""}
    </div>`;
  }

  // ---------- Savat va buyurtma ----------
  function viewCart() {
    const ids = Object.keys(S.cart);
    const head = header(t("cart"), ids.length ? `<button class="link" id="clear">${t("clear")}</button>` : "");
    if (!ids.length) return head + `<div class="empty"><img class="emp" src="${empPic("cart")}" alt="">${t("cart_empty")}<div class="muted" style="font-size:13px;margin-top:4px">${t("cart_empty_h")}</div><br><br><button class="chip on" data-go="home">${t("start")}</button></div>`;
    return head + `<div class="list">${ids.map((id) => { const p = byId(id); return `
      <div class="li">${pic(p)}<div class="mid"><div class="name">${esc(tx(p.name))}</div>${(kCol(id) || pickedColor(p)) ? `<div class="vn" data-open="${esc(p.id)}"><i class="v-dot" style="background:${colorOf(kCol(id) || pickedColor(p)) || "#ccc"}"></i> ${esc(tx(kCol(id) || pickedColor(p)))}</div>` : ""}<div class="price" style="font-size:14px">${money(p.price * S.cart[id])}</div></div>
      <div class="step"><button data-dec="${esc(id)}">−</button><b>${S.cart[id]}</b><button data-inc="${esc(id)}">+</button></div></div>`; }).join("")}</div>
      ${giftHtml()}
      <div class="sum"><div><span>${t("goods")} (${count()} ${t("pcs")})</span><span>${money(total())}</span></div><div><span>${t("delivery")}</span><span>${t("bts")}</span></div><div class="tot"><span>${t("total")}</span><span>${money(total())}</span></div></div>
      ${upsellHtml()}`;
  }
  // Sovg'a chegarasi: "yana X so'm qo'shsangiz — sovg'a"
  function giftHtml() {
    const g = S.settings.plus && S.settings.plus.gift;
    if (!g || !g.sum) return "";
    const sum = total(), left = g.sum - sum, pct = Math.min(100, Math.round(sum / g.sum * 100));
    return `<div class="gift ${left <= 0 ? "ok" : ""}"><div>${left > 0 ? esc(t("gift_left").replace("{s}", money(left)).replace("{g}", tx(g.text))) : esc(t("gift_ok").replace("{g}", tx(g.text)))}</div><i><b style="width:${pct}%"></b></i></div>`;
  }
  // Savatdagi tavsiya: avval birga olinganlar, keyin boshqa bo'limdan arzon va mashhurlar
  function upsellList() {
    const inCart = new Set(Object.keys(S.cart).map(kId));
    const ok = (p) => p && p.available && p.price > 0 && !inCart.has(p.id);
    const score = {};
    Object.keys(S.cart).forEach((id) => (S.also[kId(id)] || []).forEach((x, i) => { score[x] = (score[x] || 0) + 10 - i; }));
    let list = Object.keys(score).sort((a, b) => score[b] - score[a]).map(byId).filter(ok);
    const cats = new Set(Object.keys(S.cart).map(byId).filter(Boolean).map((p) => p.category));
    const sum = total();
    const extra = S.products.filter((p) => ok(p) && !list.includes(p) && !cats.has(p.category) && (!sum || p.price <= Math.max(sum * 0.5, 100000)))
      .sort((a, b) => (b.popular - a.popular) || (b.isNew - a.isNew) || (a.price - b.price));
    return uniq(list.concat(extra)).slice(0, 8);
  }
  function upsellHtml() {
    if (!(S.settings.plus || {}).upsell) return "";
    const list = upsellList();
    if (!list.length) return "";
    return `<div class="sec up"><div class="sec-h"><h2 style="font-size:18px">${t("up_h")}</h2></div><div class="row">${list.map(card).join("")}</div></div>`;
  }
  function viewCheckout() {
    const f = S.form;
    const seg = (key, opts) => `<div class="seg">${opts.map(([v, x]) => `<button data-seg="${key}" data-v="${v}" class="${f[key] === v ? "on" : ""}">${x}</button>`).join("")}</div>`;
    return header(t("checkout")) + `<div class="form">
        <div class="f" id="f-name"><label>${t("your_name")}</label><input data-f="name" value="${esc(f.name)}" placeholder="${t("name")}" autocomplete="name"></div>
        <div class="f" id="f-phone"><label>${t("phone")}</label><input data-f="phone" value="${esc(f.phone)}" placeholder="+998 __ ___ __ __" inputmode="tel" autocomplete="tel"></div>
        <div class="f"><label>${t("how_get")}</label>${seg("delivery", [["yetkazish", t("deliv")], ["olib", t("pickup")]])}</div>
        ${f.delivery === "yetkazish" ? regionHtml() : storeHtml()}
        ${f.delivery === "yetkazish" ? `<div class="f" id="f-address"><label>${hasBts() ? t("address2") : t("address")}</label><textarea data-f="address" placeholder="${hasBts() ? t("addr_ph2") : t("addr_ph")}">${esc(f.address)}</textarea></div>` : ""}
        ${f.delivery === "yetkazish" ? `<div class="f"><label>${t("payment")}</label><div class="infobox">${t("pre_card")}<br><small>${t("bts_note")}</small></div></div>`
          : bandUse() ? `<div class="f"><label>${t("payment")}</label>${seg("payment", [["karta", t("pk_band")], ["naqd", t("pk_shop")]])}<div class="hint">${f.payment === "karta" ? esc(t("pk_band_h").replace("{m}", minsTxt(S.settings.band.min || 120))) : t("pk_shop_h")}</div></div>`
          : `<div class="f"><label>${t("payment")}</label>${seg("payment", [["naqd", t("cash")], ["karta", t("card")]])}${bandOn() && !bandOk() ? `<div class="hint">${esc(t("pk_only").replace("{c}", bandCats().map(tx).join(", ")))}</div>` : ""}</div>`}
        ${wrapHtml()}
        <div class="f"><label>${t("comment")}</label><textarea data-f="comment" placeholder="${t("comment_ph")}">${esc(f.comment)}</textarea></div>
        ${promoHtml()}
        ${ballHtml()}
      </div>
      <div class="sum">${disc().d ? `<div><span>${t("goods")}</span><span>${money(total())}</span></div><div class="disc"><span>${esc(disc().label)}</span><span>−${money(disc().d)}</span></div>` : ""}
        ${ballD() ? `${disc().d ? "" : `<div><span>${t("goods")}</span><span>${money(total())}</span></div>`}<div class="disc"><span>${t("ball_line")}</span><span>−${money(ballD())}</span></div>` : ""}
        ${wrapOn() ? `${disc().d || ballD() ? "" : `<div><span>${t("goods")}</span><span>${money(total())}</span></div>`}<div><span>${t("wrap_line")}</span><span>${wrapFee() ? "+" + money(wrapFee()) : t("wrap_free")}</span></div>` : ""}
        <div class="tot" style="${disc().d || ballD() || wrapOn() ? "" : "border:0;margin:0;padding:0"}"><span>${disc().d || ballD() || wrapOn() ? t("to_pay") : t("total")}</span><span>${money(payable())}</span></div>
        ${f.delivery === "yetkazish" ? btsLine() : ""}<div style="font-size:12px"><span>${esc(note())}</span></div></div>`;
  }
  // BTS, promokod va do'st taklifi
  const hasBts = () => (S.settings.bts || []).length > 0;
  // Olib ketish: filial tanlash (2 va undan ko'p do'kon bo'lsa)
  const shops = () => (S.settings.stores || []).filter((d) => d.name);
  const curShop = () => { const l = shops(); return l.length === 1 ? l[0].name : l.some((d) => d.name === S.form.store) ? S.form.store : ""; };
  function storeHtml() {
    const l = shops(), cur = curShop();
    if (l.length < 2) return "";
    return `<div class="f" id="f-store"><label>${t("pick_store")}</label>${l.map((d) => `<button class="wrap-tog st-opt ${d.name === cur ? "on" : ""}" data-store="${esc(d.name)}"><span class="wt-chk">${d.name === cur ? "✓" : ""}</span><span><b>🏬 ${esc(tx(d.name))}</b><small>${esc([d.landmark || d.address, d.hours].filter(Boolean).map(tx).join(" · "))}</small></span></button>`).join("")}</div>`;
  }
  function regionHtml() {
    if (!hasBts()) return "";
    return `<div class="f" id="f-region"><label>${t("region")}</label><select data-f="region"><option value="">${t("pick_region")}</option>${S.settings.bts.map((b) =>
      `<option value="${esc(b.r)}" ${S.form.region === b.r ? "selected" : ""}>${esc(tx(b.r))}</option>`).join("")}</select></div>`;
  }
  function btsLine() {
    const b = (S.settings.bts || []).find((x) => x.r === S.form.region);
    const nt = tx(S.settings.bts_note || "");
    if (!b || !b.price) return nt ? `<div class="bts-l"><small>${esc(nt)}</small></div>` : "";
    return `<div class="bts-l"><span>${t("bts_est")}${b.days ? ` · ${esc(b.days)}` : ""}</span><span>~${money(b.price)}</span>${nt ? `<small>${esc(nt)}</small>` : ""}</div>`;
  }
  function refOffer() { const o = S.me && S.me.ref && S.me.ref.offer; return o && total() >= (o.min || 0) ? o.amount : 0; }
  function ballD() {
    const b = (S.me && S.me.ball) || 0, mx = ((S.settings.ball || {}).max) || 30;
    return S.useBall && b > 0 ? Math.max(0, Math.min(b, Math.floor((total() - disc().d) * mx / 100))) : 0;
  }
  const wrapCfg = () => (S.settings.plus || {}).wrap || null;
  const wrapOn = () => !!(S.form.wrap && wrapCfg());
  const wrapFee = () => (wrapOn() ? Number(wrapCfg().price) || 0 : 0);
  function wrapHtml() {
    const w = wrapCfg(); if (!w) return "";
    return `<div class="f"><button class="wrap-tog ${S.form.wrap ? "on" : ""}" data-wrap-tog><span class="wt-chk">${S.form.wrap ? "✓" : ""}</span><span><b>${t("wrap_t")} · ${w.price ? "+" + money(w.price) : t("wrap_free")}</b><small>${t("wrap_sub")}</small></span></button>
      ${S.form.wrap ? `<textarea data-f="wrapNote" maxlength="150" rows="2" style="margin-top:8px" placeholder="${esc(t("wrap_ph"))}">${esc(S.form.wrapNote || "")}</textarea><div class="hint">${t("wrap_note")}</div>` : ""}</div>`;
  }
  const payable = () => total() - disc().d - ballD() + wrapFee();
  function ballHtml() {
    const b = (S.me && S.me.ball) || 0;
    if (b <= 0) return "";
    return `<div class="f"><label class="ball-t"><input type="checkbox" data-ball ${S.useBall ? "checked" : ""}> <b>${t("ball_use")}</b></label><div class="hint">${esc(t("ball_have").replace("{b}", money(b).replace(/\s\S+$/, "")))}</div></div>`;
  }
  function disc() {
    const pr = S.promo.ok && S.promo.sub === total() ? S.promo.d : 0, rf = refOffer();
    return pr >= rf ? { d: pr, label: pr ? t("promo") + " " + S.promo.code : "" } : { d: rf, label: t("ref_disc") };
  }
  function promoHtml() {
    const p = S.promo, o = S.me && S.me.ref && S.me.ref.offer;
    const mine = S.me && S.me.ref && (S.me.ref.codes || []).length;
    if (!S.settings.promo && !mine && !p.ok) return o ? `<div class="f"><div class="infobox">${esc(t("ref_offer").replace("{f}", money(o.amount)).replace("{m}", o.min ? t("ref_min_t").replace("{m}", money(o.min)) : ""))}</div></div>` : "";
    const offer = o ? `<div class="infobox" style="margin-bottom:8px">${esc(t("ref_offer").replace("{f}", money(o.amount)).replace("{m}", o.min ? t("ref_min_t").replace("{m}", money(o.min)) : ""))}</div>` : "";
    const chips = !p.ok && mine ? `<div class="hint" style="margin:0 0 6px">${t("my_codes")} ${S.me.ref.codes.map((c) => `<button class="chip" data-promo-use="${esc(c.kod)}">${esc(c.kod)}</button>`).join(" ")}</div>` : "";
    if (p.ok && p.sub === total()) return `<div class="f"><label>${t("promo")}</label>${offer}<div class="promo-ok"><b>${esc(p.code)}</b><span>−${money(p.d)}</span><button class="link" data-promo-rm>${t("promo_rm")}</button></div></div>`;
    return `<div class="f" id="f-promo"><label>${t("promo")}</label>${offer}${chips}<div class="promo-row"><input id="promo-in" value="${esc(p.input)}" placeholder="${esc(t("promo_ph"))}" autocapitalize="characters" autocomplete="off">
      <button class="c-btn" data-promo-apply ${p.busy ? "disabled" : ""}>${p.busy ? "…" : t("apply")}</button></div>${p.err ? `<div class="hint" style="color:#d33">${esc(p.err)}</div>` : ""}</div>`;
  }
  async function applyPromo() {
    const code = (S.promo.input || "").trim().toUpperCase();
    if (!code) return;
    if (!IN_TG) return toast(t("open_in_tg"));
    S.promo = { code: code, input: code, busy: true }; render();
    try {
      const r = await api({ action: "promo", code: code, subtotal: total() });
      if (!r.code) throw new Error(r.label ? t("ref_disc") : t("send_fail"));
      S.promo = { code: code, input: code, ok: true, d: r.discount, sub: total() }; toast(t("promo_ok")); haptic("medium");
    } catch (e) { S.promo = { code: code, input: code, err: e.message || t("send_fail") }; }
    render();
  }
  function bdayHtml() {
    if (!IN_TG || !S.me || !S.me.bday_on) return "";
    const cur = S.bd != null ? S.bd : S.me.bday || "", M = t("months").split(",");
    if (cur) { const [mm, dd] = cur.split("-"); return `<div class="sec" id="bd-box"><div class="sec-h"><h2>${t("bd_t")}</h2></div><div class="infobox">${esc(t("bd_set").replace("{d}", Number(dd) + " " + M[Number(mm) - 1]))}</div></div>`; }
    const sel = (id, n, lbl, names) => `<select id="${id}"><option value="">${lbl}</option>${Array.from({ length: n }, (_, i) => `<option value="${i + 1}">${names ? names[i] : i + 1}</option>`).join("")}</select>`;
    return `<div class="sec" id="bd-box"><div class="sec-h"><h2>${t("bd_t")}</h2></div>
      <div class="kid-row">${sel("bd-d", 31, t("bd_day"))}${sel("bd-m", 12, t("bd_mon"), M)}<button class="c-btn" data-bd-save ${S.bdBusy ? "disabled" : ""}>${S.bdBusy ? "…" : t("save")}</button></div>
      <div class="muted" style="font-size:12px;margin-top:6px">${esc(t("bd_h").replace("{p}", S.me.bday_pct || ""))}</div></div>`;
  }
  // Click to'lov havolasi (sozlamada Click ulangan bo'lsa)
  function clickBtn(no, sum) {
    if (!(sum > 0)) return "";
    const pm = S.settings.payme, pmB = pm && pm.m ? `<a class="add payme-b" href="${esc("https://checkout.paycom.uz/" + btoa("m=" + pm.m + ";ac.order_id=" + no + ";a=" + Math.round(sum * 100) + ";c=https://t.me/pandakidsuzbot/shop"))}" data-ext>${t("payme_pay")}</a>` : "";
    const c = S.settings.click; if (!c || !c.sid || !c.mid) return pmB ? pmB + `<div class="muted" style="font-size:12px;margin:4px 0 8px">${t("click_h").replace("Click", "Payme")}</div>` : "";
    const u = "https://my.click.uz/services/pay?service_id=" + encodeURIComponent(c.sid) + "&merchant_id=" + encodeURIComponent(c.mid) + (c.uid ? "&merchant_user_id=" + encodeURIComponent(c.uid) : "") +
      "&amount=" + Math.round(sum) + "&transaction_param=" + encodeURIComponent(no) + "&return_url=" + encodeURIComponent("https://t.me/pandakidsuzbot/shop");
    return `<a class="add click-b" href="${esc(u)}" data-ext>${t("click_pay")}</a>${pmB}<div class="muted" style="font-size:12px;margin:4px 0 8px">${t("click_h")}</div>`;
  }
  function viewDone() {
    const b = S.lastBand && S.lastBand.no === S.orderNo ? S.lastBand : null;
    // Javob kelguncha ham o'sha «Band» ekrani turadi — «Rahmat» dan sakrab o'zgarmasin
    if (S.orderPending && S.pendBand) return `<div class="done"><div class="big">📍</div><h1>${t("pk_doing")}</h1><p><b class="muted">№ …</b> · ${money(S.pendBand.total)}</p>
      <p class="muted" style="font-size:13px">${esc(t("pk_band_h").replace("{m}", minsTxt(S.pendBand.min)))}</p>
      <button class="chip" data-go="orders">${t("my_orders")}</button> <button class="chip on" data-go="home">${t("to_home")}</button></div>`;
    if (S.orderPending) return `<div class="done"><div class="big panda-dance">🐼</div><h1>${t("ord_doing")}</h1><p class="muted">№ …</p><br><button class="chip on" data-go="home">${t("to_home")}</button></div>`;
    if (b) return `<div class="done"><div class="big">📍</div><h1>${t("pk_done")}</h1><p><b>№${esc(b.no)}</b> · ${money(b.total)}</p>
      <p>${esc(t(b.card || clickBtn(b.no, b.total) ? "pk_pay" : "pk_nocard").replace("{m}", minsTxt(b.min)))}</p>
      ${clickBtn(b.no, b.total)}${b.card ? `<div class="card-num">${esc(b.card)}</div><button class="c-btn" data-copy="${esc(b.card.replace(/\s/g, ""))}">📋 ${t("trek_copy").replace(/^\S+\s/, "")}</button>` : ""}
      <br><br><label class="c-btn rcpt">${S.rcptBusy === b.no ? t("rcpt_busy") : t("rcpt_send")}<input type="file" accept="image/*" data-rcpt="${esc(b.no)}" hidden></label>
      <p class="muted" style="font-size:13px">${esc(t("pk_band_h").replace("{m}", minsTxt(b.min)))}</p>
      <button class="chip" data-go="orders">${t("my_orders")}</button> <button class="chip on" data-go="home">${t("to_home")}</button></div>`;
    return `<div class="done"><div class="big panda-dance">🐼</div><h1>${t("thanks")}</h1><p>${t("accepted")}${S.orderNo ? ` — <b>№${esc(S.orderNo)}</b>` : S.orderPending ? ` — <b class="muted">№ …</b>` : ""}.</p><p>${t("op_call")}</p>${S.me && S.me.bday_on && !S.me.bday ? `<br><button class="invite" data-bd-go><span class="gi">🎂</span><span><b>${t("bd_ask")}</b></span><span class="chev">›</span></button>` : ""}<br><button class="chip on" data-go="home">${t("to_home")}</button> <button class="chip" data-go="orders">${t("my_orders")}</button></div>`;
  }

  // ---------- Buyurtmalarim, Profil, Yordam ----------
  // Ilova ochilganda: tug'ilgan kun va farzand yoshi (bir marta; «Keyinroq» — 7 kundan keyin, ko'pi bilan 3 marta)
  function maybeAsk() {
    const m = S.me; if (!m || !IN_TG || S.askShown || document.getElementById("ask")) return;
    const needBd = !m.bday, needKid = !m.kid;
    if (!needBd && !needKid) return;
    const sk = load("pk_ask", { t: 0, n: 0 });
    if (sk.n >= 3 || Date.now() - sk.t < 7 * 864e5) return;
    S.askShown = true;
    setTimeout(() => {
      if (S.view === "checkout" || S.sheetId) return;
      const M = t("months").split(","), sel = (id, n, lbl, names) => `<select id="${id}"><option value="">${lbl}</option>${Array.from({ length: n }, (_, i) => `<option value="${i + 1}">${names ? names[i] : i + 1}</option>`).join("")}</select>`;
      const el = document.createElement("div"); el.id = "ask"; el.className = "sheet";
      el.innerHTML = `<div class="sheet-in ask-in"><h3>${t("ask_t")}</h3><p class="muted">${t("ask_h")}</p>
        ${needBd ? `<div class="f"><label>${t("ask_bd")}</label><div class="kid-row">${sel("ask-d", 31, t("bd_day"))}${sel("ask-m", 12, t("bd_mon"), M)}</div></div>` : ""}
        ${needKid ? `<div class="f"><label>${t("ask_kid")}</label><input type="month" id="ask-kid" max="${new Date().toISOString().slice(0, 7)}"></div>` : ""}
        <button class="add big-btn" data-ask-save>${t("save")}</button><button class="link ask-later" data-ask-later>${t("ask_later")}</button></div>`;
      document.body.appendChild(el);
    }, 1500);
  }
  // Kanal/guruhga obuna eslatmasi: majburiy emas, vaqti-vaqti bilan (sozlamadagi kun ± tasodifiy), ketma-ket emas
  function subLinks() {
    const so = S.settings.socials || [];
    return [so.find((x) => /^https:\/\/t\.me\//.test(x.url) && x.icon === "📢"), so.find((x) => /^https:\/\/t\.me\//.test(x.url) && x.icon === "👥")];
  }
  function maybeSub() {
    const days = (S.settings.plus || {}).subRem || 0;
    if (!days || !IN_TG || S.askShown || S.subShown || document.getElementById("ask")) return;
    const [ch, gr] = subLinks(); if (!ch && !gr) return;
    const st = load("pk_sub", null), now = Date.now();
    if (!st) { save("pk_sub", { next: now + 864e5, n: 0, c: [] }); return; } // birinchi kuni bezovta qilinmaydi
    let left = [ch && !st.c.includes("ch") ? "ch" : "", gr && !st.c.includes("gr") ? "gr" : ""].filter(Boolean);
    if (!left.length || st.n >= 8 || now < st.next) return;
    S.subShown = true;
    // Haqiqatan a'zo bo'lganlarga ko'rsatilmaydi (server Telegram'dan tekshiradi)
    api({ action: "substate" }).then((r) => { if (r && r.ok) { if (r.ch) st.c.push("ch"); if (r.gr) st.c.push("gr"); save("pk_sub", st); } }).catch(() => {}).then(() => {
    left = left.filter((x) => !st.c.includes(x));
    if (!left.length) return;
    setTimeout(() => {
      if (S.view === "checkout" || S.view === "done" || S.sheetId || document.getElementById("ask")) { S.subShown = false; return; }
      const V = t("sub_v").split("|"); let i = Math.floor(Math.random() * V.length); if (i === st.last) i = (i + 1) % V.length;
      save("pk_sub", Object.assign(st, { n: st.n + 1, next: now + days * 864e5 * (0.8 + Math.random() * 0.7), last: i }));
      const el = document.createElement("div"); el.id = "ask"; el.className = "sheet";
      el.innerHTML = `<div class="sheet-in ask-in"><h3>${esc(V[i])}</h3><p class="muted">${t("sub_h")}</p>
        ${left.includes("ch") ? `<button class="add big-btn" data-sub-go="ch">${t("sub_ch")}</button>` : ""}
        ${left.includes("gr") ? `<button class="add big-btn" style="margin-top:8px" data-sub-go="gr">${t("sub_gr")}</button>` : ""}
        <button class="link ask-later" data-sub-later>${t("ask_later")}</button></div>`;
      document.body.appendChild(el);
    }, 4000);
    });
  }
  function subGo(kind) {
    const [ch, gr] = subLinks(), l = kind === "ch" ? ch : gr;
    const st = load("pk_sub", { next: 0, n: 0, c: [] }); if (!st.c.includes(kind)) st.c.push(kind); save("pk_sub", st);
    const el = document.getElementById("ask"); if (el) el.remove();
    if (l) openLink(l.url);
  }
  function closeAsk(skip) {
    const el = document.getElementById("ask"); if (el) el.remove();
    if (skip) { const sk = load("pk_ask", { t: 0, n: 0 }); save("pk_ask", { t: Date.now(), n: (sk.n || 0) + 1 }); }
  }
  async function saveAsk() {
    const dd = ($("#ask-d") || {}).value, mm = ($("#ask-m") || {}).value, kid = ($("#ask-kid") || {}).value;
    if (!(dd && mm) && !kid) return toast(t("ask_bd") + " / " + t("ask_kid"));
    if (S.me) { if (dd && mm) S.me.bday = dd + "." + mm; if (kid) S.me.kid = kid; }
    closeAsk(!(S.me && S.me.bday && S.me.kid)); toast(t("ask_ok")); haptic("medium");
    if (S.view === "profile") render();
    try {
      if (dd && mm) { const r = await api({ action: "bday", day: dd, month: mm }, true); S.bd = r.bday; if (S.me) S.me.bday = r.bday; }
      if (kid) { const r = await api({ action: "kid", month: kid }, true); S.kid = r.month || ""; if (S.me) S.me.kid = S.kid; }
      if (S.me) save("pk_me", S.me);
    } catch (er) { toast(er.message || t("send_fail")); }
  }
  async function loadMe(force) {
    if (DEMO || !IN_TG || S.meLoading || (S.me && S.meFresh && !force)) return;
    S.meLoading = true; S.meError = "";
    try {
      const res = await api({ action: "me" });
      const wasAdmin = isTeam();
      if (S.me && S.me.nread > (res.nread || 0) && notesOf().length) res.nread = S.me.nread; // hozirgina o'qilgani serverga hali yetmagan
      if (!S.me) S.nSeen = res.nread || 0;
      S.me = res; S.meFresh = true; save("pk_me", res); fxPtr();
      if (Array.isArray(res.waits)) S.waits = res.waits;
      if (res.phone && !S.form.phone) { S.form.phone = res.phone; saveForm(); }
      if (res.admin && !S.costs) loadCosts();
      if ((!!res.admin || !!res.staff) !== wasAdmin) { S.meLoading = false; render(); if (S.view === "notes") notesSeen(); return; }
    } catch (e) { if (!S.me) S.meError = e.message || "Error"; }
    S.meLoading = false;
    if (["orders", "profile", "ref", "checkout", "notes"].includes(S.view)) render(); else bellSync();
    if (S.view === "notes") notesSeen();
    maybeAsk();
    maybeSub();
    tryReorder();
  }
  const ICON = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    cats: '<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>',
    cart: '<path d="M5 7h14l-1.2 12.1a1 1 0 0 1-1 .9H7.2a1 1 0 0 1-1-.9z"/><path d="M9 7a3 3 0 0 1 6 0"/>',
    orders: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    profile: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  };
  ICON.admin = '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M4.2 6.2l2.1 2.1M17.7 15.7l2.1 2.1M2.5 12h3M18.5 12h3M4.2 17.8l2.1-2.1M17.7 8.3l2.1-2.1"/>';
  const svg = (k) => `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${ICON[k]}</svg>`;
  function navHtml() {
    const n = count();
    const ADM = ["admin", "admorders", "admsettings", "admgrp", "admtanlov", "admprods", "admcats", "admbanners", "admguide", "edit", "catedit", "banner", "admpromos", "promoedit", "admreport", "admbts", "admref", "admclients", "admtpl", "admusers", "admbackup", "admbday", "admearn", "admcontest", "admbc", "admzf", "admnp", "admqr"];
    const on = (k) => S.view === k || (k === "cats" && S.view === "cat") || (k === "profile" && (S.view === "help" || S.view === "ref")) || (k === "admin" && ADM.includes(S.view));
    const tab = (k, label) => `<button class="nav-b ${on(k) ? "on" : ""}" data-nav="${k}">${svg(k)}${k === "cart" && n ? `<i>${n}</i>` : ""}<span>${label}</span></button>`;
    const na = S.ao && S.ao.list ? S.ao.list.filter((o) => o.status === "Yangi").length : 0;
    return tab("home", t("n_home")) + tab("cats", t("n_cats")) + tab("cart", t("n_cart")) + tab("orders", t("n_orders")) + tab("profile", t("n_profile")) +
      (isTeam() ? `<button class="nav-b adm ${on("admin") ? "on" : ""}" data-nav="admin">${svg("admin")}${na ? `<i>${na}</i>` : ""}<span>${t("n_admin")}</span></button>` : "");
  }
  const statusCls = (st) => /qabul|tasdiq|yetkaz|bajar|tayyor|berildi|to.landi|yig.ilmoqda|jo.natildi/i.test(st) ? "ok" : /bekor/i.test(st) ? "no" : "new";
  // Uzumdagidek holat chizig'i: buyurtma qaysi bosqichda
  function trackHtml(o) {
    const st = String(o.status || "Yangi");
    if (/bekor/i.test(st)) return "";
    const pick = /olib/i.test(o.delivery || "") || st === "Tayyor" || st === "Berildi";
    const S1 = pick
      ? [["📝", "Rasmiy\u00ADlashtirildi", ["Yangi"]], ["✅", "Qabul qilindi", ["Qabul qilindi", "To'landi"]], ["📦", "Yig'il\u00ADmoqda", ["Yig'ilmoqda"]], ["🏪", "Olib ketishga tayyor", ["Tayyor"]], ["🎉", "Berildi", ["Berildi", "Yetkazildi"]]]
      : [["📝", "Rasmiy\u00ADlashtirildi", ["Yangi"]], ["✅", "Qabul qilindi", ["Qabul qilindi", "To'landi"]], ["📦", "Yig'il\u00ADmoqda", ["Yig'ilmoqda", "Tayyor"]], ["🚚", "Yo'lda", ["Jo'natildi"]], ["🎉", "Yetkazildi", ["Yetkazildi", "Berildi"]]];
    let cur = S1.findIndex((x) => x[2].includes(st)); if (cur < 0) cur = 0;
    const last = cur === S1.length - 1;
    return `<div class="trk${last ? " fin" : ""}" style="--p:${(cur / (S1.length - 1)) * 100}%"><div class="trk-line"><i></i></div>${S1.map(([ic, n], i) => `<div class="trk-s${i < cur ? " done" : i === cur ? " cur" : ""}"><b>${i <= cur ? ic : "•"}</b><small>${n}</small></div>`).join("")}</div>`;
  }
  function bandBox(o) {
    const steps = t("pk_steps").split(","), idx = { "Yangi": 0, "Qabul qilindi": 0, "To'landi": 1, "Tayyor": 2, "Berildi": 3 }[o.status];
    if (idx == null) return "";
    let h = `<div class="steps">${steps.map((x, i) => `<span class="${i <= idx ? "on" : ""}">${esc(x)}</span>`).join("")}</div>`;
    if (idx === 0 && o.until) h += `<div class="cd" data-cd2="${o.until}">${t("pk_left")} <b>${cdText(o.until - Date.now())}</b></div>`;
    if (idx === 1) h += `<div class="infobox">${t("pk_prep")}</div>`;
    if (idx === 2 && o.qr) h += `<div class="qr-box"><div><b>${t("pk_ready")}</b></div><img src="https://api.qrserver.com/v1/create-qr-code/?size=360x360&margin=10&data=${encodeURIComponent(o.qr)}" alt="QR"><div>${t("pk_code")}: <b class="qr-code">${esc(o.kod)}</b></div></div>`;
    return h;
  }
  function viewOrders() {
    const head = header(t("my_orders"), IN_TG && S.me ? `<button class="link" data-reload>${t("refresh")}</button>` : "");
    if (!IN_TG) return head + `<div class="empty"><div class="big">🧾</div>${t("open_in_tg")}</div>`;
    if (!S.me) return head + (S.meError ? `<div class="empty"><img class="emp" src="${empPic("net")}" alt="">${esc(S.meError)}<br><br><button class="chip" data-reload>${t("retry")}</button></div>` : `<div class="empty"><div class="big">⏳</div>${t("loading")}</div>`);
    const list = S.me.orders || [];
    if (!list.length) return head + `<div class="empty"><img class="emp" src="${empPic("orders")}" alt="">${t("no_orders")}<br><br><button class="chip on" data-go="home">${t("start")}</button></div>`;
    return head + list.map((o) => `<div class="order">
      <div class="o-top"><b>№${esc(o.no)}</b><span class="st ${statusCls(o.status)}">${esc(o.status)}</span></div>
      <div class="muted">${esc(o.date)} · ${esc(o.delivery)}</div>${o.store ? `<div class="muted">🏬 ${esc(tx(o.store))}</div>` : ""}
      ${trackHtml(o)}
      <div class="o-items">${esc(o.items).replace(/\n/g, "<br>")}</div>
      ${o.band ? bandBox(o) : ""}
      ${o.trek ? `<div class="trek">${t("trek_l")}: <b>${esc(o.trek)}</b></div><div class="c-btns" style="margin-top:6px">
        ${S.settings.trek_url ? `<a class="c-btn" href="${esc(S.settings.trek_url.replace("{trek}", encodeURIComponent(o.trek)))}" data-ext>${t("trek_go")}</a>` : ""}
        <button class="c-btn" data-copy="${esc(o.trek)}">${t("trek_copy")}</button></div>` : ""}
      ${o.discount ? `<div class="muted">${t("discount")}: −${money(o.discount)}</div>` : ""}
      <div class="o-tot">${money(o.total)}</div>
      ${/kart/i.test(o.payment || "") && ["Yangi", "Qabul qilindi"].includes(o.status) ? clickBtn(o.no, o.total) : ""}${/kart/i.test(o.payment || "") && ["Yangi", "Qabul qilindi"].includes(o.status) ? `<label class="c-btn rcpt ${o.chek ? "done" : ""}">${S.rcptBusy === o.no ? t("rcpt_busy") : o.chek ? t("rcpt_again") : t("rcpt_send")}<input type="file" accept="image/*" data-rcpt="${esc(o.no)}" hidden></label>` : ""}
      <button class="c-btn" style="margin-top:8px;width:100%" data-repeat="${esc(o.no)}">${t("repeat")}</button></div>`).join("");
  }
  function tryReorder() { if (S.pendingReorder && S.me && S.products.length) { const n = S.pendingReorder; S.pendingReorder = ""; repeatOrder(n); } }
  function repeatOrder(no) {
    const o = ((S.me && S.me.orders) || []).find((x) => x.no === no); if (!o) return;
    let list = String(o.ids || "").split(",").map((x) => x.split(":")).filter((x) => x[0]).map((x) => ({ p: byId(x[0]), q: Number(x[1]) || 1 }));
    if (!list.length) list = String(o.items || "").split("\n").map((l) => l.match(/^(.*) × (\d+)$/)).filter(Boolean).map((m) => ({ p: S.products.find((p) => p.name === m[1]), q: Number(m[2]) }));
    const ok = list.filter((x) => x.p && canBuy(x.p));
    if (!ok.length) return toast(t("repeat_none"));
    ok.forEach((x) => (S.cart[x.p.id] = Math.min(99, (S.cart[x.p.id] || 0) + x.q)));
    save("pk_cart", S.cart); haptic("medium");
    toast(ok.length < list.length ? t("repeat_miss") : t("repeat_ok"));
    go("cart");
  }
  function settingsHtml() {
    const th = themeNow();
    return `<div class="sec"><div class="sec-h"><h2>${t("settings")}</h2></div><div class="menu pad">
      <div class="lbl">${t("language")}</div><div class="seg3">${LANGS.map((l) => `<button class="${S.lang === l[0] ? "on" : ""}" data-lang="${l[0]}">${l[1]}</button>`).join("")}</div>
      <div class="lbl">${t("theme")}</div><div class="seg3 two">
        <button class="${th === "day" ? "on" : ""}" data-theme="day">${t("th_day")}</button>
        <button class="${th === "night" ? "on" : ""}" data-theme="night">${t("th_night")}</button></div>
      ${[["snow", "❄️ Qor effekti"]].concat(isAdmin() ? [["ptr", "🔄 Tepadan tortib yangilash (faqat admin)"]] : []).map(([k, n]) => { const on = load("pk_fx_" + k, "1") === "1"; return `<div class="sw2"><span class="sw2-l">${n}</span><button class="tgl${on ? " on" : ""}" data-fxt="${k}"><i></i><b>${on ? "Yoqilgan" : "O'chirilgan"}</b></button></div>`; }).join("")}
    </div></div>`;
  }
  function badgesHtml() {
    const me = S.me || {}, orders = (me.orders || []).length, ref = (me.ref && (me.ref.invited || 0)) || 0;
    const B = [["🛍", "Birinchi xarid", orders >= 1], ["💎", "Doimiy mijoz", orders >= 3], ["❤️", "5 ta sevimli", S.favs.length >= 5], ["🤝", "Do‘st taklif qildi", ref >= 1], ["👀", "Kashfiyotchi", (S.recent || []).length >= 10], ["⭐", "Oltin mijoz", orders >= 10]];
    return `<div class="sec"><div class="lbl">${t("bd_title")} <small class="muted">${B.filter((b) => b[2]).length}/${B.length}</small></div><div class="badges-g">${B.map(([i, n, on]) => `<div class="bdg${on ? " on" : ""}"><b>${i}</b><small>${n}</small></div>`).join("")}</div></div>`;
  }
  function viewProfile() {
    const u = (IN_TG && tg.initDataUnsafe && tg.initDataUnsafe.user) || {};
    const name = [u.first_name, u.last_name].filter(Boolean).join(" ") || S.form.name || t("guest");
    const ini = name.split(/\s+/).map((x) => x[0] || "").join("").slice(0, 2).toUpperCase();
    const ph = (S.me && S.me.phone) || S.form.phone;
    const f = S.form;
    return header(t("profile")) + `
      <div class="p-card">
        <div class="av">${u.photo_url ? `<img src="${esc(u.photo_url)}" alt="">` : esc(ini)}</div>
        <div><div class="p-name">${esc(name)}</div><div class="p-ph">${ph ? esc(ph) : t("no_phone")}${S.me && S.me.phone ? " ✅" : ""}</div>${u.username ? `<div class="p-ph">@${esc(u.username)}</div>` : ""}</div>
      </div>
      ${badgesHtml()}
      ${isTeam() ? `<div class="sec"><div class="menu"><button class="mi" data-nav="admin"><span>${t("adm")}</span><span class="mv">›</span></button></div></div>` : ""}
      <button class="invite" data-invite><span class="gi">🎁</span><span><b>${t("invite")}</b><small>${t("invite_sub")}</small></span><span class="chev">›</span></button>
      ${settingsHtml()}
      ${bdayHtml()}
      ${IN_TG ? `<div class="sec"><div class="sec-h"><h2>${t("kid_t")}</h2></div>
        <div class="f"><label>${t("kid_l")}</label><div class="kid-row"><input type="month" id="kid-m" value="${esc(S.kid != null ? S.kid : (S.me && S.me.kid) || "")}" max="${new Date().toISOString().slice(0, 7)}">
        <button class="c-btn" data-kid-save ${S.kidBusy ? "disabled" : ""}>${S.kidBusy ? "…" : t("save")}</button></div></div>
        <div class="muted" style="font-size:12px;margin-top:6px">${t("kid_h")}</div></div>` : ""}
      <div class="sec"><div class="sec-h"><h2>${t("my_info")}</h2></div>
        <div class="form" style="padding:0">
          <div class="f"><label>${t("name")}</label><input data-f="name" value="${esc(f.name)}" placeholder="${t("name")}" autocomplete="name"></div>
          <div class="f"><label>${t("phone")}</label><input data-f="phone" value="${esc(f.phone)}" placeholder="+998 __ ___ __ __" inputmode="tel"></div>
          <div class="f"><label>${t("my_addr")}</label><textarea data-f="address" placeholder="${t("addr_ph")}">${esc(f.address)}</textarea></div>
        </div>
        <div class="muted" style="font-size:12px;margin-top:6px">${t("autofill")}</div>
      </div>
      <div class="sec"><div class="menu">
        ${(S.me && S.me.ball) || ((S.settings.ball || {}).pct) ? `<div class="mi"><span>${t("ball_my")}<br><small class="muted">${esc(t("ball_h").replace("{p}", (S.settings.ball || {}).pct || 0))}</small></span><span class="mv"><b>${money((S.me && S.me.ball) || 0).replace(/\s\S+$/, "")}</b></span></div>` : ""}
        <button class="mi" data-go="favs"><span>${t("favs")}</span><span class="mv">${S.favs.length ? S.favs.length + " " + t("pcs") + " " : ""}›</span></button>
        <button class="mi" data-go="orders"><span>🧾 ${t("my_orders")}</span><span class="mv">${S.me ? (S.me.orders || []).length + " " + t("pcs") + " " : ""}›</span></button>
        <div class="mi"><span>${t("pay_methods")}</span><span class="mv">${t("pay_val")}</span></div>
        <button class="mi" data-go="help"><span>ℹ️ ${t("help")}</span><span class="mv">›</span></button>
      </div></div>
      ${S.settings.support ? `<div class="sec"><div class="sec-h"><h2>${t("sup_t")}</h2></div><div class="store">
        <div class="muted">${t("sup_h")}</div>
        <div class="c-btns">${phones(S.settings.support).map((x) => `<a class="c-btn" href="${esc(telHref(x))}">📞 ${esc(x)}</a>`).join("")}</div></div></div>` : ""}
      ${contactsHtml()}
      <div class="note">Panda Kids</div>`;
  }
  function contestHtml() {
    const c = S.me && S.me.contest; if (!c) return "";
    const d = (x) => x ? x.split("-").reverse().join(".") : "";
    return `<div class="ct-box"><b>${t("ct_t")}</b>
      <div class="ct-me">${esc(t("ct_me").replace("{n}", c.score).replace("{r}", c.rank ? "#" + c.rank : "—"))}</div>
      ${c.top.length ? `<div class="ct-top">${c.top.map((x, i) => `<span>${["🥇", "🥈", "🥉"][i]} ${esc(x.name)} · ${x.score}</span>`).join("")}</div>` : ""}
      ${(c.prizes || []).length ? `<div class="hint">${c.prizes.map((p, i) => esc(t("ct_prize").replace("{i}", i + 1).replace("{p}", p))).join("<br>")}</div>` : ""}
      <div class="hint">${esc(t("ct_rule_" + c.rule))}${c.to ? " · " + esc(t("ct_until").replace("{d}", d(c.to))) : ""}</div></div>`;
  }
  function viewRef() {
    const head = header(t("ref_title"));
    if (!IN_TG) return head + `<div class="empty"><div class="big">🎁</div>${t("open_in_tg")}</div>`;
    if (!S.me) return head + `<div class="empty"><div class="big">⏳</div>${t("loading")}</div>`;
    const r = S.me.ref || {}, st = S.settings.ref || {};
    if (!r.on) return head + `<div class="empty"><div class="big">🎁</div>${t("ref_off")}</div>`;
    const how = t("ref_how").replace("{f}", money(st.friend || 0)).replace("{b}", money(st.bonus || 0)).replace("{m}", st.min ? t("ref_min_t").replace("{m}", money(st.min)) : "");
    return head + `<div class="sec" style="padding-top:4px">
      <div class="ref-hero"><div class="big">🎁</div><p>${esc(how)}</p></div>
      <div class="lbl">${t("ref_link")}</div><div class="ref-link">${esc(r.link)}</div>
      <div class="c-btns"><button class="c-btn" data-ref-share>${t("ref_share")}</button><button class="c-btn" data-ref-copy>${t("ref_copy")}</button></div>
      ${contestHtml()}
      <div class="stats" style="margin-top:14px;grid-template-columns:1fr 1fr"><div><b>${r.invited || 0}</b><span>${t("ref_invited")}</span></div><div><b>${r.rewarded || 0}</b><span>${t("ref_paid")}</span></div></div>
      ${(r.codes || []).length ? `<div class="lbl">${t("ref_codes")}</div>${r.codes.map((c) => `<div class="promo-ok"><b>${esc(c.kod)}</b><span>−${c.turi === "foiz" ? c.qiymat + "%" : money(c.qiymat)}</span><small>${c.muddat ? esc(c.muddat) + " " + t("ref_until") : ""}</small></div>`).join("")}` : ""}
    </div>`;
  }
  // ---------- Admin: promokod, hisobot, BTS, referal ----------
  // Kutish ekranidagi holat: versiya · bosqich · soniya · oxirgi xato (telefonda nima to'xtatayotgani ko'rinsin)
  const LD = { t: 0, s: "", e: "" };
  const ldText = () => "v" + APP_V + (LD.s ? " · " + LD.s : "") + (LD.t ? " · " + Math.round((Date.now() - LD.t) / 1000) + " s" : "") + (LD.e ? " · " + LD.e : "");
  const ldErr = (e) => { const x = e && e.reason ? e.reason : e; LD.e = String((x && x.message) || x || "").slice(0, 160); };
  window.addEventListener("error", (e) => { if (e.message) ldErr(e); });
  window.addEventListener("unhandledrejection", ldErr);
  setInterval(() => { const el = document.getElementById("ld"); if (el) el.textContent = ldText(); }, 1000);
  function safeRender() { try { render(); } catch (e) { ldErr(e); const el = document.getElementById("ld"); if (el) el.textContent = ldText(); } } // chizishdagi xato so'rovni to'xtatib qo'ymasin
  // Ro'yxat so'rovi: Google'dan 6 soniyada kelmasa, Worker orqali ham so'raladi — qaysi biri oldin kelsa o'sha
  function apiRead(q) {
    LD.t = Date.now(); LD.e = ""; LD.s = "1-yo'l";
    return new Promise((ok, no) => {
      let left = 2, fin = 0, second = 0;
      const win = (r) => { if (!fin) { fin = 1; clearTimeout(tm); ok(r); } };
      const lose = (n) => (e) => { if (fin) return; LD.e = n + ": " + e.message; if (/Juda ko|admin/.test(e.message) || !--left) { fin = 1; clearTimeout(tm); return no(e); } go2(); };
      const go2 = () => { if (second || fin) return; second = 1; LD.s = "2-yo'l"; api(q, false, 40000, CFG.CATALOG_URL.replace("/catalog", "/api")).then(win, lose("2")); };
      const tm = setTimeout(go2, 6000);
      api(q, false, 30000).then(win, lose("1"));
    });
  }
  async function loadX(key, op, quiet, extra) {
    const ck = "pk_x_" + key + (extra ? JSON.stringify(extra) : "");
    if (!quiet) { const c = load(ck, null); S.X[key] = c || { loading: true }; if (c && key === "bts" && c.list) c.ed = c.regions.map((r) => Object.assign({ r: r, price: "", days: "" }, c.list.find((x) => x.r === r) || {})); safeRender(); }
    try {
      const q = Object.assign({ action: "admin", op: op }, extra || {});
      const r = await apiRead(q);
      if (JSON.stringify(r).length < 400000) save(ck, r);
      if (S.X[key] && S.X[key]._dirty) return; // admin tahrirlayapti — ustidan yozilmaydi
      S.X[key] = r;
    } catch (e) { if (!S.X[key] || S.X[key].loading) S.X[key] = { err: e.message || "Error" }; else if (!quiet) toast(e.message || "Error"); }
    if (key === "bts" && S.X.bts.list) S.X.bts.ed = S.X.bts.regions.map((r) => Object.assign({ r: r, price: "", days: "" }, S.X.bts.list.find((x) => x.r === r) || {}));
    safeRender();
  }
  function xState(key, head) {
    const a = S.X[key] || {};
    if (a.loading || !S.X[key]) return head + `<div class="empty"><div class="big">⏳</div>${t("loading")}<div id="ld" class="muted" style="font-size:11px;margin-top:10px">${esc(ldText())}</div></div>`;
    if (a.err) return head + `<div class="empty"><div class="big">⚠️</div>${esc(a.err)}<div class="muted" style="font-size:11px;margin-top:10px">${esc(ldText())}</div></div>`;
    return "";
  }
  function viewAdmPromos() {
    const head = header(t("adm_promos"), `<button class="link" data-xreload="promos">${t("refresh")}</button>`);
    const w = xState("promos", head); if (w) return w;
    return head + `<div class="sec" style="padding-top:4px"><button class="add" data-pe-new style="margin-bottom:8px">${t("promo_new")}</button>
      <div class="hint" style="margin-bottom:10px">${t("h_promo")}</div>
      ${S.X.promos.list.map((p) => `<div class="ap-row"><div class="ap-pic">🎟</div><div class="ap-mid"><b>${esc(p.kod)} · ${p.turi === "foiz" ? p.qiymat + "%" : money(p.qiymat)}</b>
        <small>${p.faol ? t("p_on") : t("p_off")} · ${p.used}${p.limit ? "/" + p.limit : ""} ${t("p_used")}${p.min ? " · ≥ " + money(p.min) : ""}${p.yangi ? " · 1-xarid" : ""}</small>
        <small>${p.muddat ? "⏳ " + esc(p.muddat) : ""}${p.egasi ? " · " + t("promo_personal") : ""}${p.izoh ? " · " + esc(p.izoh) : ""}</small></div>
        <div class="ap-btns"><button class="c-btn" data-pe-edit="${p.k}">✏️</button><button class="c-btn red" data-pe-del="${p.k}">🗑</button></div></div>`).join("")}</div>`;
  }
  function viewPromoEdit() {
    const e = S.pe;
    const inp = (k, lbl, type, ph) => `<div class="f"><label>${lbl}</label><input data-pe="${k}" value="${esc(e[k])}" ${type ? `type="${type}"` : ""} ${ph ? `placeholder="${ph}"` : ""} ${type === "number" ? 'inputmode="numeric"' : ""}></div>`;
    return header(t("adm_promos")) + `<div class="form">
      ${inp("kod", t("p_kod"), "", "BAHOR10")}
      <div class="f"><label>${t("p_turi")}</label><div class="seg"><button data-pe-turi="foiz" class="${e.turi === "foiz" ? "on" : ""}">${t("p_foiz")}</button><button data-pe-turi="summa" class="${e.turi === "summa" ? "on" : ""}">${t("p_summa")}</button></div></div>
      ${inp("qiymat", t("p_qiymat") + (e.turi === "foiz" ? " (%)" : " (so‘m)"), "number")}
      ${inp("min", t("p_min"), "number")}${e.turi === "foiz" ? inp("max", t("p_max"), "number") : ""}${inp("limit", t("p_limit"), "number")}
      ${inp("muddat", t("p_muddat"), "date")}${inp("izoh", t("p_izoh"))}
      <label class="sw"><input type="checkbox" data-pe="yangi" ${e.yangi ? "checked" : ""}><span>${t("p_yangi")}</span></label>
      <label class="sw"><input type="checkbox" data-pe="faol" ${e.faol ? "checked" : ""}><span>${t("p_faol")}</span></label>
      <button class="add big-btn" data-pe-save ${S.saving ? "disabled" : ""}>${t("save")}</button>
      <div class="hint">${t("h_promo")}</div></div>`;
  }
  function viewAdmReport() {
    const head = header(t("adm_report"), `<button class="link" data-xreload="report">${t("refresh")}</button>`) +
      `<div class="seg3" style="margin:0 16px 10px">${["day", "week", "month"].map((k) => `<button class="${S.rp === k ? "on" : ""}" data-rp="${k}">${t("rep_" + k)}</button>`).join("")}</div>`;
    const w = xState("report", head); if (w) return w;
    return head + `<div class="sec" style="padding-top:4px"><div class="report">${S.X.report.text.replace(/\n/g, "<br>")}</div>
      <button class="add" style="margin-top:12px" data-rep-send ${S.saving ? "disabled" : ""}>${t("rep_send")}</button>
      <div class="hint">${t("rep_auto2")}</div></div>`;
  }
  function viewAdmPeople() {
    const head = header(t("adm_people"), `<button class="link" data-xreload="people">${t("refresh")}</button>`);
    const w = xState("people", head); if (w) return w;
    const X = S.X.people, st = X.stats || {}, f = S.ppf || "all", q = (S.ppq || "").trim().toLowerCase();
    const today = new Date().toLocaleDateString("ru-RU").replace(/\//g, ".");
    const wk = Date.now() - 7 * 864e5;
    const pj = (s) => { const m = String(s || "").match(/^(\d\d)\.(\d\d)\.(\d{4})/); return m ? new Date(+m[3], +m[2] - 1, +m[1]).getTime() : 0; };
    const ok = (x) => f === "all" || (f === "today" && x.last.startsWith(today)) || (f === "new" && pj(x.joined) > wk) || (f === "buy" && x.n) || (f === "nobuy" && !x.n);
    const list = X.list.filter((x) => ok(x) && (!q || [x.name, x.username, x.phone, x.id].join(" ").toLowerCase().includes(q)));
    const M = t("months").split(",");
    const bd = (v) => { const m = String(v).match(/^(\d\d)-(\d\d)$/); return m ? Number(m[2]) + " " + M[Number(m[1]) - 1] : ""; };
    return head + `<div class="sec" style="padding-top:4px"><div class="hint" style="margin-bottom:10px">${t("pp_h")}</div>
      <div class="stats"><div><b>${st.total || 0}</b><span>jami</span></div><div><b>${st.today || 0}</b><span>bugun kirgan</span></div><div><b>${st.d7 || 0}</b><span>7 kunda faol</span></div></div>
      <div class="stats"><div><b>${st.new7 || 0}</b><span>yangi (7 kun)</span></div><div><b>${st.new30 || 0}</b><span>yangi (30 kun)</span></div><div><b>${st.buyers || 0}</b><span>xaridor</span></div></div>
      <div class="stats"><div><b>${st.phone || 0}</b><span>telefoni bor</span></div><div><b>${st.bday || 0}</b><span>tug‘ilgan kuni</span></div><div><b>${st.kid || 0}</b><span>farzand yoshi</span></div></div>
      <div class="chips" style="margin:10px 0">${[["all", "pp_all"], ["today", "pp_today"], ["new", "pp_new"], ["buy", "pp_buy"], ["nobuy", "pp_nobuy"]].map(([k, l]) => `<button class="chip ${f === k ? "on" : ""}" data-ppf="${k}">${t(l)}</button>`).join("")}</div>
      <div class="f"><input id="ppq" value="${esc(S.ppq || "")}" placeholder="${esc(t("cl_search"))}" autocomplete="off"></div>
      <div class="muted" style="font-size:12px;margin-bottom:6px">${list.length} ta</div>
      ${list.slice(0, 300).map((x) => `<div class="ap-row pp-row"><div class="ap-pic">${x.n ? "🛍" : "👤"}</div><div class="ap-mid"><b>${esc(x.name || "—")}${x.username ? ` <span class="muted">${esc(x.username)}</span>` : ""}</b>
        <small>📞 ${esc(x.phone || "—")}${x.bday ? " · 🎂 " + esc(bd(x.bday)) : ""}${x.kid ? " · 👶 " + esc(x.kid) : ""}</small>
        <small>➕ ${esc(x.joined || "—")} · 👁 ${esc(x.last || "—")}${x.visits ? " · " + x.visits + " marta" : ""}${x.src ? " · " + esc(x.src) : ""}</small>
        ${x.n ? `<small>🧾 ${x.n} ta buyurtma · ${money(x.paid)}</small>` : ""}</div>
        <div class="ap-btns">${x.id ? `<button class="c-btn" data-note-to="${esc(x.id)}" data-note-n="${esc(x.name || x.username)}">🔔</button>` : ""}${x.phone ? `<a class="c-btn" href="tel:${esc(x.phone.replace(/[^+\d]/g, ""))}">📞</a>` : ""}${/^@\w+/.test(x.username) ? `<a class="c-btn" href="https://t.me/${esc(x.username.slice(1))}" data-tg>✍️</a>` : `<button class="c-btn" data-dm="${esc(x.id)}" data-dmn="${esc(x.name)}" data-dmno="${esc("")}">✉️ ${t("dm_btn")}</button>`}</div></div>`).join("") || `<div class="empty">${t("nothing")}</div>`}</div>`;
  }
  function viewAdmSearch() {
    const head = header(t("adm_srch"), `<button class="link" data-xreload="search">${t("refresh")}</button>`) +
      `<div class="seg3" style="margin:0 16px 10px">${[7, 30, 90].map((k) => `<button class="${(S.sd || 7) === k ? "on" : ""}" data-sd="${k}">${k} kun</button>`).join("")}</div>`;
    const w = xState("search", head); if (w) return w;
    return head + `<div class="sec" style="padding-top:4px"><div class="hint" style="margin-bottom:10px">${t("srch_h")}</div><div class="report">${esc(S.X.search.text).replace(/\n/g, "<br>")}</div></div>`;
  }
  function viewAdmClients() {
    const head = header(t("adm_clients"), `<button class="link" data-xreload="clients">${t("refresh")}</button>`);
    const w = xState("clients", head); if (w) return w;
    const c = S.X.clients, q = (S.cq || "").trim().toLowerCase();
    const list = c.list.filter((x) => !q || [x.name, x.phone, x.username].join(" ").toLowerCase().includes(q));
    return head + `<div class="sec" style="padding-top:4px">
      <div class="stats"><div><b>${c.total}</b><span>${t("cl_total")}</span></div><div><b>${c.repeat}</b><span>${t("cl_repeat")}</span></div><div><b>${c.users}</b><span>${t("cl_users")}</span></div></div>
      <div class="f"><input id="cq" value="${esc(S.cq || "")}" placeholder="${esc(t("cl_search"))}" autocomplete="off"></div>
      ${list.map((x, i) => `<div class="ap-row"><div class="ap-pic">${i < 3 && !q ? ["🥇", "🥈", "🥉"][i] : "👤"}</div><div class="ap-mid"><b>${esc(x.name || "—")}</b>
        <small>${x.n} ${t("cl_orders")} · ${t("cl_paid")} ${money(x.paid)}${x.last ? " · " + esc(x.last) : ""}</small></div>
        <div class="ap-btns">${x.phone ? `<a class="c-btn" href="tel:${esc(x.phone.replace(/[^+\d]/g, ""))}">📞</a>` : ""}${/^@\w+/.test(x.username) ? `<a class="c-btn" href="https://t.me/${esc(x.username.slice(1))}" data-tg>✍️</a>` : x.id ? `<button class="c-btn" data-dm="${esc(x.id)}" data-dmn="${esc(x.name)}" data-dmno="${esc("")}">✉️ ${t("dm_btn")}</button>` : ""}</div></div>`).join("") || `<div class="empty">${t("nothing")}</div>`}</div>`;
  }
  function viewAdmUsers() {
    const head = header(t("adm_admins"));
    const w = xState("admins", head); if (w) return w;
    return head + `<div class="sec" style="padding-top:4px"><div class="hint" style="margin-bottom:10px">${t("adm_u_hint")}</div>
      ${S.X.admins.list.map((a) => `<div class="ap-row"><div class="ap-pic">👮</div><div class="ap-mid"><b>@${esc(a.u)}${a.me ? " (" + t("adm_me") + ")" : ""}</b>
        <small>${a.bound ? t("adm_bound") : t("adm_unbound")}</small></div>
        <div class="ap-btns">${a.me ? "" : `<button class="c-btn red" data-adm-del="${esc(a.u)}" ${S.saving ? "disabled" : ""}>🗑</button>`}</div></div>`).join("")}
      <div class="kid-row" style="margin-top:12px"><input id="adm-u" placeholder="${t("adm_u_ph")}" autocomplete="off" autocapitalize="off">
        <button class="c-btn" data-adm-add ${S.saving ? "disabled" : ""}>${t("adm_add_b")}</button></div></div>` + staffHtml();
  }
  function staffHtml() {
    const st = S.X.staff;
    const list = st && st.list ? st.list : null;
    return `<div class="sec"><div class="sec-h"><h2 style="font-size:18px">${t("adm_staff")}</h2></div><div class="hint" style="margin-bottom:10px">${t("staff_h")}</div>
      ${list ? list.map((a) => `<div class="ap-row"><div class="ap-pic">🧑‍🔧</div><div class="ap-mid"><b>@${esc(a.u)}</b><small>${a.bound ? t("adm_bound") : t("adm_unbound")}</small></div>
        <div class="ap-btns"><button class="c-btn red" data-staff-del="${esc(a.u)}" ${S.saving ? "disabled" : ""}>🗑</button></div></div>`).join("") : `<div class="muted">⏳</div>`}
      <div class="kid-row" style="margin-top:12px"><input id="staff-u" placeholder="${t("staff_ph")}" autocomplete="off" autocapitalize="off">
        <button class="c-btn" data-staff-add ${S.saving ? "disabled" : ""}>${t("adm_add_b")}</button></div></div>`;
  }
  // ---------- Foyda ----------
  async function loadCosts() {
    if (!isAdmin() || loadCosts._b) return; loadCosts._b = 1;
    S.costs = load("pk_costs", null);
    try { const r = await api({ action: "admin", op: "costs" }); S.costs = r.costs || {}; save("pk_costs", S.costs); if (S.view === "edit" && S.ed && S.ed.tannarx === undefined) { S.ed.tannarx = S.ed.id && S.costs[S.ed.id] ? S.costs[S.ed.id] : ""; render(); } } catch (e) {}
    loadCosts._b = 0;
  }
  function viewAdmProfit() {
    const head = header(t("adm_profit"), `<button class="link" data-xreload="profit">${t("refresh")}</button>`);
    const ds = [1, 7, 30, 90], cur = S.pfd || 30;
    const chips = `<div class="cats" style="padding:0 16px 8px">${ds.map((d, i) => `<button class="chip ${d === cur ? "on" : ""}" data-pfd="${d}">${["Bugun", "7 kun", "30 kun", "90 kun"][i]}</button>`).join("")}</div>`;
    const w = xState("profit", head + chips); if (w) return w;
    const r = S.X.profit, p = r.s || {};
    const m = p.revenue - p.noCostSum > 0 ? Math.round(p.profit / (p.revenue - p.noCostSum) * 100) : 0;
    return head + chips + `<div class="sec" style="padding-top:4px"><div class="hint" style="margin-bottom:10px">${t("pf_h")}</div>
      <div class="stats"><div><b>${p.orders || 0}</b><span>${t("pf_orders")}</span></div><div><b>${money(p.revenue || 0)}</b><span>${t("pf_rev")}</span></div></div>
      <div class="stats" style="margin-top:8px"><div><b>${money(p.cost || 0)}</b><span>${t("pf_cost")}</span></div><div><b style="color:var(--green)">${money(p.profit || 0)}</b><span>${t("pf_profit")} · ${m}%</span></div></div>
      ${p.noCost ? `<div class="infobox" style="margin-top:10px">${esc(t("pf_nocost").replace("{n}", p.noCost).replace("{s}", money(p.noCostSum)))}</div>` : ""}
      ${r.noCostProds ? `<div class="infobox" style="margin-top:10px">${esc(t("pf_noprods").replace("{n}", r.noCostProds))}</div>` : ""}
      ${p.top && p.top.length ? `<div class="sec-h" style="margin-top:14px"><h2 style="font-size:17px">${t("pf_top")}</h2></div>${p.top.map((x, i) => `<div class="ap-row"><div class="ap-pic">${["🥇", "🥈", "🥉", "4", "5"][i]}</div><div class="ap-mid"><b>${esc(x[0])}</b></div><div class="ap-btns"><b style="color:var(--green)">${money(x[1])}</b></div></div>`).join("")}` : ""}</div>`;
  }
  // ---------- Qadoqlash varag'i ----------
  function viewAdmPack() {
    const a = S.ao || {};
    const head = header(t("adm_pack"), `<button class="link" data-adm-reload="orders">${t("refresh")}</button>`);
    if (a.loading || !a.list) return head + `<div class="empty"><div class="big">⏳</div>${t("loading")}</div>`;
    const list = a.list.filter((o) => ["To'landi", "Qabul qilindi", "Yangi"].includes(o.status));
    S.pack = S.pack || { sel: null };
    if (!S.pack.sel) { S.pack.sel = {}; list.filter((o) => o.status === "To'landi").forEach((o) => (S.pack.sel[o.no] = 1)); }
    const n = list.filter((o) => S.pack.sel[o.no]).length;
    if (!list.length) return head + `<div class="empty"><div class="big">🧾</div>${t("pack_none")}</div>`;
    return head + `<div class="sec" style="padding-top:4px"><div class="hint" style="margin-bottom:10px">${t("pack_h")}</div>
      <button class="link" data-pack-all style="margin-bottom:8px">${t("pack_all")}</button>
      ${list.map((o) => `<button class="pack-o ${S.pack.sel[o.no] ? "on" : ""}" data-pack="${esc(o.no)}"><span class="wt-chk">${S.pack.sel[o.no] ? "✓" : ""}</span>
        <span class="pk-mid"><b>№${esc(o.no)} · ${esc(o.name)}</b><small>${esc(o.delivery)} · ${esc(o.items.split("\n").length + " xil")} · ${money(o.total)}${/🎁 SOVG'A/.test(o.comment) ? " · 🎁" : ""}</small></span><span class="st ${statusCls(o.status)}">${esc(o.status)}</span></button>`).join("")}
      <button class="add big-btn" data-pack-send ${!n || (S.pack.busy) ? "disabled" : ""}>${S.pack.busy ? "…" : esc(t("pack_btn").replace("{n}", n))}</button></div>`;
  }
  // ---------- Skaner: kirim ----------
  function scFind(code) {
    code = String(code || "").replace(/\s/g, "");
    S.sc = Object.assign(S.sc || {}, { code: code, n: 1, linkId: "", look: null });
    S.sc.p = code ? S.products.find((p) => p.barcode === code) || null : null;
    if (code && !S.sc.p) { S.sc.look = { busy: true }; api({ action: "admin", op: "barcode_lookup", code: code }).then((r) => { if (S.sc.code === code) { S.sc.look = r; render(); } }).catch(() => { if (S.sc.code === code) { S.sc.look = { found: false }; render(); } }); }
    if (S.sc.p) haptic("medium"); else try { IN_TG && tg.HapticFeedback.notificationOccurred("warning"); } catch (e) {}
    render();
  }
  async function scCam() {
    try {
      if (!window.Html5Qrcode) await new Promise((ok, no) => { const sc = document.createElement("script"); sc.src = "https://cdn.jsdelivr.net/npm/html5-qrcode@2.3.8/html5-qrcode.min.js"; sc.onload = ok; sc.onerror = () => no(new Error("net")); document.head.appendChild(sc); });
      const ov = document.createElement("div"); ov.id = "sc-ov"; ov.innerHTML = `<div id="sc-cam"></div><button class="add big-btn" id="sc-x">✕</button>`; document.body.appendChild(ov);
      const qr = new window.Html5Qrcode("sc-cam", { verbose: false, experimentalFeatures: { useBarCodeDetectorIfSupported: true } });
      const stop = () => { qr.stop().catch(() => {}).finally(() => { const o = $("#sc-ov"); if (o) o.remove(); }); };
      $("#sc-x").onclick = stop;
      await qr.start({ facingMode: "environment" }, { fps: 12, qrbox: { width: 280, height: 140 } }, (txt) => { stop(); scFind(txt); }, () => {});
    } catch (e) { const o = $("#sc-ov"); if (o) o.remove(); toast(t("sc_nocam")); }
  }
  function viewAdmScan() {
    const c = S.sc || {}, p = c.p;
    const opts = !p && c.code ? S.products.filter((x) => !x.barcode).sort((a, b) => a.name.localeCompare(b.name)).map((x) => `<option value="${esc(x.id)}" ${c.linkId === x.id ? "selected" : ""}>${esc(x.name.slice(0, 50))}</option>`).join("") : "";
    return header(t("adm_scan")) + `<div class="sec" style="padding-top:4px"><div class="hint" style="margin-bottom:10px">${t("sc_h")}</div>
      <button class="add big-btn" data-sc-cam>${t("sc_cam")}</button>
      <div class="promo-row" style="margin-top:10px"><input id="sc-in" value="${esc(c.code || "")}" placeholder="${esc(t("sc_ph"))}" inputmode="numeric" autocomplete="off"><button class="c-btn" data-sc-find>${t("sc_find")}</button></div>
      ${p ? `<div class="li" style="margin-top:12px">${pic(p)}<div class="mid"><div class="name">${esc(p.name)}</div><div class="muted">${esc(t("sc_now").replace("{n}", p.stock == null ? "—" : p.stock))}</div></div></div>
        <div class="kg-row" style="margin-top:10px"><div class="step" style="width:140px"><button data-sc-n="-1">−</button><b>${c.n}</b><button data-sc-n="1">+</button></div><input id="sc-n" inputmode="numeric" value="${c.n}" style="width:90px"></div>
        <button class="add big-btn" data-sc-add="1" ${c.busy ? "disabled" : ""}>${esc(t("sc_add").replace("{n}", c.n))}</button>
        <button class="c-btn" style="margin-top:8px" data-sc-add="-1" ${c.busy ? "disabled" : ""}>${esc(t("sc_sub").replace("{n}", c.n))}</button>`
      : c.code ? `${c.look && c.look.busy ? `<div class="infobox" style="margin-top:12px">🔎 ${t("sc_look")}</div>` : c.look && c.look.found ? `<div class="li" style="margin-top:12px">${c.look.image ? `<div class="pic"><img src="${esc(c.look.image)}" alt=""></div>` : ""}<div class="mid"><div class="muted">${t("sc_web")}</div><div class="name">${esc(c.look.name)}</div></div></div>` : c.look ? `<div class="infobox" style="margin-top:12px">${t("sc_noweb")}</div>` : ""}
        ${isAdmin() ? `<button class="add big-btn" data-sc-new style="margin-top:10px">${t("sc_new")}</button>` : ""}
        <div class="infobox" style="margin-top:12px">${t("sc_nf")}</div><select id="sc-link" style="margin-top:8px"><option value="">—</option>${opts}</select>
        <button class="add big-btn" data-sc-link ${c.linkId && !c.busy ? "" : "disabled"}>${t("sc_link")}</button>` : ""}</div>`;
  }
  function viewAdmBackup() {
    const head = header(t("adm_bk"));
    const w = xState("bk", head); if (w) return w;
    const b = S.X.bk;
    return head + `<div class="sec" style="padding-top:4px"><div class="hint" style="margin-bottom:10px">${t("bk_hint")}</div>
      <div class="stats" style="grid-template-columns:1fr"><div><b>${esc(b.last || t("bk_none"))}</b><span>${t("bk_last")}</span></div></div>
      <button class="add big-btn" data-bk-now ${S.saving ? "disabled" : ""}>${t("bk_now")}</button>
      ${b.folder ? `<a class="c-btn" style="display:flex;justify-content:center;margin-top:10px" href="${esc(b.folder)}" data-ext>${t("bk_folder")}</a>` : ""}</div>`;
  }
  function viewAdmTpl() {
    const head = header(t("adm_tpl"));
    const w = xState("tpl", head); if (w) return w;
    return head + `<div class="sec" style="padding-top:4px"><div class="hint" style="margin-bottom:10px">${t("tpl_hint")}</div>
      ${S.X.tpl.list.map((x, i) => `<div class="tpl"><div class="tpl-h"><input data-tpl="${i}" data-k="nomi" value="${esc(x.nomi)}" placeholder="${esc(t("tpl_name"))}" maxlength="30">
        <button class="c-btn red" data-tpl-del="${i}">🗑</button></div><textarea data-tpl="${i}" data-k="matn" rows="3" placeholder="${esc(t("tpl_text"))}">${esc(x.matn)}</textarea></div>`).join("")}
      ${S.X.tpl.list.length < 12 ? `<button class="c-btn" data-tpl-add style="margin-bottom:10px">${t("tpl_add")}</button>` : ""}
      <button class="add big-btn" data-tpl-save ${S.saving ? "disabled" : ""}>${t("save")}</button></div>`;
  }
  function viewAdmBts() {
    const head = header(t("adm_bts"));
    const w = xState("bts", head); if (w) return w;
    return head + `<div class="sec" style="padding-top:4px"><div class="hint" style="margin-bottom:10px">${t("bts_hint")}</div>
      ${S.X.bts.ed.map((b, i) => `<div class="bts-row"><b>${esc(b.r)}</b><input data-bts="${i}" data-k="price" value="${esc(b.price || "")}" inputmode="numeric" placeholder="${t("bts_price")}">
        <input data-bts="${i}" data-k="days" value="${esc(b.days || "")}" placeholder="${t("bts_days_l")}"></div>`).join("")}
      <button class="add big-btn" data-bts-save ${S.saving ? "disabled" : ""}>${t("save")}</button></div>`;
  }
  function viewAdmRef() {
    const head = header(t("adm_ref"));
    const w = xState("ref", head); if (w) return w;
    const st = S.settings.ref || {};
    return head + `<div class="sec" style="padding-top:4px"><div class="hint" style="margin-bottom:10px">${t("ref_adm_hint")}</div>
      <div class="stats"><div><b>${st.on ? "✅" : "⏸"}</b><span>holat</span></div><div><b>${money(st.friend || 0)}</b><span>do‘stga</span></div><div><b>${money(st.bonus || 0)}</b><span>taklif qilganga</span></div></div>
      <button class="c-btn" data-adm="settings" style="margin-bottom:12px">⚙️ ${t("adm_settings").replace(/^\S+\s/, "")}</button>
      <div class="lbl">${t("ref_top")}</div>
      ${S.X.ref.top.length ? S.X.ref.top.map((x, i) => `<div class="ap-row"><div class="ap-pic">${i + 1}</div><div class="ap-mid"><b>${esc(x.name)}</b><small>${x.n} ${t("ref_invited").toLowerCase()} · ${x.paid} ${t("ref_paid").toLowerCase()}</small></div></div>`).join("") : `<div class="muted">—</div>`}</div>`;
  }
  // ---------- v27: tug'ilgan kun, ulush, tanlov, xabar yuborish ----------
  const ival = (path, v, attrs) => `<input data-xf="${path}" value="${esc(v == null ? "" : v)}" ${attrs || ""}>`;
  function viewAdmBday() {
    const head = header(t("adm_bday"), `<button class="link" data-xreload="bday">${t("refresh")}</button>`);
    const w = xState("bday", head); if (w) return w;
    const b = S.X.bday, c = b.cfg;
    return head + `<div class="sec" style="padding-top:4px">
      <div class="hint" style="margin-bottom:10px">Mijoz ilovadagi Profil bo‘limida tug‘ilgan kunini kiritadi. Tug‘ilgan kunidan 1 kun oldin soat 10:00 da bot unga tabrik (quyidagi 10 shablondan biri) va shaxsiy promokod yuboradi. Kod faqat o‘sha mijozda, 1 marta ishlaydi. Yaqinda (30 kundan kam) kiritilgan sanaga sovg‘a berilmaydi — aldovdan himoya.</div>
      <div class="stats"><div><b>${b.total}</b><span>kiritgan</span></div><div><b>${b.month}</b><span>shu oyda</span></div><div><b>${b.used}/${b.sent}</b><span>ishlatildi / yuborildi</span></div></div>
      <div class="stats" style="grid-template-columns:1fr"><div><b>${money(b.sum)}</b><span>tug‘ilgan kun kodlari bilan qilingan xaridlar</span></div></div>
      <label class="sw"><input type="checkbox" data-xf="bday.cfg.on" ${c.on ? "checked" : ""}><span>Tabrik yuborish yoqilgan</span></label>
      <div class="f"><label>Chegirma (%)</label>${ival("bday.cfg.foiz", c.foiz, 'inputmode="numeric"')}</div>
      <div class="f"><label>Kod necha kun amal qiladi</label>${ival("bday.cfg.kun", c.kun, 'inputmode="numeric"')}</div>
      <div class="f"><label>Minimal xarid (so‘m, 0 = cheklovsiz)</label>${ival("bday.cfg.min", c.min, 'inputmode="numeric"')}</div>
      <div class="f"><label>Eng ko‘p chegirma (so‘m, 0 = cheklovsiz)</label>${ival("bday.cfg.max", c.max, 'inputmode="numeric"')}</div>
      <div class="lbl">Tabrik shablonlari (10 ta). Belgilar: {ism} {foiz} {kod} {kun}</div>
      ${b.tpls.map((x, i) => `<div class="tpl"><textarea data-xf="bday.tpls.${i}" rows="4">${esc(x)}</textarea></div>`).join("")}
      <button class="add big-btn" data-x-save="bday" ${S.saving ? "disabled" : ""}>${t("save")}</button>
      <div class="lbl" style="margin-top:14px">Yaqin 14 kundagi tug‘ilgan kunlar</div>
      ${b.upcoming.length ? b.upcoming.map((x) => `<div class="ap-row"><div class="ap-pic">🎂</div><div class="ap-mid"><b>${esc(x.name || "—")} ${esc(x.u)}</b><small>${esc(x.date)} · ${x.d === 0 ? "bugun" : x.d === 1 ? "ertaga" : x.d + " kundan keyin"}</small></div></div>`).join("") : `<div class="muted">—</div>`}</div>`;
  }
  function viewAdmEarn() {
    const head = header(t("adm_earn"), `<button class="link" data-xreload="earn">${t("refresh")}</button>`);
    const w = xState("earn", head); if (w) return w;
    const e = S.X.earn, P = e.p, mx = Math.max(1, ...e.hist.map((x) => x.sum));
    const card = (k, lbl) => `<div class="earn-c"><span>${lbl}</span><b>${money(P[k].earn)}</b><small>${P[k].n} ta buyurtma · ${money(P[k].sum)}</small></div>`;
    const M = t("months").split(",");
    return head + `<div class="sec" style="padding-top:4px">
      <div class="hint" style="margin-bottom:10px">Onlayn (bot va ilova orqali) sotuvlardan sizning ulushingiz. Faqat to‘langan buyurtmalar hisoblanadi: ${e.statuses.map(esc).join(", ")}. Summa — chegirmadan keyingi jami.</div>
      <div class="kid-row"><span style="align-self:center">Ulushim (%)</span>${ival("earn.pct", e.pct, 'inputmode="decimal" style="max-width:90px"')}<button class="c-btn" data-x-save="earn" ${S.saving ? "disabled" : ""}>${t("save")}</button></div>
      <div class="earn-g">${card("today", "Bugun")}${card("week", "Shu hafta")}${card("month", "Shu oy")}${card("last", "O‘tgan oy")}</div>
      <div class="earn-c wide"><span>Jami (boshidan)</span><b>${money(P.all.earn)}</b><small>${P.all.n} ta buyurtma · ${money(P.all.sum)}</small></div>
      <div class="earn-c wide muted-c"><span>Kutilmoqda (hali to‘lanmagan)</span><b>+${money(P.pending.earn)}</b><small>${P.pending.n} ta buyurtma · ${money(P.pending.sum)}</small></div>
      <div class="lbl" style="margin-top:12px">Oxirgi 6 oy</div>
      <div class="bars">${e.hist.map((x) => `<div class="bar"><i style="height:${Math.round(x.sum / mx * 100)}%"></i><b>${x.earn ? money(x.earn).replace(/ [^ ]+$/, "") : "0"}</b><span>${M[Number(x.m.slice(5)) - 1].slice(0, 3)}</span></div>`).join("")}</div>
      <div class="hint">Ustun ustidagi raqam — o‘sha oydagi ulushingiz (so‘m).</div>
      <div class="infobox" style="margin-top:14px">📅 Hisob boshlangan: <b>${e.from ? esc(e.from) : "boshidan"}</b><br><small>Masalan, ulushingizni olganingizdan keyin hisobni 0 dan boshlang. Buyurtmalar o‘chmaydi, oldingi davr pastda saqlanib qoladi.</small></div>
      <button class="c-btn red" style="width:100%;margin-top:8px" data-earn-reset ${S.saving ? "disabled" : ""}>🔄 Ulush va sotuv hisobini 0 dan boshlash</button>
      ${(e.resets || []).length ? `<div class="lbl" style="margin-top:14px">Oldingi davrlar</div>${e.resets.map((x) => `<div class="ap-row"><div class="ap-pic">💰</div><div class="ap-mid"><b>${money(x.earn)}</b>
        <small>${esc(x.from)} → ${esc(x.to)} · ${x.n} ta buyurtma · ${money(x.sum)} · ${x.pct}%</small></div></div>`).join("")}` : ""}</div>`;
  }
  function viewAdmContest() {
    const head = header(t("adm_contest"), `<button class="link" data-xreload="contest">${t("refresh")}</button>`);
    const w = xState("contest", head); if (w) return w;
    const c = S.X.contest, g = c.cfg, R = { royxat: "Botga kirsa", telefon: "Telefonini tasdiqlasa (tavsiya)", xarid: "Xarid qilib to‘lasa" };
    const pr = (i) => ival("contest.cfg.prizes." + i, (g.prizes || [])[i] || "", `placeholder="${i + 1}-o‘rin sovg‘asi"`);
    return head + `<div class="sec" style="padding-top:4px">
      <div class="hint" style="margin-bottom:10px">Har bir mijozning shaxsiy havolasi bor (Profil → 🎁 Do‘stni taklif qiling). Belgilangan muddatda kim ko‘p do‘st olib kelsa, top-3 ga sovg‘a. Soxta akkauntlardan himoya uchun «telefon tasdiqlasa» shartini tanlang.</div>
      <label class="sw"><input type="checkbox" data-xf="contest.cfg.on" ${g.on ? "checked" : ""}><span>Tanlov yoqilgan (mijozlarga ko‘rinadi)</span></label>
      <div class="f"><label>Boshlanish</label>${ival("contest.cfg.from", g.from, 'type="date"')}</div>
      <div class="f"><label>Tugash</label>${ival("contest.cfg.to", g.to, 'type="date"')}</div>
      <div class="f"><label>Do‘st qachon hisoblanadi</label><select data-xf="contest.cfg.rule">${Object.keys(R).map((k) => `<option value="${k}" ${g.rule === k ? "selected" : ""}>${R[k]}</option>`).join("")}</select></div>
      <div class="f"><label>Sovg‘alar</label>${pr(0)}${pr(1)}${pr(2)}</div>
      <button class="add big-btn" data-x-save="contest" ${S.saving ? "disabled" : ""}>${t("save")}</button>
      <div class="stats" style="margin-top:12px"><div><b>${c.people}</b><span>ishtirokchi</span></div><div><b>${c.total}</b><span>kelgan do‘stlar</span></div><div><b>${g.on ? "✅" : "⏸"}</b><span>holat</span></div></div>
      <div class="lbl">Reyting (${esc(R[g.rule])})</div>
      ${c.list.length ? c.list.map((x, i) => `<div class="ap-row"><div class="ap-pic">${i < 3 ? ["🥇", "🥈", "🥉"][i] : i + 1}</div><div class="ap-mid"><b>${esc(x.name)} ${esc(x.u)}</b>
        <small>✅ ${x.score} hisoblandi · kirdi ${x.joined} · 📱 ${x.phone} · 🛍 ${x.buy}</small></div>${/^@\w+/.test(x.u) ? `<div class="ap-btns"><a class="c-btn" href="https://t.me/${esc(x.u.slice(1))}" data-tg>✍️</a></div>` : ""}</div>`).join("") : `<div class="muted">Hali hech kim yo‘q</div>`}
      ${c.list.length ? `<button class="c-btn red" style="margin-top:12px;width:100%" data-contest-finish>🏁 Tanlovni yakunlash va g‘oliblarga xabar yuborish</button>` : ""}</div>`;
  }
  function viewAdmBc() {
    const head = header(t("adm_bc"), `<button class="link" data-xreload="bc">${t("refresh")}</button>`);
    const w = xState("bc", head); if (w) return w;
    const b = S.X.bc, f = S.bcf = S.bcf || { text: "", aud: "all", btn: "shop", btnText: "", url: "", image: "" };
    const A = { all: "Hamma", phone: "Telefoni tasdiqlanganlar", buyers: "Xarid qilganlar", nobuy: "Hali xarid qilmaganlar" };
    const j = b.job, run = j && !j.done;
    return head + `<div class="sec" style="padding-top:4px">
      ${run ? `<div class="infobox">📣 Yuborilmoqda: ${j.pos}/${j.total} · ✅ ${j.sent}${j.blocked ? " · 🚫 " + j.blocked : ""}<br><small>«${esc(j.text)}…»</small><br><button class="c-btn red" data-bc-cancel style="margin-top:6px">To‘xtatish</button></div>` : ""}
      <div class="hint" style="margin-bottom:10px">Xabar bot orqali yuboriladi (daqiqasiga ~1300 kishi). Botni bloklaganlar keyingi safar o‘tkazib yuboriladi. Avval «O‘zimga sinab ko‘rish» tugmasini bosing.<br>🔔 Xabar ilovadagi qo‘ng‘iroqchada ham chiqadi. 3 soat ichida kirmaganlarga bot bir marta eslatadi.</div>
      <div class="f"><label>Kimga</label>${f.to ? `<div class="ap-row"><div class="ap-pic">👤</div><div class="ap-mid"><b>${esc(f.toName || f.to)}</b><small>faqat shu odamga</small></div><button class="c-btn" data-bc-all>✕ Hammaga</button></div>` : `<div class="seg">${Object.keys(A).map((k) => `<button data-bc-aud="${k}" class="${f.aud === k ? "on" : ""}">${A[k]} (${b.counts[k]})</button>`).join("")}</div>`}</div>
      <div class="f"><label>Matn</label><textarea id="bc-text" rows="6" placeholder="Masalan: Yangi kalyaskalar keldi! 🎉">${esc(f.text)}</textarea></div>
      <div class="f"><label>Rasm (ixtiyoriy)</label><div class="phs">${f.image ? `<div class="ph wide"><img src="${esc(f.image)}" alt=""><button class="c-btn red" data-bc-noimg>✕</button></div>` : ""}<label class="ph add-ph">📷<input type="file" accept="image/*" id="bc-file" hidden></label></div></div>
      <div class="f"><label>Tugma</label><div class="seg"><button data-bc-btn="shop" class="${f.btn === "shop" ? "on" : ""}">🛍 Do‘kon</button><button data-bc-btn="url" class="${f.btn === "url" ? "on" : ""}">🔗 Havola</button><button data-bc-btn="" class="${!f.btn ? "on" : ""}">Yo‘q</button></div></div>
      ${f.btn ? `<div class="f">${ival("bcf.btnText", f.btnText, `placeholder="${f.btn === "shop" ? "🛍 Do‘konni ochish" : "Tugma matni"}"`)}</div>` : ""}
      ${f.btn === "url" ? `<div class="f">${ival("bcf.url", f.url, 'placeholder="https://..." inputmode="url"')}</div>` : ""}
      <div class="c-btns"><button class="c-btn" data-bc-test ${S.saving ? "disabled" : ""}>👀 O‘zimga sinab ko‘rish</button></div>
      <button class="add big-btn" data-bc-send ${S.saving || (run && !f.to) ? "disabled" : ""}>${f.to ? "🔔 Yuborish" : "📣 " + b.counts[f.aud] + " kishiga yuborish"}</button>
      ${(b.hist || []).length ? `<div class="lbl" style="margin-top:14px">Oxirgi xabarlar</div>${b.hist.map((x) => `<div class="ap-row"><div class="ap-pic">📣</div><div class="ap-mid"><b>${esc(x.text)}</b><small>${esc(String(x.at || "").slice(0, 10))} · ${A[x.aud] || ""} · ✅ ${x.sent}/${x.total}${x.blocked ? " · 🚫 " + x.blocked : ""}${x.cancelled ? " · to‘xtatilgan" : ""}</small></div></div>`).join("")}` : ""}</div>`;
  }
  // ---------- v28: kassa importi, rasmsiz mahsulotlar ----------
  const ZF_KEYS = { name: ["наимен", "назван", "номенкл", "товар", "nomi", "nom", "mahsulot", "name", "product"], price: ["цена", "розн", "narx", "price", "sotish", "стоим"],
    stock: ["остат", "колич", "кол-во", "qoldiq", "soni", "stock", "qty", "miqdor"], barcode: ["штрих", "barcode", "shtrix", "ean", "bar code"] };
  async function loadXlsx() {
    if (window.XLSX) return window.XLSX;
    await new Promise((ok, no) => { const sc = document.createElement("script"); sc.src = "https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js"; sc.onload = ok; sc.onerror = () => no(new Error("Excel o‘quvchini yuklab bo‘lmadi (internet)")); document.head.appendChild(sc); });
    return window.XLSX;
  }
  function csvParse(text) {
    const lines = text.replace(/^\uFEFF/, "").split(/\r?\n/);
    const sample = lines.slice(0, 20).join("\n"), dl = [";", "\t", ","].map((d) => [d, sample.split(d).length]).sort((a, b) => b[1] - a[1])[0][0];
    return lines.filter((l) => l.trim() !== "" || true).map((l) => {
      const out = []; let cur = "", q = false;
      for (let i = 0; i < l.length; i++) {
        const ch = l[i];
        if (q) { if (ch === '"' && l[i + 1] === '"') { cur += '"'; i++; } else if (ch === '"') q = false; else cur += ch; }
        else if (ch === '"') q = true; else if (ch === dl) { out.push(cur); cur = ""; } else cur += ch;
      }
      out.push(cur); return out;
    });
  }
  async function zfRead(file) {
    let rows;
    if (/\.csv$/i.test(file.name) || file.type === "text/csv") {
      const buf = await file.arrayBuffer();
      let text = new TextDecoder("utf-8").decode(buf);
      if (text.includes("\uFFFD")) text = new TextDecoder("windows-1251").decode(buf); // Windows kassalari ko'pincha shunday saqlaydi
      rows = csvParse(text);
    } else {
      const X = await loadXlsx();
      const wb = X.read(await file.arrayBuffer(), { type: "array" });
      rows = X.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, raw: true, defval: "" });
    }
    let best = { i: 0, score: -1, cols: {} };
    rows.slice(0, 15).forEach((r, i) => {
      const cols = {}; let score = 0;
      r.forEach((c, j) => { const v = String(c).toLowerCase(); Object.keys(ZF_KEYS).forEach((k) => { if (cols[k] == null && ZF_KEYS[k].some((w) => v.includes(w))) { cols[k] = j; score++; } }); });
      if (score > best.score) best = { i: i, score: score, cols: cols };
    });
    S.zf = { file: file.name, rows: rows, hr: best.i, cols: best.cols, rep: null };
  }
  function zfRows() {
    const z = S.zf, c = z.cols, g = (r, k) => (c[k] == null || c[k] === "" ? "" : r[Number(c[k])]);
    return z.rows.slice(z.hr + 1).map((r) => ({ name: String(g(r, "name") || "").trim(), price: g(r, "price"), stock: c.stock == null || c.stock === "" ? null : g(r, "stock"), barcode: String(g(r, "barcode") || "").trim() }))
      .filter((r) => r.name);
  }
  function viewAdmZf() {
    const head = header(t("adm_zf")), z = S.zf;
    const intro = `<div class="hint" style="margin-bottom:10px">Kassa dasturidan (Zifra) mahsulotlar ro‘yxatini Excel yoki CSV qilib yuklab oling va shu yerga tanlang. Bor mahsulotlarning narxi va qoldig‘i yangilanadi (shtrix-kod yoki nom bo‘yicha). Yangilari qo‘shiladi, lekin rasm qo‘yilmaguncha mijozlarga ko‘rinmaydi. Aksiyadagi narxlarga tegilmaydi.</div>`;
    const pick = `<label class="add big-btn" style="display:flex;justify-content:center;cursor:pointer">📂 ${z ? "Boshqa fayl tanlash" : "Faylni tanlash (.xlsx, .xls, .csv)"}<input type="file" id="zf-file" accept=".xlsx,.xls,.csv,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/csv" hidden></label>`;
    if (!z) return head + `<div class="sec" style="padding-top:4px">${intro}${S.zfBusy ? `<div class="empty">⏳ ${t("loading")}</div>` : pick}</div>`;
    const hr = z.rows[z.hr] || [], L = { name: "Nomi *", price: "Narx *", stock: "Qoldiq", barcode: "Shtrix-kod" };
    const sel = (k) => `<div class="f"><label>${L[k]}</label><select data-zf-col="${k}"><option value="">— yo‘q —</option>${hr.map((h0, j) => `<option value="${j}" ${String(z.cols[k]) === String(j) ? "selected" : ""}>${esc(String(h0 || "Ustun " + (j + 1)).slice(0, 40))}</option>`).join("")}</select></div>`;
    const rows = zfRows(), r = z.rep;
    return head + `<div class="sec" style="padding-top:4px">${intro}
      <div class="infobox">📄 ${esc(z.file)} · ${rows.length} ta qator</div>
      ${sel("name")}${sel("price")}${sel("stock")}${sel("barcode")}
      <div class="lbl">Namuna</div>
      ${rows.slice(0, 4).map((x) => `<div class="ap-row"><div class="ap-mid"><b>${esc(x.name)}</b><small>${esc(String(x.price))} so‘m · qoldiq ${esc(String(x.stock == null ? "—" : x.stock))}${x.barcode ? " · " + esc(x.barcode) : ""}</small></div></div>`).join("")}
      ${r ? `<div class="report" style="margin-top:10px">
        ✅ Mos keldi: <b>${r.matched}</b> / ${r.total}<br>💰 Narx o‘zgaradi: <b>${r.priceN}</b>${r.price.length ? "<br>" + r.price.slice(0, 8).map((x) => `· ${esc(x.name)}: ${money(x.old)} → ${money(x.neu)}`).join("<br>") : ""}
        <br>📦 Qoldiq o‘zgaradi: <b>${r.stock}</b>${r.restockN ? ` (qaytib kelgan: ${r.restockN} — kutganlarga xabar boradi)` : ""}${r.soldout ? ` · tugaydi: ${r.soldout}` : ""}
        <br>🆕 Yangi mahsulot: <b>${r.freshN}</b>${r.fresh.length ? " — " + r.fresh.slice(0, 6).map(esc).join(", ") + (r.freshN > 6 ? "…" : "") : ""}
        ${r.sale.length ? `<br>🔥 Aksiyada (narxiga tegilmadi): ${r.sale.slice(0, 5).map((x) => esc(x.name)).join(", ")}` : ""}${r.dupe ? `<br>♻️ Takroriy qatorlar o‘tkazib yuborildi: ${r.dupe}` : ""}
        ${r.apply ? "<br><br><b>✅ Saqlandi.</b>" : ""}</div>` : ""}
      ${r && r.apply ? `<button class="add big-btn" data-go="admnp" style="margin-top:10px">📷 Rasmsiz mahsulotlarga rasm qo‘yish</button>` : `<div class="c-btns" style="margin-top:10px"><button class="c-btn" data-zf-check ${S.saving ? "disabled" : ""}>🔍 Tekshirish</button>
        ${r ? `<button class="c-btn" style="background:var(--y);border-color:var(--y)" data-zf-apply ${S.saving ? "disabled" : ""}>✅ Qo‘llash</button>` : ""}</div>`}
      <div style="margin-top:12px">${pick}</div></div>`;
  }
  function viewAdmNp() {
    const head = header(t("adm_np"), `<button class="link" data-xreload="np">${t("refresh")}</button>`);
    const w = xState("np", head); if (w) return w;
    const n = S.X.np;
    return head + `<div class="sec" style="padding-top:4px">
      <div class="hint" style="margin-bottom:10px">📷 ni bosing → mahsulotni suratga oling → tayyor. Gemini bo‘sh tavsif, bo‘lim va yoshni o‘zi to‘ldiradi. 🙈 belgili mahsulotlar rasm qo‘yilgach mijozlarga ko‘rinadi.</div>
      <div class="stats" style="grid-template-columns:1fr 1fr"><div><b>${n.total}</b><span>rasmsiz</span></div><div><b>${n.list.filter((x) => x.hidden).length}</b><span>yashirin</span></div></div>
      ${n.list.length ? n.list.map((x) => `<div class="ap-row"><div class="ap-pic">${x.hidden ? "🙈" : "🖼"}</div><div class="ap-mid"><b>${esc(x.name)}</b>
        <small>${x.price ? money(x.price) : "—"} · ${x.stock == null ? "qoldiq —" : x.stock + " ta"}${x.cat ? " · " + esc(x.cat) : ""}</small></div>
        <div class="ap-btns">${S.npBusy === x.id ? `<span class="c-btn">⏳</span>` : `<label class="c-btn" style="cursor:pointer">📷<input type="file" accept="image/*" capture="environment" data-np="${esc(x.id)}" hidden></label>`}</div></div>`).join("") : `<div class="empty"><div class="big">🎉</div>Hamma mahsulotda rasm bor</div>`}</div>`;
  }
  async function xAct(key, body, okMsg) {
    if (!["earn_reset", "bc_send", "bc_cancel"].includes(body.op)) {
      toast(okMsg || t("saved")); haptic("medium");
      if (key && S.X[key]) delete S.X[key]._dirty;
      bgSave(body, (r) => { if (r && r.ok && key && !(S.X[key] && S.X[key]._dirty)) { S.X[key] = r; render(); } });
      return;
    }
    if (S.saving) return;
    S.saving = true; render();
    try { const r = await api(Object.assign({ action: "admin" }, body)); if (r && r.ok && key) S.X[key] = r; toast(okMsg || t("saved")); haptic("medium"); }
    catch (e) { toast(e.message || "Error"); }
    S.saving = false; render();
  }
  function setPath(path, v) {
    const k = path.split("."); let o = k[0] === "bcf" ? S : S.X;
    if (k[0] !== "bcf" && S.X[k[0]]) S.X[k[0]]._dirty = true; const ks = k[0] === "bcf" ? k : k;
    for (let i = 0; i < ks.length - 1; i++) { if (o[ks[i]] == null) o[ks[i]] = /^\d+$/.test(ks[i + 1]) ? [] : {}; o = o[ks[i]]; }
    o[ks[ks.length - 1]] = v;
  }
  function adminProfile() {
    return `<div class="sec"><div class="sec-h"><h2>${t("adm")}</h2></div><div class="menu">
      <button class="mi" data-adm="orders"><span>${t("adm_orders")}</span><span class="mv">›</span></button>
      <button class="mi" data-ed-new=""><span>${t("adm_add")}</span><span class="mv">›</span></button>
      <button class="mi" data-ce-new=""><span>${t("adm_cat_add")}</span><span class="mv">›</span></button>
      <button class="mi" data-be-new><span>${t("adm_banner_add")}</span><span class="mv">›</span></button>
      <button class="mi" data-adm="settings"><span>${t("adm_settings")}</span><span class="mv">›</span></button>
      <a class="mi" href="https://docs.google.com/spreadsheets/d/1c9SINinp7dN0n76ZRHnm77qYLpjpapB45z99psoR4m8" data-ext><span>${t("adm_sheet")}</span><span class="mv">›</span></a>
    </div>
    ${S.banners.length ? `<div class="sec-h" style="margin-top:14px"><h2 style="font-size:16px">${t("adm_banners")}</h2></div>${S.banners.map((b) => `<div class="store bn-row"><span>${esc(b.title || "🖼")}</span>
      <span><button class="c-btn" data-be-edit="${b.k}">✏️</button> <button class="c-btn red" data-be-del="${b.k}">🗑</button></span></div>`).join("")}` : ""}
    <div class="muted" style="font-size:12px;margin-top:6px">${t("adm_hint")}</div></div>`;
  }
  function viewHelp() {
    const dl = tx(S.settings.delivery_note || "") || "—";
    return header("ℹ️ " + t("help")) + `<div class="sec" style="padding-top:6px"><div class="sec-h"><h2>${t("faq")}</h2></div>
      ${FAQ.map((f, i) => `<details class="faq" ${i ? "" : "open"}><summary>${esc(f[0][LI()])}</summary><p>${esc(f[1] ? f[1][LI()] : dl)}</p></details>`).join("")}
      <div class="c-btns" style="margin-top:14px"><a class="c-btn" href="https://t.me/${esc(BOT)}" data-tg>${t("write_admin")}</a></div></div>
      ${contactsHtml()}`;
  }

  // ---------- Admin: mahsulot formasi ----------
  function newEd(cat) { return { id: "", nomi: "", kategoriya: cat || (S.cats[0] && S.cats[0].name) || "", narx: "", eski_narx: "", aksiya: "", tavsif: "", video: "", bor: true, mashhur: false, yangi: true, yosh: [], images: [], uploads: [], soni: "", guruh: "", variant: "", ranglar: "", ai: true, toplam: [], tannarx: S.costs ? "" : undefined }; }
  function edFrom(p) { return { id: p.id, nomi: p.name, kategoriya: p.category, kategoriya2: (p.cats || [])[1] || "", narx: p.price || "", eski_narx: p.old_price || "", aksiya: p.sale_end ? new Date(p.sale_end + 5 * 3600e3).toISOString().slice(0, 16) : "", tavsif: p.description, video: p.video, bor: p.available, mashhur: p.popular, yangi: p.isNew, yosh: p.ages.slice(), images: p.images.slice(), uploads: [], soni: p.stock == null ? "" : p.stock, guruh: p.group, variant: p.variant, ranglar: (p.colors || []).map((c) => (c.on ? "" : "-") + c.n).join(", "), ai: !String(p.description || "").replace(/^\s*🎬[^\n]*\n*/, "").trim(), toplam: (p.bundle || []).map((x) => ({ id: x.id, q: x.q })), tannarx: S.costs ? (S.costs[p.id] || "") : undefined }; }
  function catOptions(sel, withTop, onlyTop) {
    const list = onlyTop ? tops() : S.cats;
    return (withTop ? `<option value="">${t("f_top")}</option>` : "") +
      list.map((c) => `<option value="${esc(c.name)}" ${norm(sel) === norm(c.name) ? "selected" : ""}>${c.parent ? "   › " : ""}${esc(c.name)}</option>`).join("");
  }
  function setEdHtml(e) {
    const items = (e.toplam || []).map((x, i) => ({ p: byId(x.id), q: x.q, i })).filter((x) => x.p);
    const sum = items.reduce((s2, x) => s2 + x.p.price * x.q, 0);
    const opts = S.products.filter((x) => x.id !== e.id && !(x.bundle && x.bundle.length) && !(e.toplam || []).some((y) => y.id === x.id))
      .sort((a, b) => a.name.localeCompare(b.name)).map((x) => `<option value="${esc(x.id)}">${esc(x.name.slice(0, 50))}${x.price ? " — " + money(x.price) : ""}</option>`).join("");
    return `<div class="f"><label>${t("f_set")}</label>${items.map((x) => `<div class="set-ed"><span>${esc(x.p.name)}<small>${money(x.p.price)}</small></span>
      <div class="step"><button data-b-q="${x.i}:-1">−</button><b>${x.q}</b><button data-b-q="${x.i}:1">+</button></div><button class="set-x" data-b-rm="${x.i}">✕</button></div>`).join("")}
      <select id="b-add"><option value="">${t("set_pick")}</option>${opts}</select>
      ${items.length ? `<div class="hint"><b>${esc(t("set_sum").replace("{a}", money(sum)))}</b>${Number(e.narx) > 0 && sum > Number(e.narx) ? " · −" + money(sum - Number(e.narx)) : ""}</div>` : ""}<div class="hint">${t("h_set")}</div></div>`;
  }
  function viewEdit() {
    const e = S.ed;
    const all = e.upFirst ? [...e.uploads.map((u, i) => ["up", u, i]), ...e.images.map((u, i) => ["img", u, i])] : [...e.images.map((u, i) => ["img", u, i]), ...e.uploads.map((u, i) => ["up", u, i])];
    const ph = all.map(([k, u, i], n) => `<div class="ph ${n ? "" : "main"}"><img src="${esc(k === "img" ? imgUrl(u, 300) : u)}" alt="">
      <button data-rm-${k}="${i}">✕</button>${n ? `<button class="mk" data-main="${k}:${i}">★</button>` : `<span class="mtag">${t("main_img")}</span>`}</div>`).join("");
    return header(e.id ? t("edit_product") : t("new_product")) + `<div class="form">
      <div class="f"><label>${t("f_photos")}</label><div class="phs">${ph}<label class="ph add-ph">＋<input type="file" accept="image/*" multiple id="files" hidden></label></div><div class="hint">${t("h_photos")}</div></div>
      <div class="f" id="e-nomi"><label>${t("f_name")}</label><input data-e="nomi" value="${esc(e.nomi)}"></div>
      <div class="f"><label>${t("f_cat")}</label><select data-e="kategoriya">${catOptions(e.kategoriya)}</select></div>
      <div class="f"><label>${t("f_cat2")}</label><select data-e="kategoriya2"><option value="">—</option>${catOptions(e.kategoriya2 || "")}</select></div>
      <div class="f"><label>${t("f_group")}</label><input data-e="guruh" list="grps" value="${esc(e.guruh || "")}" placeholder="Huggies Elite Soft"><datalist id="grps">${Array.from(new Set(S.products.map((x) => x.group).filter(Boolean))).map((g) => `<option value="${esc(g)}">`).join("")}</datalist><div class="hint">${t("h_group")}</div></div>
      <div class="f"><label>${t("f_variant")}</label><input data-e="variant" value="${esc(e.variant || "")}" placeholder="3 (6–10 kg)"><div class="hint">${t("h_variant")}</div></div>
      <div class="f"><label>${t("f_colors")}</label><input data-e="ranglar" value="${esc(e.ranglar || "")}" placeholder="Yashil, Kulrang, Sariq"><div class="v-chips" style="margin-top:6px">${parseCols(e.ranglar).map((c, i) => `<button class="v-chip ${c.on ? "" : "off"}" data-ecol="${i}"><b><i class="v-dot" style="background:${colorOf(c.n) || "#ccc"}"></i>${esc(c.n)}</b><small>${c.on ? "✅ bor" : t("pk_out")}</small></button>`).join("")}</div><div class="hint">${t("h_colors")}</div></div>
      <div class="f"><label>${t("f_price")}</label><input data-e="narx" value="${esc(e.narx)}" inputmode="numeric" placeholder="250000"><div class="hint">${t("h_price")}</div></div>
      <div class="f"><label>${t("f_stock")}</label><input data-e="soni" value="${esc(e.soni == null ? "" : e.soni)}" inputmode="numeric" placeholder="—"><div class="hint">${t("h_stock")}</div></div>
      ${isAdmin() && e.tannarx !== undefined ? `<div class="f"><label>${t("f_cost")}</label><input data-e="tannarx" value="${esc(e.tannarx)}" inputmode="numeric" placeholder="—"><div class="hint">${Number(e.tannarx) > 0 && Number(e.narx) > 0 ? "<b>" + esc(t("cost_m").replace("{p}", money(Number(e.narx) - Number(e.tannarx))).replace("{m}", Math.round((Number(e.narx) - Number(e.tannarx)) / Number(e.narx) * 100))) + "</b> · " : ""}${t("h_cost")}</div></div>` : ""}
      ${setEdHtml(e)}
      <div class="f"><label>${t("f_old")}</label><input data-e="eski_narx" value="${esc(e.eski_narx)}" inputmode="numeric"><div class="hint">${t("h_old")}</div></div>
      <div class="f"><label>${t("f_saleend")}</label><input type="datetime-local" data-e="aksiya" value="${esc(e.aksiya || "")}"><div class="hint">${t("h_sale")}</div></div>
      <div class="f"><label>${t("f_desc")}</label><textarea data-e="tavsif" rows="${e.tavsif && e.tavsif.length > 200 ? 9 : 4}">${esc(e.tavsif)}</textarea><div class="hint">${t("h_desc")}</div>
        <button class="add ai-btn" data-ai-now ${S.aiBusy || S.saving ? "disabled" : ""}>${S.aiBusy ? t("ai_busy") : t("ai_btn")}</button></div>
      <label class="sw"><input type="checkbox" data-e="ai" ${e.ai ? "checked" : ""}> ${t("f_ai")}</label><div class="hint" style="margin:-4px 0 12px">${t("h_ai")}</div>
      <div class="f"><label>${t("f_video")}</label><input data-e="video" value="${esc(e.video)}" placeholder="https://www.instagram.com/reel/..."><div class="hint">${t("h_video")}</div></div>
      <label class="sw"><input type="checkbox" data-e="bor" ${e.bor ? "checked" : ""}> ${t("f_avail")}</label>
      <label class="sw"><input type="checkbox" data-e="mashhur" ${e.mashhur ? "checked" : ""}> ${t("f_popular")}</label>
      <label class="sw"><input type="checkbox" data-e="yangi" ${e.yangi ? "checked" : ""}> ${t("f_new")}</label>
      <div class="f"><label>${t("f_ages")}</label><div class="ages">${AGES.map((a) => `<button class="age-b ${e.yosh.includes(a) ? "on" : ""}" data-age-tog="${esc(a)}">${esc(ageL(a))}</button>`).join("")}</div></div>
      <button class="add big-btn" data-ed-save ${S.saving || S.aiBusy ? "disabled" : ""}>${t("save")}</button>
      ${e.id ? `<button class="add del-btn" data-del="${esc(e.id)}">${t("adm_del")}</button>` : ""}
    </div>`;
  }
  function viewCatEdit() {
    const c = S.ce;
    return header(t("cat_form")) + `<div class="form">
      <div class="f" id="c-nomi"><label>${t("f_name")}</label><input data-c="nomi" value="${esc(c.nomi)}"></div>
      <div class="f"><label>${t("f_icon")}</label><input data-c="belgi" value="${esc(c.belgi)}" placeholder="🧸" maxlength="8"></div>
      <div class="f"><label>${t("f_parent")}</label><select data-c="ota">${catOptions(c.ota, true, true)}</select></div>
      <button class="add big-btn" data-ce-save ${S.saving ? "disabled" : ""}>${t("save")}</button>
      ${c.old ? `<button class="add del-btn" data-ce-del="${esc(c.old)}">${t("adm_del")}</button>` : ""}
    </div>`;
  }
  function viewBannerEdit() {
    const b = S.be;
    const img = b.upload || imgUrl(b.rasm, 600);
    return header(t("banner_form")) + `<div class="form">
      <div class="f"><label>${t("f_image")}</label><div class="phs">${img ? `<div class="ph wide"><img src="${esc(img)}" alt=""></div>` : ""}<label class="ph add-ph">📷<input type="file" accept="image/*" id="bfile" hidden></label></div><div class="hint">${t("h_banner")}</div></div>
      <div class="f"><label>${t("f_title")}</label><input data-b="sarlavha" value="${esc(b.sarlavha)}"></div>
      <div class="f"><label>${t("f_text")}</label><input data-b="matn" value="${esc(b.matn)}"></div>
      <div class="f"><label>${t("f_link")}</label><input data-b="havola" value="${esc(b.havola)}" placeholder="https://instagram.com/pandakids.n1"></div>
      <div class="f"><label>${t("f_cat")}</label><select data-b="kategoriya"><option value="">—</option>${catOptions(b.kategoriya)}</select></div>
      <button class="add big-btn" data-be-save ${S.saving ? "disabled" : ""}>${t("save")}</button>
    </div>`;
  }
  function resizeImage(file, max) {
    return new Promise((ok, bad) => {
      const fr = new FileReader();
      fr.onerror = bad;
      fr.onload = () => {
        const im = new Image();
        im.onerror = bad;
        im.onload = () => {
          const k = Math.min(1, max / Math.max(im.width, im.height));
          const c = document.createElement("canvas");
          c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
          const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height);
          ok(c.toDataURL("image/jpeg", 0.82));
        };
        im.src = fr.result;
      };
      fr.readAsDataURL(file);
    });
  }
  // local berilsa: o'zgarish ekranda darrov, server fonda saqlaydi (xato bo'lsa — xabar va katalog qaytadan)
  async function adminCall(body, okMsg, after, local, done) {
    if (local) {
      try { local(); } catch (e) { console.warn(e); }
      toast(okMsg || t("saved")); haptic("medium");
      if (after) after({});
      bgSave(body, done);
      return;
    }
    if (S.saving) return;
    S.saving = true; render();
    try {
      const res = await api(Object.assign({ action: "admin" }, body));
      toast(okMsg || t("saved")); haptic("medium");
      S.saving = false;
      // Bu amallardan keyingi ekran yangi katalogga tayanadi — kutamiz; qolganlari darrov
      if (["dup", "cat_save", "cat_delete", "banner_save", "banner_delete", "bts_save"].includes(body.op)) await fetchCatalog(true); else refreshSoon();
      if (after) after(res); else render();
    } catch (e) { S.saving = false; render(); toast(e.message || "Error"); }
  }
  function bgSave(body, onOk, onErr) {
    const small = JSON.stringify(body).length < 60000;
    BG.n++;
    return api(Object.assign({ action: "admin" }, body), small)
      .then((r) => { if (onOk) onOk(r); refreshSoon(); return r; })
      .catch((e) => { toast(t("bg_fail") + ": " + (e.message || "Error")); try { IN_TG && tg.HapticFeedback.notificationOccurred("error"); } catch (er) {} if (onErr) onErr(e); fetchCatalog(true); })
      .finally(() => { BG.n--; });
  }
  const BG = { n: 0 };
  function refreshSoon() { clearTimeout(refreshSoon._t); refreshSoon._t = setTimeout(() => { if (!BG.n) fetchCatalog(true); else refreshSoon(); }, 800); }

  // ---------- Mavzu: Kun / Tun ----------
  // Toshkent vaqti bilan 06:00–18:00 kunduzgi, qolgan payt tungi. Qo'lda almashtirilsa — keyingi 06:00/18:00 gacha amal qiladi.
  const TH_H = 36e5;
  const thSlot = () => Math.floor((Date.now() - TH_H) / (12 * TH_H)); // UTC+5: chegaralar 01:00 va 13:00 UTC = 06:00 va 18:00
  const themeAuto = () => (thSlot() % 2 === 0 ? "day" : "night");
  function themeNow() { return S.theme && S.theme.s === thSlot() ? S.theme.th : themeAuto(); }
  function themeTick() { const th = themeNow(); if (themeTick._l && themeTick._l !== th) { applyTheme(); if (["home", "profile"].includes(S.view) && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || "")) render(); } themeTick._l = th; }
  setInterval(themeTick, 30000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) themeTick(); });
  function applyTheme() {
    const th = themeTick._l = themeNow();
    root.classList.toggle("dark", th === "night");
    if (IN_TG) { try { tg.setHeaderColor(th === "night" ? "#1A1A1A" : "#FCBA12"); tg.setBackgroundColor(th === "night" ? "#121212" : "#F6F6F4"); } catch (e) {} }
  }

  // ---------- Chizish ----------
  const VIEWS = { notes: viewNotes, plist: viewPlist, gift: viewGift, admgrp: viewAdmGrp, admtanlov: viewAdmTanlov, admpack: viewAdmPack, admscan: viewAdmScan, admprofit: viewAdmProfit, admqr: viewAdmQr, admzf: viewAdmZf, admnp: viewAdmNp, admbday: viewAdmBday, admearn: viewAdmEarn, admcontest: viewAdmContest, admbc: viewAdmBc, admusers: viewAdmUsers, admbackup: viewAdmBackup, admclients: viewAdmClients, admtpl: viewAdmTpl, ref: viewRef, admpromos: viewAdmPromos, promoedit: viewPromoEdit, admreport: viewAdmReport, admsearch: viewAdmSearch, admpeople: viewAdmPeople, admbts: viewAdmBts, admref: viewAdmRef, admin: viewAdmin, admprods: viewAdmProds, admcats: viewAdmCats, admbanners: viewAdmBanners, admguide: viewAdmGuide, age: viewAge, favs: viewFavs, admorders: viewAdmOrders, admsettings: viewAdmSettings, home: viewHome, cats: viewCats, cat: viewCat, cart: viewCart, checkout: viewCheckout, orders: viewOrders, profile: viewProfile, help: viewHelp, edit: viewEdit, catedit: viewCatEdit, banner: viewBannerEdit, done: viewDone };
  function render() {
    const v = S.view;
    root.lang = S.lang;
    const keep = [...document.querySelectorAll(".row, .cats, .banners")].map((el) => el.scrollLeft);
    const y = window.scrollY;
    app.innerHTML = (VIEWS[v] || viewHome)();
    const showNav = !["checkout", "edit", "catedit", "banner", "admsettings", "admgrp", "admtanlov", "promoedit"].includes(v);
    $("#nav").innerHTML = showNav ? navHtml() : "";
    $("#nav").classList.toggle("hidden", !showNav);
    document.body.classList.toggle("has-nav", showNav);
    document.querySelectorAll(".row, .cats, .banners").forEach((el, i) => {
      if (!keep[i]) return;
      if (el.classList.contains("banners") && el.children[0]) { // aylanish o'rtasida qayta chizilsa — butun bannerga to'g'rilash
        const w = el.children[0].offsetWidth + 12, n = Math.round(keep[i] / w);
        if (el.classList.contains("loop")) { el.dataset.i = "1"; el.style.scrollSnapType = "none"; requestAnimationFrame(() => { el.style.scrollSnapType = ""; }); }
        el.scrollLeft = n * w;
        el.parentElement.querySelectorAll(".dots i").forEach((d, j) => d.classList.toggle("on", j === n));
      } else el.scrollLeft = keep[i];
    });
    const nb = $(".banners.loop:not([data-i])"); if (nb && nb.children[0] && nb.children[0].offsetWidth) { nb.dataset.i = "1"; bJump(nb, 1); } // banner darrov joyida chiqsin, keyin sakramasin
    app.classList.toggle("fx-still", S.view === render._last); // o'sha sahifa qayta chizilsa — animatsiya takrorlanmaydi
    if (S.view === render._last) { app.classList.remove("fx-enter"); window.scrollTo(0, y); }
    else if (window.FX && !FX.off) { app.classList.remove("fx-enter"); void app.offsetWidth; app.classList.add("fx-enter"); clearTimeout(render._fx); render._fx = setTimeout(() => app.classList.remove("fx-enter"), 900); }
    render._last = S.view;
    if (window.FX) {
      if (v === "done" && S.orderNo && FX._conf !== S.orderNo) { FX._conf = S.orderNo; setTimeout(FX.confetti, 150); }
      FX.season(!!(S.settings.plus || {}).season && load("pk_fx_snow", "1") === "1");
    }
    if (v === "home") {
      const q = $("#q");
      if (q && render._focus) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); render._focus = false; }
      watchFeed();
    }
    updateButtons();
  }

  // ---------- Asosiy tugma ----------
  function mainSpec() {
    const n = count();
    if (S.sheetId) {
      const p = byId(S.sheetId);
      if (p && p.available && p.price > 0) {
        if (S.cart[ck(p)]) return { text: `✓ ${t("cart")} · ${n} ${t("pcs")} · ${money(total())}`, go: () => go("cart") };
        return { text: `${t("add_cart").replace(/^\S+\s/, "🛒 ")} · ${money(p.price)}`, go: () => {
          if (needColor(p)) { toast(t("pk_pick")); const c = document.getElementById("pk-cols"); if (c) { c.classList.add("need"); c.scrollIntoView({ block: "center", behavior: "smooth" }); } return; }
          if (window.FX) FX.fly($("#sheet").querySelector(".pic img, .gal img, .pic")); setQty(ck(p), 1); haptic("medium"); } };
      }
    }
    if (["home", "cats", "cat", "age", "favs"].includes(S.view)) return n ? { text: `${t("cart")} · ${n} ${t("pcs")} · ${money(total())}`, go: () => go("cart") } : null;
    if (S.view === "cart") return n ? { text: t("to_checkout"), go: () => go("checkout") } : null;
    if (S.view === "checkout") return { text: S.sending ? t("sending") : `${S.form.delivery === "olib" && S.form.payment === "karta" && bandUse() ? t("pk_band_btn") : t("order_btn")} · ${money(payable())}`, go: submit, busy: S.sending };
    return null;
  }
  function updateButtons() {
    const s = mainSpec();
    if (IN_TG) {
      const mb = tg.MainButton;
      if (!s) mb.hide();
      else {
        mb.setParams({ text: s.text, color: "#FCBA12", text_color: "#111111", is_active: !s.busy, is_visible: true });
        s.busy ? mb.showProgress(false) : mb.hideProgress();
      }
      S.view === "home" && !S.sheetId ? tg.BackButton.hide() : tg.BackButton.show();
      return;
    }
    const bar = $("#fbar"), b = $("#fbtn");
    if (!s) { bar.classList.add("hidden"); return; }
    bar.classList.remove("hidden"); b.textContent = s.text; b.disabled = !!s.busy;
  }
  function onMain() { const s = mainSpec(); if (s && !s.busy) s.go(); }
  function goBack() {
    if (S.sheetId) return closeSheet();
    if (S.view === "home" && S.isr) { S.isr = null; return render(); }
    if (S.view === "home" && S.q) { S.q = ""; return render(); }
    const prev = S.hist.pop();
    S.view = prev || "home"; render(); window.scrollTo(0, 0);
  }
  function go(v, noHist) {
    if (v === "home") S.hist = [];
    else if (!noHist && S.view !== v && S.view !== "done") S.hist.push(S.view);
    if (S.hist.length > 20) S.hist.shift();
    if (v === "notes") S.nSeen = (S.me && S.me.nread) || 0;
    S.view = v; closeSheet(); safeRender(); window.scrollTo(0, 0);
    if (v === "orders" || v === "profile") loadMe(v === "orders");
    if (v === "notes") { notesSeen(); loadMe(true); }
    if ((v === "admorders" || v === "admpack") && !(S.ao && S.ao.list)) loadAdm("orders");
    if (v === "admpack") S.pack = null;
    if (v === "admprofit") loadX("profit", "profit", false, { days: S.pfd || 30 });
    if (v === "admusers") loadX("staff", "staff_get", true);
    if (v === "edit" && isAdmin() && !S.costs) loadCosts();
    if (v === "ref") loadMe(true);
    if (v === "checkout" && S.promo.ok && S.promo.sub !== total()) { S.promo.input = S.promo.code; S.promo.ok = false; applyPromo(); }
    const XL = { admpromos: ["promos", "promo_list"], admbts: ["bts", "bts_get"], admref: ["ref", "ref_stats"], admclients: ["clients", "clients"], admtpl: ["tpl", "tpl_get"], admusers: ["admins", "admins_get"], admbackup: ["bk", "backup_info"] };
    if (XL[v]) loadX(XL[v][0], XL[v][1]);
    if (v === "admreport") loadX("report", "report", false, { period: S.rp });
    if (v === "admpeople") loadX("people", "users_list");
    if (v === "admsearch") loadX("search", "search_report", false, { days: S.sd || 7 });
    if (v === "admprods") loadX("waits", "waits", true);
    const XL2 = { admnp: ["np", "nophoto"], admbday: ["bday", "bday_get"], admearn: ["earn", "earn"], admcontest: ["contest", "contest_get"], admbc: ["bc", "bc_info"] };
    if (XL2[v]) loadX(XL2[v][0], XL2[v][1]);
  }
  function openCat(name) {
    const c = catOf(name); bumpCat(name);
    S.brand = "";
    if (c && c.parent) { S.cat = c.parent; S.sub = c.name; } else { S.cat = name; S.sub = ""; }
    go("cat");
  }
  function saveForm() { save("pk_form", { name: S.form.name, phone: S.form.phone, delivery: S.form.delivery, address: S.form.address, payment: S.form.payment, region: S.form.region || "", store: S.form.store || "" }); }

  // ---------- Mahsulot oynasi ----------
  function reviewsHtml(p) {
    const rv = S.reviews[p.id] || { n: 0, list: [] };
    const r = S.rv;
    return `<div class="rv-box"><div class="sec-h"><h2 style="font-size:18px">${t("reviews")}</h2>${rv.n ? `<span>${rv.avg.toFixed(1)} ★ · ${rv.n}</span>` : ""}</div>
      ${rv.n ? rv.list.map((x) => `<div class="rv"><div class="rv-top"><b>${esc(x.n)}</b>${stars(x.r)}<span class="muted">${esc(x.d)}</span></div>${x.t ? `<div>${esc(x.t)}</div>` : ""}${x.img ? `<img class="rv-img" src="${esc(x.img)}" alt="" loading="lazy" data-rv-zoom="${esc(x.img)}">` : ""}
        ${isAdmin() ? `<button class="link" data-rv-hide="${x.k}">${t("hide")}</button>` : ""}</div>`).join("") : `<div class="muted">${t("no_reviews")}</div>`}
      <div class="rv-form"><div class="lbl">${t("your_review")}</div>${rvBonusLine()}<div class="hint">${t("rv_chan")}</div>
        <div class="pick">${[1, 2, 3, 4, 5].map((i) => `<button data-star="${i}" class="${r.stars >= i ? "on" : ""}">★</button>`).join("")}</div>
        <textarea id="rv-text" rows="3" maxlength="500" placeholder="${esc(t("review_ph"))}">${esc(r.text)}</textarea>
        ${r.img ? `<div class="rv-pv"><img src="${r.img}" alt=""><button class="link" data-rv-img-x>${t("rv_photo_x")}</button></div>` : `<label class="c-btn rv-ph">${t("rv_photo")}<input type="file" id="rv-file" accept="image/*" hidden></label>`}
        <button class="add" data-rv-send ${r.busy ? "disabled" : ""}>${r.busy ? t("sending") : t("send")}</button></div></div>`;
  }
  function alsoHtml(p) {
    const list = uniq((S.also[p.id] || []).map(byId).filter((x) => x && x.available && x.price > 0 && x.id !== p.id && (!p.group || x.group !== p.group)).concat(complFor(p))).slice(0, 8);
    if (!list.length) return "";
    return `<div class="sim"><div class="sec-h"><h2 style="font-size:18px">${t("also_h")}</h2></div><div class="row">${list.map(card).join("")}</div></div>`;
  }
  function rvBonusLine() {
    const b = S.settings.plus && S.settings.plus.rev;
    return b && b.bonus ? `<div class="hint rv-b">${esc(t(b.photo ? "rv_bonus" : "rv_bonus2").replace("{b}", money(b.bonus)))}</div>` : "";
  }
  function similarHtml(p) {
    const c = catOf(p.category);
    const top = c && c.parent ? c.parent : p.category;
    let list = S.products.filter((x) => x.id !== p.id && x.available && inCat(x, top));
    if (list.length < 4) list = list.concat(S.products.filter((x) => x.id !== p.id && x.available && !list.includes(x) && (x.popular || x.isNew)));
    const al = new Set(S.also[p.id] || []);
    list = uniq(list.filter((x) => (!p.group || x.group !== p.group) && !al.has(x.id))).slice(0, 8);
    if (!list.length) return "";
    return `<div class="sim"><div class="sec-h"><h2 style="font-size:18px">${t("similar")}</h2></div><div class="row">${list.map(card).join("")}</div></div>`;
  }
  function setItems(p) { return (p.bundle || []).map((x) => ({ p: byId(x.id), q: x.q })).filter((x) => x.p); }
  function setSum(p) { return setItems(p).reduce((s2, x) => s2 + x.p.price * x.q, 0); }
  function bundleHtml(p) {
    const it = setItems(p); if (!it.length) return "";
    const sum = setSum(p), sv = sum - p.price;
    return `<div class="set-box"><div class="lbl">${t("set_in")}</div>${it.map((x) => `<div class="set-li" data-open="${esc(x.p.id)}"><img src="${esc(x.p.image || "")}" alt="" loading="lazy" onerror="this.style.visibility='hidden'"><span>${esc(tx(x.p.name))}${x.q > 1 ? ` <b>× ${x.q}</b>` : ""}</span><small>${money(x.p.price * x.q)}</small></div>`).join("")}
      ${sv > 0 ? `<div class="set-save">${esc(t("set_save").replace("{a}", money(sum)).replace("{s}", money(sv)))}</div>` : ""}</div>`;
  }
  function variantsHtml(p) {
    const g = grpOf(p); if (g.length < 2) return "";
    const lab = (x) => x.variant || x.name;
    const hasKg = g.some((x) => kgRange(lab(x)));
    const kg = Number(String(S.kg || "").replace(",", "."));
    const fit = (x) => { const r = kgRange(lab(x)); return kg > 0 && r && kg >= r[0] && kg <= r[1]; };
    const col = isColorGrp(g);
    return `<div class="vars"><div class="lbl">${t(col ? "pk_color" : szKey(g))}</div><div class="v-chips">${g.map((x) => `<button class="v-chip ${x.id === p.id ? "on" : ""} ${fit(x) ? "fit" : ""} ${x.available ? "" : "off"}" data-var="${esc(x.id)}"><b>${col ? `<i class="v-dot" style="background:${colorOf(x.variant)}"></i>` : ""}${esc(tx(lab(x)))}</b><small>${x.available ? (x.price > 0 ? money(x.price) : "—") : t(col ? "pk_out" : "soon")}</small></button>`).join("")}</div>
      ${hasKg ? `<div class="kg-row"><span>⚖️ ${t("pk_kg")}</span><input id="kg" inputmode="decimal" value="${esc(S.kg || "")}" placeholder="8"></div>${kg > 0 ? `<div class="hint">${g.some(fit) ? t("pk_kg_fit") : t("pk_kg_none")}</div>` : ""}` : ""}</div>`;
  }
  function viewPing(id) {
    if (!IN_TG || isTeam()) return;
    (viewPing.q = viewPing.q || []).push(id); clearTimeout(viewPing.t);
    viewPing.t = setTimeout(() => { const ids = viewPing.q.splice(0); api({ action: "view", ids: ids }).catch(() => {}); }, 8000);
  }
  function openSheet(id, keepScroll) {
    const p = byId(id); if (!p) return;
    if (S.sheetId !== id) { S.rv = { stars: 0, text: "", busy: false }; S.recent = [id].concat(S.recent.filter((x) => x !== id)).slice(0, 12); save("pk_recent", S.recent); viewPing(id); bump(p, 1); }
    S.sheetId = id;
    const el = $("#sheet");
    const inner = el.querySelector(".sheet-in");
    const sy = keepScroll && inner ? inner.scrollTop : 0;
    const desc = tx(p.description) || tx(p.category);
    const bodyH = `
      <h3>${esc(tx(p.name))}</h3>${rateLine(p, true)}${priceHtml(p)}${variantsHtml(p)}${colorsHtml(p)}${bundleHtml(p)}${p.available ? `<div class="stock-l">${t("pk_avail")}</div>` : ""}<div class="desc">${esc(desc)}</div>
      ${p.video ? `<a class="vbtn" href="${esc(p.video)}" data-ext><span class="vplay">▶</span><span><b>${t("video_btn")}</b><small>${t("video_sub")}</small></span></a>` : ""}
      ${buyBlock(p, true)}
      <div class="c-btns sh-btns"><button class="c-btn" data-share="${esc(p.id)}">${t("share")}</button><button class="c-btn" data-ask="${esc(p.id)}">${t("ask")}</button></div>
      ${S.ask && S.ask.id === p.id ? `<div class="ask-box"><textarea id="ask-text" rows="3" maxlength="500" placeholder="${esc(t("ask_ph"))}">${esc(S.ask.text)}</textarea>
        <div class="c-btns"><button class="add" data-ask-send ${S.ask.busy ? "disabled" : ""}>${S.ask.busy ? t("sending") : t("send")}</button><button class="c-btn" data-ask-x>${t("cancel")}</button></div></div>` : ""}
      ${isAdmin() ? `<div class="adm-bar" style="margin:14px 0 0"><b>${t("adm")}</b><div class="c-btns">
        <button class="c-btn" data-ed="${esc(p.id)}">${t("adm_edit")}</button>
        <button class="c-btn" data-dup="${esc(p.id)}">${t("adm_dup")}</button>
        <button class="c-btn" data-tog="bor" data-id="${esc(p.id)}" data-val="${p.available ? "" : "1"}">${p.available ? t("adm_sold") : t("adm_back")}</button>
        <button class="c-btn" data-tog="mashhur" data-id="${esc(p.id)}" data-val="${p.popular ? "" : "1"}">${p.popular ? t("adm_unpop") : t("adm_pop")}</button>
        <button class="c-btn red" data-del="${esc(p.id)}">${t("adm_del")}</button></div></div>` : ""}
      ${alsoHtml(p)}
      ${similarHtml(p)}
      ${reviewsHtml(p)}`;
    // Bir guruh ichida o'tish (rasm surilsa / o'lcham bosilsa): galereya joyida qoladi, faqat pastki qism yangilanadi — miltillamaydi
    const oldG = keepScroll && inner && !el.classList.contains("hidden") ? inner.querySelector(".gal[data-grp]") : null;
    const soft = !!(oldG && [...oldG.children].some((x) => x.dataset.pid === p.id));
    if (soft) {
      inner.querySelector(".sheet-in > .body").innerHTML = bodyH;
      const hz = inner.querySelector(".sheet-in > .pic .heart"); if (hz) hz.outerHTML = heart(p);
      const cur = oldG.children[Math.round(oldG.scrollLeft / (oldG.clientWidth || 1))];
      if (!cur || cur.dataset.pid !== p.id) { const k = [...oldG.children].findIndex((x) => x.dataset.pid === p.id); oldG.scrollTo({ left: k * oldG.clientWidth, behavior: "smooth" }); }
    } else el.innerHTML = `<div class="sheet-in" style="position:relative"><button class="x" data-close>✕</button>${gallery(p)}<div class="body">${bodyH}</div></div>`;
    const wasHidden = el.classList.contains("hidden");
    el.classList.remove("hidden");
    if (sy && !soft) el.querySelector(".sheet-in").scrollTop = sy;
    const gg = soft ? null : el.querySelector(".gal[data-grp]");
    if (gg) { const k = [...gg.children].findIndex((x) => x.dataset.pid === p.id); if (k > 0) { gg.style.scrollBehavior = "auto"; gg.scrollLeft = k * gg.clientWidth; gg.style.scrollBehavior = ""; } }
    if (window.FX) {
      if (wasHidden && !keepScroll) FX.openSheet(el);
      // 15) narx o'zgarsa — raqam aylanib yangilanadi
      if (keepScroll && S._shp && S._shp !== p.price) FX.countUp(el.querySelector(".body .price"), S._shp, p.price);
    }
    S._shp = p.price;
    updateButtons();
    if (IN_TG) tg.BackButton.show();
  }
  function closeSheet() { const was = !!S.sheetId; S.sheetId = null; S._shp = 0; $("#sheet").classList.add("hidden"); if (was) updateButtons(); if (IN_TG && S.view === "home") tg.BackButton.hide(); }
  async function sendReview() {
    const p = byId(S.sheetId); if (!p) return;
    if (!IN_TG) return toast(t("review_tg"));
    if (!S.rv.stars) return toast(t("pick_stars"));
    const sent = { stars: S.rv.stars, text: S.rv.text.trim(), img: S.rv.img || "" };
    const u = tg.initDataUnsafe && tg.initDataUnsafe.user || {};
    const rv = S.reviews[p.id] || { avg: 0, n: 0, list: [] }, mine = { n: u.first_name || "Siz", r: sent.stars, t: sent.text, d: "", img: sent.img };
    rv.list.unshift(mine); rv.n = rv.list.length; rv.avg = rv.list.reduce((s, x) => s + x.r, 0) / rv.n; S.reviews[p.id] = rv;
    S.rv = { stars: 0, text: "", busy: false };
    toast(t("review_ok")); haptic("medium"); openSheet(p.id, true);
    try {
      const res = await api({ action: "review", id: p.id, rating: sent.stars, text: sent.text, image: sent.img }, sent.img.length < 60000);
      if (res.img) mine.img = res.img;
      if (res.bonus) toast(t("rv_bonus_ok"));
      setTimeout(() => fetchCatalog(true), 1500);
    } catch (e) {
      rv.list = rv.list.filter((x) => x !== mine); rv.n = rv.list.length; rv.avg = rv.n ? rv.list.reduce((s, x) => s + x.r, 0) / rv.n : 0;
      S.rv = { stars: sent.stars, text: sent.text, img: sent.img, busy: false }; if (S.sheetId === p.id) openSheet(p.id, true); toast(e.message || t("send_fail"));
    }
  }

  // ---------- Buyurtma ----------
  function validate() {
    const f = S.form; let ok = true;
    const mark = (id, bad) => { const el = $("#" + id); if (el) el.classList.toggle("err", bad); if (bad) ok = false; };
    mark("f-name", f.name.trim().length < 2);
    mark("f-phone", f.phone.replace(/\D/g, "").length < 9);
    if (f.delivery === "yetkazish") { mark("f-address", f.address.trim().length < 5); if (hasBts()) mark("f-region", !f.region); }
    else if (shops().length > 1) mark("f-store", !curShop());
    return ok;
  }
  async function submit() {
    if (!validate()) { const ns = document.querySelector("#f-store.err"); toast(t(ns ? "pick_store_err" : "fill_red")); if (ns) ns.scrollIntoView({ block: "center", behavior: "smooth" }); try { IN_TG && tg.HapticFeedback.notificationOccurred("error"); } catch (e) {} return; }
    saveForm();
    const nc = Object.keys(S.cart).find((id) => !kCol(id) && byId(id) && needColor(byId(id)));
    if (nc) { toast(t("pk_pick")); openSheet(nc); return; }
    const payload = {
      action: "order", items: Object.entries(S.cart).map(([id, qty]) => ({ id: kId(id), qty, color: kCol(id) || pickedColor(byId(id)) })),
      name: S.form.name.trim(), phone: S.form.phone.trim(), delivery: S.form.delivery,
      address: S.form.delivery === "yetkazish" ? S.form.address.trim() : "", comment: S.form.comment.trim(), payment: S.form.delivery === "yetkazish" ? "karta" : S.form.payment,
      region: S.form.delivery === "yetkazish" ? S.form.region || "" : "", store: S.form.delivery === "olib" ? curShop() : "", promo: S.promo.ok && S.promo.sub === total() ? S.promo.code : "", useBall: !!ballD(),
      wrap: wrapOn(), wrapNote: wrapOn() ? String(S.form.wrapNote || "").trim() : "",
    };
    // Darrov «Rahmat» ekrani; so'rov fonda (keepalive — ilova yopilsa ham yetib boradi). Xato bo'lsa savat qaytadi.
    const back = { cart: Object.assign({}, S.cart), comment: S.form.comment, promo: Object.assign({}, S.promo), ball: S.useBall, wrap: S.form.wrap, wrapNote: S.form.wrapNote };
    S.sending = true; S.orderNo = ""; S.lastBand = null; S.orderPending = true;
    S.pendBand = payload.delivery === "olib" && payload.payment === "karta" && bandUse() ? { total: payable(), min: (S.settings.band || {}).min || 120 } : null;
    Object.keys(back.cart).forEach((k) => bump(byId(k), 5));
    S.cart = {}; save("pk_cart", {}); S.form.comment = ""; S.promo = { code: "", input: "" }; S.useBall = false; S.form.wrap = false; S.form.wrapNote = "";
    try { IN_TG && tg.HapticFeedback.notificationOccurred("success"); } catch (e) {}
    S.hist = []; go("done", true);
    try {
      let res;
      if (DEMO) { await new Promise((r) => setTimeout(r, 700)); res = { ok: true, order: "DEMO" }; }
      else res = await api(payload, true);
      S.orderNo = res.order; S.lastBand = res.band ? { no: res.order, min: res.pay_min, card: res.card || "", total: res.total } : null;
      S.sending = false; S.orderPending = false;
      if (S.me) { S.me.orders = [{ no: String(res.order), status: "Yangi", date: new Date().toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }).replace(",", ""), delivery: payload.delivery === "olib" ? "Olib ketish" : "BTS", store: payload.store, items: Object.keys(back.cart).map((id) => { const q = byId(id); return (q ? q.name : id) + " × " + back.cart[id]; }).join("\n"), total: res.total || 0 }].concat(S.me.orders || []); }
      S.meFresh = false; setTimeout(() => loadMe(true), 1500);
      if (S.view === "done") render();
    } catch (e) {
      S.sending = false; S.orderPending = false;
      S.cart = back.cart; save("pk_cart", S.cart); S.form.comment = back.comment; S.promo = back.promo; S.useBall = back.ball; S.form.wrap = back.wrap; S.form.wrapNote = back.wrapNote;
      try { IN_TG && tg.HapticFeedback.notificationOccurred("error"); } catch (er) {}
      S.hist = ["cart"]; go("checkout", true);
      toast(e.message && e.message.length < 120 ? e.message : t("send_fail"));
    }
  }

  // ---------- Hodisalar ----------
  function openLink(url) {
    if (IN_TG) { /^https:\/\/t\.me\//.test(url) && tg.openTelegramLink ? tg.openTelegramLink(url) : tg.openLink(url); }
    else window.open(url, "_blank");
  }
  function setLang(l) { S.lang = l; save("pk_lang", l); if (l !== "uz" && !DEMO && !Object.keys(S.tr[l] || {}).length) fetchCatalog(); haptic(); render(); if (S.sheetId) openSheet(S.sheetId, true); toast(t("lang_changed")); }
  function setTheme(th) { S.theme = th === themeAuto() ? null : { th: th, s: thSlot() }; save("pk_theme2", S.theme); haptic(); applyTheme(); render(); }

  document.addEventListener("change", (e) => { const x = e.target; if (S.as && x && x.dataset && (x.dataset.as || x.dataset.tun)) asAuto(); });
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-tg], a[data-ext]");
    if (a) { if (IN_TG) { e.preventDefault(); openLink(a.href); } return; }
    if (e.target.closest(".cam") && e.target.id !== "img-q") { e.preventDefault(); const f = $("#img-q"); if (f) f.click(); return; }
    const zi = e.target.closest("#sheet .gal img, #sheet .pic img");
    if (zi && window.FX) { const all = [...zi.closest(".pic, .gal-wrap").querySelectorAll("img")]; FX.zoom(all.map((x) => x.currentSrc || x.src), Math.max(0, all.indexOf(zi))); return; }
    const el = e.target.closest("button, [data-open], label.sw");
    if (!el) { if (e.target.id === "sheet") closeSheet(); return; }
    const d = el.dataset;
    if (d.dm) { haptic(); el.disabled = true; api({ action: "admin", op: "dm_open", id: d.dm, name: d.dmn || "", no: d.dmno || "" }).then(() => toast(t("dm_sent"))).catch((er) => toast(er.message)).finally(() => { el.disabled = false; }); return; }
    if (d.fxt !== undefined) { const k = "pk_fx_" + d.fxt, on = load(k, "1") !== "1"; save(k, on ? "1" : "0"); haptic("light"); if (d.fxt === "ptr") fxPtr(); render(); return; }
    if (d.fav) { e.stopPropagation(); if (window.FX && !isFav(d.fav)) FX.hearts(el); toggleFav(d.fav); return; }
    if (d.add) { e.stopPropagation(); const ap = byId(d.add); if (ap && !kCol(d.add) && needColor(ap)) { toast(t("pk_pick")); if (S.sheetId === kId(d.add)) { const c = document.getElementById("pk-cols"); if (c) { c.classList.add("need"); c.scrollIntoView({ block: "center", behavior: "smooth" }); } } else openSheet(kId(d.add)); return; } if (window.FX && !S.cart[d.add]) FX.fly((el.closest(".card") || $("#sheet")).querySelector(".pic img, .gal img, .pic")); setQty(d.add, 1); haptic("medium"); return; }
    if (d.col && S.sheetId) {
      haptic(); S.pick[S.sheetId] = d.col; save("pk_pick", S.pick); openSheet(S.sheetId, true);
      const p = byId(S.sheetId), ci = p && p.colors ? p.colors.findIndex((c) => c.n === d.col) : -1, g = $("#sheet .gal");
      if (g && ci >= 0 && (p.images || []).length >= p.colors.length) g.scrollTo({ left: ci * g.clientWidth, behavior: "smooth" });
      return;
    }
    if (d.inc) { e.stopPropagation(); setQty(d.inc, (S.cart[d.inc] || 0) + 1); return; }
    if (d.dec) { e.stopPropagation(); setQty(d.dec, (S.cart[d.dec] || 0) - 1); return; }
    if (d.nav) { haptic(); go(d.nav); if (d.nav === "admin" && !(S.ao && S.ao.list)) loadAdm("orders", true); return; }
    if (d.back !== undefined) { goBack(); return; }
    if (d.note !== undefined) {
      const x = notesOf()[Number(d.note)], u = x ? x.u : ""; haptic();
      if (/^https:\/\//.test(u)) openLink(u);
      else if (/^p:/.test(u)) { if (byId(u.slice(2))) openSheet(u.slice(2)); else toast(t("nt_gone")); }
      else if (u) go(u === "shop" ? "home" : u);
      return;
    }
    if (d.noteTo) { S.bcf = { text: "", aud: "all", btn: "", btnText: "", url: "", image: "", to: d.noteTo, toName: d.noteN || "" }; go("admbc"); return; }
    if (d.link) { openLink(d.link); return; }
    if (d.langNext !== undefined) { setLang(LANGS[(LI() + 1) % LANGS.length][0]); return; }
    if (d.lang) { setLang(d.lang); return; }
    if (d.themeNext !== undefined) { setTheme(themeNow() === "night" ? "day" : "night"); toast(t(themeNow() === "night" ? "th_night" : "th_day")); return; }
    if (d.theme) { setTheme(d.theme); return; }
    if (d.reload !== undefined) { S.meError = ""; S.meFresh = false; toast("🔄"); loadMe(true); return; }
    if (d.invite !== undefined) { go("ref"); return; }
    if (d.refShare !== undefined) { const l = S.me && S.me.ref && S.me.ref.link; if (l) openLink("https://t.me/share/url?url=" + encodeURIComponent(l) + "&text=" + encodeURIComponent(t("ref_text"))); return; }
    if (d.refCopy !== undefined) { const l = S.me && S.me.ref && S.me.ref.link; if (l) { (navigator.clipboard ? navigator.clipboard.writeText(l) : Promise.reject()).then(() => toast(t("copied")), () => prompt("", l)); } return; }
    if (d.wait) {
      if (!IN_TG) { toast(t("open_in_tg")); return; }
      const id = d.wait;
      api({ action: "wait", id: id }).then((r) => {
        S.waits = r.on ? S.waits.concat(id) : S.waits.filter((x) => x !== id);
        toast(r.on ? t("notify_ok") : t("notify_off")); haptic("medium"); render(); if (S.sheetId) openSheet(S.sheetId, true);
      }).catch((er) => toast(er.message || t("send_fail")));
      return;
    }
    if (d.promoApply !== undefined) { applyPromo(); return; }
    if (d.promoRm !== undefined) { S.promo = { code: "", input: "" }; render(); return; }
    if (d.repeat) { repeatOrder(d.repeat); return; }
    if (d.sd) { S.sd = Number(d.sd); loadX("search", "search_report", false, { days: S.sd }); return; }
    if (d.ppf) { S.ppf = d.ppf; render(); return; }
    if (d.xreload === "profit") { loadX("profit", "profit", false, { days: S.pfd || 30, fresh: 1 }); return; }
    if (d.xreload === "people") { loadX("people", "users_list"); return; }
    if (d.xreload === "search") { loadX("search", "search_report", false, { days: S.sd || 7 }); return; }
    if (d.xreload) { const m = { promos: "promo_list", report: "report", clients: "clients", bday: "bday_get", earn: "earn", contest: "contest_get", bc: "bc_info", np: "nophoto" }; loadX(d.xreload, m[d.xreload], false, d.xreload === "report" ? { period: S.rp } : { fresh: 1 }); return; }
    if (d.rp) { S.rp = d.rp; loadX("report", "report", false, { period: S.rp }); return; }
    if (d.fsale !== undefined) { S.fsale = !S.fsale; haptic(); render(); return; }
    if (d.share) {
      const p = byId(d.share); if (!p) return;
      const uid = IN_TG && tg.initDataUnsafe && tg.initDataUnsafe.user ? tg.initDataUnsafe.user.id : "";
      // Telegram ichida: chiroyli karta (rasm, narx, «Buyurtma berish» tugmasi) — do'st yoki guruhni tanlab yuboriladi
      if (IN_TG && tg.switchInlineQuery) { try { tg.switchInlineQuery("#" + p.id + (uid ? " r" + uid : ""), ["users", "groups", "channels"]); return; } catch (e) {} }
      const link = "https://t.me/" + BOT + "?start=p_" + p.id + (uid ? "_r" + uid : "");
      openLink("https://t.me/share/url?url=" + encodeURIComponent(link) + "&text=" + encodeURIComponent(t("share_p") + "\n🛍 " + tx(p.name) + (p.price ? " — " + money(p.price) : "")));
      return;
    }
    if (d.ask) { if (!IN_TG) { toast(t("open_in_tg")); return; } S.ask = { id: d.ask, text: "", busy: false }; openSheet(d.ask, true); setTimeout(() => { const a = $("#ask-text"); if (a) a.focus(); }, 50); return; }
    if (d.askX !== undefined) { const id = S.ask && S.ask.id; S.ask = null; if (id) openSheet(id, true); return; }
    if (d.askSend !== undefined) {
      const a = S.ask; if (!a) return;
      a.text = ($("#ask-text") || {}).value || a.text;
      if (a.text.trim().length < 2) { toast(t("ask_ph")); return; }
      S.ask = null; toast(t("q_ok")); haptic("medium"); openSheet(a.id, true);
      api({ action: "ask", id: a.id, text: a.text.trim() }, true).catch((er) => { a.busy = false; S.ask = a; if (S.sheetId === a.id) openSheet(a.id, true); toast(er.message || t("send_fail")); });
      return;
    }
    if (d.tplAdd !== undefined) { S.X.tpl.list.push({ nomi: "", matn: "" }); render(); return; }
    if (d.tplDel !== undefined) { S.X.tpl.list.splice(Number(d.tplDel), 1); render(); return; }
    if (d.tplSave !== undefined) { adminCall({ op: "tpl_save", list: S.X.tpl.list }, t("saved"), null, () => { delete S.X.tpl._dirty; }, () => loadX("tpl", "tpl_get", true)); return; }
    if (d.peNew !== undefined) { S.pe = { k: 0, kod: "", turi: "foiz", qiymat: "", min: "", max: "", limit: "", muddat: "", izoh: "", yangi: false, faol: true }; go("promoedit"); return; }
    if (d.peEdit) { const p = S.X.promos.list.find((x) => String(x.k) === d.peEdit); if (p) { S.pe = Object.assign({}, p, { min: p.min || "", max: p.max || "", limit: p.limit || "" }); go("promoedit"); } return; }
    if (d.peTuri) { S.pe.turi = d.peTuri; haptic(); render(); return; }
    if (d.peSave !== undefined) { adminCall({ op: "promo_save", p: S.pe }, t("saved"), () => { S.hist.pop(); S.view = "admpromos"; render(); }, () => {}, () => loadX("promos", "promo_list", true)); return; }
    if (d.peDel) { if (!confirm(t("confirm_del"))) return; adminCall({ op: "promo_delete", k: Number(d.peDel) }, t("deleted"), () => { if (S.view === "promoedit") { S.hist.pop(); S.view = "admpromos"; } render(); }, () => {}, () => loadX("promos", "promo_list", true)); return; }
    if (d.repSend !== undefined) { adminCall({ op: "report_send", period: S.rp }, "✅", null, () => {}); return; }
    if (d.btsSave !== undefined) { adminCall({ op: "bts_save", list: S.X.bts.ed }, t("saved"), null, () => { delete S.X.bts._dirty; }); return; }
    if (d.cat !== undefined) { haptic(); openCat(d.cat); return; }
    if (d.sub !== undefined) { S.sub = d.sub; S.age = ""; haptic(); render(); return; }
    if (d.ageGo) { S.age = d.ageGo; go("age"); return; }
    if (d.gf) { const [k, v] = d.gf.split("|"); S.gf = S.gf || {}; S.gf[k] = v; haptic(); render(); return; }
    if (d.age !== undefined) { S.age = d.age; haptic(); render(); return; }
    if (d.ageTog) { const y = S.ed.yosh; const i = y.indexOf(d.ageTog); i >= 0 ? y.splice(i, 1) : y.push(d.ageTog); haptic(); render(); return; }
    if (d.adm) { go(d.adm === "orders" ? "admorders" : d.adm === "grp" ? "admgrp" : d.adm === "tanlov" ? "admtanlov" : "admsettings"); if (d.adm === "tanlov" && S.as) { S.as.tv = null; S.as.tvL = 0; } loadAdm(d.adm === "grp" || d.adm === "tanlov" ? "settings" : d.adm); return; }
    if (d.admReload) { loadAdm(d.admReload); return; }
    if (d.ost) { const a = S.ao; const o = a.list.find((x) => x.no === d.no); const cur = a.ed[d.no] || { status: o.status, trek: o.trek }; a.ed[d.no] = Object.assign({}, cur, { status: d.ost }); haptic(); render(); return; }
    if (d.osave) {
      const a = S.ao, e2 = a.ed[d.osave]; if (!e2) return;
      const ono = d.osave, o2 = a.list.find((x) => x.no === ono);
      adminCall({ op: "order_status", no: ono, status: e2.status, trek: (e2.trek || "").trim() }, t("saved"), () => render(), () => { if (o2) { o2.status = e2.status; o2.trek = (e2.trek || "").trim(); } delete a.ed[ono]; });
      return;
    }
    if (d.chip !== undefined && S.as) {
      const k = d.chip, by = (S.as.list || []).find((x) => x.key === k) || {};
      if (d.multi !== undefined) {
        const cur = String(k in S.as.values ? S.as.values[k] : by.value || "").split(/[^\d]+/).filter(Boolean).map(Number);
        const n = Number(d.multi), nx = cur.includes(n) ? cur.filter((x) => x !== n) : cur.concat(n);
        S.as.values[k] = nx.sort((a, b) => a - b).join(", ");
      } else S.as.values[k] = d.v;
      haptic("light"); render(); asAuto(); return;
    }
    if (d.stp !== undefined && S.as) {
      const k = d.stp, by = (S.as.list || []).find((x) => x.key === k) || {};
      const cur = Number(k in S.as.values ? S.as.values[k] : by.value) || 0;
      S.as.values[k] = String(Math.max(0, cur + Number(d.d) * (cur >= 30 ? 10 : 1))); haptic("light"); render(); asAuto(); return;
    }
    if (d.help !== undefined && S.as) {
      const x = (S.as.list || []).find((y) => y.key === d.help) || {};
      const msg = String(x.label || d.help) + "\n\nKalit: " + d.help;
      if (IN_TG && tg.showAlert) tg.showAlert(msg); else alert(msg); return;
    }
    if (d.tf !== undefined) {
      toast("⏳ Yuborilmoqda…");
      api({ action: "admin", op: "test_f", f: d.tf }).then((r) => toast("✅ Yuborildi — " + (r.where || "sizga"))).catch((e) => toast("⚠️ " + (e.message || "xato"))); return;
    }
    if (d.asSave !== undefined) { const vals = Object.assign({}, S.as.values); adminCall({ op: "settings_save", values: vals }, t("saved"), () => render(), () => { (S.as.list || []).forEach((x) => { if (x.key in vals) x.value = vals[x.key]; }); S.as.values = {}; }); return; }
    if (d.plist) { S.plk = d.plist; S.plN = 40; go("plist"); return; }
    if (d.plmore != null) { S.plN = (S.plN || 40) + 40; render(); return; }
    if (d.go) { go(d.go); return; }
    if (d.pfd) { S.pfd = Number(d.pfd); loadX("profit", "profit", false, { days: S.pfd }); return; }
    if (d.pack) { S.pack.sel[d.pack] = S.pack.sel[d.pack] ? 0 : 1; haptic(); render(); return; }
    if (d.packAll !== undefined) { (S.ao.list || []).filter((o) => ["To'landi", "Qabul qilindi", "Yangi"].includes(o.status)).forEach((o) => (S.pack.sel[o.no] = 1)); render(); return; }
    if (d.packSend !== undefined) {
      const nos = Object.keys(S.pack.sel).filter((k) => S.pack.sel[k]); if (!nos.length) return;
      S.pack.busy = true; render();
      api({ action: "admin", op: "pack_pdf", nos: nos }).then(() => { toast(t("pack_sent")); haptic("medium"); }).catch((er) => toast(er.message || "Error")).finally(() => { S.pack.busy = false; render(); });
      return;
    }
    if (d.scCam !== undefined) { scCam(); return; }
    if (d.scNew !== undefined) { const c = S.sc, e = newEd(); e.shtrix = c.code; e.soni = ""; if (c.look && c.look.found) { e.nomi = c.look.name || ""; if (c.look.image) e.images = [c.look.image]; } S.ed = e; go("edit"); return; }
    if (d.scFind !== undefined) { scFind(($("#sc-in") || {}).value); return; }
    if (d.scN) { S.sc.n = Math.max(1, Math.min(9999, S.sc.n + Number(d.scN))); render(); return; }
    if (d.scAdd) {
      const c = S.sc, p = c.p, n = c.n * Number(d.scAdd); if (!p) return;
      const prev = { stock: p.stock, available: p.available };
      p.stock = Math.max(0, (p.stock || 0) + n); p.available = p.stock > 0;
      toast(n > 0 ? t("sc_done") + " +" + n : "−" + -n); haptic("medium");
      c.n = 1; render();
      bgSave({ action: "admin", op: "stock_add", id: p.id, n: n }, null, () => { p.stock = prev.stock; p.available = prev.available; render(); });
      return;
    }
    if (d.scLink !== undefined) {
      const c = S.sc, p = byId(c.linkId); if (!p) return;
      p.barcode = c.code; c.p = p; toast(t("sc_linked")); haptic("medium"); render();
      bgSave({ action: "admin", op: "barcode_set", id: p.id, code: c.code }, null, () => { p.barcode = ""; c.p = null; render(); });
      return;
    }
    if (d.staffAdd !== undefined) { const u = (($("#staff-u") || {}).value || "").trim(); if (!u) return; adminCall({ op: "staff_add", u: u }, t("saved"), () => render(), () => { const i = $("#staff-u"); if (i) i.value = ""; const A = S.X.staff; if (A && Array.isArray(A.list)) A.list.push({ u: u.replace(/^@/, "") }); }, () => loadX("staff", "staff_get", true)); return; }
    if (d.staffDel) { if (!confirm("@" + d.staffDel + " — " + t("adm_del_q"))) return; adminCall({ op: "staff_del", u: d.staffDel }, t("deleted"), () => render(), () => { const A = S.X.staff; if (A && Array.isArray(A.list)) A.list = A.list.filter((x) => x.u !== d.staffDel); }, () => loadX("staff", "staff_get", true)); return; }
    if (d.wrapTog !== undefined) { S.form.wrap = !S.form.wrap; haptic(); render(); return; }
    if (d.bRm !== undefined && S.ed) { S.ed.toplam.splice(Number(d.bRm), 1); haptic(); render(); return; }
    if (d.bQ && S.ed) { const [i, dd] = d.bQ.split(":"), it = S.ed.toplam[Number(i)]; if (it) { it.q = Math.max(1, Math.min(20, it.q + Number(dd))); render(); } return; }
    if (d.store) { S.form.store = d.store; saveForm(); haptic(); render(); return; }
    if (d.seg) { S.form[d.seg] = d.v; if (d.seg === "delivery" && d.v === "olib" && bandUse()) S.form.payment = "karta"; saveForm(); haptic(); render(); return; }
    if (d.close !== undefined) { closeSheet(); return; }
    if (d.star) { S.rv.stars = Number(d.star); S.rv.text = ($("#rv-text") || {}).value || S.rv.text; haptic(); openSheet(S.sheetId, true); return; }
    if (d.admAdd !== undefined) { const u = (($("#adm-u") || {}).value || "").trim(); if (!u) return; adminCall({ op: "admin_add", u: u }, t("saved"), () => render(), () => { const i = $("#adm-u"); if (i) i.value = ""; const A = S.X.admins; if (A && Array.isArray(A.list)) A.list.push({ u: u.replace(/^@/, "") }); }, () => loadX("admins", "admins_get", true)); return; }
    if (d.admDel) { if (!confirm("@" + d.admDel + " — " + t("adm_del_q"))) return; adminCall({ op: "admin_del", u: d.admDel }, t("deleted"), () => render(), () => { const A = S.X.admins; if (A && Array.isArray(A.list)) A.list = A.list.filter((x) => String(x.u || x).replace(/^@/, "") !== String(d.admDel).replace(/^@/, "")); }, () => loadX("admins", "admins_get", true)); return; }
    if (d.zfCheck !== undefined || d.zfApply !== undefined) {
      const rows = zfRows();
      if (S.zf.cols.name == null || S.zf.cols.name === "" || S.zf.cols.price == null || S.zf.cols.price === "") return toast("Nomi va Narx ustunlarini tanlang");
      const apply = d.zfApply !== undefined;
      if (apply && !confirm(rows.length + " ta qator bo‘yicha do‘kon yangilanadi. Davom etasizmi?")) return;
      S.saving = true; render();
      api({ action: "admin", op: "zf_import", rows: rows, apply: apply }).then((r) => { S.zf.rep = r; if (apply) toast(t("saved")); })
        .catch((er) => toast(er.message || "Error")).finally(() => { S.saving = false; render(); });
      return;
    }
    if (d.xSave === "bday") { xAct("bday", { op: "bday_save", cfg: S.X.bday.cfg, tpls: S.X.bday.tpls }); return; }
    if (d.earnReset !== undefined) {
      const a = S.X.earn && S.X.earn.p.all;
      if (!confirm("Ulush va sotuv hisobi 0 dan boshlanadi.\nHozirgi davr (" + (a ? money(a.earn) : "") + ") «Oldingi davrlar»ga yoziladi. Davom etasizmi?")) return;
      xAct("earn", { op: "earn_reset" }, "🔄 0 dan boshlandi"); return;
    }
    if (d.xSave === "earn") { xAct("earn", { op: "earn_save", pct: S.X.earn.pct }); return; }
    if (d.xSave === "contest") { xAct("contest", { op: "contest_save", cfg: S.X.contest.cfg }); return; }
    if (d.contestFinish !== undefined) { if (!confirm("Tanlov yakunlanadi va top-3 ga tabrik xabari yuboriladi. Davom etasizmi?")) return; xAct("contest", { op: "contest_finish" }, "🏁 Yakunlandi"); return; }
    if (d.bcAud) { S.bcf.aud = d.bcAud; render(); return; }
    if (d.bcBtn !== undefined) { S.bcf.btn = d.bcBtn; render(); return; }
    if (d.bcAll !== undefined) { S.bcf.to = ""; S.bcf.toName = ""; S.bcf.btn = "shop"; render(); return; }
    if (d.bcNoimg !== undefined) { S.bcf.image = ""; render(); return; }
    if (d.bcTest !== undefined) { xAct("", Object.assign({ op: "bc_test" }, S.bcf), "✅ Sizga yuborildi — botni tekshiring"); return; }
    if (d.bcSend !== undefined) {
      const n = S.X.bc.counts[S.bcf.aud];
      if (!S.bcf.text.trim() && !S.bcf.image) return toast("Xabar matnini yozing");
      if (S.bcf.to) { // bitta odamga
        if (S.saving) return;
        S.saving = true; render();
        api(Object.assign({ action: "admin", op: "bc_one" }, S.bcf)).then((r) => { S.X.bc = r; S.bcf = null; toast(r.warn || "✅ Yuborildi"); haptic("medium"); }).catch((er) => toast(er.message)).finally(() => { S.saving = false; render(); });
        return;
      }
      if (!confirm(n + " kishiga xabar yuboriladi. Ishonchingiz komilmi?")) return;
      xAct("bc", Object.assign({ op: "bc_start" }, S.bcf), "📣 Yuborish boshlandi").then(() => { if (S.X.bc && S.X.bc.job && !S.X.bc.job.done) S.bcf = null; });
      return;
    }
    if (d.bcCancel !== undefined) { if (!confirm("Yuborish to‘xtatilsinmi?")) return; xAct("bc", { op: "bc_cancel" }, "To‘xtatildi"); return; }
    if (d.promoUse) { S.promo.input = d.promoUse; applyPromo(); return; }
    if (d.bdGo !== undefined) { go("profile"); setTimeout(() => { const x = $("#bd-box"); if (x) x.scrollIntoView({ block: "center", behavior: "smooth" }); }, 400); return; }
    if (d.bdSave !== undefined) {
      const dd = ($("#bd-d") || {}).value, mm = ($("#bd-m") || {}).value;
      if (!dd || !mm) return toast(t("bd_day") + " / " + t("bd_mon"));
      const prevBd = S.me && S.me.bday; S.bd = dd + "." + mm; if (S.me) S.me.bday = S.bd; toast(t("bd_saved")); haptic("medium"); render();
      api({ action: "bday", day: dd, month: mm }, true).then((r) => { S.bd = r.bday; if (S.me) { S.me.bday = r.bday; save("pk_me", S.me); } if (S.view === "profile") render(); })
        .catch((er) => { if (S.me) S.me.bday = prevBd; render(); toast(er.message || t("send_fail")); });
      return;
    }
    if (d.bkNow !== undefined) { adminCall({ op: "backup_now" }, t("bk_done"), null, () => {}, () => loadX("bk", "backup_info", true)); return; }
    if (d.copy) { const v = d.copy; (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject()).then(() => toast(t("copied")), () => prompt("", v)); return; }
    if (d.kidSave !== undefined) {
      const v = ($("#kid-m") || {}).value || "";
      const prevKid = S.me && S.me.kid; S.kid = v; if (S.me) S.me.kid = v; toast(t("kid_saved")); haptic("medium"); if (S.view === "profile") render();
      api({ action: "kid", month: v }, true).then((r) => { S.kid = r.month || ""; if (S.me) { S.me.kid = S.kid; save("pk_me", S.me); } })
        .catch((er) => { if (S.me) S.me.kid = prevKid; if (S.view === "profile") render(); toast(er.message || t("send_fail")); });
      return;
    }
    if (d.askSave !== undefined) { saveAsk(); return; }
    if (d.askLater !== undefined) { closeAsk(true); return; }
    if (d.subGo) { subGo(d.subGo); return; }
    if (d.subLater !== undefined) { const el = document.getElementById("ask"); if (el) el.remove(); return; }
    if (d.imgX !== undefined) { S.isr = null; render(); return; }
    if (d.rvImgX !== undefined) { S.rv.text = ($("#rv-text") || {}).value || S.rv.text; S.rv.img = ""; openSheet(S.sheetId, true); return; }
    if (d.rvZoom) { e.stopPropagation(); try { tg.openLink(d.rvZoom); } catch (er) { window.open(d.rvZoom, "_blank"); } return; }
    if (d.rvSend !== undefined) { S.rv.text = ($("#rv-text") || {}).value || ""; sendReview(); return; }
    // --- admin ---
    if (d.edNew !== undefined) { S.ed = newEd(d.edNew); go("edit"); return; }
    if (d.ed) { const p = byId(d.ed); if (p) { S.ed = edFrom(p); go("edit"); } return; }
    if (d.main) {
      const [k, i] = d.main.split(":"), n = Number(i), e3 = S.ed;
      if (k === "img") { e3.images.unshift(e3.images.splice(n, 1)[0]); e3.upFirst = false; }
      else { e3.uploads.unshift(e3.uploads.splice(n, 1)[0]); e3.upFirst = true; }
      haptic(); render(); return;
    }
    if (d.rmImg !== undefined) { S.ed.images.splice(Number(d.rmImg), 1); render(); return; }
    if (d.rmUp !== undefined) { S.ed.uploads.splice(Number(d.rmUp), 1); render(); return; }
    if (d.aiNow !== undefined) {
      const e4 = S.ed;
      if (e4.nomi.trim().length < 2) { const b = $("#e-nomi"); if (b) b.classList.add("err"); toast(t("fill_red")); return; }
      S.aiBusy = true; render();
      api({ action: "admin", op: "ai_text", nomi: e4.nomi, tavsif: e4.tavsif, kategoriya: e4.kategoriya, variant: e4.variant, video: e4.video, images: e4.images.slice(0, 1), uploads: e4.uploads.slice(0, 1) })
        .then((r) => { if (S.ed === e4) { e4.nomi = r.nomi; e4.tavsif = r.tavsif; e4.ai = false; } toast(t("ai_done")); haptic("medium"); })
        .catch((er) => toast(er.message || "Error")).finally(() => { S.aiBusy = false; if (S.view === "edit") render(); });
      return;
    }
    if (d.ecol !== undefined && S.ed) { const cs = parseCols(S.ed.ranglar); const c = cs[Number(d.ecol)]; if (c) { c.on = !c.on; S.ed.ranglar = cs.map((x) => (x.on ? "" : "-") + x.n).join(", "); haptic(); render(); } return; }
    if (d.edSave !== undefined) {
      const e0 = S.ed, e2 = Object.assign({}, S.ed);
      if (e2.kategoriya2 && norm(e2.kategoriya2) !== norm(e2.kategoriya)) e2.kategoriya = e2.kategoriya + ", " + e2.kategoriya2;
      delete e2.kategoriya2;
      if (e2.nomi.trim().length < 2) { const b = $("#e-nomi"); if (b) b.classList.add("err"); toast(t("fill_red")); return; }
      const p0 = e2.id && byId(e2.id);
      if (p0 && !e2.ai) {
        // Mavjud mahsulot, yangi rasm/AI yo'q: darrov ko'rinadi
        adminCall({ op: "save", p: e2 }, t("saved"), () => { S.view = S.hist.pop() || "home"; render(); openSheet(p0.id); }, () => {
          Object.assign(p0, { name: e2.nomi.trim(), category: e2.kategoriya.split(",")[0].trim(), cats: e2.kategoriya.split(",").map((x) => x.trim()).filter(Boolean), price: Number(e2.narx) || 0, old_price: Number(e2.eski_narx) || 0, description: e2.tavsif, video: e2.video,
            available: !!e2.bor, popular: !!e2.mashhur, isNew: !!e2.yangi, ages: e2.yosh.slice(), images: (e2.upFirst ? e2.uploads.concat(e2.images) : e2.images.concat(e2.uploads)).slice(0, 16), image: imgUrl((e2.upFirst ? e2.uploads.concat(e2.images) : e2.images.concat(e2.uploads))[0], 600),
            stock: e2.soni === "" || e2.soni == null ? null : Number(e2.soni) || 0, group: e2.guruh || "", variant: e2.variant || "", colors: parseCols(e2.ranglar), bundle: (e2.toplam || []).map((x) => ({ id: x.id, q: x.q })) });
          if (S.costs && e2.tannarx !== undefined) { S.costs[p0.id] = Number(e2.tannarx) || 0; save("pk_costs", S.costs); }
          delete p0._h;
        });
        return;
      }
      // Yangi mahsulot / rasm / AI: oyna darrov yopiladi, saqlash fonda; xato bo'lsa tahrir oynasi qaytadi
      S.ed = null; S.view = S.hist.pop() || "home"; render(); toast(t("bg_wait"));
      bgSave({ op: "save", p: e2 }, (res) => { toast((e2.ai ? "✨ " : "") + t("saved") + ": " + e2.nomi.trim().slice(0, 40)); haptic("medium"); fetchCatalog(true).then(() => { if (S.view !== "edit" && res.id && !S.sheetId) openSheet(res.id); }); },
        () => { S.ed = e0; go("edit"); });
      return;
    }
    if (d.del) {
      if (!confirm(t("confirm_del"))) return;
      const did = d.del;
      adminCall({ op: "delete", id: did }, t("deleted"), () => { closeSheet(); if (S.view === "edit") { S.view = S.hist.pop() || "home"; } render(); }, () => { S.products = S.products.filter((x) => x.id !== did); });
      return;
    }
    if (d.tog) { const tp = byId(d.id), tf = d.tog, tv = !!d.val; adminCall({ op: "toggle", id: d.id, field: tf, value: tv }, t("saved"), () => { openSheet(d.id, true); render(); }, () => { if (tp) tp[tf === "mashhur" ? "popular" : "available"] = tv; }); return; }
    if (d.rvHide) { const rk = Number(d.rvHide); adminCall({ op: "review", k: rk, show: false }, t("saved"), () => S.sheetId && openSheet(S.sheetId, true), () => { Object.values(S.reviews).forEach((rv) => { rv.list = rv.list.filter((x) => x.k !== rk); rv.n = rv.list.length; }); }); return; }
    if (d.ceNew !== undefined) { S.ce = { old: "", nomi: "", belgi: "", ota: d.ceNew }; go("catedit"); return; }
    if (d.ceEdit) { const c = catOf(d.ceEdit) || { name: d.ceEdit, icon: "", parent: "" }; S.ce = { old: c.name, nomi: c.name, belgi: c.icon, ota: c.parent }; go("catedit"); return; }
    if (d.ceSave !== undefined) {
      if (S.ce.nomi.trim().length < 2) { const b = $("#c-nomi"); if (b) b.classList.add("err"); toast(t("fill_red")); return; }
      const name = S.ce.nomi.trim();
      adminCall({ op: "cat_save", c: S.ce }, t("saved"), () => { S.hist.pop(); openCat(name); });
      return;
    }
    if (d.ceDel) { if (!confirm(t("confirm_del"))) return; adminCall({ op: "cat_delete", name: d.ceDel }, t("deleted"), () => { S.hist = []; go("cats"); }, () => {}); return; }
    if (d.beNew !== undefined) { S.be = { k: 0, rasm: "", upload: "", sarlavha: "", matn: "", havola: "", kategoriya: "" }; go("banner"); return; }
    if (d.beEdit) { const b = S.banners.find((x) => String(x.k) === d.beEdit); if (b) { S.be = { k: b.k, rasm: b.image, upload: "", sarlavha: b.title, matn: b.text, havola: b.link, kategoriya: b.category }; go("banner"); } return; }
    if (d.beSave !== undefined) { adminCall({ op: "banner_save", bn: S.be }, t("saved"), () => { S.view = S.hist.pop() || "home"; render(); }, () => {}); return; }
    if (d.beDel) { if (!confirm(t("confirm_del"))) return; adminCall({ op: "banner_delete", k: Number(d.beDel) }, t("deleted"), () => { if (S.view === "banner") S.view = S.hist.pop() || "home"; render(); }, () => { S.banners = (S.banners || []).filter((x) => String(x.k) !== String(d.beDel)); }); return; }
    if (d.var) { haptic(); openSheet(d.var, true); return; }
    if (d.brand !== undefined) { S.brand = d.brand; haptic(); render(); return; }
    if (d.dup) { adminCall({ op: "dup", id: d.dup }, t("saved"), (res) => { const np = byId(res.id); if (np) { closeSheet(); S.ed = edFrom(np); go("edit"); } }); return; }
    if (d.qrFind !== undefined) { const i = $("#qr-in"); S.qr.input = i ? i.value : ""; qrFind(); return; }
    if (d.qrScan !== undefined) {
      try { tg.showScanQrPopup({ text: t("adm_qr_scan") }, (txt) => { if (/PK\d+-\d{6}/i.test(txt || "")) { S.qr = { input: txt.match(/PK\d+-\d{6}/i)[0] }; setTimeout(qrFind, 50); return true; } }); } catch (er) { toast(er.message || "QR"); }
      return;
    }
    if (d.qrGive !== undefined) {
      const o = S.qr && S.qr.o; if (!o) return;
      S.qr.busy = true; render();
      api({ action: "admin", op: "pk_give", no: o.no, kod: o.kod }).then(() => { o.given = true; o.status = "Berildi"; toast("✅ Berildi"); haptic("medium"); S.ao = null; })
        .catch((er) => toast(er.message || t("send_fail"))).finally(() => { S.qr.busy = false; render(); });
      return;
    }
    if (d.open) {
      if (window.FX) FX.mark(el.closest(".card"));
      const cg = el.querySelector(".cg"), im = cg && cg.children[Math.round(cg.scrollLeft / (cg.clientWidth || 1))]; // surib ko'rilgan variant ochiladi
      openSheet(im && im.dataset.pid && byId(im.dataset.pid) ? im.dataset.pid : d.open); return;
    }
    if (el.id === "clear") { S.cart = {}; save("pk_cart", {}); render(); return; }
    if (el.id === "fbtn") onMain();
  });
  document.addEventListener("input", (e) => {
    const x = e.target;
    if (x.id === "q") { S.q = x.value; S.brand = ""; S.isr = null; render._focus = true; render(); logSearch(); return; }
    if (x.id === "ppq") { S.ppq = x.value; const pos = x.selectionStart; render(); const n = $("#ppq"); if (n) { n.focus(); n.setSelectionRange(pos, pos); } return; }
    if (x.id === "aq") { S.aq = x.value; const pos = x.selectionStart; render(); const n = $("#aq"); if (n) { n.focus(); n.setSelectionRange(pos, pos); } return; }
    if (x.id === "rv-text") { S.rv.text = x.value; return; }
    if (x.id === "promo-in") { S.promo.input = x.value.toUpperCase(); return; }
    if (x.id === "qr-in") { (S.qr || (S.qr = {})).input = x.value; return; }
    if (x.id === "sc-n" && S.sc) { S.sc.n = Math.max(1, Math.min(9999, Math.floor(Number(x.value) || 1))); const b2 = document.querySelectorAll("[data-sc-add]"); if (b2[0]) b2[0].textContent = t("sc_add").replace("{n}", S.sc.n); if (b2[1]) b2[1].textContent = t("sc_sub").replace("{n}", S.sc.n); return; }
    if (x.dataset && x.dataset.xf) { setPath(x.dataset.xf, x.type === "checkbox" ? x.checked : x.value); return; }
    if (x.id === "bc-text" && S.bcf) { S.bcf.text = x.value; return; }
    if (x.id === "ask-text") { if (S.ask) S.ask.text = x.value; return; }
    if (x.id === "cq") { S.cq = x.value; const pos = x.selectionStart; render(); const n = $("#cq"); if (n) { n.focus(); n.setSelectionRange(pos, pos); } return; }
    if (x.dataset.tpl !== undefined && S.X.tpl && S.X.tpl.list) { S.X.tpl.list[Number(x.dataset.tpl)][x.dataset.k] = x.value; return; }
    if (x.dataset.pe && S.pe) { S.pe[x.dataset.pe] = x.type === "checkbox" ? x.checked : x.value; return; }
    if (x.dataset.bts !== undefined && S.X.bts && S.X.bts.ed) { S.X.bts.ed[Number(x.dataset.bts)][x.dataset.k] = x.value; return; }
    const val = x.type === "checkbox" ? x.checked : x.value;
    if (x.dataset.e && S.ed) { S.ed[x.dataset.e] = val; const b = x.closest(".f"); if (b) b.classList.remove("err"); return; }
    if (x.dataset.c && S.ce) { S.ce[x.dataset.c] = val; return; }
    if (x.dataset.b && S.be) { S.be[x.dataset.b] = val; return; }
    if (x.id === "asq") { S.asq = x.value; const pos = x.selectionStart; render(); const n = $("#asq"); if (n) { n.focus(); n.setSelectionRange(pos, pos); } return; }
    if (x.dataset.tun && S.as) {
      const row = x.closest(".tun-row"), s = row.querySelectorAll("select");
      S.as.values.tun_soat = s[0].value + "-" + s[1].value; return;
    }
    if (x.dataset.as && S.as) { S.as.values[x.dataset.as] = x.type === "checkbox" ? (x.checked ? "ha" : "yo'q") : x.value; if (x.type === "checkbox") render(); return; }
    if (x.dataset.otrek && S.ao) {
      const o = S.ao.list.find((y) => y.no === x.dataset.otrek); const cur = S.ao.ed[o.no] || { status: o.status, trek: o.trek };
      const had = cur.status !== o.status || cur.trek !== o.trek;
      S.ao.ed[o.no] = Object.assign({}, cur, { trek: x.value });
      const has = S.ao.ed[o.no].status !== o.status || S.ao.ed[o.no].trek !== o.trek;
      if (had !== has) { const pos = x.selectionStart; render(); const nx = document.querySelector(`[data-otrek="${o.no}"]`); if (nx) { nx.focus(); nx.setSelectionRange(pos, pos); } }
      return;
    }
    if (x.dataset.f) { S.form[x.dataset.f] = x.value; const box = x.closest(".f"); if (box) box.classList.remove("err"); if (x.dataset.f !== "comment" && x.dataset.f !== "wrapNote") saveForm(); }
  });
  document.addEventListener("change", async (e) => {
    const x = e.target;
    if (x.dataset && x.dataset.e === "ranglar" && S.ed) { S.ed.ranglar = x.value; render(); return; }
    if (x.dataset && (x.dataset.e || x.dataset.c || x.dataset.b) && x.tagName === "SELECT") { x.dispatchEvent(new Event("input", { bubbles: true })); return; }
    if (x.dataset && x.dataset.e && x.type === "checkbox") { S.ed[x.dataset.e] = x.checked; return; }
    if (x.dataset && x.dataset.pe && x.type === "checkbox" && S.pe) { S.pe[x.dataset.pe] = x.checked; return; }
    if (x.id === "sort-sel") { S.sort = x.value; render(); return; }
    if (x.id === "sc-link" && S.sc) { S.sc.linkId = x.value; render(); return; }
    if (x.id === "b-add" && S.ed && x.value) { const ex = S.ed.toplam.find((y) => y.id === x.value); if (ex) ex.q = Math.min(20, ex.q + 1); else S.ed.toplam.push({ id: x.value, q: 1 }); haptic(); render(); return; }
    if (x.dataset && x.dataset.xf) { setPath(x.dataset.xf, x.type === "checkbox" ? x.checked : x.value); return; }
    if (x.dataset && x.dataset.zfCol && S.zf) { S.zf.cols[x.dataset.zfCol] = x.value; S.zf.rep = null; render(); return; }
    if (x.id === "zf-file" && x.files[0]) { S.zfBusy = true; S.zf = null; render(); try { await zfRead(x.files[0]); } catch (er) { toast(er.message || "Faylni o‘qib bo‘lmadi"); } S.zfBusy = false; render(); return; }
    if (x.dataset && x.dataset.np && x.files[0]) {
      const id = x.dataset.np; S.npBusy = id; render();
      try {
        const img = await resizeImage(x.files[0], 1100);
        const r = await api({ action: "admin", op: "photo_set", id: id, image: img });
        S.X.np.list = S.X.np.list.filter((y) => y.id !== id); S.X.np.total--;
        toast("✅ Rasm qo‘yildi" + (r.cat ? " · " + r.cat : "")); haptic("medium");
      } catch (er) { toast(er.message || t("send_fail")); }
      S.npBusy = ""; render(); return;
    }
    if (x.id === "bc-file" && S.bcf && x.files[0]) { try { S.bcf.image = await resizeImage(x.files[0], 1280); } catch (er) {} render(); return; }
    if (x.id === "price-sel") { S.fprice = x.value; render(); return; }
    if (x.id === "kg") {
      S.kg = x.value; const p = byId(S.sheetId); if (!p) return;
      const kg = Number(String(S.kg).replace(",", ".")), g = grpOf(p);
      const f = kg > 0 && (g.find((y) => { const r = kgRange(y.variant || y.name); return r && kg >= r[0] && kg <= r[1] && y.available; }) || g.find((y) => { const r = kgRange(y.variant || y.name); return r && kg >= r[0] && kg <= r[1]; }));
      openSheet(f ? f.id : p.id, true); return;
    }
    if (x.dataset && x.dataset.rcpt && x.files && x.files[0]) {
      const no = x.dataset.rcpt; toast(t("rcpt_ok")); haptic("medium");
      const mo = S.me && (S.me.orders || []).find((o) => String(o.no) === String(no)); if (mo) mo.chek = true; render();
      try {
        const img = await resizeImage(x.files[0], 1400);
        await api({ action: "receipt", no: no, image: img });
        S.meFresh = false; loadMe(true);
      } catch (er) { if (mo) mo.chek = false; render(); toast(er.message || t("send_fail")); }
      return;
    }
    if (x.dataset && x.dataset.f === "region") { S.form.region = x.value; saveForm(); const b = x.closest(".f"); if (b) b.classList.remove("err"); render(); return; }
    if (x.id === "files" && S.ed) {
      const fs = [...x.files].slice(0, 8);
      for (const f of fs) { try { S.ed.uploads.push(await resizeImage(f, 1100)); } catch (er) {} }
      render(); return;
    }
    if (x.dataset && x.dataset.ball !== undefined) { S.useBall = x.checked; render(); return; }
    if (x.id === "img-q" && x.files[0]) {
      S.isr = { busy: true }; S.q = ""; render();
      try { const img = await resizeImage(x.files[0], 900); const r = await api({ action: "imgsearch", image: img }); S.isr = { ids: r.ids || [], what: r.what || "" }; haptic("medium"); }
      catch (er) { S.isr = { err: er.message || t("send_fail") }; }
      render(); return;
    }
    if (x.id === "rv-file" && x.files[0] && S.rv) { try { S.rv.text = ($("#rv-text") || {}).value || S.rv.text; S.rv.img = await resizeImage(x.files[0], 1000); } catch (er) {} openSheet(S.sheetId, true); return; }
    if (x.id === "bfile" && S.be && x.files[0]) { try { S.be.upload = await resizeImage(x.files[0], 1400); } catch (er) {} render(); }
  });

  // ---------- Boshlash ----------
  if (IN_TG) {
    tg.ready(); tg.expand();
    $("#fbar").classList.add("hidden");
    tg.MainButton.onClick(onMain);
    tg.BackButton.onClick(goBack);
    const u = tg.initDataUnsafe && tg.initDataUnsafe.user;
    if (u && !S.form.name) S.form.name = [u.first_name, u.last_name].filter(Boolean).join(" ");
  }
  // Telegram eski versiyani keshda saqlab qolsa — yangisi chiqqanda o'zi yangilanadi
  fetch("version.json?t=" + Date.now(), { cache: "no-store" }).then((r) => r.json()).then((v) => {
    if (Number(v.v) > APP_V && !location.search.includes("r=" + v.v)) { const q = new URLSearchParams(location.search); q.set("r", v.v); location.replace(location.pathname + "?" + q + location.hash); }
  }).catch(() => {});
  applyTheme();
  app.innerHTML = `<div class="empty"><div class="big">🐼</div>${t("loading")}</div>`;
  fetchCatalog();
  // Tepadan tortib yangilash — profilda o'chirib-yoqiladi. Telegram'ning pastga surib yopishi hamma uchun doim o'chiq (yopish — ✕)
  function fxPtr() {
    const on = isAdmin() && load("pk_fx_ptr", "1") === "1"; // faqat adminlarga
    if (window.FX) { FX.ptrOn = on; if (on) FX.ptr(async () => { await fetchCatalog(true); toast("✓"); }); }
    try { if (IN_TG && tg.disableVerticalSwipes) tg.disableVerticalSwipes(); } catch (e) {} // pastga surilganda ilova yopilib ketmasin (hammaga)
  }
  fxPtr();
  loadMe();
})();

document.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target && e.target.id === "sc-in") { e.preventDefault(); const b = document.querySelector("[data-sc-find]"); if (b) b.click(); } });
