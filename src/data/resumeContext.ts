export const RESUME_CONTEXT = `
ANTHONY SOTTILE — RESUME
Contact: anthonysottile8@gmail.com • linkedin.com/in/anthonysottile

EXPERIENCE

SHUCKER & ORO | Chicago, IL
Founder | 2025 – Present
- Co-founded Shucker (shucker.io), a shellfish compliance platform that turns regulatory workflows into a daily rhythm—scan, log, alert, and prove it at inspection time—built for fast-moving restaurant teams.
- Built Oro (oro-site-lovat.vercel.app), master data management native to Databricks: ingests ERP, CRM, EDI, SFTP, and emailed files into one schema, then matches records through deterministic rules, probabilistic scoring, vector search, and an advise-only AI judge before stewards publish golden records.
- Designed Oro's config-driven entity model (customers, products, suppliers, vendors) with survivorship, multi-level hierarchies, governed draft-to-publish workflows, and daily precision/recall/drift monitoring on Unity Catalog, Lakeflow, MLflow, Vector Search, and Lakebase.

TIDI PRODUCTS – THE JORDAN COMPANY (PE) | Chicago, IL / Remote
Senior Data Engineer | August 2025 – Present
- Selected to lead enterprise re-platforming from Microsoft Fabric to Databricks following CDTO strategy shift; architected greenfield environment end-to-end—security, networking, JDBC connectivity to SQL warehouses and IBM DB2, Lakeflow Connect for Salesforce, and Lakehouse Federation preserving access to critical Fabric assets during migration.
- Architected the company's first custom BI portal (Node.js, React, GraphQL) with integrated MCP server and natural-language lakehouse queries; re-platformed as a Databricks App, sustaining executive access to dashboards and KPIs through the migration.
- Designed portal analytics products that uncovered hidden profit drivers: APA/SPA reporting quantifying true profitability of sensor and alarm giveaway programs, and a fabric utilization analysis revealing 80% of lead-apron orders used just 30 of 180 catalog designs—driving SKU rationalization.
- Built dynamic, config-driven source-to-bronze ingestion framework using Databricks Asset Bundles, Auto Loader, and CDC with parallelized DB2 extraction via RRN-bounded partitioned reads; cut ingestion runtime 44% (90→50 min) across 36 tables and improved query performance with Liquid Clustering.
- Re-engineered customer and product master data pipelines to power a custom MDM solution piloted with Databricks; deployed Lakebase Postgres backend supporting CRUD, entity resolution, and survivorship workflows—consolidating the golden-record customer base from 370K to 350K, mitigating 2–3% chargeback leakage, and avoiding $120–180K/year in third-party MDM licensing.
- Productionized GenAI semantic matching using Databricks Vector Search, embedding endpoints, and MLflow-managed clustering models with human-in-the-loop review—eliminating 40 hours/month of manual match/merge work for data and finance teams.
- Rolled out Unity AI Gateway for centralized governance and observability across 10 LLM endpoints, plus domain-specific Genie spaces (Sales, Marketing, Finance, Ops, NPD) serving 300–400 monthly active enterprise users with natural-language lakehouse access.
- Accelerated AI-assisted development: propagated DB2 catalog metadata into Delta column comments to improve Genie accuracy and LLM lineage context, and built an Azure DevOps MCP server enabling copilot agents to take teams from requirements to development-ready backlogs in under a day.
- Migrated customer, product, and sales domains into Databricks and launched a sales & profitability suite for Finance—variance to budget, forecast, and prior year with price-volume-mix analysis—plus an “NPD Launches” feature tracking pre/post-launch SKU and customer performance across 50 product launches.
- Previously led enterprise BI strategy and Microsoft Fabric platform build: designed medallion architecture integrating 15+ sources supporting 30+ executive dashboards, with PySpark/Spark SQL pipelines accelerating batch performance 8× for daily C-suite and board P&L reporting.
- Built AI-powered sales tools used by 50+ reps—penetration report generators, voice agents parsing post-meeting interviews to Salesforce, and custom GPTs for whitespace and territory planning—saving reps 4–5 hours/week; deployed contract query engine over 100+ vectorized agreements for pricing and audit teams.

Data Engineer (DP-600) / Data Scientist | April 2024 – July 2025
- Led greenfield build of the company's first enterprise data platform, architecting storage and compute layers and standardized ETL pipelines across 15+ legacy systems (IBM DB2, AS/400, Salesforce).
- Developed and optimized PySpark/Spark SQL ELT pipelines leveraging Delta Lake (Parquet) storage, reducing legacy data refresh from 6+ hours to under 45 minutes and enabling daily executive reporting previously impossible with batch constraints.
- Designed canonical datasets and conformed star-schema models for financial and commercial analytics (Gross Margin, SG&A, Pricing, Product Mix), surfacing $3M+ in new opportunities within the first two quarters of launch.
- Automated GPO roster and customer data ingestion using async I/O, web scraping, and REST APIs, expanding the analyzable customer universe to 2M+ records; implemented CI/CD workflows with GitHub and Azure DevOps for multi-environment deployments (dev/test/prod).

KPMG LLP | Chicago, IL
Deal Advisory & Strategy Analytics Associate | June 2021 – August 2021 / July 2022 – April 2024
- Led development of a digital command center for a $20B utility company, integrating SAP business warehouses into Power BI to deliver C-suite dashboards for capital spending, workforce productivity, and project delivery KPIs.
- Built Core Schedules, an automated M&A due diligence product using Power BI REST APIs and Databricks—cutting insurance/payments deal report generation from hours to minutes.
- Managed big data integration across 100+ entities using Alteryx and Databricks for insurance M&A deals representing $3–30B in premiums; engineered dashboards and analyses across 2–50M transactional records supporting 5 transactions valued over $1B.

CLOUDHACK.AI | Chicago, IL
Founder & Solutions Architect | July 2022 – April 2024
- Founded CloudHack (cloudhack.ai), a sports analytics SaaS serving 2 D1 college teams; architected end-to-end pipelines (Databricks, dbt, PySpark, PostgreSQL, Azure) with OpenAI-powered coaching insights, contributing to a 34-23-1 record and the client's first 30-win season since 2015.

USC ATHLETICS (BASEBALL & BASKETBALL) | Los Angeles, CA
Director of Analytics / Student Manager | January 2019 – June 2022
- Led student analytics team processing high-frequency Trackman player tracking data (velocity, spin rate, positional metrics) for 55 games; built automated pipelines and self-serve dashboards enabling coaches to analyze player performance in real time.

EDUCATION

University of Southern California, Marshall School of Business | Los Angeles, CA
Bachelor of Science in Business Administration / Finance | GPA: 3.53
Minor in Applied Analytics
USC Men's Basketball and Baseball
Honors: Dean's List, Cum Laude

TECHNICAL SKILLS

Languages: Python, SQL, JavaScript/TypeScript (Node.js)
Data Engineering: Databricks (Unity Catalog, Asset Bundles, Auto Loader, Lakeflow Connect, Vector Search, MLflow, Genie, Lakebase), Microsoft Fabric, Delta Lake/Parquet, PostgreSQL, SQL Server, Snowflake (familiar), PySpark/Spark SQL, dbt, Airflow, Azure Data Factory
Cloud & DevOps: Docker, Kubernetes, CI/CD, Git/GitHub, Azure DevOps, AWS S3, Azure Blob Storage
AI & ML: OpenAI API, MCP, Azure AI Search, RAG, Vector Search, MLflow, Genie
Visualization: Power BI, Tableau, React, Node.js, GraphQL

PRODUCTS

CloudHack (cloudhack.ai): Sports analytics SaaS for D1 college teams with Databricks pipelines, OpenAI coaching insights, and interactive dashboards.
Shucker (shucker.io): Shellfish compliance platform—scan, log, alert, and prove it at inspection time for restaurant teams.
Oro (oro-site-lovat.vercel.app): Master data management native to Databricks—one source of truth for customers, products, suppliers, and vendors, with explainable four-stage matching and steward review.

INTERESTS

NBA Basketball (lifelong Lakers fan), March Madness Analytics, Sports Data Science, Player Performance Modeling, Options Trading
`.trim();
