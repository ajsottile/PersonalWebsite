export interface Experience {
  id: string;
  company: string;
  location: string;
  roles: {
    title: string;
    dateRange: string;
    bullets: string[];
  }[];
}

export interface Skill {
  name: string;
  category: SkillCategory;
  usedAt: string[];
}

export type SkillCategory =
  | "Languages"
  | "Data Engineering"
  | "Cloud & DevOps"
  | "AI & ML"
  | "Visualization";

export interface Project {
  name: string;
  description: string;
  techStack: string[];
  websiteUrl: string;
  logo: string;
}

export interface StatItem {
  value: string;
  numericValue: number;
  suffix: string;
  label: string;
}

export const STATS: StatItem[] = [
  { value: "15+", numericValue: 15, suffix: "+", label: "Data Sources Integrated" },
  { value: "30+", numericValue: 30, suffix: "+", label: "Executive Dashboards" },
  { value: "$3M+", numericValue: 3, suffix: "M+", label: "Opportunities Surfaced" },
  { value: "8×", numericValue: 8, suffix: "×", label: "Pipeline Performance Gain" },
];

export const EXPERIENCES: Experience[] = [
  {
    id: "products",
    company: "Shucker & Oro",
    location: "Chicago, IL",
    roles: [
      {
        title: "Founder",
        dateRange: "2025 – Present",
        bullets: [
          "Co-founded Shucker (shucker.io), a shellfish compliance platform that turns regulatory workflows into a daily rhythm—scan, log, alert, and prove it at inspection time—built for fast-moving restaurant teams.",
          "Built Oro, master data management native to Databricks: ingests ERP, CRM, EDI, SFTP, and emailed files into one schema, then matches records through deterministic rules, probabilistic scoring, vector search, and an advise-only AI judge before stewards publish golden records.",
          "Designed Oro's config-driven entity model (customers, products, suppliers, vendors) with survivorship, multi-level hierarchies, governed draft-to-publish workflows, and daily precision/recall/drift monitoring on Unity Catalog, Lakeflow, MLflow, Vector Search, and Lakebase.",
        ],
      },
    ],
  },
  {
    id: "tidi",
    company: "TIDI Products – The Jordan Company (PE)",
    location: "Chicago, IL / Remote",
    roles: [
      {
        title: "Senior Data Engineer",
        dateRange: "August 2025 – Present",
        bullets: [
          "Selected to lead enterprise re-platforming from Microsoft Fabric to Databricks following CDTO strategy shift; architected greenfield environment end-to-end—security, networking, JDBC connectivity to SQL warehouses and IBM DB2, Lakeflow Connect for Salesforce, and Lakehouse Federation preserving access to critical Fabric assets during migration.",
          "Architected the company's first custom BI portal (Node.js, React, GraphQL) with integrated MCP server and natural-language lakehouse queries; re-platformed as a Databricks App, sustaining executive access to dashboards and KPIs through the migration.",
          "Designed portal analytics products that uncovered hidden profit drivers: APA/SPA reporting quantifying true profitability of sensor and alarm giveaway programs, and a fabric utilization analysis revealing 80% of lead-apron orders used just 30 of 180 catalog designs—driving SKU rationalization.",
          "Built dynamic, config-driven source-to-bronze ingestion framework using Databricks Asset Bundles, Auto Loader, and CDC with parallelized DB2 extraction via RRN-bounded partitioned reads; cut ingestion runtime 44% (90→50 min) across 36 tables and improved query performance with Liquid Clustering.",
          "Re-engineered customer and product master data pipelines to power a custom MDM solution piloted with Databricks; deployed Lakebase Postgres backend supporting CRUD, entity resolution, and survivorship workflows—consolidating the golden-record customer base from 370K to 350K, mitigating 2–3% chargeback leakage, and avoiding $120–180K/year in third-party MDM licensing.",
          "Productionized GenAI semantic matching using Databricks Vector Search, embedding endpoints, and MLflow-managed clustering models with human-in-the-loop review—eliminating 40 hours/month of manual match/merge work for data and finance teams.",
          "Rolled out Unity AI Gateway for centralized governance and observability across 10 LLM endpoints, plus domain-specific Genie spaces (Sales, Marketing, Finance, Ops, NPD) serving 300–400 monthly active enterprise users with natural-language lakehouse access.",
          "Accelerated AI-assisted development: propagated DB2 catalog metadata into Delta column comments to improve Genie accuracy and LLM lineage context, and built an Azure DevOps MCP server enabling copilot agents to take teams from requirements to development-ready backlogs in under a day.",
          "Migrated customer, product, and sales domains into Databricks and launched a sales & profitability suite for Finance—variance to budget, forecast, and prior year with price-volume-mix analysis—plus an “NPD Launches” feature tracking pre/post-launch SKU and customer performance across 50 product launches.",
          "Previously led enterprise BI strategy and Microsoft Fabric platform build: designed medallion architecture integrating 15+ sources supporting 30+ executive dashboards, with PySpark/Spark SQL pipelines accelerating batch performance 8× for daily C-suite and board P&L reporting.",
          "Built AI-powered sales tools used by 50+ reps—penetration report generators, voice agents parsing post-meeting interviews to Salesforce, and custom GPTs for whitespace and territory planning—saving reps 4–5 hours/week; deployed contract query engine over 100+ vectorized agreements for pricing and audit teams.",
        ],
      },
      {
        title: "Data Engineer (DP-600) / Data Scientist",
        dateRange: "April 2024 – July 2025",
        bullets: [
          "Led greenfield build of the company's first enterprise data platform, architecting storage and compute layers and standardized ETL pipelines across 15+ legacy systems (IBM DB2, AS/400, Salesforce).",
          "Developed and optimized PySpark/Spark SQL ELT pipelines leveraging Delta Lake (Parquet) storage, reducing legacy data refresh from 6+ hours to under 45 minutes and enabling daily executive reporting previously impossible with batch constraints.",
          "Designed canonical datasets and conformed star-schema models for financial and commercial analytics (Gross Margin, SG&A, Pricing, Product Mix), surfacing $3M+ in new opportunities within the first two quarters of launch.",
          "Automated GPO roster and customer data ingestion using async I/O, web scraping, and REST APIs, expanding the analyzable customer universe to 2M+ records; implemented CI/CD workflows with GitHub and Azure DevOps for multi-environment deployments (dev/test/prod).",
        ],
      },
    ],
  },
  {
    id: "kpmg",
    company: "KPMG LLP",
    location: "Chicago, IL",
    roles: [
      {
        title: "Deal Advisory & Strategy Analytics Associate",
        dateRange: "June 2021 – August 2021 / July 2022 – April 2024",
        bullets: [
          "Led development of a digital command center for a $20B utility company, integrating SAP business warehouses into Power BI to deliver C-suite dashboards for capital spending, workforce productivity, and project delivery KPIs.",
          "Built Core Schedules, an automated M&A due diligence product using Power BI REST APIs and Databricks—cutting insurance/payments deal report generation from hours to minutes.",
          "Managed big data integration across 100+ entities using Alteryx and Databricks for insurance M&A deals representing $3–30B in premiums; engineered dashboards and analyses across 2–50M transactional records supporting 5 transactions valued over $1B.",
        ],
      },
    ],
  },
  {
    id: "cloudhack",
    company: "CloudHack.AI",
    location: "Chicago, IL",
    roles: [
      {
        title: "Founder & Solutions Architect",
        dateRange: "July 2022 – April 2024",
        bullets: [
          "Founded CloudHack, a sports analytics SaaS serving 2 D1 college teams; architected end-to-end pipelines (Databricks, dbt, PySpark, PostgreSQL, Azure) with OpenAI-powered coaching insights, contributing to a 34-23-1 record and the client's first 30-win season since 2015.",
        ],
      },
    ],
  },
  {
    id: "usc",
    company: "USC Athletics (Baseball & Basketball)",
    location: "Los Angeles, CA",
    roles: [
      {
        title: "Director of Analytics / Student Manager",
        dateRange: "January 2019 – June 2022",
        bullets: [
          "Led student analytics team processing high-frequency Trackman player tracking data (velocity, spin rate, positional metrics) for 55 games; built automated pipelines and self-serve dashboards enabling coaches to analyze player performance in real time.",
        ],
      },
    ],
  },
];

