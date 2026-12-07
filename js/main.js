(() => {
  const { links, works } = window.AURA;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

  const words = ["menu", "hud", "loja", "inventário", "botões", "ícones", "aberto pra comissão"];
  const once = words.map((w) => `<span>${esc(w)} ✦</span>`).join("");
  $("[data-strip]").innerHTML = once.repeat(4);

  const slots = [
    ["Seu jogo aqui", "esse espaço tá livre pra sua UI"],
    ["Slot livre", "menu, HUD ou loja, você escolhe"],
    ["Em breve", "primeiros trabalhos saindo do forno"],
  ];
  $("[data-works]").innerHTML = works.length
    ? works.map((w) => `<button class="work" type="button" data-full="${esc(w.image)}" data-reveal><img src="${esc(w.image)}" alt="${esc(w.title)}" loading="lazy"><span>${esc(w.title)}</span></button>`).join("")
    : slots.map(([b, s], i) => `<a class="slot" href="#contato" data-reveal style="--d:${i * 0.08}s"><b>${esc(b)}</b><span>${esc(s)}</span></a>`).join("");

  const extra = [];
  if (links.discord) extra.push(`<a href="${esc(links.discord)}" target="_blank" rel="noopener">servidor do Discord</a>`);
  if (links.roblox) extra.push(`<a href="${esc(links.roblox)}" target="_blank" rel="noopener">perfil no Roblox</a>`);
  $("[data-contact]").innerHTML =
    (links.discordUser
      ? `<button class="discord" type="button" data-copy="${esc(links.discordUser)}" data-magnet data-reveal><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/></svg><span><small>discord</small><strong>${esc(links.discordUser)}</strong></span></button>`
      : "") + (extra.length ? `<div class="extra">${extra.join("")}</div>` : "");
  $("[data-year]").textContent = new Date().getFullYear();

  const statement = $("[data-statement]");
  const hot = new Set(["camarada.", "rascunho", "pronto"]);
  statement.innerHTML = statement.textContent
    .split(/\s+/)
    .map((w) => `<span class="w${hot.has(w) ? " hot" : ""}">${esc(w)}</span>`)
    .join(" ");

  $$(".list li, .label, .big, .contact-sub").forEach((el) => el.setAttribute("data-reveal", ""));
  $$(".list li").forEach((el, i) => el.style.setProperty("--d", `${i * 0.06}s`));
  const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { rootMargin: "0px 0px -8% 0px" });
  $$("[data-reveal]").forEach((el) => io.observe(el));

  const toast = $("[data-toast]");
  const viewer = $("[data-viewer]");
  document.addEventListener("click", (e) => {
    const copy = e.target.closest("[data-copy]");
    if (copy) {
      navigator.clipboard?.writeText(copy.dataset.copy);
      toast.textContent = "copiado, só colar no Discord";
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 1700);
    }
    const work = e.target.closest("[data-full]");
    if (work) {
      $("[data-viewer-img]").src = work.dataset.full;
      viewer.hidden = false;
    } else if (e.target.closest("[data-viewer]")) viewer.hidden = true;
  });
  addEventListener("keydown", (e) => e.key === "Escape" && (viewer.hidden = true));

  const clock = $("[data-clock]");
  const tick = () => (clock.textContent = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" }).format(new Date()));
  tick();
  setInterval(tick, 15000);

  let scrolling = false;
  const onScroll = () => {
    scrolling = false;
    const r = statement.getBoundingClientRect();
    const p = reduce ? 1 : Math.min(1, Math.max(0, (innerHeight * 0.8 - r.top) / (r.height + innerHeight * 0.25)));
    const ws = statement.children;
    const lit = Math.round(p * ws.length);
    for (let i = 0; i < ws.length; i++) ws[i].classList.toggle("lit", i < lit);
  };
  addEventListener("scroll", () => !scrolling && (scrolling = true) && requestAnimationFrame(onScroll), { passive: true });
  onScroll();

  const word = $(".word");
  if (!reduce) {
    const glitch = () => {
      word.classList.add("glitching");
      setTimeout(() => word.classList.remove("glitching"), 340);
      setTimeout(glitch, 2200 + Math.random() * 3200);
    };
    setTimeout(glitch, 2600);
  }

  if (fine && !reduce) {
    const cursor = $("[data-cursor]");
    const preview = $("[data-preview]");
    const hero = $("[data-hero]");
    const layers = $$("[data-depth]");
    let px = 0;
    let py = 0;
    addEventListener("pointermove", (e) => {
      cursor.classList.add("on");
      cursor.style.setProperty("--x", `${e.clientX}px`);
      cursor.style.setProperty("--y", `${e.clientY}px`);
      cursor.classList.toggle("big", !!e.target.closest("a, button, .list li"));
      px = e.clientX;
      py = e.clientY;
      preview.style.setProperty("--x", `${e.clientX + 24}px`);
      preview.style.setProperty("--y", `${e.clientY - 150}px`);
    }, { passive: true });
    document.addEventListener("pointerleave", () => cursor.classList.remove("on"));

    hero.addEventListener("pointermove", (e) => {
      const nx = e.clientX / innerWidth - 0.5;
      const ny = e.clientY / innerHeight - 0.5;
      layers.forEach((l) => {
        const d = Number(l.dataset.depth);
        l.style.setProperty("--px", `${(nx * d).toFixed(1)}px`);
        l.style.setProperty("--py", `${(ny * d).toFixed(1)}px`);
      });
    });

    let lastX = 0;
    $$(".list li").forEach((li) => {
      li.addEventListener("pointerenter", () => {
        $$("[data-art]").forEach((s) => s.classList.toggle("on", s.dataset.art === li.dataset.kind));
        preview.classList.add("on");
      });
      li.addEventListener("pointerleave", () => preview.classList.remove("on"));
      li.addEventListener("pointermove", () => {
        preview.style.setProperty("--r", `${Math.max(-8, Math.min(8, (px - lastX) * 0.6)).toFixed(1)}deg`);
        lastX = px;
      });
    });

    $$("[data-magnet]").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
      });
      el.addEventListener("pointerleave", () => (el.style.transform = ""));
    });
  }

  const loader = $("[data-loader]");
  const finish = () => {
    loader.classList.add("done");
    document.body.classList.remove("loading");
    document.body.classList.add("ready");
    setTimeout(() => loader.remove(), 1000);
  };
  if (reduce) return finish();
  const count = $("[data-count]");
  const bar = $("[data-bar]");
  const start = performance.now();
  let loaded = document.readyState === "complete";
  addEventListener("load", () => (loaded = true));
  const step = (now) => {
    const t = Math.min(1, (now - start) / 1300);
    const v = loaded ? t : Math.min(t, 0.9);
    count.textContent = Math.round(v * 100);
    bar.style.width = `${v * 100}%`;
    if (v < 1 && now - start < 5000) requestAnimationFrame(step);
    else setTimeout(finish, 150);
  };
  requestAnimationFrame(step);
})();
