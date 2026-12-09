/**
 * Portfolio Projects Dataset (11 Projects per PRD Section 4A)
 * NDA Guardrail (PRD 4B): Corporate internship projects omit company logos,
 * internal security vendor/system names, and unrounded internal work-hour figures.
 *
 * ============================================================================
 * TEMPLATE CARA MEMASUKKAN / MENGGANTI FOTO PROYEK:
 * Cukup isi properti `image` di bawah dengan link (URL) atau path lokal,
 * lalu isi `imageAlt` dengan deskripsi singkat gambar.
 *
 * Contoh memakai path lokal (simpan gambar di folder assets/projects/):
 *   image: "assets/projects/telco-churn.png",
 *   imageAlt: "Dashboard Power BI analisis churn pelanggan Telco",
 *
 * Contoh memakai hyperlink eksternal (Imgur / GitHub / Google Drive direct link):
 *   image: "https://example.com/screenshot-project.png",
 *   imageAlt: "Tampilan aplikasi web manajemen operasional",
 *
 * Jika dikosongkan (""), tampilan otomatis memakai visual placeholder.
 * Rekomendasi ukuran foto: 1920 x 1080 px (rasio 16:9, Full HD landscape).
 * ============================================================================
 */
window.PROJECTS_DATA = [
  {
    id: "kimia-farma-business-performance",
    title: "Kimia Farma Business Performance Analysis",
    featured: true,
    categories: ["Data Analysis"],
    awardBadge: "",
    year: "2025",
    role: "Data Analyst",
    image: "images_porto/kimiafarmadashboard.png",
    imageAlt: "Kimia Farma Looker Studio dashboard preview",
    summary:
      "Evaluated multi-year pharmaceutical sales, branch ratings, and net profit margins using BigQuery SQL and Looker Studio. Surfaced regional revenue concentration and branch performance gaps for executive reporting.",
    techStack: ["SQL (BigQuery)", "Looker Studio", "Data Modeling"],
    visualHighlight: "BigQuery + Looker Studio",
    visualCaption: "Multi-year revenue, gross margin tiering, and regional branch performance analysis.",
    ndaProtected: false,
    caseStudy: {
      problem:
        "Transaction, inventory, product, and branch tables were stored separately, making it difficult to evaluate net profit margins and branch rating vs. transaction rating gaps across provinces.",
      approach:
        "Joined four source tables in Google BigQuery to construct an analysis table with tiered gross profit percentage rules, then built an interactive Looker Studio dashboard with year and province filters.",
      artifacts:
        "BigQuery SQL transformation scripts, analytical summary dataset, and an executive Looker Studio performance dashboard.",
      impact:
        "Provided a single view of top-performing provinces, branch rating anomalies, and revenue trends to support regional sales prioritization."
    }
  },
  {
    id: "ops-productivity-tools",
    title: "Ops and Productivity Management Tools",
    featured: true,
    categories: ["Software Development"],
    awardBadge: "",
    year: "2026",
    role: "IT Business & System Analyst",
    image: "images_porto/Optimus.png",
    imageAlt: "Confidential project visual withheld under NDA for Ops and Productivity Management Tools",
    summary:
      "Authored the Product Requirements Document and guided Agile delivery for an internal web application covering automated FTE calculation and multi-tier approvals. Executed manual functional and edge-case QA prior to user sign-off.",
    techStack: ["PRD / Agile", "Python (Flask)", "SQLAlchemy", "Manual QA"],
    visualHighlight: "End-to-End Agile Delivery",
    visualCaption: "Automated FTE calculation logic, dynamic time-motion parameters, and multi-tier approval flow.",
    ndaProtected: true,
    caseStudy: {
      problem:
        "Operational workload tracking and FTE calculations relied on fragmented spreadsheets with inconsistent parameters and manual email sign-offs, slowing capacity reviews.",
      approach:
        "Translated senior stakeholder needs into a structured Product Requirements Document (PRD), defined business logic for automated FTE calculations and multi-tier approvals, and collaborated daily across iterations on UI and backend behavior.",
      artifacts:
        "Structured PRD, approval workflow diagrams, Flask and SQLAlchemy web application modules, and manual functional plus edge-case QA test scenarios.",
      impact:
        "Standardized operational capacity calculation and approval governance into one auditable internal web workflow ready for stakeholder sign-off."
    }
  },
  {
    id: "sentinel-network-monitoring",
    title: "SENTINEL: Network Monitoring & Compliance Proposal",
    featured: true,
    categories: ["System Analyst"],
    awardBadge: "",
    year: "2026",
    role: "System Analyst & UI Prototyper",
    image: "images_porto/Sentinel.png",
    imageAlt: "Confidential project visual withheld under NDA for SENTINEL Network Monitoring Proposal",
    summary:
      "Proposed an Event-Driven Monitoring workflow and UI prototype to replace repetitive 3-hour manual verification checklists with automated anomaly alerts. Benchmarked four solution options projecting ~600 hours/month in manual effort savings.",
    techStack: ["Business Process Modeling", "Cost-Benefit Analysis"],
    visualHighlight: "~600 Hours / Month",
    visualCaption: "Projected manual verification savings with >95% reduction in routine checklist checks.",
    ndaProtected: true,
    caseStudy: {
      problem:
        "240 monthly manual infrastructure verification cycles required ~600 hours/month of repetitive checks across multiple monitoring interfaces, where >95% of checks returned normal states.",
      approach:
        "Mapped existing 3-hour manual verification cycles, designed an Event-Driven Monitoring concept with automated anomaly alerting and digital Maker-Checker audit trails, and benchmarked four build-versus-buy alternatives.",
      artifacts:
        "As-Is and To-Be process models, 4-option feasibility and cost comparison matrix, and an interactive Figma UI prototype with read-only auditor views.",
      impact:
        "Projected >95% reduction in manual monitoring workload (~600 hours/month saved) with zero recurring third-party software licensing costs."
    }
  },
  {
    id: "telco-churn",
    title: "Telco Customer Churn & Retention Analysis",
    featured: false,
    categories: ["Data Analysis"],
    awardBadge: "",
    year: "2026",
    role: "Data Analyst",
    image: "images_porto/Telcochurnanalyst.png",
    imageAlt: "Telco Customer Churn & Retention Analysis dashboard preview",
    summary:
      "Analyzed 7,043 customer accounts with a 26.54% churn rate to isolate contract, tenure, and billing churn drivers. Built an interactive Power BI dashboard with DAX retention metrics to prioritize high-risk cohorts.",
    techStack: ["SQL", "Microsoft Excel", "Power BI (DAX)"],
    visualHighlight: "26.54% Churn Rate",
    visualCaption: "7,043 customer accounts segmented by contract type, tenure, and monthly charges.",
    ndaProtected: false,
    caseStudy: {
      problem:
        "A telecom subscription dataset of 7,043 customer accounts showed a 26.54% overall churn rate without clear visibility into which service tiers, contract lengths, or payment behaviors drove cancellations.",
      approach:
        "Cleaned and validated raw account records in SQL and Excel, engineered tenure and service-bundle cohorts, and wrote DAX measures in Power BI to compare churn rates across contract types and monthly charge bands.",
      artifacts:
        "SQL cohort queries, cleaned Excel workbook, and a multi-view Power BI retention dashboard highlighting month-to-month risk segments and revenue at risk.",
      impact:
        "Identified month-to-month contracts and early-tenure accounts as primary churn drivers, giving retention teams concrete target segments for contract-upgrade offers."
    }
  },
  {
    id: "otaa-fte-monitoring-dashboard",
    title: "OTAA Dynamic FTE Monitoring Dashboard",
    featured: false,
    categories: ["Data Analysis"],
    awardBadge: "",
    year: "2026",
    role: "Data & Operations Analyst",
    image: "images_porto/confidential-nda.png",
    imageAlt: "Confidential project visual withheld under NDA for OTAA Dynamic FTE Monitoring Dashboard",
    summary:
      "Cleaned and reconciled 5 employee datasets (10,000+ records each) in Microsoft Excel to fix headcount, transfer, and exit discrepancies. Delivered a refreshable FTE monitoring dashboard for monthly management reviews.",
    techStack: ["Microsoft Excel", "Power Query", "XLOOKUP", "Pivot Tables"],
    visualHighlight: "50,000+ Records Cleaned",
    visualCaption: "5 employee datasets (10,000+ rows each) consolidated into one refreshable FTE dashboard.",
    ndaProtected: true,
    caseStudy: {
      problem:
        "Monthly workforce capacity reporting required manual spreadsheet rebuilding and suffered from mismatched employee records across sub-directorate allocations, internal transfers, and exits.",
      approach:
        "Standardized and validated 5 employee datasets (10,000+ records each) using Power Query and XLOOKUP reconciliation rules, then built dynamic Pivot-backed summary views.",
      artifacts:
        "Automated Power Query cleaning pipeline, reconciled master lookup workbook, and refreshable monthly FTE management dashboard.",
      impact:
        "Eliminated repetitive manual report rebuilding and gave management consistent monthly visibility into workforce capacity and allocation."
    }
  },
  // {
  //   id: "slim-document-import-module",
  //   title: "SLIM Internal Web Application: Document Import Module",
  //   featured: false,
  //   categories: ["System & Web"],
  //   awardBadge: "",
  //   year: "2026",
  //   role: "System Analyst & QA Tester",
  //   image: "assets/projects/confidential-nda.png",
  //   imageAlt: "Confidential project visual withheld under NDA for SLIM Document Import Module",
  //   summary:
  //     "Gathered operational requirements and mapped MySQL table schemas to specify an incremental document import module for SLA documentation workflows. Executed functional and backend database validation testing.",
  //   techStack: ["Requirements Gathering", "MySQL", "PHP (CodeIgniter 3)", "UAT / QA"],
  //   visualHighlight: "SLA Import Workflow",
  //   visualCaption: "Incremental document upload specification and MySQL backend persistence validation.",
  //   ndaProtected: true,
  //   caseStudy: {
  //     problem:
  //       "Operational teams updated Service Level Agreement (SLA) documentation manually, leading to duplicate entries and validation errors when importing batch records.",
  //     approach:
  //       "Interviewed operational users, mapped existing MySQL schema constraints, specified incremental import validation rules, and executed end-to-end functional plus database persistence tests.",
  //     artifacts:
  //       "Functional specification document, database field-mapping sheet, and QA test execution log verifying MySQL persistence.",
  //     impact:
  //       "Streamlined SLA documentation updates while ensuring business-rule compliance and accurate data persistence in MySQL."
  //   }
  // },
  {
    id: "youth-microfound-business-plan",
    title: "Andalan",
    featured: false,
    categories: ["Business Plan"],
    awardBadge: "Best Execution Confidence",
    year: "2026",
    role: "Business & Financial Strategist",
    image: "images_porto/Andalan.png",
    imageAlt: "Youth Microfound National Business Plan preview",
    summary:
      "Developed a national competition business plan covering market sizing, operational execution roadmap, and unit economics. Awarded Best Execution Confidence at the 2026 competition series.",
    techStack: ["Business Model Canvas", "Financial Modeling", "Pitch Deck"],
    visualHighlight: "Best Execution Confidence",
    visualCaption: "National Business Plan Competition Series 2026 award recipient.",
    ndaProtected: false,
    caseStudy: {
      problem:
        "Competition judges required not only a viable market concept, but a realistic operational roadmap and defensible cost structure that could be executed step by step.",
      approach:
        "Structured the go-to-market plan around phased operational milestones, validated pricing assumptions, and stress-tested revenue and cost projections.",
      artifacts:
        "Full business proposal document, financial projection workbook, and executive pitch deck.",
      impact:
        "Recognized with the Best Execution Confidence award in the Youth Microfound National Business Plan Competition Series 2026."
    }
  },
  {
    id: "shecodes-society-batch-3",
    title: "SISTER - Women APP",
    featured: false,
    categories: ["Business Plan", "UI/UX"],
    awardBadge: "Group Winner",
    year: "2026",
    role: "Product & UI/UX Contributor",
    image: "images_porto/sister.png",
    imageAlt: "SheCodes Society Batch 3 prototype preview",
    summary:
      "Collaborated in the Digital Leadership Academy to define a user-centered digital product concept, user flows, and clickable Figma screens. Named Group Winner of SheCodes Society Batch 3 (2026).",
    techStack: ["Figma", "User Flow", "Product Strategy"],
    visualHighlight: "Group Winner (2026)",
    visualCaption: "Digital Leadership Academy, SheCodes Society Batch 3 winning team project.",
    ndaProtected: false,
    caseStudy: {
      problem:
        "Needed to frame a clear user problem, validate the core value proposition, and present an actionable product prototype within the Digital Leadership Academy sprint timeline.",
      approach:
        "Synthesized user pain points into structured user journeys, prioritized MVP scope, and translated the core flow into clean Figma wireframes and pitch visuals.",
      artifacts:
        "Product brief, user journey diagrams, Figma UI prototype, and final presentation deck.",
      impact:
        "Won Group Winner at the Digital Leadership Academy, SheCodes Society Batch 3 (2026)."
    }
  },
  {
    id: "ericsson-hackathon-prototype",
    title: "aGrow: Autonomous Precision Farming",
    featured: false,
    categories: ["Software Development"],
    awardBadge: "Top 30 Finalist",
    year: "2025",
    role: "UI/UX & Business Analyst",
    image: "images_porto/aGrow.png",
    imageAlt: "Ericsson Hackathon Solution Prototype preview",
    summary:
      "Designed a rapid solution concept and interface prototype addressing connectivity-enabled operational challenges during the Ericsson Hackathon 2025. Selected as a Top 30 Finalist.",
    techStack: ["Figma", "Rapid Prototyping", "Solution Architecture"],
    visualHighlight: "Top 30 Finalist (2025)",
    visualCaption: "Selected among Top 30 teams in Ericsson Hackathon 2025.",
    ndaProtected: false,
    caseStudy: {
      problem:
        "Teams had to identify a real-world industry pain point and deliver a technically plausible, user-friendly prototype under tight hackathon time constraints.",
      approach:
        "Defined target user personas, narrowed the scope to a single high-impact workflow, and built a clickable prototype backed by a clear implementation roadmap.",
      artifacts:
        "Problem framing canvas, clickable Figma prototype, and hackathon pitch deck.",
      impact:
        "Advanced to Top 30 Finalist in the Ericsson Hackathon 2025."
    }
  },
  {
    id: "samsung-solve-for-tomorrow",
    title: "Samsung Solve for Tomorrow Concept",
    featured: false,
    categories: ["Business Plan"],
    awardBadge: "Semifinalist",
    year: "2025",
    role: "Research & Concept Lead",
    image: "",
    imageAlt: "Samsung Solve for Tomorrow concept preview",
    summary:
      "Formulated a STEM-driven community impact proposal combining structured problem research, feasibility analysis, and implementation planning. Reached Semifinalist stage in Samsung Solve for Tomorrow 2025.",
    techStack: ["Design Thinking", "Problem Research", "Proposal Writing"],
    visualHighlight: "Semifinalist (2025)",
    visualCaption: "Semifinalist proposal in Samsung Solve for Tomorrow 2025.",
    ndaProtected: false,
    caseStudy: {
      problem:
        "Required a grounded, practical technology concept addressing a measurable local social challenge with clear adoption feasibility.",
      approach:
        "Conducted structured problem research, mapped stakeholder constraints, and authored an implementation-focused proposal following Design Thinking stages.",
      artifacts:
        "Research summary, solution architecture overview, and semifinalist pitch submission.",
      impact:
        "Selected as Semifinalist in Samsung Solve for Tomorrow 2025."
    }
  },
  {
    id: "idcamp-ml-capstone",
    title: "IDCamp Machine Learning Capstone Project",
    featured: false,
    categories: ["AI/ML"],
    awardBadge: "",
    year: "2025",
    role: "Machine Learning Learner",
    image: "",
    imageAlt: "IDCamp Machine Learning Capstone preview",
    summary:
      "Built an end-to-end Python data preprocessing and supervised machine learning workflow as part of the Dicoding IDCamp Data Analysis and Machine Learning certification track.",
    techStack: ["Python", "Pandas", "NumPy", "Scikit-Learn"],
    visualHighlight: "Python ML Pipeline",
    visualCaption: "Exploratory data analysis, feature preprocessing, model training, and evaluation.",
    ndaProtected: false,
    caseStudy: {
      problem:
        "Raw tabular datasets contained missing values, skewed distributions, and mixed feature scales that degraded baseline model accuracy.",
      approach:
        "Performed exploratory data analysis with Pandas and NumPy, applied structured cleaning and feature scaling pipelines, and evaluated candidate supervised models.",
      artifacts:
        "Reproducible Python notebook covering EDA, preprocessing pipeline, model comparison, and evaluation metrics.",
      impact:
        "Completed the Dicoding IDCamp Data Analysis and Machine Learning certification requirements with verified passing evaluations."
    }
  }
];
