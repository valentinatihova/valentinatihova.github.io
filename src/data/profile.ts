export const profile = {
  name: "Valentina Tihova",
  title: "Data & AI Analyst",
  about: "Data and AI analyst with 10+ years in banking, telecom and retail, the last 6 in customer data platforms. I have taken two CDPs into production: Salesforce Data 360 with ~866K unified profiles at a retail bank, and a custom CDP that replaced SAS RTDM / MA at a bank with 30M+ customers. I lead both the analysis and the development side of delivery, trace data problems to the exact records, and put tests, monitoring and change control around customer data. I use LLM agents and Claude skills in daily delivery and publish open-source tooling for Data 360 metadata.",
  email: "valentina.tikhova1@gmail.com",
  location: "Tbilisi, Georgia",
  workAuthorization: "EU citizen (Bulgaria), EU work authorization · Remote / hybrid",
  telegram: {
    handle: "@Tihova_Valentina",
    url: "https://t.me/Tihova_Valentina"
  },
  socials: {
    linkedin: "https://www.linkedin.com/in/valentina-tihova/",
    github: "https://github.com/valentinatihova"
  },
  skills: [
    { group: "Customer data platforms", items: "Salesforce Data 360 (Data Cloud): data streams, DLO/DMO modelling, identity resolution, Calculated Insights, segmentation, activation, REST and metadata APIs; custom CDP (CM Ocean); SAS RTDM, SAS MA" },
    { group: "Marketing platforms", items: "Salesforce Marketing Cloud (Journey Builder, Automation Studio, SQL, AMPscript, SSJS, Data Views); custom channels (Viber, SMS, push) and webhooks" },
    { group: "AI and LLM", items: "Claude Code and custom Claude skills (Agent Skills format), LLM agents for code and documentation, structured project memory as LLM context, ML use-case design (propensity, offer acceptance, segmentation)" },
    { group: "Engineering", items: "Python (Pandas, NumPy), Apache Airflow, Apache Flink, Kafka, SQL (Oracle, PostgreSQL, Greenplum, SFMC SQL), Tarantool, Apex, Groovy, VBA, Docker, Kubernetes, REST / OAuth, GraphQL, Git, GitHub Actions" },
    { group: "Quality and operations", items: "Automated functional and load testing (SoapUI, Postman), data freshness monitoring, incident root-cause analysis, release acceptance criteria; Jira, Confluence" },
    { group: "Analytics", items: "Azure Databricks, Power BI, Tableau, Grafana, DataLens, Datawrapper, Matplotlib, A/B testing and control groups, Oracle Hyperion" }
  ],
  experience: [
    {
      company: "T1A",
      role: "Senior CLM Solutions Consultant, Data 360 Project Lead",
      period: "Jan 2025 – Present",
      description: "Lead of analytics and development on a Salesforce Data 360 and Marketing Cloud implementation at a retail bank, with a developer, QA and PM in the team; project management since 2026.",
      achievements: [
        "Designed and ran a Data 360 implementation with ~866K unified customer profiles: ~30 custom data streams and DMOs; the largest source has 1.1M+ records and grows by ~20K a day.",
        "Set up and validated identity resolution rules, and reconciled segment counts with the raw data down to the exact profile.",
        "Built 10 complex segments that feed SFMC journeys, including telemarketing: abandoned credit application → SFMC journey → call-center tasks.",
        "Designed the main-offer selection logic as a priority score in activation after Calculated Insights proved unworkable for the case.",
        "Built Apex-based freshness monitoring for Data 360 streams that flags stale and future-dated source data.",
        "Led root-cause analysis of a custom-channel delivery incident and designed the fix and its acceptance criteria; traced integration and webhook errors to their causes, with an owner for each.",
        "Built a reusable LLM workflow for the project: custom Claude skills and a structured project memory used as LLM context; used AI agents to document a Java / Kubernetes backend from its source code and git history.",
        "Replaced LLM-based fuzzy name matching, which failed on names written in different scripts, with a normalization layer and contact-point match rules.",
        "Defined three priority ML use cases on Data 360 (campaign response propensity, credit offer acceptance, spend-based segmentation) with their data dependencies and a delivery estimate.",
        "Automated Data 360 solution documentation from the org's metadata APIs, then generalized it into data360-autodoc, my open-source tool.",
        "Scoped the next phase (MobilePush SDK, next-best-offer, pre-approved loans) and ran the MobilePush workshop; earlier, configured real-time campaign logic in SAS RTDM and Azure Databricks / Power BI reporting for a telecom client."
      ],
      tools: ["Salesforce Data 360", "SFMC", "Apex", "SQL", "Claude Code", "SAS RTDM", "Azure Databricks", "Power BI"]
    },
    {
      company: "GlowByte Consulting",
      role: "Lead Data Analyst",
      period: "Dec 2022 – Dec 2024",
      description: "Led the migration from SAS RTDM / MA to CM Ocean, a custom CDP on Kubernetes with Kafka and Apache Flink, at a bank with 30M+ retail customers; owned QA, monitoring and delivery.",
      achievements: [
        "Migrated marketing campaigns, customer segments and underlying data (Oracle → PostgreSQL and Tarantool) in 6 months; 5 complex flows fully re-implemented on the new stack, with both platforms run in parallel until results matched.",
        "Built Kafka monitoring for a shared real-time trigger: ~30 campaigns read one incoming topic; tracked parameter consumption, detected failures and restarted campaigns automatically through a custom API module.",
        "Wrote Python / Airflow pipelines and scripts; replaced manual functional and load testing with automated frameworks.",
        "Set up team onboarding: internal wiki and a knowledge hub."
      ],
      tools: ["Kafka", "Apache Flink", "Kubernetes", "Apache Airflow", "Python", "PostgreSQL", "Tarantool", "SQL"]
    },
    {
      company: "GlowByte Consulting",
      role: "Data Analyst",
      period: "Oct 2020 – Dec 2022",
      description: "Delivered marketing decisioning cases in SAS RTDM and SAS MA for one of Russia's largest banks, and built the testing infrastructure around them.",
      achievements: [
        "Implemented 15+ marketing cases — offer recalculation, card issuance, installment products, and transactional triggers — from campaign brief to production.",
        "Replaced manual log-based testing with SoapUI and Postman automation, running multiple scenarios in parallel with structured output.",
        "Extended test coverage to load simulation, verifying system stability under campaign traffic."
      ],
      tools: ["Python", "Pandas", "Scikit-learn", "SQL", "Apache Airflow", "A/B Testing"]
    },
    {
      company: "KORUS Consulting",
      role: "Data Analyst",
      period: "Jun 2018 – Oct 2020",
      description: "Implemented retail planning systems for food and fashion clients across Russia and Europe — automating workflows that previously ran in Excel.",
      achievements: [
        "Implemented Oracle Hyperion for a major food retailer, replacing manual Excel consolidation and adding new planning dimensions for their first online sales channel.",
        "Led TXT Retail implementation for a large fashion retailer from scratch — automated seasonal merchandise planning, markdown calculations, and assortment metrics.",
        "Delivered Armonica Retail for a European fashion e-tailer — seasonal financial planning from strategic targets to buyer plans with multi-level drill-down for merchandising teams.",
        "Built plan vs actual dashboards in Power BI and Tableau with Python, giving buyers and merchants a unified view across planning horizons.",
        "Prepared solution documentation and led UAT sessions with 25+ users."
      ],
      tools: ["Oracle Hyperion", "Power BI", "Tableau", "Python", "SQL"]
    },
    {
      company: "Sberbank",
      role: "Finance Analyst",
      period: "Dec 2015 – May 2018",
      description: "Automated financial reporting and built accounting validation for IFRS compliance at one of Russia's largest banks.",
      achievements: [],
      tools: ["VBA", "Excel", "SQL", "Financial Modeling"]
    }
  ],
  education: [
    {
      degree: "Bachelor of Engineering - BE, Computer Programming",
      school: "Peter the Great St. Petersburg Polytechnic University",
      period: "Sep 2019 – Mar 2021"
    },
    {
      degree: "Master of Economics",
      school: "Tula State University",
      period: "2011 – 2017"
    }
  ],
  certifications: [
    {
      name: "Data Visualisation and Introduction to BI-Tools",
      issuer: "Yandex Practicum",
      date: "Sep 2024",
      details: "Dashboard layout, common UX patterns, and custom charts in Tableau, DataLens, and Datawrapper.",
      previewUrl: "/certificates/cert-datavis-bi-2024.pdf"
    },
    {
      name: "Data Analyst",
      issuer: "Yandex Practicum",
      date: "Jan 2020",
      details: "Python, preprocessing, EDA, statistical analysis, data collection & storage, business analytics, data-driven decisions, data storytelling, automation, forecasting, and an independent graduation project. 240 hours total.",
      previewUrl: "/certificates/cert-da-2020.pdf"
    }
  ],
  languages: "English B2 (daily client-facing work) · Russian native · Spanish A2",
  openSource: [
    { name: "data360-autodoc", url: "https://github.com/valentinatihova/data360-autodoc", role: "author, PyPI", details: "Python CLI that documents a Salesforce Data 360 org from its REST and metadata APIs, diffs snapshots and fails a CI build on schema drift." },
    { name: "data360-skills", url: "https://github.com/valentinatihova/data360-skills", role: "author", details: "Read-only Agent Skills for Data 360 that work in Claude Code, Cursor and Codex." },
    { name: "sfdx-hardis #2360", url: "https://github.com/hardisgroupcom/sfdx-hardis/pull/2360", role: "merged", details: "Data dictionary support for Data Cloud objects and their relationships." },
    { name: "OpenMetadata #36000, #36002", url: "https://github.com/open-metadata/OpenMetadata/pull/36000", role: "merged", details: "The Salesforce Data 360 connector reads ssot metadata in one call and maps DATE_TIME fields to DATETIME." },
    { name: "sfmc-false-opens", url: "https://github.com/valentinatihova/sfmc-false-opens", role: "author", details: "SFMC Data View analysis that flags bot opens and cleans engagement reporting." }
  ],
};
