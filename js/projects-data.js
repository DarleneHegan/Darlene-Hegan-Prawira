window.PROJECTS_DATA = [
  {
    id: "kimia-farma-business-performance",
    title: "Kimia Farma Business Performance Analysis (2020-2023)",
    featured: true,
    categories: ["Data Analysis"],
    awardBadge: "",
    year: "2025",
    role: "Data Analyst",
    image: "images_porto/kimiafarmadashboard.png",
    imageAlt: "Kimia Farma Looker Studio dashboard preview",
    githubUrl:
      "https://github.com/DarleneHegan/Kimia-Farma-Business-Performance-Analysis-2020-2023",
    dashboardUrl:
      "https://lookerstudio.google.com/reporting/db8e0d10-2dc9-432d-9a7f-5ac11230fc68",
    summary:
      "Conducted a comprehensive business performance analysis of PT Kimia Farma Tbk. (2020-2023) using BigQuery SQL and Google Looker Studio. Surfaced pandemic impacts, West Java market dominance, best-selling products, and branch rating anomalies.",
    techStack: ["SQL (BigQuery)", "Google Looker Studio"],
    visualHighlight: "BigQuery + Looker Studio",
    visualCaption:
      "Multi-year revenue, gross margin tiering, and regional branch performance analysis (2020-2023).",
    ndaProtected: false,
    caseStudy: {
      problem:
        "Transaction, inventory, product, and branch tables for PT Kimia Farma Tbk. (2020-2023) were stored separately, making it difficult to evaluate annual revenue trends, net sales, provincial profits, and branches with performance anomalies.",
      approach:
        "Processed and joined transaction, branch, inventory, and product datasets in Google BigQuery using SQL with tiered gross profit percentage rules, then built an interactive Google Looker Studio dashboard with year and province filters.",
      artifacts:
        "BigQuery SQL transformation scripts, analytical summary dataset, and an executive Google Looker Studio performance dashboard.",
      impact:
        "Delivered strategic insights on pandemic impacts, market dominance in West Java, best-selling products, and operational improvement areas to support data-driven business decision-making.",
    },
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
    imageAlt:
      "Confidential project visual withheld under NDA for Ops and Productivity Management Tools",
    summary:
      "Authored the Product Requirements Document and guided Agile delivery for an internal web application covering automated FTE calculation and multi-tier approvals. Executed manual functional and edge-case QA prior to user sign-off.",
    techStack: [
      "Python (Flask)",
      "SQLAlchemy",
      "HTML",
      "Tailwind CSS",
      "Javascript",
    ],
    visualHighlight: "End-to-End Agile Delivery",
    visualCaption:
      "Automated FTE calculation logic, dynamic time-motion parameters, and multi-tier approval flow.",
    ndaProtected: true,
    caseStudy: {
      problem:
        "Operational workload tracking and FTE calculations relied on fragmented spreadsheets with inconsistent parameters and manual email sign-offs, slowing capacity reviews.",
      approach:
        "Translated senior stakeholder needs into a structured Product Requirements Document (PRD), defined business logic for automated FTE calculations and multi-tier approvals, and collaborated daily across iterations on UI and backend behavior.",
      artifacts:
        "Structured PRD, approval workflow diagrams, Flask and SQLAlchemy web application modules, and manual functional plus edge-case QA test scenarios.",
      impact:
        "Standardized operational capacity calculation and approval governance into one auditable internal web workflow ready for stakeholder sign-off.",
    },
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
    imageAlt:
      "Confidential project visual withheld under NDA for SENTINEL Network Monitoring Proposal",
    summary:
      "Proposed an Event-Driven Monitoring workflow and UI prototype to replace repetitive 3-hour manual verification checklists with automated anomaly alerts. Benchmarked four solution options projecting ~600 hours/month in manual effort savings.",
    techStack: ["Business Process Modeling", "Cost-Benefit Analysis"],
    visualHighlight: "~600 Hours / Month",
    visualCaption:
      "Projected manual verification savings with >95% reduction in routine checklist checks.",
    ndaProtected: true,
    caseStudy: {
      problem:
        "240 monthly manual infrastructure verification cycles required ~600 hours/month of repetitive checks across multiple monitoring interfaces, where >95% of checks returned normal states.",
      approach:
        "Mapped existing 3-hour manual verification cycles, designed an Event-Driven Monitoring concept with automated anomaly alerting and digital Maker-Checker audit trails, and benchmarked four build-versus-buy alternatives.",
      artifacts:
        "As-Is and To-Be process models, 4-option feasibility and cost comparison matrix, and an interactive Figma UI prototype with read-only auditor views.",
      impact:
        "Projected >95% reduction in manual monitoring workload (~600 hours/month saved) with zero recurring third-party software licensing costs.",
    },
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
    githubUrl: "https://github.com/DarleneHegan/Telco-Churn-Analysis",
    summary:
      "Analyzed 7,043 telecom customer accounts with a 26.54% churn rate ($237M potential revenue loss) using Excel, SQL, and Power BI. Identified early-tenure onboarding risks, competitor-driven churn, and geographic hotspots like San Diego.",
    techStack: ["SQL", "Microsoft Excel", "Power BI (DAX)"],
    visualHighlight: "26.54% Churn Rate · $237M Risk",
    visualCaption:
      "7,043 customer accounts segmented by contract type, tenure, geography, and churn reasons.",
    ndaProtected: false,
    caseStudy: {
      problem:
        "A telecom subscription dataset of 7,043 customer accounts showed a 26.54% churn rate—representing up to $237M in potential revenue loss—without clear visibility into which onboarding windows, locations, or competitive factors drove cancellations.",
      approach:
        "Cleaned and validated raw data in Excel (deduplication, NULL handling, financial anomaly checks), calculated core KPIs (Churn Rate, Revenue Lost, Tenure Bucketing) via SQL aggregations, and built an interactive Power BI dashboard with dynamic filters.",
      artifacts:
        "Cleaned Excel dataset, SQL KPI and tenure-bucketing queries, and an interactive Power BI retention dashboard highlighting vulnerable customer profiles.",
      impact:
        "Revealed an onboarding crisis in the first 6 months (especially Month-to-Month contracts), flagged San Diego as the highest-churn city (185 cases), and showed competitor device/connection offers—not price—were the primary churn driver, guiding targeted month-3 loyalty promos and bundle upgrades.",
    },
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
    imageAlt:
      "Confidential project visual withheld under NDA for OTAA Dynamic FTE Monitoring Dashboard",
    summary:
      "Cleaned and reconciled 5 employee datasets (10,000+ records each) in Microsoft Excel to fix headcount, transfer, and exit discrepancies. Delivered a refreshable FTE monitoring dashboard for monthly management reviews.",
    techStack: ["Microsoft Excel", "Power Query", "XLOOKUP", "Pivot Tables"],
    visualHighlight: "50,000+ Records Cleaned",
    visualCaption:
      "5 employee datasets (10,000+ rows each) consolidated into one refreshable FTE dashboard.",
    ndaProtected: true,
    caseStudy: {
      problem:
        "Monthly workforce capacity reporting required manual spreadsheet rebuilding and suffered from mismatched employee records across sub-directorate allocations, internal transfers, and exits.",
      approach:
        "Standardized and validated 5 employee datasets (10,000+ records each) using Power Query and XLOOKUP reconciliation rules, then built dynamic Pivot-backed summary views.",
      artifacts:
        "Automated Power Query cleaning pipeline, reconciled master lookup workbook, and refreshable monthly FTE management dashboard.",
      impact:
        "Eliminated repetitive manual report rebuilding and gave management consistent monthly visibility into workforce capacity and allocation.",
    },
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
    id: "hotel-booking-cancellation-prediction",
    title: "Hotel Booking Cancellation Prediction",
    featured: false,
    categories: ["AI/ML", "Data Analysis"],
    awardBadge: "",
    year: "2026",
    role: "Data Scientist",
    image: "images_porto/hotelbook.png",
    imageAlt: "Hotel Booking Cancellation Prediction preview",
    githubUrl:
      "https://github.com/DarleneHegan/Hotel-Booking-Cancellation-Prediction",
    summary:
      "Developed an end-to-end XGBoost predictive analytics solution to prevent hotel revenue leakage from sudden booking cancellations. Achieved 86% accuracy, 81% precision, 71% recall, and 0.9260 AUC with threshold tuning and SHAP explainability.",
    techStack: ["Python", "XGBoost", "SHAP", "Google Colab"],
    visualHighlight: "0.9260 AUC · 86% Accuracy",
    visualCaption:
      "XGBoost cancellation classifier with threshold tuning (0.5120) and SHAP risk attribution.",
    ndaProtected: false,
    caseStudy: {
      problem:
        "Sudden hotel reservation cancellations create revenue leakage and room inventory inefficiency, leaving rooms empty without enough lead time to resell them.",
      approach:
        "Built an end-to-end XGBoost pipeline covering anomaly cleaning, imbalanced data handling, and risk-based feature engineering (Country & Agent Risk). Applied threshold tuning (0.5120) for proactive cancellation detection and SHAP analysis to explain key drivers such as Lead Time and Agent Risk.",
      artifacts:
        "Trained model artifact (hotel_cancellation_prediction_model.pkl), modular train_model.py script, technical README documentation, Confusion Matrix, ROC Curve, and SHAP Summary Plot.",
      impact:
        "Achieved 86% Accuracy, 81% Precision, 71% Recall, and 0.9260 AUC. Delivered actionable recommendations including non-refundable deposit policies for long lead-time or high-risk agent bookings, measured overbooking strategies, and tracking positive commitment signals like parking or special requests.",
    },
  },
  {
    id: "personality-prediction-app",
    title:
      "Building a Personality Prediction App using Machine Learning & Streamlit",
    featured: false,
    categories: ["AI/ML"],
    awardBadge: "",
    year: "2025",
    role: "Data Scientist",
    image: "images_porto/personality.png",
    imageAlt: "Personality Prediction Streamlit web application preview",
    githubUrl:
      "https://github.com/DarleneHegan/Building-a-Personality-Prediction-App-using-Machine-Learning-Streamlit",
    summary:
      "Implemented a machine learning classification pipeline on 2,900 behavioral samples to predict Introvert vs. Extrovert personality types, achieving 93% accuracy with SVM and deploying the model as an interactive Streamlit app.",
    techStack: [
      "Python",
      "Scikit-Learn",
      "XGBoost",
      "Streamlit",
      "Google Colab",
    ],
    visualHighlight: "93% Accuracy (SVM)",
    visualCaption:
      "Behavioral classification comparing 4 ML algorithms and deployed via Streamlit.",
    ndaProtected: false,
    caseStudy: {
      problem:
        "Needed to determine whether everyday social behavior patterns can reliably classify personality types (Introvert vs. Extrovert) and make predictions accessible through an interactive interface.",
      approach:
        "Prepared a 2,900-sample Kaggle dataset (7 behavioral features, 1 target) through cleaning, encoding, and scaling, conducted EDA comparing introvert vs. extrovert social habits, and benchmarked Logistic Regression, Support Vector Machine (SVM), Random Forest, and XGBoost.",
      artifacts:
        "EDA and model-benchmarking notebook in Google Colab, trained SVM classifier, and an interactive Streamlit web application for real-time behavioral input and prediction.",
      impact:
        "Support Vector Machine (SVM) emerged as the top performer with 93% accuracy, 91% precision, 93% recall, and 92% F1-score, confirming social behavior as a strong predictor and delivering instant predictions via Streamlit.",
    },
  },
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
    visualCaption:
      "National Business Plan Competition Series 2026 award recipient.",
    ndaProtected: false,
    caseStudy: {
      problem:
        "Competition judges required not only a viable market concept, but a realistic operational roadmap and defensible cost structure that could be executed step by step.",
      approach:
        "Structured the go-to-market plan around phased operational milestones, validated pricing assumptions, and stress-tested revenue and cost projections.",
      artifacts:
        "Full business proposal document, financial projection workbook, and executive pitch deck.",
      impact:
        "Recognized with the Best Execution Confidence award in the Youth Microfound National Business Plan Competition Series 2026.",
    },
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
    visualCaption:
      "Digital Leadership Academy, SheCodes Society Batch 3 winning team project.",
    ndaProtected: false,
    caseStudy: {
      problem:
        "Needed to frame a clear user problem, validate the core value proposition, and present an actionable product prototype within the Digital Leadership Academy sprint timeline.",
      approach:
        "Synthesized user pain points into structured user journeys, prioritized MVP scope, and translated the core flow into clean Figma wireframes and pitch visuals.",
      artifacts:
        "Product brief, user journey diagrams, Figma UI prototype, and final presentation deck.",
      impact:
        "Won Group Winner at the Digital Leadership Academy, SheCodes Society Batch 3 (2026).",
    },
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
      impact: "Advanced to Top 30 Finalist in the Ericsson Hackathon 2025.",
    },
  },
  {
    id: "garbage-classification-mobilenetv2",
    title: "Garbage Classification with MobileNetV2",
    featured: false,
    categories: ["AI/ML"],
    awardBadge: "",
    year: "2025",
    role: "AI / Machine Learning Engineer",
    image: "images_porto/garbageCV.png",
    imageAlt: "Garbage Classification with MobileNetV2 preview",
    githubUrl:
      "https://github.com/DarleneHegan/Garbage-Classification-with-MobileNetV2",
    summary:
      "Built a deep learning image classification model using MobileNetV2 transfer learning and 5-phase fine-tuning to recognize 12 garbage categories, achieving ~95.0% test accuracy and exporting to SavedModel, TFLite, and TensorFlow.js.",
    techStack: [
      "Python",
      "TensorFlow",
      "Keras",
      "MobileNetV2",
      "TFLite",
      "TensorFlow.js",
    ],
    visualHighlight: "~95.0% Test Accuracy · 12 Classes",
    visualCaption:
      "MobileNetV2 transfer learning with 5-phase fine-tuning, exported to TFLite and TensorFlow.js.",
    ndaProtected: false,
    caseStudy: {
      problem:
        "Manual waste sorting across diverse categories is error-prone and hard to scale, while the 12-class Kaggle Garbage Classification dataset contains heterogeneous image resolutions and class imbalances across battery, biological, glass variants, cardboard, clothes, metal, paper, plastic, shoes, and trash.",
      approach:
        "Audited image resolutions and class distribution, resized inputs to 224x224 pixels with data augmentation, applied ImageNet-pretrained MobileNetV2 transfer learning, and ran 5-phase gradual fine-tuning (down to 1e-5 learning rate with Adam, Learning Rate Scheduler, and batch size 8), followed by multi-format model export and external image inference testing.",
      artifacts:
        "End-to-end Jupyter Notebook pipeline, trained MobileNetV2 SavedModel, converted TFLite (Android/iOS) and TensorFlow.js (web browser) models, plus external URL and Google Drive inference tests.",
      impact:
        "Achieved ~98.0% training accuracy, ~94.7% validation accuracy, and ~95.0% testing accuracy across 12 waste classes, delivering lightweight deployment-ready models for mobile and web platforms.",
    },
  },
  {
    id: "uber-data-analytic-dashboard",
    title: "Uber Data Analytic and Dashboard",
    featured: false,
    categories: ["Data Analysis"],
    awardBadge: "",
    year: "2025",
    role: "Data Analyst",
    image: "images_porto/uberanalytics.png",
    imageAlt: "Uber Data Analytic and Power BI Dashboard preview",
    githubUrl:
      "https://github.com/DarleneHegan/Uber-Data-Analytic-and-Dashboard",
    dashboardUrl:
      "https://app.powerbi.com/groups/me/reports/66a6e15b-b545-4444-85cf-ac5aec892304/ddc06252b3835748597f?experience=power-bi",
    summary:
      "Developed an end-to-end ride analytics workflow in Python and Power BI to uncover patterns in Uber ride demand, cancellation rates, and customer behavior, transforming raw trip data into an interactive KPI dashboard.",
    techStack: ["Python", "Google Colab", "Power BI"],
    visualHighlight: "Python EDA + Power BI",
    visualCaption:
      "Interactive KPI dashboard tracking ride demand, cancellations, and customer behavior.",
    ndaProtected: false,
    caseStudy: {
      problem:
        "Raw Uber ride transaction logs lacked structured visibility into demand fluctuations, cancellation drivers, and rider behavior needed for operational optimization.",
      approach:
        "Collaborated with Aullya Nadine Kuswandi to perform in-depth Exploratory Data Analysis (EDA) in Python (Google Colab) on ride demand, cancellations, and customer patterns, then translated key metrics into an interactive Power BI dashboard.",
      artifacts:
        "Python EDA notebook in Google Colab, cleaned analytical dataset, and a live interactive Power BI KPI dashboard.",
      impact:
        "Converted raw ride data into clear visual KPIs that help stakeholders monitor demand trends, diagnose cancellations, and support strategic operational improvements.",
    },
  },
  {
    id: "financial-risk-loan-approval",
    title: "Financial Risk for Loan Approval",
    featured: false,
    categories: ["AI/ML"],
    awardBadge: "",
    year: "2026",
    role: "Data Scientist",
    image: "images_porto/financialrisk.png",
    imageAlt: "Financial Risk for Loan Approval classification model preview",
    githubUrl:
      "https://github.com/DarleneHegan/Financial-Risk-for-Loan-Approval",
    summary:
      "Built a CatBoost classification model to predict loan approval risk and minimize default losses, achieving 96% overall accuracy and 93% risk-detection recall while isolating the top 5 credit approval drivers.",
    techStack: ["Python", "CatBoost", "Scikit-Learn", "Pandas", "NumPy"],
    visualHighlight: "96% Accuracy · 93% Recall",
    visualCaption:
      "CatBoost credit risk classifier with leakage-free feature engineering and risk factor analysis.",
    ndaProtected: false,
    caseStudy: {
      problem:
        "Inconsistent credit evaluations expose financial institutions to preventable default losses when high-risk loan applicants are approved without systematic risk scoring.",
      approach:
        "Executed a 6-step ML workflow on historical loan application data: data gathering, 80/20 train-test split, exploratory data analysis, feature engineering (cleaning, categorical encoding, and data-leakage removal), CatBoost Classifier training to predict LoanApproved (1 Approved, 0 Rejected), and multi-metric evaluation.",
      artifacts:
        "End-to-end Jupyter Notebook, leakage-free feature pipeline, optimized CatBoost classification model, and feature-importance analysis.",
      impact:
        "Achieved 96% Overall Accuracy, 93% Recall (capturing 93% of high-risk applicants), 90% Precision, and 91% F1-Score, identifying Debt-to-Income Ratio, Interest Rate, Monthly Income, Net Worth, and Length of Credit History as the top 5 approval drivers.",
    },
  },
  {
    id: "supermarket-store-analysis",
    title: "Supermarket Store Analysis",
    featured: false,
    categories: ["Data Analysis"],
    awardBadge: "",
    year: "2026",
    role: "Data Analyst",
    image: "images_porto/supermarket.png",
    imageAlt: "Supermarket Sales Performance Excel Dashboard preview",
    githubUrl: "https://github.com/DarleneHegan/Supermarket-Store-Analysis",
    dashboardUrl:
      "https://1drv.ms/x/c/52a6f88841ec3419/IQDDvKbyjzMXSZDOWVMSr-PXATn7Tz4U-srFwkynUy58A2U?e=mQ1EjQ",
    summary:
      "Conducted an end-to-end analysis of 1,000 supermarket transactions across three branches (Yangon, Naypyitaw, Mandalay) in Microsoft Excel, transforming raw sales logs into an interactive KPI, Pivot Chart, and Slicer dashboard.",
    techStack: ["Microsoft Excel", "Pivot Tables", "Pivot Charts", "Slicers"],
    visualHighlight: "1,000 Transactions · 3 Branches",
    visualCaption:
      "Interactive Excel dashboard monitoring revenue, gross income, customer behavior, and product lines.",
    ndaProtected: false,
    caseStudy: {
      problem:
        "Raw supermarket transaction logs across three branches (Yangon, Naypyitaw, Mandalay) lacked standardized currency, date, and margin formatting and offered no unified view of branch financial performance, Member vs. Normal shopping behavior, or profitable product lines.",
      approach:
        "Cleaned missing values, standardized currency and date formats, converted transaction timestamps into rounded hours and calibrated Gross Margin (4.76%), aggregated sales, gross income, and customer ratings via Pivot Tables, and built an interactive dashboard combining KPI Cards, Line/Bar/Donut Pivot Charts, and connected Slicers.",
      artifacts:
        "Cleaned Kaggle Supermarket Sales Excel workbook, multi-dimensional Pivot aggregation sheets, and an interactive Supermarket Store Analysis Dashboard.",
      impact:
        "Enabled real-time monitoring of branch revenue trends, customer satisfaction ratings, Member vs. Normal purchase patterns, and top-performing product lines to support data-driven retail decisions.",
    },
  },
];
