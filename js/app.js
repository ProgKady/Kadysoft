/* Kadysoft site engine — you normally edit only js/data.js */
(() => {
  const D = window.KADY, I = window.ICONS;
  let L = localStorage.getItem("kady-lang") || D.defaultLang;
  const T = o => (o == null ? "" : typeof o === "string" ? o : (o[L] || o.en));
  const U = k => T(D.ui[k]);
  const ico = (n, c = "") => `<svg class="ico ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n] || ""}</svg>`;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const page = document.body.dataset.page;
  const prodHref = p => p.page || `product.html?p=${p.slug}`;
  const head = (k, t, d) => `<div class="sh rv"><span class="kick">${k}</span><h2>${t}</h2>${d ? `<p>${d}</p>` : ""}</div>`;
  let d = 0; const dl = () => `style="--d:${(d++ % 6) * 0.08}s"`;

  /* ---------- pieces ---------- */
  const productCard = p => `<a class="card tilt rv" ${dl()} style="--pc:${p.color}" href="${prodHref(p)}">
    <span class="tag">${U(p.status)}</span>
    <div class="ib">${ico(p.icon)}</div><h3>${p.name}</h3><p>${T(p.tag)}</p>
    <span class="more">${U("details")} ${ico("arrow")}</span></a>`;
  const serviceCard = s => `<div class="card tilt rv" ${dl()} style="--pc:${s.color}"><div class="ib">${ico(s.icon)}</div><h3>${T(s.title)}</h3><p>${T(s.desc)}</p></div>`;
  const valueCard = v => `<div class="card tilt rv" ${dl()}><div class="ib">${ico(v.icon)}</div><h3>${T(v.title)}</h3><p>${T(v.desc)}</p></div>`;
  const stats = () => `<div class="stats">${D.stats.map(s => `<div class="stat rv" ${dl()}><b><span data-count="${s.n}">0</span>${s.plus ? "+" : ""}</b><span>${T(s.label)}</span></div>`).join("")}</div>`;
  const cta = () => `<section class="s"><div class="wrap"><div class="cband rv"><h2>${U("cta_t")}</h2><p>${U("cta_d")}</p><a class="btn p" href="contact.html">${U("start")} ${ico("arrow")}</a></div></div></section>`;
  const pageHero = (t, p) => `<section class="page-hero"><div class="wrap"><h1 class="rv"><span class="grad">${t}</span></h1><p class="rv">${p}</p></div></section>`;

  /* ---------- pages ---------- */
  const pages = {
    home() {
      const spot = D.products.find(p => p.page) || D.products[0];
      return `
      <section class="hero"><div class="wrap">
        <div>
          <div class="pill rv"><i></i>${U("hero_badge")}</div>
          <h1 class="rv">${U("hero_h1a")}<br><span class="grad">${U("hero_h1b")}</span></h1>
          <p class="lead rv">${U("hero_lead")}</p>
          <div class="cta rv"><a class="btn p" href="products.html">${U("explore")} ${ico("arrow")}</a><a class="btn g" href="contact.html">${U("start")}</a>
          ${D.site.video ? `<button class="btn g" id="vidBtn">${ico("play")} ${U("watch")}</button>` : ""}</div>
        </div>
        <div id="heroEagle" class="stage rv" aria-hidden="true">
          <span class="hud h1"><b>AI</b> agents</span><span class="hud h2"><b>3D</b> engine</span><span class="hud h3"><b>60</b> FPS</span><span class="hud h4"><b>30+</b> langs</span>
        </div>
      </div><a class="scue" href="#next" aria-label="scroll"><i></i></a></section>
      <div class="wrap" id="next">${stats()}</div>
      <section class="s" style="padding-top:40px"><div class="marq"><div>${[...D.tech, ...D.tech].map(x => `<span class="chip">${x}</span>`).join("")}</div></div>
        <div class="marq m2"><div>${[...D.tech].reverse().concat([...D.tech].reverse()).map(x => `<span class="chip">${x}</span>`).join("")}</div></div></section>
      <section class="s"><div class="wrap">${head(U("kick_products"), U("t_products"), U("d_products"))}
        <div class="grid pgrid">${D.products.map(productCard).join("")}</div></div></section>
      <section class="s"><div class="wrap spot">
        <div class="rv"><span class="kick">${U("kick_spot")}</span><h2 style="font-size:clamp(1.8rem,3.6vw,2.7rem);margin-bottom:12px">${spot.name}</h2>
          <p style="color:var(--mu)">${T(spot.desc)}</p>
          <ul class="list">${spot.features.map(f => `<li>${ico("check")}<span>${T(f)}</span></li>`).join("")}</ul>
          <a class="btn p" href="${prodHref(spot)}">${U("open_page")} ${ico("arrow")}</a></div>
        <div class="imgs rv"><div class="glowbg"></div>${spot.images.slice(0, 4).map(i => `<img src="${i}" alt="${spot.name}" loading="lazy" data-lb onerror="this.src='assets/img/product-1.png'">`).join("")}</div>
      </div></section>
      <section class="s"><div class="wrap">${head(U("kick_services"), U("t_services"), U("d_services"))}
        <div class="grid g3 bento">${D.services.map(serviceCard).join("")}</div></div></section>
      <section class="s"><div class="wrap">${head("", U("process_t"))}<div class="steps">${D.process.map((p, i) => `<div class="step rv" ${dl()}><i>0${i + 1}</i><h3>${T(p.title)}</h3><p>${T(p.desc)}</p></div>`).join("")}</div></div></section>
      <section class="s"><div class="wrap">${head(U("kick_why"), U("t_why"))}<div class="grid g4">${D.values.map(valueCard).join("")}</div></div></section>
      ${cta()}`;
    },
    products() {
      return pageHero(U("p_t"), U("p_d")) + `<section class="s"><div class="wrap"><div class="grid pgrid">${D.products.map(productCard).join("")}</div></div></section>` + cta();
    },
    services() {
      return pageHero(U("s_t"), U("s_d")) + `<section class="s"><div class="wrap"><div class="grid g3">${D.services.map(serviceCard).join("")}</div></div></section>
      <section class="s"><div class="wrap">${head("", U("process_t"))}<div class="tl">${D.process.map((p, i) => `<div class="it rv"><i>0${i + 1}</i><h3>${T(p.title)}</h3><p>${T(p.desc)}</p></div>`).join("")}</div></div></section>` + cta();
    },
    about() {
      const A = D.about;
      return pageHero(U("a_t"), U("a_d")) + `
      <section class="s"><div class="wrap grid g2" style="align-items:center">
        <div class="rv"><span class="kick">${U("story_t")}</span>${T(A.story).map(p => `<p style="margin-bottom:14px;color:var(--mu)">${p}</p>`).join("")}</div>
        <div class="grid">
          <div class="card tilt rv"><div class="ib">${ico("target")}</div><h3>${U("mission_t").split("&")[0].trim()}</h3><p>${T(A.mission)}</p></div>
          <div class="card tilt rv"><div class="ib">${ico("eye")}</div><h3>${L === "ar" ? "الرؤية" : "Vision"}</h3><p>${T(A.vision)}</p></div>
        </div></div></section>
      <div class="wrap">${stats()}</div>
      <section class="s"><div class="wrap">${head("", U("values_t"))}<div class="grid g4">${D.values.map(valueCard).join("")}</div></div></section>
      <section class="s"><div class="wrap">${head("", U("time_t"))}<div class="tl">${A.timeline.map(t => `<div class="it rv"><i>${t.year.slice(2)}</i><h3>${t.year} · ${T(t.title)}</h3><p>${T(t.desc)}</p></div>`).join("")}</div></div></section>
      <section class="s"><div class="wrap">${head("", U("team_t"))}<div class="grid g4 team">${A.team.map(m => `<div class="card tilt rv"><img class="avatar" src="${m.avatar}" alt=""><h3>${T(m.name)}</h3><p>${T(m.role)}</p></div>`).join("")}</div></div></section>` + cta();
    },
    contact() {
      const S = D.site;
      const row = (i, l, v, h) => `<div class="cinfo"><div class="ib">${ico(i)}</div><div><small style="color:var(--mu)">${l}</small><div style="color:var(--hd);font-weight:700">${h ? `<a href="${h}">${v}</a>` : v}</div></div></div>`;
      return pageHero(U("c_t"), U("c_d")) + `<section class="s"><div class="wrap grid g2">
        <div class="card rv">${row("mail", "Email", S.email, "mailto:" + S.email)}${row("phone", "Phone", S.phone, "tel:" + S.phone.replace(/\s/g, ""))}${row("pin", "Location", T(S.address))}
          <div class="soc">${S.social.map(s => `<a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.label}">${ico(s.icon)}</a>`).join("")}</div></div>
        <form class="card cform rv" id="cf"><input name="name" placeholder="${U("f_name")}" required><input name="email" type="email" placeholder="${U("f_email")}" required>
          <input name="topic" placeholder="${U("f_topic")}"><textarea name="message" rows="5" placeholder="${U("f_msg")}" required></textarea>
          <button class="btn p" type="submit">${U("f_send")} ${ico("arrow")}</button><small id="cfm" style="color:var(--c)"></small></form>
      </div></section>`;
    },
    product() {
      const p = D.products.find(x => x.slug === new URLSearchParams(location.search).get("p"));
      if (!p) return pages.notfound();
      document.title = `${p.name} — Kadysoft`;
      const others = D.products.filter(x => x !== p).slice(0, 3);
      return `<section class="page-hero"><div class="wrap"><div class="ib float" style="--pc:${p.color};width:76px;height:76px;margin:0 auto 18px;border-radius:22px;display:grid;place-items:center;font-size:2.2rem;color:${p.color};background:color-mix(in srgb,${p.color} 15%,transparent)">${ico(p.icon)}</div>
        <h1><span class="grad">${p.name}</span></h1><p style="margin-top:10px">${T(p.tag)}</p></div></section>
        <section class="s"><div class="wrap grid g2" style="align-items:start"><div class="rv"><p style="color:var(--mu)">${T(p.desc)}</p>
          <h3 style="margin:22px 0 4px">${U("features")}</h3><ul class="list">${p.features.map(f => `<li>${ico("check")}<span>${T(f)}</span></li>`).join("")}</ul>
          <div class="cta" style="display:flex;gap:12px;flex-wrap:wrap">${(p.links || []).map(l => `<a class="btn p" href="${l.url}" target="_blank" rel="noopener">${ico(l.icon || "arrow")} ${T(l.label)}</a>`).join("")}<a class="btn g" href="contact.html">${U("start")}</a></div></div>
          <div class="rv"><div class="gal">${p.images.map(i => `<img src="${i}" alt="${p.name}" loading="lazy" data-lb onerror="this.src='assets/img/product-1.png'">`).join("")}</div></div></div></section>
        <section class="s"><div class="wrap">${head("", U("more_products"))}<div class="grid pgrid">${others.map(productCard).join("")}</div></div></section>`;
    },
    notfound() {
      return pageHero(U("nf_t"), U("nf_d")) + `<div class="wrap" style="text-align:center;padding:30px 0 80px"><a class="btn p" href="index.html">${U("back_home")}</a></div>`;
    }
  };

  /* ---------- layout ---------- */
  function layout() {
    const S = D.site;
    $("#header").innerHTML = `<header class="hdr"><div class="wrap">
      <a class="logo" href="index.html"><img src="assets/logo.png" alt="">${S.name}</a>
      <nav class="nav" id="nav">${D.nav.map(n => `<a href="${n.href}" class="${n.page === page ? "on" : ""}">${T(n.label)}</a>`).join("")}</nav>
      <div class="tools"><button class="ibtn" id="lang" title="Language">${L === "en" ? "ع" : "EN"}</button>
      <button class="ibtn" id="theme" title="Theme">${ico(document.documentElement.classList.contains("light") ? "moon" : "sun")}</button>
      <a class="btn p hide-m" href="contact.html" style="padding:9px 18px">${U("start")}</a>
      <button class="ibtn burger" id="burger" aria-label="Menu">${ico("menu")}</button></div></div></header>`;
    $("#footer").innerHTML = `<footer class="ftr"><div class="wrap"><div class="fg">
      <div><a class="logo" href="index.html"><img src="assets/logo.png" alt="">${S.name}</a><p style="color:var(--mu);margin-top:12px;max-width:340px">${U("foot_about")}</p>
        <div class="soc">${S.social.map(s => `<a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.label}">${ico(s.icon)}</a>`).join("")}</div></div>
      <div><h4>${U("foot_links")}</h4>${D.nav.map(n => `<a href="${n.href}">${T(n.label)}</a>`).join("")}</div>
      <div><h4>${U("foot_prod")}</h4>${D.products.map(p => `<a href="${prodHref(p)}">${p.name}</a>`).join("")}</div>
      <div><h4>${U("foot_touch")}</h4><a href="mailto:${S.email}">${S.email}</a><a href="tel:${S.phone.replace(/\s/g, "")}">${S.phone}</a><a>${T(S.address)}</a></div></div>
      <div class="copy">© ${new Date().getFullYear()} ${S.name}. ${U("rights")}</div></div></footer>`;
    $("#lang").onclick = () => { L = L === "en" ? "ar" : "en"; localStorage.setItem("kady-lang", L); mount(); };
    $("#theme").onclick = () => { document.documentElement.classList.toggle("light"); document.documentElement.classList.toggle("dark"); localStorage.setItem("kady-theme", document.documentElement.classList.contains("light") ? "light" : "dark"); layout(); };
    $("#burger").onclick = () => $("#nav").classList.toggle("open");
  }

  /* ---------- effects ---------- */
  let io;
  function fx() {
    io && io.disconnect();
    io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("on"); $$("[data-count]", e.target).forEach(count); io.unobserve(e.target); } }), { threshold: .12 });
    $$(".rv").forEach(e => io.observe(e));
    $$(".tilt").forEach(el => {
      el.addEventListener("mousemove", e => { const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; el.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`; });
      el.addEventListener("mouseleave", () => el.style.transform = "");
    });
    $$("[data-lb]").forEach(im => im.onclick = () => { const b = $("#lb"); $("img", b).src = im.src; b.classList.add("on"); });
    const f = $("#cf"); if (f) f.onsubmit = async e => {
      e.preventDefault(); const v = Object.fromEntries(new FormData(f)), m = $("#cfm");
      if (D.site.formAction) { try { await fetch(D.site.formAction, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(f) }); m.textContent = U("f_ok"); f.reset(); } catch (_) { m.textContent = "Error"; } }
      else { m.textContent = U("f_cmail"); location.href = `mailto:${D.site.email}?subject=${encodeURIComponent(v.topic || "Kadysoft")}&body=${encodeURIComponent(v.message + "\n\n" + v.name + " <" + v.email + ">")}`; }
    };
    const vb = $("#vidBtn"); if (vb) vb.onclick = () => openVideo();
  }
  function count(el) { if (el.dataset.d) return; el.dataset.d = 1; const to = +el.dataset.count; let n = 0; (function s() { n += Math.ceil(to / 40); el.textContent = Math.min(n, to); if (n < to) requestAnimationFrame(s); })(); }
  function openVideo() {
    const u = D.site.video, m = u.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/), b = $("#lb");
    b.innerHTML = m ? `<iframe src="https://www.youtube.com/embed/${m[1]}?autoplay=1" style="width:min(960px,94vw);aspect-ratio:16/9;border:0;border-radius:14px" allow="autoplay;fullscreen" allowfullscreen></iframe>` : `<video src="${u}" controls autoplay style="max-width:94vw;max-height:86vh;border-radius:14px"></video>`;
    b.classList.add("on");
  }

  function bgParticles() {
    if ($("#bgc")) return; const cv = document.createElement("canvas"); cv.id = "bgc"; document.body.prepend(cv); const x = cv.getContext("2d"); let W, H, P;
    const rs = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; P = Array.from({ length: Math.min(55, W / 25) }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 })); }; rs(); addEventListener("resize", rs);
    (function f() { x.clearRect(0, 0, W, H); P.forEach((p, i) => { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1; x.fillStyle = "#3b9cff"; x.beginPath(); x.arc(p.x, p.y, 1.4, 0, 7); x.fill(); for (let j = i + 1; j < P.length; j++) { const q = P[j], dd = Math.hypot(p.x - q.x, p.y - q.y); if (dd < 120) { x.strokeStyle = `rgba(167,139,250,${.8 * (1 - dd / 120)})`; x.lineWidth = .5; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(q.x, q.y); x.stroke(); } } }); requestAnimationFrame(f); })();
  }

  function initEagle() {
    if (!window.THREE) return;
    window.__eg = 1; const cv = document.createElement("canvas"); cv.id = "eagleCv"; cv.setAttribute("aria-hidden", "true"); document.body.prepend(cv);
    const anchor = { getBoundingClientRect: () => { const a = $("#heroEagle"); return a ? a.getBoundingClientRect() : { width: 0 }; } };
    const fallback = () => { if (window.KadyEagle) { const c2 = cv.cloneNode(); cv.replaceWith(c2); window.KadyEagle(c2, anchor); } };
    if (window.KadyGLB) window.KadyGLB(cv, anchor, { key: "bird", url: "assets/models/bird.glb", size: 6.4, yaw: -.5, onError: fallback }); else fallback();
  }
  /* cursor spotlight on cards + magnetic buttons */
  addEventListener("pointermove", e => { const c = e.target.closest && e.target.closest(".card,.step,.stat"); if (c) { const r = c.getBoundingClientRect(); c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px"); } }, { passive: true });

  /* ---------- boot ---------- */
  function mount() {
    d = 0;
    document.documentElement.lang = L; document.documentElement.dir = L === "ar" ? "rtl" : "ltr";
    layout();
    $("#app").innerHTML = (pages[page] || pages.notfound)();
    const h1 = $("#app h1"); if (page !== "product") document.title = `${page === "home" ? "Kadysoft — " + U("hero_h1a") : (h1 ? h1.textContent : "") + " — Kadysoft"}`;
    fx(); if (!window.__eg) initEagle();
  }
  if (localStorage.getItem("kady-theme") === "light") { document.documentElement.classList.remove("dark"); document.documentElement.classList.add("light"); }
  document.body.insertAdjacentHTML("beforeend", `<div id="prog"></div><div class="lb" id="lb" onclick="if(event.target===this){this.classList.remove('on');this.innerHTML='<img>'}"><img></div>`);
  addEventListener("scroll", () => { const h = document.documentElement; $("#prog").style.width = h.scrollTop / (h.scrollHeight - h.clientHeight) * 100 + "%"; });
  bgParticles(); mount();
})();
