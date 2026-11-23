/*
 * Source unique du contenu du portfolio (FR + EN).
 * Pour modifier le site, on édite uniquement ce fichier (et i18n.js pour les libellés d'interface).
 *
 * Contenu établi à partir du CV « CV_Mehdi_ABED.pdf » (version Java / Angular / .NET).
 * Banque de France : DDAC (2023 – 2024, un peu moins d'un an) puis GOLFI (2024 – 2026, un peu plus de deux ans),
 * selon les précisions de Mehdi ; le détail DDAC vient de l'ancienne version .NET du CV.
 */
(function () {
  const L = (fr, en) => ({ fr, en });

  /* ------------------------------------------------------------------ *
   * Catalogue des technologies
   * - label : texte affiché
   * - chips : filtres de la page détaillée auxquels la techno appartient
   * ------------------------------------------------------------------ */
  const tech = {
    java11: { label: "Java 11", chips: ["java"] },
    java17: { label: "Java 17", chips: ["java"] },
    java21: { label: "Java 21", chips: ["java"] },
    java25: { label: "Java 25", chips: ["java"] },
    "spring-boot": { label: "Spring Boot", chips: ["java", "spring"] },
    "spring-batch": { label: "Spring Batch", chips: ["java", "spring"] },
    jaxrs: { label: "JAX-RS (RESTEasy)", chips: ["java"] },
    jaxws: { label: "JAX-WS / CXF", chips: ["java"] },
    hibernate: { label: "Hibernate / JPA", chips: ["java"] },
    wildfly: { label: "WildFly", chips: ["java"] },
    maven: { label: "Maven", chips: ["java"] },
    junit: { label: "JUnit", chips: ["java", "tests"] },
    mockito: { label: "Mockito", chips: ["java", "tests"] },

    csharp: { label: "C#", chips: ["dotnet"] },
    "dotnet-core": { label: ".NET Core", chips: ["dotnet"] },
    dotnet: { label: ".NET", chips: ["dotnet"] },
    nhibernate: { label: "NHibernate", chips: ["dotnet"] },
    wpf: { label: "WPF", chips: ["dotnet"] },
    wcf: { label: "WCF", chips: ["dotnet"] },
    quartz: { label: "Quartz", chips: [] },
    liquibase: { label: "Liquibase", chips: [] },
    stockfish: { label: "Stockfish", chips: [] },
    cpp: { label: "C++", chips: ["cpp"] },

    angular: { label: "Angular", chips: ["angular"] },
    angular18: { label: "Angular 18", chips: ["angular"] },
    angularjs: { label: "AngularJS", chips: ["angular"] },
    nodejs: { label: "Node.js", chips: [] },
    gulp: { label: "Gulp", chips: [] },

    postgresql: { label: "PostgreSQL", chips: ["postgresql"] },
    oracle: { label: "Oracle", chips: ["oracle"] },
    sqlserver: { label: "SQL Server", chips: ["sqlserver"] },

    docker: { label: "Docker", chips: ["docker"] },
    kubernetes: { label: "Kubernetes", chips: ["kubernetes"] },
    jenkins: { label: "Jenkins", chips: ["jenkins"] },
    aws: { label: "AWS", chips: ["aws"] },
    sonarqube: { label: "SonarQube", chips: ["sonarqube"] },
    keycloak: { label: "Keycloak (OAuth2 / OIDC)", chips: ["keycloak"] },

    git: { label: "Git", chips: [] },
    tdd: { label: "TDD", chips: ["tests"] },
    soa: { label: "SOA", chips: [] },
    soap: { label: "SOAP", chips: [] },
    rest: { label: "API REST", chips: [] },
    cicd: { label: "CI/CD", chips: ["jenkins"] },
    devsecops: { label: "DevSecOps", chips: ["keycloak"] },
  };

  /* Filtres de la page détaillée, regroupés par famille. */
  const chipGroups = [
    {
      id: "stack",
      label: L("Langages & frameworks", "Languages & frameworks"),
      chips: [
        { id: "java", label: "Java" },
        { id: "spring", label: "Spring" },
        { id: "dotnet", label: ".NET / C#" },
        { id: "angular", label: "Angular / AngularJS" },
        { id: "cpp", label: "C++" },
      ],
    },
    {
      id: "data",
      label: L("Bases de données", "Databases"),
      chips: [
        { id: "postgresql", label: "PostgreSQL" },
        { id: "oracle", label: "Oracle" },
        { id: "sqlserver", label: "SQL Server" },
      ],
    },
    {
      id: "devops",
      label: L("DevOps & sécurité", "DevOps & security"),
      chips: [
        { id: "docker", label: "Docker" },
        { id: "kubernetes", label: "Kubernetes" },
        { id: "jenkins", label: "CI/CD · Jenkins" },
        { id: "aws", label: "AWS" },
        { id: "sonarqube", label: "SonarQube" },
        { id: "keycloak", label: "Keycloak · DevSecOps" },
      ],
    },
    {
      id: "quality",
      label: L("Qualité", "Quality"),
      chips: [{ id: "tests", label: L("Tests · TDD", "Testing · TDD") }],
    },
  ];

  /* ------------------------------------------------------------------ *
   * Profil
   * ------------------------------------------------------------------ */
  const profile = {
    name: "Mehdi ABED",
    title: L(
      "Ingénieur Étude et Développement — Java / Angular / .NET",
      "Software Engineer — Java / Angular / .NET"
    ),
    years: L("10 ans d'expérience", "10 years of experience"),
    location: L("Île-de-France", "Paris area, France"),
    // E-mail volontairement non écrit en clair dans le HTML (anti-spam) : assemblé par app.js.
    email: { user: "mahdi.abed2", domain: "gmail.com" },
    // Ajouter ici LinkedIn / GitHub, ex. { label: "GitHub", url: "https://github.com/<compte>" }
    links: [],
    languages: [
      { name: L("Français", "French"), level: L("Courant", "Fluent") },
      { name: L("Anglais", "English"), level: L("Professionnel", "Professional") },
    ],
    summaryShort: L(
      "Ingénieur avec dix ans d'expérience dans le secteur bancaire et financier. Back-end Java (17 / 21 / 25) et C# / .NET Core, front Angular, bases PostgreSQL, Oracle et SQL Server, CI/CD et sécurité (Keycloak). Référent technique : architecture, qualité du code, livraison et mentorat.",
      "Engineer with ten years of experience in banking and finance. Back-end in Java (17 / 21 / 25) and C# / .NET Core, Angular front-ends, PostgreSQL, Oracle and SQL Server databases, CI/CD and security (Keycloak). Technical lead: architecture, code quality, delivery and mentoring."
    ),
    summary: L(
      "Ingénieur informatique confirmé avec environ dix ans d'expérience dans la conception, le développement et la mise en œuvre de solutions logicielles pour le secteur bancaire et financier. Mehdi maîtrise le développement back-end en Java (17, 21, 25) et en C# / .NET Core, ainsi que la conception d'API RESTful (JAX-RS) et de web-services SOAP. Côté front-end, il travaille avec Angular, AngularJS et React. Il intervient sur l'ensemble de la chaîne : architecture applicative et base de données (PostgreSQL, Oracle, SQL Server), sécurité (Keycloak / OAuth2-OIDC), industrialisation CI/CD (Jenkins, Docker, Kubernetes) et qualité logicielle (TDD, revue de code, SonarQube). Il participe activement aux cérémonies Agile et a piloté plusieurs problématiques d'architecture et de performance.",
      "Seasoned software engineer with about ten years of experience designing, building and delivering software solutions for the banking and financial sector. Mehdi masters back-end development in Java (17, 21, 25) and C# / .NET Core, and designs RESTful APIs (JAX-RS) and SOAP web services. On the front end he works with Angular, AngularJS and React. He covers the whole chain: application and database architecture (PostgreSQL, Oracle, SQL Server), security (Keycloak / OAuth2-OIDC), CI/CD (Jenkins, Docker, Kubernetes) and software quality (TDD, code review, SonarQube). He takes an active part in Agile ceremonies and has led several architecture and performance topics."
    ),
  };

  /* ------------------------------------------------------------------ *
   * Compétences
   * Un item est soit une clé du catalogue `tech`, soit un libellé libre.
   * ------------------------------------------------------------------ */
  const skills = [
    {
      title: L("Langages", "Languages"),
      short: true,
      items: [
        { label: "Java (8 / 11 / 17 / 21 / 25)", tech: "java17" },
        "csharp", "cpp",
        { label: "TypeScript / JavaScript" },
        { label: "SQL / T-SQL" },
        { label: "HTML / CSS" },
      ],
    },
    {
      title: L("Back-end", "Back-end"),
      short: true,
      items: [
        "spring-boot", "spring-batch", "hibernate", "quartz", "liquibase", "jaxrs", "jaxws",
        "dotnet-core", { label: "Entity Framework", tech: "dotnet" }, "nhibernate", "wpf", "wcf",
        { label: "WildFly / JBoss", tech: "wildfly" },
      ],
    },
    {
      title: L("Front-end", "Front-end"),
      short: true,
      items: ["angular", "angular18", "angularjs", { label: "React" }, "nodejs", { label: "Bootstrap" }],
    },
    {
      title: L("Bases de données", "Databases"),
      short: true,
      items: [
        "postgresql", "oracle", "sqlserver",
        { label: L("Procédures stockées, triggers", "Stored procedures, triggers") },
        { label: L("Optimisation / performance", "Optimisation / performance") },
      ],
    },
    {
      title: L("DevOps & cloud", "DevOps & cloud"),
      short: true,
      items: [
        { label: "Git" }, "jenkins", "docker", "kubernetes", "maven", "gulp", "sonarqube",
        "aws",
      ],
    },
    {
      title: L("Sécurité", "Security"),
      short: true,
      items: [
        "keycloak",
        { label: L("Authentification forte", "Strong authentication") },
        { label: "OWASP Top 10" },
        { label: L("Analyse des dépendances", "Dependency analysis") },
        { label: L("Gestion des secrets", "Secrets management") },
      ],
    },
    {
      title: L("Tests & qualité", "Testing & quality"),
      short: true,
      items: [
        "junit", "mockito", "sonarqube", "tdd",
        { label: L("Tests de non-régression", "Regression testing") },
        { label: L("Revue et audit de code", "Code review & audit") },
        { label: L("Dette technique", "Technical debt") },
      ],
    },
    {
      title: L("APIs & flux", "APIs & integration"),
      items: ["rest", "soap", { label: "Postman" }],
    },
    {
      title: L("Architecture & conception", "Architecture & design"),
      short: true,
      items: [
        { label: L("Architecture hexagonale", "Hexagonal architecture") },
        { label: "SOLID" },
        { label: L("Microservices", "Microservices") },
        "soa",
        { label: "Design patterns" },
        { label: L("Dossiers d'architecture technique (DAT)", "Technical architecture documents (DAT)") },
      ],
    },
    {
      title: L("Méthodes & DevSecOps", "Methods & DevSecOps"),
      items: [
        { label: "Scrum" }, { label: "Kanban" }, { label: "PI Planning" }, { label: "GitFlow" },
        { label: L("Procédures de livraison et retour arrière", "Release & rollback procedures") },
        { label: L("Sécurité intégrée à la CI", "Security built into CI") },
      ],
    },
    {
      title: L("Encadrement & innovation", "Leadership & innovation"),
      items: [
        { label: L("Mentorat, onboarding", "Mentoring, onboarding") },
        { label: "Pair programming" },
        { label: L("Ateliers techniques", "Technical workshops") },
        { label: L("Études de faisabilité, PoC", "Feasibility studies, PoC") },
        { label: L("Veille technologique", "Technology watch") },
        { label: L("Chiffrage", "Estimation") },
      ],
    },
    {
      title: L("Outils", "Tools"),
      items: [
        { label: "IntelliJ" }, { label: "VS Code" }, { label: "Visual Studio" },
        { label: "Eclipse" }, { label: "Kibana" }, { label: "JIRA" },
      ],
    },
  ];

  const domains = {
    title: L("Domaines métier", "Business domains"),
    items: L(
      "Banque · Banque centrale · Finance de marché · Post-marché · Gestion de portefeuille · Conformité · Fiduciaire (billets, transport de fonds) · Crédits & collatéral · Reporting réglementaire (BCE) · Core banking",
      "Banking · Central banking · Capital markets · Post-trade · Portfolio management · Compliance · Cash logistics (banknotes, cash-in-transit) · Credit & collateral · Regulatory reporting (ECB) · Core banking"
    ),
  };

  /* ------------------------------------------------------------------ *
   * Expériences
   * - sections[].tags : technos du bloc (sert au filtrage)
   *   Une section sans tags reste visible tant que l'expérience correspond au filtre.
   * - short : 1 à 3 lignes pour la version A4
   * ------------------------------------------------------------------ */
  const experiences = [
    {
      id: "bdf-golfi",
      company: "Banque de France",
      period: L("2024 – 2026", "2024 – 2026"),
      duration: L("un peu plus de 2 ans", "a little over 2 years"),
      role: L(
        "Référent technique — Ingénieur études et développement Java 17 / 21 / Angular",
        "Technical lead — Software engineer, Java 17 / 21 / Angular"
      ),
      roleShort: L("Référent technique — Java / Angular", "Technical lead — Java / Angular"),
      projects: "GOLFI",
      context: L(
        "Participation au développement et à la maintenance évolutive de GOLFI, application de la Banque de France dédiée à la supervision de la filière fiduciaire : encadrement des opérateurs de transport et de traitement des fonds, suivi des machines de traitement des billets, gestion des missions de contrôle, des anomalies et des flux de données agrégées, avec restitution vers les instances européennes (BCE / cadre ECR). Rôle de référent technique de l'équipe : garant des choix d'architecture, de la qualité du code et de la chaîne de livraison.",
        "Contribution to the development and ongoing maintenance of GOLFI, the Banque de France application supervising the cash-logistics sector: oversight of cash-in-transit and cash-processing operators, follow-up of banknote processing machines, management of control missions, anomalies and aggregated data flows, with reporting to European bodies (ECB / ECR framework). Technical lead of the team, accountable for architecture choices, code quality and the delivery pipeline."
      ),
      short: [
        L(
          "Supervision de la filière fiduciaire, reporting BCE : API REST / SOAP en Java 17, Spring Boot / Spring Batch (Java 21), front AngularJS, étude de refonte et framework Angular 18, Keycloak, PostgreSQL.",
          "Cash-logistics supervision, ECB reporting: REST / SOAP APIs in Java 17, Spring Boot / Spring Batch (Java 21), AngularJS front-end, front-end overhaul study and Angular 18 framework, Keycloak, PostgreSQL."
        ),
        L(
          "Architecture (DAT), revues de code, CI/CD Jenkins / SonarQube, procédures de livraison WildFly, DevSecOps, mentorat des développeurs.",
          "Architecture (DAT), code reviews, Jenkins / SonarQube CI/CD, WildFly release procedures, DevSecOps, developer mentoring."
        ),
      ],
      sections: [
        {
          title: L("Rôle de référent technique", "Technical lead role"),
          tags: ["java17", "jenkins", "maven", "sonarqube", "keycloak", "wildfly", "angularjs", "angular", "devsecops"],
          bullets: [
            L(
              "Choix des solutions techniques et rédaction des dossiers d'architecture technique (DAT) pour les évolutions majeures de l'application.",
              "Choice of technical solutions and writing of technical architecture documents (DAT) for the major evolutions of the application."
            ),
            L(
              "Encadrement et formation des développeurs : accueil des nouveaux arrivants, pair programming, diffusion des bonnes pratiques Java et des standards de l'équipe.",
              "Coaching and training of developers: onboarding of newcomers, pair programming, spreading Java best practices and team standards."
            ),
            L(
              "Audits et revues de code, définition des règles de qualité et suivi et réduction de la dette technique sous SonarQube (note de maintenabilité passée de D à B).",
              "Code audits and reviews, definition of quality rules and follow-up and reduction of technical debt in SonarQube (maintainability rating improved from D to B)."
            ),
            L(
              "Mise en place et maintien de la plateforme d'intégration continue (Jenkins, Maven, SonarQube) : build, tests automatisés et contrôles qualité à chaque commit.",
              "Set-up and upkeep of the continuous-integration platform (Jenkins, Maven, SonarQube): build, automated tests and quality gates on every commit."
            ),
            L(
              "Établissement des procédures de livraison et de mise en production sur WildFly : packaging, versionnage, notes de livraison et procédure de retour arrière.",
              "Definition of release and production procedures on WildFly: packaging, versioning, release notes and rollback procedure."
            ),
            L(
              "Référent DevSecOps : sécurisation des accès via Keycloak (OAuth2 / OIDC), analyse des vulnérabilités des dépendances et intégration des contrôles de sécurité dans la CI.",
              "DevSecOps lead: access security with Keycloak (OAuth2 / OIDC), dependency vulnerability analysis and security checks integrated into CI."
            ),
            L(
              "Études techniques, veille et PoC : étude de migration du front AngularJS vers Angular, montée de version des briques Java / WildFly.",
              "Technical studies, watch and PoCs: AngularJS to Angular front-end migration study, version upgrades of the Java / WildFly components."
            ),
            L(
              "Chiffrage des évolutions et présentation des solutions techniques aux équipes métier et à la MOA.",
              "Estimation of evolutions and presentation of technical solutions to business teams and project owners."
            ),
          ],
        },
        {
          title: L("Développement & maintenance évolutive", "Development & ongoing maintenance"),
          tags: [
            "java17", "java21", "spring-boot", "jaxrs", "jaxws", "wildfly", "spring-batch", "junit", "mockito",
            "angularjs", "angular18", "keycloak", "postgresql", "hibernate", "nodejs", "gulp", "maven", "git",
          ],
          bullets: [
            L(
              "Développement de composants complexes en Java 17 : API REST (JAX-RS / RESTEasy) et web-services SOAP (JAX-WS / CXF) déployés sur WildFly 26.",
              "Development of complex Java 17 components: REST APIs (JAX-RS / RESTEasy) and SOAP web services (JAX-WS / CXF) deployed on WildFly 26."
            ),
            L(
              "Développement de la partie batch en Java 21 avec Spring Boot et Spring Batch : traitements planifiés des données métier (flux, agrégation, reporting), avec des volumes variables allant jusqu'à 1 million de lignes.",
              "Development of the batch layer in Java 21 with Spring Boot and Spring Batch: scheduled processing of business data (flows, aggregation, reporting), with volumes varying up to 1 million rows."
            ),
            L(
              "Tests unitaires et qualité du code : écriture des tests avec JUnit et Mockito, analyse de la qualité sous SonarQube.",
              "Unit testing and code quality: tests written with JUnit and Mockito, quality analysis in SonarQube."
            ),
            L(
              "Développement et maintenance du front-end AngularJS (build Gulp / Node.js) et intégration avec les services métier.",
              "Development and maintenance of the AngularJS front-end (Gulp / Node.js build) and integration with business services."
            ),
            L(
              "Étude de refonte de la partie front-end et création d'un framework en Angular 18 pour la refonte du front AngularJS.",
              "Study for the overhaul of the front-end and creation of an Angular 18 framework for the overhaul of the AngularJS front-end."
            ),
            L(
              "Mise en place de l'authentification Keycloak (OAuth2 / OIDC) et sécurisation des échanges front / back.",
              "Implementation of Keycloak authentication (OAuth2 / OIDC) and securing of front / back exchanges."
            ),
            L(
              "Modélisation et accès aux données via Hibernate / JPA sur PostgreSQL ; diagnostic des problématiques de connectivité, de configuration serveur et de déploiement.",
              "Data modelling and access through Hibernate / JPA on PostgreSQL; diagnosis of connectivity, server-configuration and deployment issues."
            ),
            L(
              "Gestion des domaines métier (opérateurs, missions, contrôles, anomalies, machines à billets, flux et statistiques) et reporting agrégé vers la BCE (EXDI / ECR).",
              "Handling of the business domains (operators, missions, controls, anomalies, banknote machines, flows and statistics) and aggregated reporting to the ECB (EXDI / ECR)."
            ),
            L(
              "Animation des cérémonies Agile (affinage, estimation) et rédaction de la documentation technique.",
              "Facilitation of Agile ceremonies (refinement, estimation) and writing of technical documentation."
            ),
          ],
        },
      ],
      methodology: L("Agile Scrum", "Agile Scrum"),
    },

    {
      id: "bdf-ddac",
      company: "Banque de France",
      period: L("2023 – 2024", "2023 – 2024"),
      duration: L("un peu moins d'un an", "a little under a year"),
      role: L(
        "Ingénieur études et développement .NET Core / Angular",
        "Software engineer, .NET Core / Angular"
      ),
      roleShort: L("Ingénieur études et développement .NET Core / Angular", "Software engineer, .NET Core / Angular"),
      projects: "DDAC",
      context: L(
        "Intégration de l'équipe DIFFUSION du service SPARE en renfort pour la création de l'outil DDAC (.NET), plateforme dédiée aux banques visant à simplifier la création des comptes bancaires.",
        "Joined the DIFFUSION team of the SPARE service as reinforcement to build DDAC (.NET), a platform for banks that simplifies bank-account opening."
      ),
      short: [
        L(
          "Création de la plateforme DDAC (ouverture de comptes bancaires) : back-end C# / .NET Core, front Angular 18, SQL Server.",
          "Building the DDAC platform (bank-account opening): C# / .NET Core back-end, Angular 18 front-end, SQL Server."
        ),
      ],
      sections: [
        {
          title: null,
          tags: ["csharp", "dotnet-core", "angular", "angular18", "sqlserver", "git"],
          bullets: [
            L(
              "Analyse des besoins et développement back-end et front-end (Angular 18) de l'application DDAC.",
              "Requirements analysis and back-end and front-end (Angular 18) development of the DDAC application."
            ),
            L(
              "Conception et implémentation des services applicatifs en .NET Core, avec accès aux données sur SQL Server.",
              "Design and implementation of the application services in .NET Core, with data access on SQL Server."
            ),
            L(
              "Contribution à la qualité et à la documentation technique du projet.",
              "Contribution to the quality and technical documentation of the project."
            ),
          ],
        },
      ],
      methodology: L("Agile Scrum", "Agile Scrum"),
    },

    {
      id: "sg-coloss",
      company: "Société Générale",
      period: L("2020 – 2023", "2020 – 2023"),
      duration: L("3 ans", "3 years"),
      role: L(
        "Conception & développement — Application COLOSS (Collateral Loan Steering System)",
        "Design & development — COLOSS application (Collateral Loan Steering System)"
      ),
      roleShort: L("Conception & développement — COLOSS (Java / Angular)", "Design & development — COLOSS (Java / Angular)"),
      projects: "COLOSS",
      context: L(
        "Conception et développement de COLOSS, système de pilotage du collatéral des prêts, de la collecte des données jusqu'au moteur décisionnel d'analyse des crédits.",
        "Design and development of COLOSS, a loan-collateral steering system, from data collection to the decision engine that analyses credit data."
      ),
      short: [
        L(
          "Pilotage du collatéral des prêts : collecte multi-sources et moteur décisionnel d'analyse des crédits.",
          "Loan-collateral steering: multi-source data collection and credit-analysis decision engine."
        ),
        L(
          "Java 11 / 17, Spring Boot, Angular, PostgreSQL / Oracle, Quartz, Liquibase, Docker, Kubernetes, AWS ; architecture SGBD, performance, CI/CD.",
          "Java 11 / 17, Spring Boot, Angular, PostgreSQL / Oracle, Quartz, Liquibase, Docker, Kubernetes, AWS; database architecture, performance, CI/CD."
        ),
      ],
      sections: [
        {
          title: L("Responsabilités", "Responsibilities"),
          tags: [
            "java11", "java17", "spring-boot", "quartz", "liquibase", "angular", "postgresql", "oracle",
            "docker", "kubernetes", "aws", "jenkins", "sonarqube", "tdd",
          ],
          bullets: [
            L("Conception de l'architecture SGBD pour accueillir le système.", "Design of the database architecture hosting the system."),
            L(
              "Participation à la création du framework back-end (Java, Spring Boot) et front-end, et mise en place de l'architecture des services.",
              "Contribution to building the back-end (Java, Spring Boot) and front-end framework, and set-up of the services architecture."
            ),
            L("Collecte des données de prêts depuis plusieurs sources hétérogènes.", "Collection of loan data from several heterogeneous sources."),
            L(
              "Planification des collectes (batchs nocturnes) avec Quartz et versionnement du schéma de base de données avec Liquibase.",
              "Scheduling of the collections (nightly batches) with Quartz and versioning of the database schema with Liquibase."
            ),
            L("Création du moteur décisionnel d'analyse des données de crédits.", "Creation of the decision engine analysing credit data."),
            L("Gestion de plusieurs problématiques de performance.", "Handling of several performance issues."),
            L("Mise en place et évolution de l'application front-end via Angular.", "Set-up and evolution of the Angular front-end application."),
            L(
              "Revue de code, workflows CI/CD, sprint & PI planning, documentation technique, ateliers communauté de développeurs.",
              "Code review, CI/CD workflows, sprint & PI planning, technical documentation, developer-community workshops."
            ),
          ],
        },
      ],
      methodology: L("Agile Scrum, TDD", "Agile Scrum, TDD"),
    },

    {
      id: "sg-dashboard",
      company: "Société Générale",
      period: L("2019 – 2020", "2019 – 2020"),
      duration: L("1 an", "1 year"),
      role: L(
        "Étude & développement — Système de dashboard pour la gestion des crédits",
        "Study & development — Credit-management dashboard system"
      ),
      roleShort: L("Étude & développement — Pilotage des crédits (C# / .NET Core)", "Study & development — Credit steering (C# / .NET Core)"),
      projects: L("Dashboard crédits", "Credit dashboard"),
      context: L(
        "Conception et mise en place d'un système de pilotage des crédits via widgets, adossé à une collecte de données multi-sources.",
        "Design and set-up of a widget-based credit steering system backed by multi-source data collection."
      ),
      short: [
        L(
          "Pilotage des crédits par widgets et collecte de données multi-sources de type datalake (C# / .NET Core, Oracle, AWS).",
          "Widget-based credit steering and datalake-style multi-source data collection (C# / .NET Core, Oracle, AWS)."
        ),
      ],
      sections: [
        {
          title: L("Responsabilités", "Responsibilities"),
          tags: ["csharp", "dotnet-core", "oracle", "aws"],
          bullets: [
            L(
              "Conception, développement et mise en place d'un système de pilotage des crédits via des widgets.",
              "Design, development and set-up of a credit steering system based on widgets."
            ),
            L(
              "Création d'un système de type datalake pour la collecte de données depuis des sources techniquement différentes.",
              "Creation of a datalake-type system collecting data from technically different sources."
            ),
            L(
              "Étude des besoins, proposition de solutions, création des tickets JIRA et de la documentation technique.",
              "Requirements study, solution proposals, creation of JIRA tickets and technical documentation."
            ),
          ],
        },
      ],
      methodology: L("Agile Scrum", "Agile Scrum"),
    },

    {
      id: "cfao",
      company: "CFAO",
      period: L("2018 – 2019", "2018 – 2019"),
      duration: L("1 an", "1 year"),
      role: L("Développeur fullstack .NET", "Full-stack .NET developer"),
      roleShort: L("Développeur fullstack .NET", "Full-stack .NET developer"),
      projects: "ERP DDesk",
      context: L(
        "Outils de pilotage internes et modernisation de l'écosystème applicatif du groupe CFAO.",
        "Internal steering tools and modernisation of the CFAO group's application ecosystem."
      ),
      short: [
        L(
          "Pilotage de budget et de stock, migration d'outils de l'ERP DDesk, architecture SOA (.NET Core, SQL Server, Angular, Docker).",
          "Budget and stock steering, migration of ERP DDesk tools, SOA architecture (.NET Core, SQL Server, Angular, Docker)."
        ),
      ],
      sections: [
        {
          title: null,
          tags: ["csharp", "dotnet-core", "sqlserver", "docker", "angular", "soa"],
          bullets: [
            L(
              "Conception d'un système de pilotage de budget et de stock ; migration et amélioration des performances d'outils de l'ERP DDesk.",
              "Design of a budget and stock steering system; migration and performance improvement of ERP DDesk tools."
            ),
            L(
              "Création d'une architecture SOA facilitant la communication et le partage de données entre services.",
              "Creation of an SOA architecture easing communication and data sharing between services."
            ),
          ],
        },
      ],
      methodology: L("Agile Scrum", "Agile Scrum"),
    },

    {
      id: "oddo",
      company: "ODDO BHF",
      period: L("2017 – 2018", "2017 – 2018"),
      duration: L("1 an", "1 year"),
      role: L("Développeur C# backend", "C# back-end developer"),
      roleShort: L("Développeur C# backend — core banking", "C# back-end developer — core banking"),
      projects: "Core banking",
      context: L(
        "Équipe R&D LCB : refonte totale d'un système de core banking (C# .NET / SQL Server).",
        "LCB R&D team: complete rebuild of a core-banking system (C# .NET / SQL Server)."
      ),
      short: [
        L(
          "Refonte d'un core banking : règlement / livraison, workflows, tests de non-régression, performances (C#, SQL Server, NHibernate).",
          "Core-banking rebuild: settlement / delivery, workflows, regression tests, performance (C#, SQL Server, NHibernate)."
        ),
      ],
      sections: [
        {
          title: null,
          tags: ["csharp", "dotnet", "sqlserver", "nhibernate", "quartz", "jenkins", "sonarqube"],
          bullets: [
            L(
              "Module de règlement / livraison et d'annulation des contrats ; développement des workflows fonctionnels.",
              "Settlement / delivery and contract-cancellation module; development of the functional workflows."
            ),
            L(
              "Tests unitaires et de non-régression ; amélioration des performances de traitement des fichiers ACK et des temps de réponse.",
              "Unit and regression tests; improvement of ACK-file processing performance and response times."
            ),
          ],
        },
      ],
      methodology: null,
    },

    {
      id: "linedata",
      company: "LINEDATA",
      period: L("2015 – 2017", "2015 – 2017"),
      duration: L("2 ans", "2 years"),
      role: L("Développeur fullstack C# / WPF", "Full-stack C# / WPF developer"),
      roleShort: L("Développeur fullstack C# / WPF", "Full-stack C# / WPF developer"),
      projects: "Longview · Compliance · Trader+",
      context: L(
        "Évolution des produits Longview, Linedata Compliance et Trader+ (gestion de portefeuille financier).",
        "Evolution of the Longview, Linedata Compliance and Trader+ products (financial portfolio management)."
      ),
      short: [
        L(
          "Gestion de portefeuille : contrats SWAP, calculs de stratégies, extension C# / C++, procédures stockées SQL Server (WPF, WCF).",
          "Portfolio management: SWAP contracts, strategy calculations, C# / C++ extension, SQL Server stored procedures (WPF, WCF)."
        ),
      ],
      sections: [
        {
          title: null,
          tags: ["csharp", "cpp", "wpf", "wcf", "sqlserver", "tdd", "jenkins", "sonarqube"],
          bullets: [
            L(
              "Intégration des contrats SWAP à Longview ; calculs sur de nouvelles stratégies CAT et options pour la banque NORGES.",
              "Integration of SWAP contracts into Longview; calculations on new CAT strategies and options for the bank NORGES."
            ),
            L(
              "Extension C# / C++ rendant possible le « SpreadTrade » et le calcul du rendement.",
              "C# / C++ extension enabling “SpreadTrade” and yield calculation."
            ),
            L(
              "Patches rapides pour des problèmes de multithreading urgents côté clients ; optimisation de procédures stockées SQL Server.",
              "Fast patches for urgent client-side multithreading issues; optimisation of SQL Server stored procedures."
            ),
          ],
        },
      ],
      methodology: L("Agile Scrum, TDD", "Agile Scrum, TDD"),
    },
  ];

  /* Projets personnels (version détaillée uniquement).
   * Documentation à venir : architecture hexagonale, etc. */
  const personalProjects = [
    {
      id: "chessalizer",
      name: "Chessalizer",
      period: L("2026 – en cours", "2026 – ongoing"),
      title: L(
        "Coach d'échecs : analyse de parties avec Stockfish et plan d'action",
        "Chess coach: game analysis with Stockfish and action plan"
      ),
      short: L(
        "Application de coaching aux échecs : analyse des parties avec Stockfish et production d'un plan d'action (Java 25, Spring Boot, tests unitaires).",
        "Chess coaching application: game analysis with Stockfish and action-plan generation (Java 25, Spring Boot, unit tests)."
      ),
      context: L(
        "Projet personnel de pratique, développé en Java avec Spring Boot.",
        "Personal practice project, built in Java with Spring Boot."
      ),
      bullets: [
        L(
          "Application de coaching aux échecs : analyse des parties avec le moteur Stockfish et production d'un plan d'action.",
          "Chess coaching application: game analysis with the Stockfish engine and generation of an action plan."
        ),
        L(
          "Modèle métier : phases de partie, classification et évaluation des coups, couverts par des tests unitaires.",
          "Domain model: game phases, move classification and move evaluation, covered by unit tests."
        ),
        L(
          "Montée en compétence sur la création d'une application Spring Boot de zéro et sur la pratique des tests.",
          "Skill building on creating a Spring Boot application from scratch and on testing practice."
        ),
      ],
      tags: ["java25", "spring-boot", "stockfish"],
    },
  ];

  const education = [
    {
      year: "2014",
      title: L("Diplôme d'ingénieur — École Nationale des Sciences de l'Informatique (ENSI)", "Engineering degree — École Nationale des Sciences de l'Informatique (ENSI)"),
    },
    { year: "2015", title: L("Formation Finance de marché", "Capital markets training") },
    {
      year: "2014",
      title: L(
        "Formation Data Mining — projet à Polytechnique Montréal : analyse des vulnérabilités (k-means, WEKA)",
        "Data Mining training — project at Polytechnique Montréal: vulnerability analysis (k-means, WEKA)"
      ),
    },
    { year: "2010", title: L("Institut Préparatoire aux Études d'Ingénieurs", "Preparatory Institute for Engineering Studies") },
  ];

  const softSkills = L(
    "Esprit d'équipe · Curiosité · Résolution de problèmes · Sens stratégique · Motivation · Sens de l'organisation",
    "Team spirit · Curiosity · Problem solving · Strategic thinking · Motivation · Organisation"
  );

  window.CV = { tech, chipGroups, profile, skills, domains, experiences, personalProjects, education, softSkills };
})();
