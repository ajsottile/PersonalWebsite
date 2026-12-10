export const RESUME_CONTEXT = `
ANTHONY SOTTILE — RESUME
Contact: anthonysottile8@gmail.com • linkedin.com/in/anthonysottile

EXPERIENCE

ORO | Chicago, IL
Founder | 2025 – Present
- Built Oro (oro-site-lovat.vercel.app), master data management native to Databricks: ingests ERP, CRM, EDI, SFTP, and emailed files into one schema, then matches records through deterministic rules, probabilistic scoring, vector search, and an advise-only AI judge before stewards publish golden records.
- Designed Oro's config-driven entity model (customers, products, suppliers, vendors) with survivorship, multi-level hierarchies, governed draft-to-publish workflows, and daily precision/recall/drift monitoring on Unity Catalog, Lakeflow, MLflow, Vector Search, and Lakebase.

TIDI PRODUCTS – THE JORDAN COMPANY (PE) | Chicago, IL / Remote
Senior Data Engineer | August 2025 – Present
- Lead strategic initiatives for the enterprise Databricks platform build following the move off Microsoft Fabric, spanning stakeholder communication, roadmap and architecture; designed the greenfield environment (security, networking, JDBC connectivity to SQL warehouses and IBM DB2, Lakeflow Connect for Salesforce, and Lakehouse Federation to keep critical Fabric assets available during migration).
- Lead conceptual and semantic data modeling with business stakeholders across sales, finance and manufacturing: domain and subdomain taxonomy, Unity Catalog naming standards, a systems coverage matrix, and canonical models mapped back to source systems, laying the groundwork for self-service analytics.
- Driving ontology preparation for a governed Genie rollout with Databricks: shared metric-view definitions, certified agents, table and column comments generated from source-system metadata, and a benchmark-driven accuracy loop on production sales data, ahead of Genie One for the profitability initiative.
- Member of the team leading TIDI’s engagement with an outside consulting firm on customer master data management: build-vs-buy evaluation, path-to-production scoping and estimates, and the build-out of a custom MDM platform on Databricks for customer entity deduplication (matching, golden records, hierarchies, data steward workflow).
- Built a dynamic, config-driven ingestion framework using Databricks Asset Bundles, Auto Loader, and CDC with parallelized DB2 extraction via RRN-bounded partitioned reads; cut runtime 44% (90→50 min) across 36 tables and improved query performance with Liquid Clustering.
- Architected the company’s first custom BI portal and grew it into a data and analytics PWA serving finance, sales, operations, supply chain, product development and marketing, with a suite of dashboards and Genie One integration for self-service analytics; its finance apps automate GPO admin fee payments, distribution fee payments and sales deduction reporting, cutting manual work for finance and adjacent teams by roughly 30%.
- Built an Azure DevOps MCP server that takes teams from requirements gathering to development-ready backlogs in under a day, cutting project and sprint planning time by roughly 20% and letting individual contributors self-manage work items without admin overhead.
- Previously owned enterprise BI on Microsoft Fabric, delivering 30+ self-serve executive dashboards with 8× faster batch performance for daily C-suite and board P&L reporting, and AI sales tools for 50+ reps saving 4–5 hours/week.

Data Engineer (DP-600) / Data Scientist | April 2024 – July 2025
- Led greenfield build of the company’s first enterprise data platform: storage and compute layers, medallion architecture, and standardized ETL across 15+ legacy systems (IBM DB2, AS/400, Salesforce, EDI).
- Developed PySpark/Spark SQL ELT pipelines on Delta Lake, reducing legacy data refresh from 6+ hours to under 45 minutes and enabling daily executive reporting.
- Designed canonical datasets and conformed star-schema models for financial and commercial analytics (Gross Margin, SG&A, Pricing, Product Mix), automating recurring reporting workflows and reducing manual work for finance, sales and operations teams.

KPMG LLP | Chicago, IL
Deal Advisory & Strategy Analytics Associate | June 2021 – August 2021 / July 2022 – April 2024
- Led development of a digital command center for a $20B utility company, integrating SAP business warehouses into Power BI for C-suite dashboards on capital spending, workforce productivity, and project delivery.
- Built Core Schedules, an automated M&A due diligence product using Power BI REST APIs and Databricks, cutting insurance/payments deal report generation from hours to minutes.
- Managed data integration across 100+ entities using Alteryx and Databricks for insurance M&A deals representing $3–30B in premiums, supporting 5 transactions valued over $1B.

CLOUDHACK.AI | Chicago, IL
Founder & Solutions Architect | July 2022 – April 2024
- Founded a sports analytics SaaS serving 2 D1 college programs; built end-to-end pipelines and predictive models (Databricks, dbt, PySpark, PostgreSQL, Azure) delivering player performance insights to coaching staffs.

USC ATHLETICS (BASEBALL & BASKETBALL) | Los Angeles, CA
Director of Analytics / Student Manager | January 2019 – June 2022
- Led a student analytics team building automated pipelines and self-serve dashboards on Trackman player tracking data across 55 games.

EDUCATION

University of Southern California, Marshall School of Business | Los Angeles, CA
Bachelor of Science in Business Administration / Finance
Minor in Applied Analytics
USC Men's Basketball and Baseball
Honors: Dean's List, Cum Laude

TECHNICAL SKILLS

Languages: Python, SQL
Data Engineering: Databricks (Unity Catalog, Genie, Metric Views, Asset Bundles, Auto Loader, Lakeflow Connect, Lakebase, Databricks Apps, MLflow, Vector Search), Microsoft Fabric, Delta Lake, PostgreSQL, SQL Server, IBM DB2, PySpark/Spark SQL, dbt, Airflow, Azure Data Factory
Data Modeling & MDM: Conceptual, semantic, and dimensional modeling; customer master data management
AI & ML: Embeddings, RAG, MCP, OpenAI API
Cloud & DevOps: CI/CD, Git/GitHub, Azure DevOps, Docker, Azure, AWS
Visualization: Power BI, Tableau

PRODUCTS

CloudHack (cloudhack.ai): Sports analytics SaaS for D1 college teams with Databricks pipelines and coaching insights.
Shucker (shucker.io): Shellfish compliance platform—scan, log, alert, and prove it at inspection time for restaurant teams.
Oro (oro-site-lovat.vercel.app): Master data management native to Databricks—one source of truth for customers, products, suppliers, and vendors.

INTERESTS

NBA Basketball, Options Trading
`.trim();
