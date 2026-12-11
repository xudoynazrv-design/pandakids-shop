// Panda Kids — vizual effektlar (yengil: faqat transform/opacity, GPU'da ishlaydi).
// app.js shu funksiyalarni window.FX orqali chaqiradi. «Kamroq harakat» yoqilgan telefonlarda o'chadi.
(function () {
  const RM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const raf = (f) => requestAnimationFrame(f);
  const FX = { off: RM };

  // 1) Savatga uchish: rasm nusxasi pastdagi savat belgisiga uchadi, son sakraydi
  FX.fly = function (from) {
    const cart = document.querySelector("#nav [data-nav='cart']");
    setTimeout(() => { const c = document.querySelector("#nav [data-nav='cart']"); if (c) { c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump"); } }, RM ? 0 : 600);
    if (RM || !from || !cart) return;
    const a = from.getBoundingClientRect(), b = cart.getBoundingClientRect();
    if (!a.width) return;
    const img = from.tagName === "IMG" ? from : from.querySelector("img");
    const el = document.createElement("div");
    el.className = "fx-fly";
    const s = Math.min(a.width, a.height, 120);
    el.style.cssText = `left:${a.left + a.width / 2 - s / 2}px;top:${a.top + a.height / 2 - s / 2}px;width:${s}px;height:${s}px;` + (img ? `background-image:url("${img.currentSrc || img.src}")` : "");
    document.body.appendChild(el);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    el.animate([{ transform: "translate(0,0) scale(1)", opacity: 1 }, { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 80}px) scale(.6)`, opacity: 1, offset: 0.5 }, { transform: `translate(${dx}px,${dy}px) scale(.12)`, opacity: 0.4 }],
      { duration: 650, easing: "cubic-bezier(.5,0,.75,0)" }).onfinish = () => el.remove();
  };

  // 2) Yurakcha portlashi
  FX.hearts = function (btn) {
    if (RM || !btn) return;
    btn.classList.remove("pop"); void btn.offsetWidth; btn.classList.add("pop");
    const r = btn.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    for (let i = 0; i < 8; i++) {
      const h = document.createElement("span");
      h.className = "fx-heart"; h.textContent = "❤";
      h.style.cssText = `left:${cx - 7}px;top:${cy - 7}px`;
      document.body.appendChild(h);
      const ang = (Math.PI * 2 * i) / 8 + Math.random() * 0.5, d = 28 + Math.random() * 22;
      h.animate([{ transform: "translate(0,0) scale(.4)", opacity: 1 }, { transform: `translate(${Math.cos(ang) * d}px,${Math.sin(ang) * d}px) scale(1)`, opacity: 0 }],
        { duration: 600 + Math.random() * 200, easing: "cubic-bezier(.2,.7,.3,1)" }).onfinish = () => h.remove();
    }
  };

  // 6) Konfetti (buyurtma berilganda)
  FX.confetti = function () {
    if (RM) return;
    const C = ["#FCBA12", "#FF6B6B", "#4DABF7", "#51CF66", "#CC5DE8", "#FF922B"];
    const w = innerWidth, frag = document.createDocumentFragment(), list = [];
    for (let i = 0; i < 70; i++) {
      const c = document.createElement("i");
      c.className = "fx-conf";
      c.style.cssText = `left:${Math.random() * w}px;background:${C[i % C.length]};${i % 3 ? "" : "border-radius:50%;"}`;
      frag.appendChild(c); list.push(c);
    }
    document.body.appendChild(frag);
    list.forEach((c) => {
      const x = (Math.random() - 0.5) * 160, r = Math.random() * 720 - 360;
      c.animate([{ transform: "translate(0,-20px) rotate(0)", opacity: 1 }, { transform: `translate(${x}px,${innerHeight + 40}px) rotate(${r}deg)`, opacity: 0.9 }],
        { duration: 1600 + Math.random() * 1400, delay: Math.random() * 300, easing: "cubic-bezier(.25,.6,.5,1)" }).onfinish = () => c.remove();
    });
  };

  // 5) Mahsulot oynasi bosilgan kartochkadan «kattalashib» ochiladi (FLIP)
  let lastRect = null;
  FX.mark = function (cardEl) { const p = cardEl && cardEl.querySelector(".pic"); lastRect = p ? p.getBoundingClientRect() : null; };
  FX.openSheet = function (sheet) {
    const pic = sheet && sheet.querySelector(".sheet-in > .pic, .sheet-in .gal-wrap, .sheet-in .pic");
    const r = lastRect; lastRect = null;
    if (RM || !pic || !r) { sheet && sheet.classList.add("fx-up"); return; }
    const b = pic.getBoundingClientRect();
    if (!b.width) return;
    pic.animate([{ transform: `translate(${r.left - b.left}px,${r.top - b.top}px) scale(${r.width / b.width},${r.height / b.height})`, transformOrigin: "0 0", borderRadius: "16px" },
      { transform: "none", transformOrigin: "0 0", borderRadius: "0" }], { duration: 380, easing: "cubic-bezier(.2,.8,.2,1)" });
    const body = sheet.querySelector(".body");
    body && body.animate([{ opacity: 0, transform: "translateY(24px)" }, { opacity: 1, transform: "none" }], { duration: 380, delay: 80, easing: "ease-out", fill: "backwards" });
  };

  // 15) Narx «aylanib» yangilanadi
  FX.countUp = function (el, from, to) {
    if (RM || !el || from === to || !from) return;
    const t0 = performance.now(), D = 450, fmt = (n) => String(Math.round(n / 1000) * 1000).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    const node = [...el.childNodes].find((n) => n.nodeType === 3 && /\d/.test(n.textContent));
    if (!node) return;
    const tail = node.textContent.replace(/^[\d\s ]+/, "");
    const step = (now) => { const k = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - k, 3); node.textContent = fmt(from + (to - from) * e) + tail; if (k < 1) raf(step); };
    raf(step);
  };

  // 11) To'liq ekranda rasm: 2 barmoq bilan kattalashtirish, ikki marta bosish, surib almashtirish
  FX.zoom = function (urls, start) {
    if (!urls || !urls.length) return;
    let i = start || 0, sc = 1, tx = 0, ty = 0;
    const ov = document.createElement("div");
    ov.className = "fx-zoom";
    ov.innerHTML = `<button class="fx-zx" aria-label="close">✕</button><img alt=""><div class="fx-zn"></div>`;
    document.body.appendChild(ov);
    const img = ov.querySelector("img"), num = ov.querySelector(".fx-zn");
    const show = () => { img.src = urls[i]; sc = 1; tx = ty = 0; apply(); num.textContent = urls.length > 1 ? `${i + 1} / ${urls.length}` : ""; };
    const apply = () => { img.style.transform = `translate(${tx}px,${ty}px) scale(${sc})`; };
    const close = () => { ov.classList.add("out"); setTimeout(() => ov.remove(), 180); };
    ov.querySelector(".fx-zx").onclick = close;
    const P = new Map(); let d0 = 0, s0 = 1, sx = 0, sy = 0, lastTap = 0, moved = false;
    ov.addEventListener("pointerdown", (e) => { if (e.target.closest(".fx-zx")) return; ov.setPointerCapture(e.pointerId); P.set(e.pointerId, e); moved = false; if (P.size === 2) { const [a, b] = [...P.values()]; d0 = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); s0 = sc; } else { sx = e.clientX - tx; sy = e.clientY - ty; } });
    ov.addEventListener("pointermove", (e) => {
      if (!P.has(e.pointerId)) return; P.set(e.pointerId, e); moved = true;
      if (P.size === 2) { const [a, b] = [...P.values()]; sc = Math.min(4, Math.max(1, s0 * Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) / (d0 || 1))); apply(); }
      else if (P.size === 1) { tx = e.clientX - sx; ty = sc > 1 ? e.clientY - sy : 0; apply(); }
    });
    ov.addEventListener("pointerup", (e) => {
      P.delete(e.pointerId);
      if (P.size) return;
      const now = Date.now();
      if (!moved) { if (now - lastTap < 300) { sc = sc > 1 ? 1 : 2.5; tx = ty = 0; apply(); } else if (e.target === ov) close(); lastTap = now; return; }
      if (sc <= 1.05) { if (tx < -70 && i < urls.length - 1) { i++; show(); return; } if (tx > 70 && i > 0) { i--; show(); return; } tx = 0; ty = 0; sc = 1; apply(); }
    });
    show();
  };

  // 8) Mavsumiy bezak: qish — yengil qor (18 ta parcha, CSS animatsiya)
  FX.season = function (on) {
    const old = document.getElementById("fx-snow");
    const m = new Date().getMonth(), winter = m === 11 || m <= 1;
    if (!on || !winter || RM) { old && old.remove(); return; }
    if (old) return;
    const s = document.createElement("div"); s.id = "fx-snow"; s.setAttribute("aria-hidden", "true");
    let h = "";
    for (let i = 0; i < 18; i++) h += `<i style="left:${(i * 5.6 + Math.random() * 4).toFixed(1)}%;animation-duration:${(9 + Math.random() * 9).toFixed(1)}s;animation-delay:-${(Math.random() * 15).toFixed(1)}s;font-size:${(8 + Math.random() * 9).toFixed(0)}px;opacity:${(0.45 + Math.random() * 0.45).toFixed(2)}">❄</i>`;
    s.innerHTML = h;
    document.body.appendChild(s);
  };

  // 19) Pastga tortib yangilash (faqat sahifa eng tepasida)
  FX.ptr = function (onRefresh) {
    if (FX._ptr) return; FX._ptr = 1;
    const ind = document.createElement("div"); ind.id = "fx-ptr"; ind.innerHTML = "<span>🐼</span>";
    document.body.appendChild(ind);
    let y0 = null, d = 0, busy = false;
    addEventListener("touchstart", (e) => { if (!FX.ptrOn || busy || scrollY > 0 || e.touches.length > 1 || document.querySelector("#sheet:not(.hidden), .fx-zoom, #ask")) { y0 = null; return; } y0 = e.touches[0].clientY; d = 0; }, { passive: true });
    addEventListener("touchmove", (e) => {
      if (y0 == null) return;
      d = Math.max(0, e.touches[0].clientY - y0);
      if (d > 4 && scrollY <= 0) { const k = Math.min(1, d / 110); ind.style.transform = `translate(-50%,${Math.min(d, 110) * 0.7}px) rotate(${d * 3}deg)`; ind.style.opacity = k; }
    }, { passive: true });
    addEventListener("touchend", async () => {
      if (y0 == null) return; y0 = null;
      if (d > 90) {
        busy = true; ind.classList.add("spin"); ind.style.transform = "translate(-50%,60px)";
        try { await onRefresh(); } catch (e) {}
        busy = false; ind.classList.remove("spin");
      }
      ind.style.transform = ""; ind.style.opacity = 0;
    }, { passive: true });
  };

  window.FX = FX;
})();
