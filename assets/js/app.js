/*
 * Rendu des deux pages à partir de window.CV (data.js) et window.I18N (i18n.js).
 *  - index.html  (data-page="short")  : résumé tenant sur une page A4
 *  - detail.html (data-page="detail") : parcours détaillé + filtres par technologie
 * Le DOM est construit avec des nœuds (pas d'innerHTML) : aucune injection possible.
 */
(function () {
  const CV = window.CV;
  const I = window.I18N;
  const page = document.body.dataset.page;
  const app = document.getElementById("app");
  const topbarHost = document.getElementById("topbar");

  /* ------------------------------ utilitaires ------------------------------ */

  function h(tag, attrs, ...children) {
    const el = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v == null || v === false) continue;
        if (k === "class") el.className = v;
        else if (k === "dataset") Object.assign(el.dataset, v);
        else if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2), v);
        else el.setAttribute(k, v === true ? "" : v);
      }
    }
    for (const c of children.flat()) {
      if (c == null || c === false) continue;
      el.append(c.nodeType ? c : document.createTextNode(String(c)));
    }
    return el;
  }

  const txt = (v) => I.pick(v);
  const techLabel = (id) => (CV.tech[id] ? CV.tech[id].label : null);

  function skillItem(item) {
    if (typeof item === "string") {
      const t = CV.tech[item];
      return { label: t.label, tech: item, tip: t.tip ? txt(t.tip) : null };
    }
    return { label: txt(item.label), tech: item.tech || null, tip: item.tip ? txt(item.tip) : null };
  }

  /* Pastille technologique ; avec `tip`, elle devient focusable et affiche une infobulle (survol, clavier, toucher).
     La définition est aussi lue par les lecteurs d'écran (aria-describedby). Pas d'infobulle à l'impression. */
  let tipSeq = 0;
  function tagItem(label, cls, tip) {
    if (!tip) return h("li", { class: cls }, label);
    const id = "tip-" + ++tipSeq;
    const li = h("li", { class: cls + " has-tip", tabindex: "0", "aria-describedby": id }, label, h("span", { class: "tip", role: "tooltip", id }, tip));
    const place = () =>
      requestAnimationFrame(() => {
        const t = li.querySelector(".tip");
        t.style.transform = "";
        const r = t.getBoundingClientRect();
        const vw = document.documentElement.clientWidth;
        let dx = 0;
        if (r.right > vw - 8) dx = vw - 8 - r.right;
        if (r.left + dx < 8) dx = 8 - r.left;
        if (dx) t.style.transform = `translateX(${Math.round(dx)}px)`;
      });
    li.addEventListener("mouseenter", place);
    li.addEventListener("focus", place);
    li.addEventListener("click", () => li.focus());
    return li;
  }
  document.addEventListener("keydown", (e) => {
    const a = document.activeElement;
    if (e.key === "Escape" && a && a.classList && a.classList.contains("has-tip")) a.blur();
  });

  /** Une techno (id du catalogue) appartient-elle à l'un des filtres sélectionnés ? */
  function techMatches(id, selected) {
    const t = CV.tech[id];
    if (!t) return false;
    return t.chips.some((c) => selected.has(c));
  }

  function expTags(exp) {
    const seen = new Set();
    exp.sections.forEach((s) => s.tags.forEach((t) => CV.tech[t] && seen.add(t)));
    return [...seen];
  }

  function emailLink() {
    const addr = `${CV.profile.email.user}@${CV.profile.email.domain}`;
    return h("a", { href: `mailto:${addr}` }, addr);
  }

  /* withPrivate : ajoute téléphone / adresse si assets/js/private.local.js existe (fichier local, non publié). */
  function contactItems(withPrivate) {
    const priv = withPrivate && window.CV_PRIVATE;
    const items = [h("li", null, priv && priv.address ? priv.address : txt(CV.profile.location))];
    if (priv && priv.phone) items.push(h("li", null, h("a", { href: "tel:" + priv.phone.replace(/\s+/g, "") }, priv.phone)));
    items.push(h("li", null, emailLink()));
    CV.profile.links.forEach((l) =>
      items.push(h("li", null, h("a", { href: l.url, rel: "noopener" }, l.label)))
    );
    return items;
  }

  /* ------------------------------ barre du haut ----------------------------- */

  function renderTopbar() {
    const here = page;
    const nav = h(
      "nav",
      { class: "nav", "aria-label": I.t("navLabel") },
      h("a", { href: "index.html", "aria-current": here === "short" ? "page" : null }, I.t("navSummary")),
      h("a", { href: "cv.html", "aria-current": here === "cv" ? "page" : null }, I.t("navCv")),
      h("a", { href: "detail.html", "aria-current": here === "detail" ? "page" : null }, I.t("navDetail"))
    );

    const langSwitch = h(
      "div",
      { class: "lang", role: "group", "aria-label": I.t("langLabel") },
      I.supported.map((code) =>
        h(
          "button",
          {
            type: "button",
            class: "lang-btn",
            lang: code,
            "aria-pressed": String(I.lang === code),
            onclick: () => {
              I.set(code);
              const on = document.querySelector('.lang-btn[aria-pressed="true"]');
              if (on) on.focus();
            },
          },
          code.toUpperCase()
        )
      )
    );

    const actions = h("div", { class: "actions" }, langSwitch);
    if (here === "short" || here === "cv") {
      actions.append(
        h("button", { type: "button", class: "btn", onclick: () => window.print() }, I.t("print"))
      );
    }

    topbarHost.replaceChildren(
      h("a", { class: "skip", href: "#main" }, I.t("skip")),
      h(
        "div",
        { class: "topbar-inner" },
        h("a", { class: "brand", href: "index.html" }, h("span", { class: "brand-mark", "aria-hidden": "true" }, "MA"), CV.profile.name),
        nav,
        actions
      )
    );
  }

  /* ------------------------------ page courte ------------------------------- */

  function renderShort() {
    const p = CV.profile;

    const header = h(
      "header",
      { class: "sheet-head" },
      h(
        "div",
        null,
        h("h1", { class: "name" }, p.name),
        h("p", { class: "role" }, txt(p.title)),
        h("p", { class: "years" }, txt(p.years))
      ),
      h("ul", { class: "contact" }, contactItems(true))
    );

    const experience = h(
      "section",
      { class: "block" },
      h("h2", null, I.t("experience")),
      CV.experiences.map((e) =>
        h(
          "article",
          { class: "job" },
          h(
            "div",
            { class: "job-head" },
            h("h3", null, h("span", { class: "company" }, e.company), " — ", txt(e.roleShort)),
            h("span", { class: "period" }, txt(e.period))
          ),
          h("ul", null, e.short.map((s) => h("li", null, txt(s))))
        )
      )
    );

    const skills = h(
      "section",
      { class: "block" },
      h("h2", null, I.t("skills")),
      CV.skills
        .filter((g) => g.short)
        .map((g) =>
          h(
            "div",
            { class: "skill-row" },
            h("h3", null, txt(g.title)),
            h("p", null, g.items.map((i) => skillItem(i).label).join(" · "))
          )
        )
    );

    const personal = h(
      "section",
      { class: "block" },
      h("h2", null, I.t("personalProjects")),
      CV.personalProjects.map((pr) =>
        h(
          "article",
          { class: "job" },
          h(
            "div",
            { class: "job-head" },
            h("h3", null, h("span", { class: "company" }, pr.name), " — ", txt(pr.title)),
            h("span", { class: "period" }, txt(pr.period))
          ),
          h("ul", null, h("li", null, txt(pr.short)))
        )
      )
    );

    const domains = h(
      "section",
      { class: "block" },
      h("h2", null, I.t("domains")),
      h("p", { class: "domains" }, txt(CV.profile.domains))
    );

    const education = h(
      "section",
      { class: "block" },
      h("h2", null, I.t("education")),
      h(
        "ul",
        { class: "edu" },
        CV.education.map((e) => h("li", null, h("b", null, e.year), " ", txt(e.title)))
      )
    );

    const languages = h(
      "section",
      { class: "block" },
      h("h2", null, I.t("languages")),
      h("ul", { class: "edu" }, p.languages.map((l) => h("li", null, h("b", null, txt(l.name)), " — ", txt(l.level))))
    );

    const sheet = h(
      "article",
      { class: "sheet" },
      header,
      h("div", { class: "sheet-grid" }, h("div", { class: "main-col" }, experience, personal, domains), h("aside", { class: "side-col" }, skills, education, languages))
    );

    const cta = h(
      "p",
      { class: "cta no-print" },
      h("a", { class: "btn btn-primary", href: "detail.html" }, I.t("seeDetail"), " →")
    );

    app.replaceChildren(sheet, cta);
  }

  /* ------------------------------ CV (3 pages) ------------------------------ */

  function renderCv() {
    const p = CV.profile;
    const block = (title, ...kids) => h("section", { class: "cv-block" }, h("h2", null, title), ...kids);

    const head = h(
      "header",
      { class: "cv-head" },
      h(
        "div",
        null,
        h("h1", { class: "name" }, p.name),
        h("p", { class: "role" }, txt(p.title)),
        h("p", { class: "years" }, txt(p.years))
      ),
      h("ul", { class: "contact" }, contactItems(true))
    );

    const jobs = CV.experiences.map((e) => {
      const tags = [...new Set(e.sections.flatMap((s) => s.tags))].filter((t) => CV.tech[t]).map(techLabel);
      return h(
        "article",
        { class: "cv-job" },
        h(
          "div",
          { class: "cv-job-head" },
          h("h3", null, h("span", { class: "company" }, e.company), " — ", txt(e.role)),
          h("span", { class: "period" }, `${txt(e.period)} (${txt(e.duration)})`)
        ),
        h("p", { class: "cv-context" }, txt(e.context)),
        e.sections.map((s) =>
          h(
            "div",
            { class: "cv-sec" },
            s.title ? h("h4", null, txt(s.title)) : null,
            h("ul", null, s.bullets.map((b) => h("li", null, txt(b))))
          )
        ),
        h("p", { class: "cv-stack" }, h("b", null, I.t("env") + " : "), tags.join(" · "), e.methodology ? h("span", null, " — ", I.t("methodology"), " : ", txt(e.methodology)) : null)
      );
    });

    const doc = h(
      "article",
      { class: "cvdoc" },
      head,
      block(
        I.t("profile"),
        h("p", null, txt(p.summary)),
        h("p", { class: "profile-line" }, h("b", null, I.t("stack") + " "), txt(p.stack)),
        h("p", { class: "profile-line" }, h("b", null, I.t("domains") + " "), txt(p.domains))
      ),
      block(
        I.t("skills"),
        h(
          "div",
          { class: "cv-skills" },
          CV.skills.map((g) => h("p", null, h("b", null, txt(g.title) + " : "), g.items.map((i) => skillItem(i).label).join(" · ")))
        )
      ),
      block(I.t("experience"), jobs),
      block(
        I.t("personalProjects"),
        CV.personalProjects.map((pr) =>
          h(
            "article",
            { class: "cv-job" },
            h(
              "div",
              { class: "cv-job-head" },
              h("h3", null, h("span", { class: "company" }, pr.name), " — ", txt(pr.title)),
              h("span", { class: "period" }, txt(pr.period))
            ),
            h("p", { class: "cv-context" }, txt(pr.context)),
            h("div", { class: "cv-sec" }, h("ul", null, pr.bullets.map((b) => h("li", null, txt(b))))),
            h("p", { class: "cv-stack" }, h("b", null, I.t("env") + " : "), pr.tags.filter((t) => CV.tech[t]).map(techLabel).join(" · "))
          )
        )
      ),
      h(
        "div",
        { class: "cv-two" },
        block(I.t("education"), h("ul", { class: "edu" }, CV.education.map((e) => h("li", null, h("b", null, e.year), " ", txt(e.title))))),
        h(
          "div",
          null,
          block(I.t("languages"), h("ul", { class: "edu" }, p.languages.map((l) => h("li", null, h("b", null, txt(l.name)), " — ", txt(l.level))))),
          block(I.t("personal"), h("p", null, txt(CV.softSkills)))
        )
      )
    );

    app.replaceChildren(doc);
  }

  /* ----------------------------- page détaillée ----------------------------- */

  const state = { selected: new Set() };

  function readSelectionFromUrl() {
    const raw = new URLSearchParams(location.search).get("tech");
    state.selected = new Set((raw || "").split(",").filter(Boolean));
  }

  function writeSelectionToUrl() {
    const url = new URL(location.href);
    if (state.selected.size) url.searchParams.set("tech", [...state.selected].join(","));
    else url.searchParams.delete("tech");
    history.replaceState(null, "", url);
  }

  function expMatches(exp) {
    if (!state.selected.size) return true;
    return expTags(exp).some((t) => techMatches(t, state.selected));
  }

  function sectionVisible(sec) {
    if (!state.selected.size) return true;
    if (!sec.tags.length) return true;
    return sec.tags.some((t) => techMatches(t, state.selected));
  }

  function chipCount(chipId) {
    return CV.experiences.filter((e) => expTags(e).some((t) => techMatches(t, new Set([chipId])))).length;
  }

  function renderFilters() {
    const total = CV.experiences.length;
    const visible = CV.experiences.filter(expMatches).length;

    const groups = CV.chipGroups
      .map((g) => ({ ...g, chips: g.chips.filter((c) => chipCount(c.id) > 0) }))
      .filter((g) => g.chips.length);

    const bar = h(
      "section",
      { class: "filters", "aria-labelledby": "filters-title" },
      h(
        "div",
        { class: "filters-head" },
        h("h2", { id: "filters-title" }, I.t("filterTitle")),
        h(
          "div",
          { class: "filters-tools" },
          h(
            "button",
            {
              type: "button",
              class: "btn btn-ghost",
              disabled: state.selected.size ? null : true,
              onclick: () => {
                state.selected.clear();
                update();
              },
            },
            I.t("filterAll")
          ),
          h(
            "button",
            {
              type: "button",
              class: "btn btn-ghost",
              onclick: async (ev) => {
                const btn = ev.currentTarget;
                try {
                  await navigator.clipboard.writeText(location.href);
                  const old = btn.textContent;
                  btn.textContent = I.t("sharedLink");
                  setTimeout(() => (btn.textContent = old), 1600);
                } catch (e) {}
              },
            },
            I.t("copyLink")
          )
        )
      ),
      h("p", { class: "hint" }, I.t("filterHint")),
      groups.map((g) =>
        h(
          "div",
          { class: "chip-group" },
          h("span", { class: "chip-group-label" }, txt(g.label)),
          h(
            "div",
            { class: "chips" },
            g.chips.map((c) => {
              const on = state.selected.has(c.id);
              return h(
                "button",
                {
                  type: "button",
                  class: "chip" + (on ? " is-on" : ""),
                  dataset: { chip: c.id },
                  "aria-pressed": String(on),
                  onclick: () => {
                    on ? state.selected.delete(c.id) : state.selected.add(c.id);
                    update();
                  },
                },
                txt(c.label),
                h("span", { class: "count" }, chipCount(c.id))
              );
            })
          )
        )
      ),
      h("p", { class: "result", role: "status", "aria-live": "polite" }, I.t("resultCount", visible, total))
    );
    return bar;
  }

  /* Familles de couleur (pastilles et liseré des cartes) */
  const FAM_BY_CHIP = {
    java: "java", spring: "java", dotnet: "dotnet", cpp: "dotnet", angular: "web",
    postgresql: "data", oracle: "data", sqlserver: "data",
    docker: "ops", kubernetes: "ops", jenkins: "ops", aws: "ops", sonarqube: "ops",
    keycloak: "sec", tests: "quality",
  };
  const FAM_OVERRIDE = { nodejs: "web", gulp: "web", liquibase: "data", quartz: "java", git: "ops" };

  function techFamily(id) {
    if (FAM_OVERRIDE[id]) return FAM_OVERRIDE[id];
    const t = CV.tech[id];
    if (t) for (const c of t.chips) if (FAM_BY_CHIP[c]) return FAM_BY_CHIP[c];
    return "misc";
  }

  function trackFamily(tags) {
    if (tags.some((t) => CV.tech[t].chips.includes("java"))) return "java";
    if (tags.some((t) => CV.tech[t].chips.includes("dotnet"))) return "dotnet";
    return "misc";
  }

  function tagList(ids) {
    return h(
      "ul",
      { class: "tags" },
      ids.map((t) =>
        tagItem(techLabel(t), `tag fam-${techFamily(t)}` + (techMatches(t, state.selected) ? " hit" : ""), CV.tech[t].tip ? txt(CV.tech[t].tip) : null)
      )
    );
  }

  /** Carte d'expérience ou de projet. Hors filtre : titre seul, grisé. */
  function renderCard(o) {
    const head = h(
      "header",
      { class: "xp-head" },
      h("div", { class: "xp-meta" }, h("span", { class: "xp-period" }, txt(o.period)), h("span", { class: "xp-dur" }, txt(o.duration))),
      h(
        "div",
        { class: "xp-title" },
        h("p", { class: "xp-company" }, o.company, o.projects ? h("span", { class: "xp-projects" }, " · ", txt(o.projects)) : null),
        h("h3", null, txt(o.role))
      ),
      o.match ? null : h("span", { class: "xp-off" }, I.t("filteredOut"))
    );
    if (!o.match) return h("article", { class: `xp is-dim fam-${o.fam}`, id: o.id }, head);

    return h(
      "article",
      { class: `xp fam-${o.fam}`, id: o.id },
      head,
      h("p", { class: "xp-context" }, txt(o.context)),
      o.sections.map((sec) =>
        h(
          "div",
          { class: "xp-sec" },
          sec.title ? h("h4", null, txt(sec.title)) : null,
          h("ul", null, sec.bullets.map((b) => h("li", null, txt(b))))
        )
      ),
      h("div", { class: "xp-stack" }, h("span", { class: "xp-stack-label" }, I.t("stack")), tagList(o.tags)),
      o.methodology ? h("p", { class: "xp-meth" }, h("b", null, I.t("methodology")), " : ", txt(o.methodology)) : null
    );
  }

  function renderExperience(exp) {
    const all = expTags(exp);
    const secs = exp.sections.filter(sectionVisible);
    // Stack affichée = technos des blocs visibles (cohérent avec le filtre actif)
    const tags = [...new Set(secs.flatMap((s) => s.tags))].filter((t) => CV.tech[t]);
    return renderCard({
      id: exp.id, fam: trackFamily(all), match: expMatches(exp),
      period: exp.period, duration: exp.duration, company: exp.company, projects: exp.projects,
      role: exp.role, context: exp.context, sections: secs, tags, methodology: exp.methodology,
    });
  }

  function projMatches(pr) {
    if (!state.selected.size) return true;
    return pr.tags.some((t) => techMatches(t, state.selected));
  }

  function renderPersonalProjects() {
    return h(
      "section",
      { class: "xp-list", "aria-label": I.t("personalProjects") },
      h("h2", { class: "section-title" }, I.t("personalProjects")),
      CV.personalProjects.map((pr) =>
        renderCard({
          id: pr.id, fam: trackFamily(pr.tags), match: projMatches(pr),
          period: pr.period, duration: I.t("personalProject"), company: pr.name, projects: null,
          role: pr.title, context: pr.context, sections: [{ title: null, bullets: pr.bullets }], tags: pr.tags, methodology: null,
        })
      )
    );
  }

  function renderSkillsDetail() {
    return h(
      "section",
      { class: "panel", id: "skills" },
      h("h2", { class: "section-title" }, I.t("skills")),
      h(
        "div",
        { class: "skill-grid" },
        CV.skills.map((g) =>
          h(
            "div",
            { class: "skill-card" },
            h("h3", null, txt(g.title)),
            h(
              "ul",
              { class: "tags" },
              g.items.map((it) => {
                const sk = skillItem(it);
                const fam = sk.tech ? techFamily(sk.tech) : "misc";
                const hit = sk.tech && techMatches(sk.tech, state.selected);
                return tagItem(sk.label, `tag fam-${fam}` + (hit ? " hit" : ""), sk.tip);
              })
            )
          )
        )
      )
    );
  }

  function renderDetail() {
    const p = CV.profile;
    const visible = CV.experiences.filter(expMatches).length;

    const identity = h(
      "section",
      { class: "d-id" },
      h("p", { class: "eyebrow" }, txt(p.years)),
      h("h1", { class: "name" }, p.name),
      h("p", { class: "role" }, txt(p.title)),
      h("ul", { class: "contact" }, contactItems())
    );

    const intro = h("section", { class: "d-intro" }, h("h2", null, I.t("profile")),
      h("p", { class: "lead" }, txt(p.summary)),
      h("p", { class: "profile-line" }, h("b", null, I.t("stack")), txt(p.stack)),
      h("p", { class: "profile-line" }, h("b", null, I.t("domains")), txt(p.domains))
    );

    const timeline = h(
      "section",
      { class: "xp-list", "aria-label": I.t("experience") },
      h("h2", { class: "section-title" }, I.t("experience"), h("span", { class: "section-count" }, I.t("resultCount", visible, CV.experiences.length))),
      CV.experiences.map(renderExperience)
    );

    const education = h(
      "section",
      { class: "panel" },
      h("h2", { class: "section-title" }, I.t("education")),
      h("ul", { class: "edu" }, CV.education.map((e) => h("li", null, h("b", null, e.year), " ", txt(e.title))))
    );

    const extra = h(
      "section",
      { class: "panel two" },
      h("div", null, h("h2", null, I.t("languages")), h("ul", { class: "edu" }, p.languages.map((l) => h("li", null, h("b", null, txt(l.name)), " — ", txt(l.level))))),
      h("div", null, h("h2", null, I.t("personal")), h("p", null, txt(CV.softSkills)))
    );

    const cta = h("p", { class: "cta" }, h("a", { class: "btn", href: "index.html" }, "← ", I.t("seeSummary")));

    app.replaceChildren(
      h(
        "div",
        { class: "d-layout" },
        h("aside", { class: "d-side" }, identity, renderFilters()),
        h("div", { class: "d-main" }, intro, timeline, renderPersonalProjects(), renderSkillsDetail(), education, extra, cta)
      )
    );
  }

  function update() {
    const focused = document.activeElement && document.activeElement.dataset && document.activeElement.dataset.chip;
    writeSelectionToUrl();
    renderDetail();
    if (focused) {
      const again = document.querySelector(`.chip[data-chip="${focused}"]`);
      if (again) again.focus({ preventScroll: true });
    }
  }

  /* ------------------------------- pied de page ------------------------------ */

  function renderFooter() {
    const f = document.getElementById("footer");
    if (f) f.textContent = `© ${new Date().getFullYear()} ${CV.profile.name} · ${I.t("footer")}`;
  }

  /* --------------------------------- boot ----------------------------------- */

  function render() {
    const key = { short: "Short", cv: "Cv", detail: "Detail" }[page];
    document.title = I.t("title" + key);
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", I.t("desc" + key));
    const og = document.querySelector('meta[property="og:title"]');
    if (og) og.setAttribute("content", document.title);

    renderTopbar();
    if (page === "short") renderShort();
    else if (page === "cv") renderCv();
    else renderDetail();
    renderFooter();
  }

  if (page === "detail") readSelectionFromUrl();
  I.onChange(render);
  render();
})();