export const SKILLS: Skill[] = [
  { name: "Python", category: "Languages", usedAt: ["tidi", "cloudhack", "kpmg", "products"] },
  { name: "SQL", category: "Languages", usedAt: ["tidi", "kpmg", "cloudhack", "usc", "products"] },
  { name: "TypeScript", category: "Languages", usedAt: ["tidi", "products"] },
  { name: "JavaScript", category: "Languages", usedAt: ["tidi", "products"] },
  { name: "PySpark", category: "Data Engineering", usedAt: ["tidi", "cloudhack"] },
  { name: "Spark SQL", category: "Data Engineering", usedAt: ["tidi"] },
  { name: "Delta Lake / Parquet", category: "Data Engineering", usedAt: ["tidi"] },
  { name: "Databricks", category: "Data Engineering", usedAt: ["tidi", "kpmg", "cloudhack"] },
  { name: "Unity Catalog", category: "Data Engineering", usedAt: ["tidi"] },
  { name: "Microsoft Fabric", category: "Data Engineering", usedAt: ["tidi"] },
  { name: "dbt", category: "Data Engineering", usedAt: ["cloudhack"] },
  { name: "Airflow", category: "Data Engineering", usedAt: ["tidi"] },
  { name: "PostgreSQL", category: "Data Engineering", usedAt: ["tidi", "cloudhack", "products"] },
  { name: "SQL Server", category: "Data Engineering", usedAt: ["tidi", "kpmg"] },
  { name: "Snowflake", category: "Data Engineering", usedAt: [] },
  { name: "Azure Data Factory", category: "Cloud & DevOps", usedAt: ["tidi"] },
  { name: "Docker", category: "Cloud & DevOps", usedAt: ["tidi", "products"] },
  { name: "Kubernetes", category: "Cloud & DevOps", usedAt: ["tidi"] },
  { name: "CI/CD", category: "Cloud & DevOps", usedAt: ["tidi", "products"] },
  { name: "Azure DevOps", category: "Cloud & DevOps", usedAt: ["tidi"] },
  { name: "Git / GitHub", category: "Cloud & DevOps", usedAt: ["tidi", "cloudhack", "products"] },
  { name: "AWS S3", category: "Cloud & DevOps", usedAt: ["tidi"] },
  { name: "Azure Blob Storage", category: "Cloud & DevOps", usedAt: ["tidi", "cloudhack"] },
  { name: "OpenAI API", category: "AI & ML", usedAt: ["tidi", "cloudhack", "products"] },
  { name: "MCP", category: "AI & ML", usedAt: ["tidi"] },
  { name: "Vector Search", category: "AI & ML", usedAt: ["tidi"] },
  { name: "MLflow", category: "AI & ML", usedAt: ["tidi"] },
  { name: "Genie", category: "AI & ML", usedAt: ["tidi"] },
  { name: "Azure AI Search", category: "AI & ML", usedAt: ["tidi"] },
  { name: "RAG", category: "AI & ML", usedAt: ["tidi", "products"] },
  { name: "Power BI", category: "Visualization", usedAt: ["tidi", "kpmg", "cloudhack", "usc"] },
  { name: "Tableau", category: "Visualization", usedAt: ["kpmg"] },
  { name: "React", category: "Visualization", usedAt: ["tidi", "products"] },
  { name: "Node.js", category: "Visualization", usedAt: ["tidi", "products"] },
  { name: "GraphQL", category: "Visualization", usedAt: ["tidi"] },
];

