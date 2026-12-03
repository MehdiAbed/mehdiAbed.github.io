/*
 * Gestion de la langue (FR / EN) et libellés d'interface.
 * Priorité : ?lang=xx dans l'URL  >  choix mémorisé (localStorage)  >  langue du navigateur.
 */
(function () {
  const SUPPORTED = ["fr", "en"];
  const KEY = "portfolio-lang";

  const ui = {
    fr: {
      skip: "Aller au contenu",
      navSummary: "Résumé 1 page",
      navCv: "CV 3 pages",
      navDetail: "Détaillé",
      navLabel: "Navigation principale",
      langLabel: "Langue",
      print: "Imprimer / PDF",
      theme: "Thème",
      profile: "Profil",
      skills: "Compétences",
      experience: "Expérience",
      education: "Formation",
      languages: "Langues",
      contact: "Contact",
      personalProject: "Projet personnel",
      filteredOut: "Hors filtre",
      personalProjects: "Projets personnels",
      seeDetail: "Voir la version détaillée",
      seeSummary: "Voir le résumé 1 page",
      filterTitle: "Filtrer par technologie",
      filterHint: "Sélectionnez une ou plusieurs technologies : les expériences concernées s'affichent en détail, les autres restent en grisé (titre seul). Survolez ou touchez une technologie pour lire sa définition.",
      filterAll: "Tout afficher",
      resultCount: (n, total) => (n === total ? `${total} expériences` : `${n} expérience${n > 1 ? "s" : ""} sur ${total}`),
      stack: "Stack",
      env: "Environnement technique",
      methodology: "Méthodologie",
      domains: "Domaines",
      personal: "Savoir-être",
      sharedLink: "Lien copié",
      copyLink: "Copier le lien de cette vue",
      footer: "Portfolio statique, hébergé sur GitHub Pages.",
      titleShort: "Mehdi ABED — Ingénieur logiciel senior (Java / .NET / Angular)",
      titleCv: "Mehdi ABED — CV (3 pages)",
      titleDetail: "Mehdi ABED — Parcours détaillé et technologies",
      descShort:
        "Mehdi ABED, ingénieur logiciel senior avec plus de 10 ans d'expérience (Java, .NET, Angular) dans la banque et la finance. Résumé sur 1 page.",
      descCv: "CV de Mehdi ABED, ingénieur logiciel senior (Java, .NET, Angular) : version complète sur 3 pages.",
      descDetail:
        "Parcours détaillé de Mehdi ABED, ingénieur Java / .NET / Angular : missions, technologies et filtres par technologie.",
      noscript: "Ce portfolio a besoin de JavaScript pour afficher son contenu.",
    },
    en: {
      skip: "Skip to content",
      navSummary: "1-page summary",
      navCv: "3-page CV",
      navDetail: "Detailed",
      navLabel: "Main navigation",
      langLabel: "Language",
      print: "Print / PDF",
      theme: "Theme",
      profile: "Profile",
      skills: "Skills",
      experience: "Experience",
      education: "Education",
      languages: "Languages",
      contact: "Contact",
      personalProject: "Personal project",
      filteredOut: "Filtered out",
      personalProjects: "Personal projects",
      seeDetail: "See the detailed version",
      seeSummary: "See the 1-page summary",
      filterTitle: "Filter by technology",
      filterHint: "Pick one or more technologies: matching experiences are shown in full, the others stay greyed out (title only). Hover over or tap a technology to read its definition.",
      filterAll: "Show all",
      resultCount: (n, total) => (n === total ? `${total} experiences` : `${n} of ${total} experience${total > 1 ? "s" : ""}`),
      stack: "Stack",
      env: "Technical environment",
      methodology: "Methodology",
      domains: "Domains",
      personal: "Soft skills",
      sharedLink: "Link copied",
      copyLink: "Copy link to this view",
      footer: "Static portfolio, hosted on GitHub Pages.",
      titleShort: "Mehdi ABED — Senior Software Engineer (Java / .NET / Angular)",
      titleCv: "Mehdi ABED — CV (3 pages)",
      titleDetail: "Mehdi ABED — Detailed career and technologies",
      descShort:
        "Mehdi ABED, senior software engineer with 10+ years of experience (Java, .NET, Angular) in banking and finance. One-page summary.",
      descCv: "CV of Mehdi ABED, senior software engineer (Java, .NET, Angular): full 3-page version.",
      descDetail:
        "Detailed career of Mehdi ABED, Java / .NET / Angular engineer: assignments, technologies and technology filters.",
      noscript: "This portfolio needs JavaScript to display its content.",
    },
  };

  function detect() {
    try {
      const q = new URLSearchParams(location.search).get("lang");
      if (SUPPORTED.includes(q)) return q;
    } catch (e) {}
    try {
      const s = localStorage.getItem(KEY);
      if (SUPPORTED.includes(s)) return s;
    } catch (e) {}
    const nav = (navigator.language || "fr").slice(0, 2).toLowerCase();
    return SUPPORTED.includes(nav) ? nav : "en";
  }

  let current = detect();
  const listeners = [];

  const I18N = {
    supported: SUPPORTED,
    get lang() {
      return current;
    },
    set(lang) {
      if (!SUPPORTED.includes(lang) || lang === current) return;
      current = lang;
      try {
        localStorage.setItem(KEY, lang);
      } catch (e) {}
      try {
        const url = new URL(location.href);
        if (url.searchParams.has("lang")) {
          url.searchParams.set("lang", lang);
          history.replaceState(null, "", url);
        }
      } catch (e) {}
      document.documentElement.lang = lang;
      listeners.forEach((fn) => fn(lang));
    },
    onChange(fn) {
      listeners.push(fn);
    },
    /** Libellé d'interface. */
    t(key, ...args) {
      const v = ui[current][key];
      return typeof v === "function" ? v(...args) : v;
    },
    /** Valeur {fr, en} -> texte dans la langue courante (les chaînes simples sont renvoyées telles quelles). */
    pick(v) {
      if (v == null) return "";
      return typeof v === "string" ? v : v[current] ?? v.fr ?? "";
    },
  };

  document.documentElement.lang = current;
  window.I18N = I18N;
})();
