(function () {
  const { icon, esc, sectionById, groupOf, activityUrl, sectionUrl, itemsOf, gname, renderHeader, renderFooter, reveal } = window.UI;
  const S = window.SITE, SECS = window.SECTIONS, ACTS = window.ACTIVITIES;
  const $ = (s) => document.querySelector(s);

  renderHeader("home");
  renderFooter();
  document.querySelectorAll("[data-icon]").forEach((el) =>
    el.className ? (el.innerHTML = icon(el.dataset.icon)) : (el.outerHTML = icon(el.dataset.icon))
  );

  /* ---------- Hero ---------- */
  $("[data-first]").textContent = S.firstName;
  $("[data-tagline]").textContent = S.tagline;
  $("[data-intro]").textContent = S.intro;
  $("[data-portrait]").innerHTML = S.portrait
    ? `<img src="${esc(S.portrait)}" alt="Portrait of ${esc(S.name)}">`
    : `<div class="portrait__ph"><span class="portrait__mono">CP</span></div>`;
  const words = (S.marquee && S.marquee.length ? S.marquee.map((w) => `<span class="mq-word">${esc(w)}<i class="mq-dot" aria-hidden="true">✦</i></span>`) : SECS.map((s) => `<span>${icon(s.icon)}${esc(s.name)}</span>`)).join("");
  const track = $("[data-marquee]");
  track.innerHTML = words + words;  // two copies: the track scrolls -50% and loops seamlessly
  if (S.marquee && S.marquee.length) track.style.animationDuration = `${Math.round(S.marquee.length * 3.2)}s`;

  /* ---------- Welcome message ---------- */
  $("[data-welcome]").innerHTML = S.welcome.map((p, i) => `<p${i === 0 ? ' class="welcome__first"' : ""}>${esc(p)}</p>`).join("") +
    `<p class="welcome__sign">— ${esc(S.firstName)}</p>`;
  $("[data-facts]").innerHTML = [["building", "School", S.school], ["cap", "Currently", "Grade 8"], ["pin", "Based in", S.location]]
    .map(([i, k, v]) => `<li>${icon(i)}<span>${k}</span><strong>${esc(v)}</strong></li>`).join("");

  /* ---------- Video ---------- */
  if (S.reel || S.reelYoutube) {
    $("#video").hidden = false;
    $("[data-reel]").innerHTML = S.reelYoutube
      ? `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(S.reelYoutube)}?rel=0" title="${esc(S.name)} — reel" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`
      : `<video src="${esc(S.reel)}" controls playsinline preload="metadata"></video>`;
  }

  /* ---------- Explore: one photo card per section ---------- */
  $("[data-sections]").innerHTML = SECS.map((s, i) => {
    const n = itemsOf(s.id).length;
    return `<a class="world reveal world--${i}${s.photo ? " world--photo" : ""}" href="${sectionUrl(s.id)}" style="--c1:${s.c1};--c2:${s.c2};--on:${s.on};--cd:${s.cd}">
      ${s.photo ? `<span class="world__photo" aria-hidden="true"><img src="${esc(s.photo)}" alt="" loading="lazy"></span>` : `<span class="world__glow" aria-hidden="true"></span>`}
      <span class="world__top"><span class="world__num">${s.num}</span><span class="world__count">${n} pages</span></span>
      <span class="world__icon">${icon(s.icon)}</span>
      <span class="world__name">${esc(s.name)}</span>
      <span class="world__tag">${esc(s.tagline)}</span>
      <span class="world__groups">${s.groups.map((g) => `<span>${esc(gname(g))}</span>`).join("")}</span>
      <span class="world__go">${icon("arrowUpRight")}</span>
    </a>`;
  }).join("");

  /* ---------- Timeline ---------- */
  const dated = ACTS.filter((a) => a.year);
  const years = [...new Set(dated.map((a) => a.year))].sort((a, b) => b - a);
  const now = Math.max(...years);
  $("[data-journey]").innerHTML = years.map((y) => {
    const items = dated.filter((a) => a.year === y);
    return `<div class="year reveal">
      <div class="year__label"><span>${y === now ? "Now" : y}</span><small>${y === now ? y : `${items.length} pages`}</small></div>
      <ul class="year__list">${items.map((a) => {
        const s = sectionById(a.section), g = groupOf(a);
        return `<li><a href="${activityUrl(a)}" style="--c1:${s.c1};--c2:${s.c2};--on:${s.on};--cd:${s.cd}">
          <span class="year__dot">${icon(g.icon)}</span>
          <span class="year__text"><strong>${esc(a.title)}</strong><small>${esc(s.short)} · ${esc(gname(g))} · ${esc(a.period)}</small></span>
          ${icon("arrow", "year__arrow")}
        </a></li>`;
      }).join("")}</ul>
    </div>`;
  }).join("");

  /* ---------- Contact ---------- */
  $("[data-email]").href = `mailto:${S.email}`;
  $("[data-email-text]").textContent = S.email;

  reveal();
  if (location.hash) { const t = document.querySelector(location.hash === "#journey" ? "#timeline" : location.hash); if (t) setTimeout(() => t.scrollIntoView(), 50); }
})();