export const PROJECTS: Project[] = [
  {
    name: "CloudHack",
    description:
      "Sports analytics SaaS for D1 college teams—end-to-end pipelines, OpenAI coaching insights, and interactive dashboards that helped drive a first 30-win season since 2015.",
    techStack: ["Databricks", "dbt", "PySpark", "PostgreSQL", "Azure", "OpenAI", "Power BI"],
    websiteUrl: "https://www.cloudhack.ai/",
    logo: "/CloudHackLogo.png",
  },
  {
    name: "Shucker",
    description:
      "Shellfish compliance platform for restaurant teams—scan, log, alert, and prove it at inspection time with a playful UX and precision ops workflows.",
    techStack: ["Next.js", "TypeScript", "React", "PostgreSQL", "AI Agents"],
    websiteUrl: "https://shucker.io",
    logo: "/logo.png",
  },
  {
    name: "Oro",
    description:
      "Master data management native to Databricks: lands every source from ERP to emailed files, matches records with rules, scoring, vector search, and an AI judge, and publishes one trusted golden record.",
    techStack: ["Databricks", "Unity Catalog", "Lakeflow", "MLflow", "Vector Search", "Lakebase"],
    websiteUrl: "https://oro-site-lovat.vercel.app/",
    logo: "/oro-logo.png",
  },
];

export const EDUCATION = {
  school: "University of Southern California",
  colleges: "Marshall School of Business",
  degree: "B.S. Business Administration / Finance",
  minor: "Minor in Applied Analytics",
  gpa: "3.53",
  honors: ["Dean's List", "Cum Laude"],
  activities: ["USC Men's Basketball", "USC Baseball"],
};
