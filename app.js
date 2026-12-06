(() => {
  "use strict";
  const CFG = window.SHOP_CONFIG || {};
  const tg = window.Telegram && window.Telegram.WebApp;
  const IN_TG = !!(tg && tg.initData);
  const DEMO = !CFG.API_URL;
  const $ = (s) => document.querySelector(s);
  const app = $("#app");

  const EMOJI = {
    "kalyaskalar": "👶", "lyulkalar": "🛏️", "cho'miltirish": "🛁", "xodunoklar": "🚶",
    "o'yinchoqlar": "🧸", "lego": "🧱", "mashinalar": "🚗", "aqiqa": "🎀", "kiyimlar": "👕",
    "ovqatlantirish": "🍼", "stullar": "🪑", "velosipedlar": "🚲",
  };
  const ICONS = {};
  const norm = (c) => String(c || "").toLowerCase().replace(/[‘’`ʻ]/g, "'");
  const emo = (c) => ICONS[norm(c)] || EMOJI[norm(c)] || "🎁";

  const S = {
    products: [], cats: [], banners: [], settings: {}, cart: load("pk_cart", {}), view: "home", cat: "all", q: "",
    form: Object.assign({ name: "", phone: "", delivery: "yetkazish", address: "", comment: "", payment: "naqd" }, load("pk_form", {})),
    sending: false, orderNo: "", sheetId: null, me: null, meLoading: false, meError: "",
  };
  const BOT = CFG.BOT_USERNAME || "pandakidsuzbot";

  function load(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
  function money(n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so‘m"; }
  function imgUrl(u) {
    if (!u) return "";
    const m = String(u).match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]{20,})/);
    return m ? "https://drive.google.com/thumbnail?id=" + m[1] + "&sz=w800" : u;
  }
  function haptic(t) { try { IN_TG && tg.HapticFeedback.impactOccurred(t || "light"); } catch (e) {} }
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.remove("hidden");
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.add("hidden"), 2200);
  }
  const note = () => S.settings.delivery_note || CFG.DELIVERY_NOTE || "";
  const phone = () => S.settings.phone || CFG.PHONE || "";
  const byId = (id) => S.products.find((p) => p.id === id);
  const canBuy = (p) => p && p.available && p.price > 0;

  // ---------- Katalog ----------
  function setCatalog(data) {
    S.products = (data.products || []).map((p) => ({
      id: String(p.id), name: String(p.name || ""), category: String(p.category || "Boshqa"),
      price: Number(p.price) || 0, old_price: Number(p.old_price) || 0, image: imgUrl(p.image),
      description: String(p.description || ""), available: p.available !== false, popular: !!p.popular,
      video: /^https?:\/\//.test(String(p.video || "")) ? String(p.video) : "",
    })).filter((p) => p.id && p.name);
    // Bo'limlar: jadvaldagi hammasi (tartib bo'yicha) + jadvalda yo'q mahsulot bo'limlari
    const seen = [];
    (data.categories || []).forEach((c) => {
      if (c.icon) ICONS[norm(c.name)] = c.icon;
      if (!seen.some((x) => norm(x) === norm(c.name))) seen.push(c.name);
    });
    S.products.forEach((p) => { if (!seen.some((x) => norm(x) === norm(p.category))) seen.push(p.category); });
    S.cats = seen;
    S.banners = (data.banners || []).map((b) => ({ image: imgUrl(b.image), title: String(b.title || ""), text: String(b.text || ""), category: String(b.category || "") }));
    S.settings = data.settings || {};
    // Katalogda yo'q bo'lib qolgan mahsulotlarni savatdan olib tashlash
    Object.keys(S.cart).forEach((id) => { if (!canBuy(byId(id))) delete S.cart[id]; });
    save("pk_cart", S.cart);
  }

  async function fetchCatalog() {
    if (DEMO) { setCatalog(window.DEMO_CATALOG || { products: [] }); render(); return; }
    const cached = load("pk_catalog", null);
    if (cached) { setCatalog(cached); render(); }
    try {
      const r = await fetch(CFG.API_URL + "?action=catalog&t=" + Date.now());
      const data = await r.json();
      if (!data.ok) throw new Error(data.error || "katalog");
      save("pk_catalog", data); setCatalog(data); render();
    } catch (e) {
      if (!cached) { app.innerHTML = `<div class="empty"><div class="big">📶</div>Katalogni yuklab bo‘lmadi.<br>Internetni tekshirib, qayta oching.<br><br><button class="chip" id="retry">Qayta urinish</button></div>`; $("#retry").onclick = fetchCatalog; }
    }
  }

  // ---------- Savat ----------
  const count = () => Object.values(S.cart).reduce((a, b) => a + b, 0);
  const total = () => Object.entries(S.cart).reduce((s, [id, q]) => s + (byId(id) ? byId(id).price * q : 0), 0);
  function setQty(id, q) {
    if (q <= 0) delete S.cart[id]; else S.cart[id] = Math.min(q, 99);
    save("pk_cart", S.cart); haptic(); render();
    if (S.sheetId) openSheet(S.sheetId);
  }

  // ---------- Ko'rinishlar ----------
  function buyBlock(p) {
    if (!canBuy(p)) return `<button class="add" disabled>${p.available ? "Narxini so‘rang" : "Tez kunda"}</button>`;
    const q = S.cart[p.id] || 0;
    if (!q) return `<button class="add" data-add="${esc(p.id)}">＋ Savatga</button>`;
    return `<div class="step"><button data-dec="${esc(p.id)}">−</button><b>${q}</b><button data-inc="${esc(p.id)}">+</button></div>`;
  }
  function pic(p) {
    let badge = "";
    if (!p.available) badge = `<span class="badge soon">Tez kunda</span>`;
    else if (p.old_price > p.price && p.price > 0) badge = `<span class="badge">−${Math.round((1 - p.price / p.old_price) * 100)}%</span>`;
    const inner = p.image ? `<img src="${esc(p.image)}" alt="" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'emo',textContent:'${emo(p.category)}'}))">` : `<span class="emo">${emo(p.category)}</span>`;
    return `<div class="pic">${inner}${badge}${p.video ? `<span class="vbadge">▶ Video</span>` : ""}</div>`;
  }
  function priceHtml(p) {
    if (!(p.price > 0)) return `<div class="price" style="color:var(--muted);font-size:14px">—</div>`;
    return `<div class="price">${money(p.price)}${p.old_price > p.price ? `<span class="old">${money(p.old_price)}</span>` : ""}</div>`;
  }
  function card(p) {
    return `<div class="card" data-open="${esc(p.id)}">${pic(p)}<div class="info"><div class="name">${esc(p.name)}</div>${priceHtml(p)}<div class="buy">${buyBlock(p)}</div></div></div>`;
  }

  function viewHome() {
    const user = IN_TG && tg.initDataUnsafe && tg.initDataUnsafe.user;
    const hi = user && user.first_name ? `Assalomu alaykum, ${esc(user.first_name)}!` : "Assalomu alaykum!";
    const q = S.q.trim().toLowerCase();
    let list = S.products;
    if (S.cat !== "all") list = list.filter((p) => norm(p.category) === norm(S.cat));
    if (q) list = list.filter((p) => (p.name + " " + p.category + " " + p.description).toLowerCase().includes(q));
    const sale = S.products.filter((p) => p.available && p.old_price > p.price && p.price > 0);
    const pop = S.products.filter((p) => p.available && p.popular);
    const showRows = S.cat === "all" && !q;

    return `
      <div class="hero">
        <div class="hero-top"><img src="logo.png" alt="Panda Kids"><div><div class="hero-hi">${hi}</div><div class="hero-name">${esc(CFG.SHOP_NAME || "Panda Kids")} do‘koni</div></div></div>
        <label class="search"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <input id="q" type="search" placeholder="Kalyaska, lyulka, o‘yinchoq..." value="${esc(S.q)}" autocomplete="off"></label>
      </div>
      ${showRows && S.banners.length ? `<div class="banners">${S.banners.map((b) => `<button class="banner" ${b.category ? `data-cat="${esc(b.category)}"` : ""}>${b.image ? `<img src="${esc(b.image)}" alt="" loading="lazy">` : ""}<div class="b-txt">${b.title ? `<b>${esc(b.title)}</b>` : ""}${b.text ? `<span>${esc(b.text)}</span>` : ""}</div></button>`).join("")}</div>` : ""}
      ${DEMO ? `<div class="demo">🧪 Namuna rejim: buyurtmalar hech qayerga yuborilmaydi.</div>` : ""}
      <div class="cats">
        <button class="chip ${S.cat === "all" ? "on" : ""}" data-cat="all">🐼 Hammasi</button>
        ${S.cats.map((c) => `<button class="chip ${S.cat === c ? "on" : ""}" data-cat="${esc(c)}">${emo(c)} ${esc(c)}</button>`).join("")}
      </div>
      ${showRows && sale.length ? `<div class="sec"><div class="sec-h"><h2>🔥 Chegirmalar</h2><span>${sale.length} ta</span></div><div class="row">${sale.map(card).join("")}</div></div>` : ""}
      ${showRows && pop.length ? `<div class="sec"><div class="sec-h"><h2>⭐ Ko‘p sotilgan</h2></div><div class="row">${pop.map(card).join("")}</div></div>` : ""}
      <div class="sec"><div class="sec-h"><h2>${q ? "Qidiruv natijasi" : S.cat === "all" ? "Barcha mahsulotlar" : esc(S.cat)}</h2><span>${list.length} ta</span></div>
        ${list.length ? `<div class="grid">${list.map(card).join("")}</div>` : q
          ? `<div class="empty"><div class="big">🔍</div>Hech narsa topilmadi</div>`
          : `<div class="empty"><div class="big">${emo(S.cat)}</div>Bu bo‘limdagi mahsulotlar tez orada qo‘shiladi.<br>Do‘konda bor-yo‘qligi va narxini adminlardan so‘rang.${adminBtns()}</div>`}
      </div>
      ${showRows ? contactsHtml() : ""}
      <div class="note">${esc(note())}</div>`;
  }

  // ---------- Aloqa va manzillar ----------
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
    return `<div class="sec"><div class="sec-h"><h2>📍 Aloqa va manzillar</h2></div>
      ${st.map((d) => `<div class="store">
        <b>🏬 ${esc(d.name || "Do‘kon")}</b>
        ${d.address ? `<div>${esc(d.address)}</div>` : ""}
        ${d.landmark ? `<div class="muted">🧭 ${esc(d.landmark)}</div>` : ""}
        ${d.hours ? `<div class="muted">🕘 ${esc(d.hours)}</div>` : ""}
        <div class="c-btns">
          ${phones(d.phone).map((x) => `<a class="c-btn" href="${esc(telHref(x))}">📞 ${esc(x)}</a>`).join("")}
          ${/^https?:/.test(d.location || "") ? `<a class="c-btn" href="${esc(d.location)}" data-ext>🗺 Xaritada</a>` : ""}
        </div></div>`).join("")}
      ${ph.length ? `<div class="store"><b>☎️ Telefonlar</b><div class="c-btns">${ph.map((x) => `<a class="c-btn" href="${esc(telHref(x))}">📞 ${esc(x)}</a>`).join("")}</div></div>` : ""}
      ${(S.settings.admins || []).length ? `<div class="store"><b>💬 Adminlar</b>${adminBtns()}</div>` : ""}
      ${(S.settings.socials || []).length ? `<div class="store"><b>🌐 Bizni kuzating</b><div class="c-btns">${S.settings.socials.map((x) => `<a class="c-btn" href="${esc(x.url)}" ${/^https:\/\/t\.me\//.test(x.url) ? "data-tg" : "data-ext"}>${esc(x.icon)} ${esc(x.label)}</a>`).join("")}</div></div>` : ""}
    </div>`;
  }

  function viewCart() {
    const ids = Object.keys(S.cart);
    const head = `<div class="top">${IN_TG ? "" : `<button class="back" data-go="home">←</button>`}<h1>Savat</h1>${ids.length ? `<button class="link" id="clear">Tozalash</button>` : ""}</div>`;
    if (!ids.length) return head + `<div class="empty"><div class="big">🛒</div>Savat bo‘sh<br><br><button class="chip on" data-go="home">Xaridni boshlash</button></div>`;
    return head + `<div class="list">${ids.map((id) => { const p = byId(id); return `
      <div class="li">${pic(p)}<div class="mid"><div class="name">${esc(p.name)}</div><div class="price" style="font-size:14px">${money(p.price * S.cart[id])}</div></div>
      <div class="step"><button data-dec="${esc(id)}">−</button><b>${S.cart[id]}</b><button data-inc="${esc(id)}">+</button></div></div>`; }).join("")}</div>
      <div class="sum"><div><span>Mahsulotlar (${count()} ta)</span><span>${money(total())}</span></div><div><span>Yetkazib berish</span><span>kelishiladi</span></div><div class="tot"><span>Jami</span><span>${money(total())}</span></div></div>`;
  }

  function viewCheckout() {
    const f = S.form;
    const seg = (key, opts) => `<div class="seg">${opts.map(([v, t]) => `<button data-seg="${key}" data-v="${v}" class="${f[key] === v ? "on" : ""}">${t}</button>`).join("")}</div>`;
    return `<div class="top">${IN_TG ? "" : `<button class="back" data-go="cart">←</button>`}<h1>Rasmiylashtirish</h1></div>
      <div class="form">
        <div class="f" id="f-name"><label>Ismingiz</label><input data-f="name" value="${esc(f.name)}" placeholder="Ism" autocomplete="name"></div>
        <div class="f" id="f-phone"><label>Telefon raqam</label><input data-f="phone" value="${esc(f.phone)}" placeholder="+998 __ ___ __ __" inputmode="tel" autocomplete="tel"></div>
        <div class="f"><label>Olish usuli</label>${seg("delivery", [["yetkazish", "🚚 Yetkazib berish"], ["olib", "🏬 Do‘kondan olib ketish"]])}</div>
        ${f.delivery === "yetkazish" ? `<div class="f" id="f-address"><label>Manzil</label><textarea data-f="address" placeholder="Shahar, ko‘cha, uy, mo‘ljal">${esc(f.address)}</textarea></div>` : ""}
        <div class="f"><label>To‘lov</label>${seg("payment", [["naqd", "💵 Naqd"], ["karta", "💳 Kartaga o‘tkazma"]])}</div>
        <div class="f"><label>Izoh (ixtiyoriy)</label><textarea data-f="comment" placeholder="Rangi, qo‘ng‘iroq vaqti...">${esc(f.comment)}</textarea></div>
      </div>
      <div class="sum"><div class="tot" style="border:0;margin:0;padding:0"><span>Jami</span><span>${money(total())}</span></div><div style="font-size:12px"><span>${esc(note())}</span></div></div>`;
  }

  function viewDone() {
    return `<div class="done"><div class="big">🐼</div><h1>Rahmat!</h1><p>Buyurtmangiz qabul qilindi${S.orderNo ? ` — <b>№${esc(S.orderNo)}</b>` : ""}.</p><p>Operatorimiz tez orada siz bilan bog‘lanadi.</p><br><button class="chip on" data-go="home">Bosh sahifaga</button> <button class="chip" data-go="orders">Buyurtmalarim</button></div>`;
  }

  // ---------- Buyurtmalarim va Profil ----------
  async function loadMe(force) {
    if (DEMO || !IN_TG || S.meLoading || (S.me && !force)) return;
    S.meLoading = true; S.meError = "";
    try {
      const r = await fetch(CFG.API_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ action: "me", initData: tg.initData }) });
      const res = await r.json();
      if (!res.ok) throw new Error(res.error || "Xatolik");
      S.me = res;
      if (res.phone && !S.form.phone) { S.form.phone = res.phone; saveForm(); }
    } catch (e) { S.meError = e.message || "Yuklab bo‘lmadi"; }
    S.meLoading = false;
    if (S.view === "orders" || S.view === "profile") render();
  }
  const ICON = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    cart: '<path d="M5 7h14l-1.2 12.1a1 1 0 0 1-1 .9H7.2a1 1 0 0 1-1-.9z"/><path d="M9 7a3 3 0 0 1 6 0"/>',
    orders: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    profile: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  };
  const svg = (k) => `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${ICON[k]}</svg>`;
  function navHtml() {
    const n = count();
    const tab = (k, label) => `<button class="nav-b ${S.view === k ? "on" : ""}" data-nav="${k}">${svg(k)}${k === "cart" && n ? `<i>${n}</i>` : ""}<span>${label}</span></button>`;
    return tab("home", "Bosh") + tab("search", "Qidiruv") + tab("cart", "Savat") + tab("orders", "Buyurtmalar") + tab("profile", "Profil");
  }
  const statusCls = (st) => /qabul|tasdiq|yetkaz|bajar/i.test(st) ? "ok" : /bekor/i.test(st) ? "no" : "new";
  function viewOrders() {
    const head = `<div class="top"><h1>Buyurtmalarim</h1>${IN_TG && S.me ? `<button class="link" data-reload>Yangilash</button>` : ""}</div>`;
    if (!IN_TG) return head + `<div class="empty"><div class="big">🧾</div>Buyurtmalaringizni ko‘rish uchun do‘konni Telegram'dagi bot orqali oching.</div>`;
    if (!S.me) return head + (S.meError ? `<div class="empty"><div class="big">📶</div>${esc(S.meError)}<br><br><button class="chip" data-reload>Qayta urinish</button></div>` : `<div class="empty"><div class="big">⏳</div>Yuklanmoqda...</div>`);
    const list = S.me.orders || [];
    if (!list.length) return head + `<div class="empty"><div class="big">🧾</div>Hali buyurtma bermagansiz<br><br><button class="chip on" data-go="home">Xaridni boshlash</button></div>`;
    return head + list.map((o) => `<div class="order">
      <div class="o-top"><b>№${esc(o.no)}</b><span class="st ${statusCls(o.status)}">${esc(o.status)}</span></div>
      <div class="muted">${esc(o.date)} · ${esc(o.delivery)}</div>
      <div class="o-items">${esc(o.items).replace(/\n/g, "<br>")}</div>
      <div class="o-tot">${money(o.total)}</div></div>`).join("");
  }
  function viewProfile() {
    const u = (IN_TG && tg.initDataUnsafe && tg.initDataUnsafe.user) || {};
    const name = [u.first_name, u.last_name].filter(Boolean).join(" ") || S.form.name || "Mehmon";
    const ini = name.split(/\s+/).map((x) => x[0] || "").join("").slice(0, 2).toUpperCase();
    const ph = (S.me && S.me.phone) || S.form.phone;
    const f = S.form;
    const help = phones(phone())[0];
    return `<div class="top"><h1>Profil</h1></div>
      <div class="p-card">
        <div class="av">${u.photo_url ? `<img src="${esc(u.photo_url)}" alt="">` : esc(ini)}</div>
        <div><div class="p-name">${esc(name)}</div><div class="p-ph">${ph ? esc(ph) : "Raqam tasdiqlanmagan"}${S.me && S.me.phone ? " ✅" : ""}</div>${u.username ? `<div class="p-ph">@${esc(u.username)}</div>` : ""}</div>
      </div>
      <button class="invite" data-invite><span class="gi">🎁</span><span><b>Do‘stlarni taklif qiling</b><small>Panda Kids botini ulashing</small></span><span class="chev">›</span></button>
      <div class="sec"><div class="sec-h"><h2>👤 Ma’lumotlarim</h2></div>
        <div class="form" style="padding:0">
          <div class="f"><label>Ism</label><input data-f="name" value="${esc(f.name)}" placeholder="Ism" autocomplete="name"></div>
          <div class="f"><label>Telefon</label><input data-f="phone" value="${esc(f.phone)}" placeholder="+998 __ ___ __ __" inputmode="tel"></div>
          <div class="f"><label>📍 Manzilim (yetkazib berish uchun)</label><textarea data-f="address" placeholder="Shahar, ko‘cha, uy, mo‘ljal">${esc(f.address)}</textarea></div>
        </div>
        <div class="muted" style="font-size:12px;margin-top:6px">Bu ma’lumotlar buyurtma berishda avtomatik to‘ldiriladi.</div>
      </div>
      <div class="sec"><div class="menu">
        <button class="mi" data-go="orders"><span>🧾 Buyurtmalarim</span><span class="mv">${S.me ? (S.me.orders || []).length + " ta " : ""}›</span></button>
        <div class="mi"><span>💳 To‘lov usullari</span><span class="mv">Naqd · Kartaga o‘tkazma</span></div>
        ${help ? `<a class="mi" href="${esc(telHref(help))}"><span>📞 Yordam</span><span class="mv">${esc(help)}</span></a>` : ""}
      </div></div>
      ${contactsHtml()}
      <div class="note">Panda Kids · bolalar do‘koni</div>`;
  }

  function render() {
    const v = S.view;
    const keep = [...document.querySelectorAll(".row, .cats, .banners")].map((el) => el.scrollLeft);
    const y = window.scrollY;
    app.innerHTML = v === "home" ? viewHome() : v === "cart" ? viewCart() : v === "checkout" ? viewCheckout() : v === "orders" ? viewOrders() : v === "profile" ? viewProfile() : viewDone();
    const showNav = v !== "checkout";
    $("#nav").innerHTML = showNav ? navHtml() : "";
    $("#nav").classList.toggle("hidden", !showNav);
    document.body.classList.toggle("has-nav", showNav);
    document.querySelectorAll(".row, .cats, .banners").forEach((el, i) => { if (keep[i]) el.scrollLeft = keep[i]; });
    if (S.view === render._last) window.scrollTo(0, y);
    render._last = S.view;
    if (v === "home") {
      const q = $("#q");
      if (render._focus) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); render._focus = false; }
    }
    updateButtons();
  }

  // ---------- Asosiy tugma (Telegram MainButton yoki brauzer tugmasi) ----------
  function mainSpec() {
    const n = count();
    if (S.view === "home") return n ? { text: `Savat · ${n} ta · ${money(total())}`, go: () => go("cart") } : null;
    if (S.view === "cart") return n ? { text: "Rasmiylashtirish →", go: () => go("checkout") } : null;
    if (S.view === "checkout") return { text: S.sending ? "Yuborilmoqda..." : `Buyurtma berish · ${money(total())}`, go: submit, busy: S.sending };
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
      S.view === "home" ? tg.BackButton.hide() : tg.BackButton.show();
      return;
    }
    const bar = $("#fbar"), b = $("#fbtn");
    if (!s) { bar.classList.add("hidden"); return; }
    bar.classList.remove("hidden"); b.textContent = s.text; b.disabled = !!s.busy;
  }
  function onMain() { const s = mainSpec(); if (s && !s.busy) s.go(); }
  function goBack() {
    if (S.sheetId) return closeSheet();
    go(S.view === "checkout" ? "cart" : "home");
  }
  function go(v) {
    S.view = v; closeSheet(); render(); window.scrollTo(0, 0);
    if (v === "orders" || v === "profile") loadMe(v === "orders");
  }
  function saveForm() { save("pk_form", { name: S.form.name, phone: S.form.phone, delivery: S.form.delivery, address: S.form.address, payment: S.form.payment }); }

  // ---------- Mahsulot oynasi ----------
  function openSheet(id) {
    const p = byId(id); if (!p) return;
    S.sheetId = id;
    const el = $("#sheet");
    el.innerHTML = `<div class="sheet-in" style="position:relative"><button class="x" data-close>✕</button>${pic(p)}<div class="body"><h3>${esc(p.name)}</h3>${priceHtml(p)}<div class="desc">${esc(p.description || p.category)}</div>${p.video ? `<a class="vbtn" href="${esc(p.video)}" data-ext><span class="vplay">▶</span><span><b>To‘liq video obzorni ko‘ring</b><small>Instagram'da ochiladi</small></span></a>` : ""}${buyBlock(p)}</div></div>`;
    el.classList.remove("hidden");
    if (IN_TG) tg.BackButton.show();
  }
  function closeSheet() { S.sheetId = null; $("#sheet").classList.add("hidden"); if (IN_TG && S.view === "home") tg.BackButton.hide(); }

  // ---------- Buyurtma ----------
  function validate() {
    const f = S.form; let ok = true;
    const mark = (id, bad) => { const el = $("#" + id); if (el) el.classList.toggle("err", bad); if (bad) ok = false; };
    mark("f-name", f.name.trim().length < 2);
    mark("f-phone", f.phone.replace(/\D/g, "").length < 9);
    if (f.delivery === "yetkazish") mark("f-address", f.address.trim().length < 5);
    return ok;
  }
  async function submit() {
    if (!validate()) { toast("Iltimos, qizil joylarni to‘ldiring"); try { IN_TG && tg.HapticFeedback.notificationOccurred("error"); } catch (e) {} return; }
    save("pk_form", { name: S.form.name, phone: S.form.phone, delivery: S.form.delivery, address: S.form.address, payment: S.form.payment });
    const payload = {
      action: "order", initData: IN_TG ? tg.initData : "",
      items: Object.entries(S.cart).map(([id, qty]) => ({ id, qty })),
      name: S.form.name.trim(), phone: S.form.phone.trim(), delivery: S.form.delivery,
      address: S.form.delivery === "yetkazish" ? S.form.address.trim() : "", comment: S.form.comment.trim(), payment: S.form.payment,
    };
    S.sending = true; updateButtons();
    try {
      let res;
      if (DEMO) { await new Promise((r) => setTimeout(r, 700)); res = { ok: true, order: "DEMO" }; }
      else {
        // text/plain — Apps Script uchun "oddiy" so'rov (CORS preflight bo'lmaydi)
        const r = await fetch(CFG.API_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) });
        res = await r.json();
      }
      if (!res.ok) throw new Error(res.error || "Xatolik");
      S.orderNo = res.order; S.cart = {}; save("pk_cart", {}); S.form.comment = ""; S.me = null;
      try { IN_TG && tg.HapticFeedback.notificationOccurred("success"); } catch (e) {}
      S.sending = false; go("done");
    } catch (e) {
      S.sending = false; updateButtons();
      toast(e.message && e.message.length < 120 ? e.message : "Yuborib bo‘lmadi. Internetni tekshirib, qayta bosing.");
    }
  }

  // ---------- Hodisalar ----------
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-tg], a[data-ext]");
    if (a && IN_TG) {
      e.preventDefault();
      if (a.dataset.tg !== undefined && tg.openTelegramLink) tg.openTelegramLink(a.href); else tg.openLink(a.href);
      return;
    }
    const t = e.target.closest("button, [data-open]");
    if (!t) { if (e.target.id === "sheet") closeSheet(); return; }
    const d = t.dataset;
    if (d.add) { e.stopPropagation(); setQty(d.add, 1); haptic("medium"); return; }
    if (d.inc) { e.stopPropagation(); setQty(d.inc, (S.cart[d.inc] || 0) + 1); return; }
    if (d.dec) { e.stopPropagation(); setQty(d.dec, (S.cart[d.dec] || 0) - 1); return; }
    if (d.nav) {
      haptic();
      if (d.nav === "search") { S.cat = "all"; if (S.view !== "home") go("home"); const q = $("#q"); if (q) { q.focus(); q.scrollIntoView({ block: "center" }); } return; }
      go(d.nav); return;
    }
    if (d.reload !== undefined) { S.me = null; S.meError = ""; render(); loadMe(true); return; }
    if (d.invite !== undefined) {
      const share = "https://t.me/share/url?url=" + encodeURIComponent("https://t.me/" + BOT) + "&text=" + encodeURIComponent("Panda Kids — bolalar uchun hamma narsa bir joyda 🐼");
      if (IN_TG && tg.openTelegramLink) tg.openTelegramLink(share); else window.open(share, "_blank");
      return;
    }
    if (d.cat) { S.cat = d.cat; haptic(); render(); return; }
    if (d.go) { go(d.go); return; }
    if (d.seg) { S.form[d.seg] = d.v; haptic(); render(); return; }
    if (d.close !== undefined) { closeSheet(); return; }
    if (d.open) { openSheet(d.open); return; }
    if (t.id === "clear") { S.cart = {}; save("pk_cart", {}); render(); return; }
    if (t.id === "fbtn") onMain();
  });
  document.addEventListener("input", (e) => {
    const t = e.target;
    if (t.id === "q") { S.q = t.value; render._focus = true; render(); return; }
    if (t.dataset.f) { S.form[t.dataset.f] = t.value; const box = t.closest(".f"); if (box) box.classList.remove("err"); if (t.dataset.f !== "comment") saveForm(); }
  });

  // ---------- Boshlash ----------
  if (IN_TG) {
    tg.ready(); tg.expand();
    try { tg.setHeaderColor("#FCBA12"); tg.setBackgroundColor(tg.colorScheme === "dark" ? "#121212" : "#F6F6F4"); } catch (e) {}
    if (tg.colorScheme === "dark") document.documentElement.classList.add("dark");
    $("#fbar").classList.add("hidden");
    tg.MainButton.onClick(onMain);
    tg.BackButton.onClick(goBack);
    const u = tg.initDataUnsafe && tg.initDataUnsafe.user;
    if (u && !S.form.name) S.form.name = [u.first_name, u.last_name].filter(Boolean).join(" ");
  }
  app.innerHTML = `<div class="empty"><div class="big">🐼</div>Yuklanmoqda...</div>`;
  fetchCatalog();
})();
