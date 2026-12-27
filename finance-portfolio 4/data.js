window.portfolioData = {
  "name": "Mason Conrad",
  "headline": "Curious by nature. Analytical by training. Collaborative by choice. Driven to make an impact.",
  "intro": "I’m always asking “Why?”. Whether I’m analyzing a company, learning about AI, or finding a better way to solve a problem.\n\nI’m Mason, an Honors finance student at Cal Poly and CFA Level I candidate. What drives me is turning curiosity into clear analysis and actionable recommendations.",
  "libraryTitle": "Selected Projects",
  "libraryIntro": "The models and presentations behind the answers to my questions.",
  "aboutTitle": "A little about me",
  "educationTitle": "Cal Poly, San Luis Obispo",
  "education": "I’m studying Business Administration with a concentration in Finance. I’m in the Cal Poly Honors Program, hold a 3.97 GPA, and graduating a year early (May 2027).",
  "experienceTitle": "KeyBank · Equipment Finance & Leasing",
  "experience": "During my 2026 internship at KeyBank, I priced more than 100 loan and lease transactions, helped prepare a credit memorandum for a proposed $250 million facility, and analyzed three middle-market companies, presenting my findings to senior leadership.",
  "email": "mconra01@calpoly.edu",
  "linkedin": "https://www.linkedin.com/in/mason-conrad",
  "featureTitle": "EOG Resources",
  "featureUnit": "Valuation comparison · USD per share",
  "featureProject": "eog",
  "barNames": [
    "Discounted cash flow",
    "Adjusted present value",
    "Market price in study"
  ],
  "barValues": [
    91.89,
    98.07,
    139.59
  ],
  "projects": [
    {
      "id": "eog",
      "title": "Valuing EOG Resources",
      "category": "Equity research",
      "summary": "Valuation of an oil and gas producer, compared with its market price.",
      "question": "How does EOG’s share price compare with its implied value?",
      "method": "The model carries operating assumptions through a five-year forecast and compares discounted cash flow (DCF) with adjusted present value (APV). The workbook also includes peer and regression analyses.",
      "finding": "DCF produced $91.89 per share and APV produced $98.07. Both were below the $139.59 market price.",
      "credit": "Mason Conrad and Allison Malekian",
      "start": "The “Final Valuation, Sensitivity” tab, rows 104–105, for the per-share comparison.",
      "metric": "$91.89",
      "label": "DCF VALUE PER SHARE",
      "formats": "Excel",
      "files": [
        {
          "path": "workbooks/eog.xlsx",
          "label": "Download Excel workbook",
          "download": true,
          "downloadName": "EOG Resources Valuation.xlsx"
        }
      ]
    },
    {
      "id": "bond-ladder",
      "title": "Creating a Retiree's Bond Portfolio",
      "category": "Fixed income",
      "summary": "A retirement bond ladder with fixed monthly withdrawals in high and low inflation environments.",
      "question": "What bond portfolio can an $800,000 bond ladder and a $50,000 cash reserve fund fixed withdrawals of $8,000 a month for ten years?",
      "method": "The model evaluates bond selection, callable issues, after-tax yield, and a 2.6–3.4 year duration target. The client withdraws $8,000 a month in both environments. High inflation erodes the purchasing power of each payment faster. With low inflation, each payment buys closer to what it bought at the start.",
      "finding": "The liquidity schedule covers all 120 withdrawals, totaling $960,000. After taxes and withdrawals, the lowest projected month-end cash balance is $438 in the final month.",
      "credit": "Mason Conrad ",
      "start": "Client Profile for spending assumptions, then Liquidity Map for the cash-flow schedule.",
      "metric": "2.74",
      "label": "EFFECTIVE DURATION",
      "formats": "Excel",
      "files": [
        {
          "path": "workbooks/bond-ladder.xlsx",
          "label": "Download Excel workbook",
          "download": true,
          "downloadName": "Bond Ladder Project.xlsx"
        }
      ]
    },
    {
      "id": "two-investors",
      "title": "Portfolio Optimization & Risk-Based Asset Allocation",
      "category": "Portfolio management",
      "summary": "A stock-and-bond allocation tailored to two investors with different risk tolerances.",
      "question": "What is the optimal risky portfolio and how much should people with different risk aversions invest?",
      "method": "The team used 322 months of stock and bond fund returns to estimate the efficient frontier. A risk-aversion quiz helped determine how much each investor would allocate to the optimal risky portfolio versus cash.",
      "finding": "The optimal risky portfolio held 90.92% stocks and 9.08% bonds. The two investors allocated 77.3% and 86.2%, respectively, to that mix.",
      "credit": "Mason Conrad, Noah Corral, and Austin Bohm",
      "start": "Table 2 in the report for the optimal mix, then Portfolio Comparison in the workbook.",
      "metric": "0.3617",
      "label": "SHARPE RATIO",
      "formats": "Excel + PDF",
      "files": [
        {
          "path": "workbooks/two-investors.xlsx",
          "label": "Download Excel workbook",
          "download": true,
          "downloadName": "Optimal Risky Portfolio Project.xlsx"
        },
        {
          "path": "documents/two-investors-report.pdf",
          "label": "Read project report",
          "download": false,
          "downloadName": "Portfolio Optimization Report.pdf"
        }
      ]
    },
    {
      "id": "earnings-gap",
      "title": "Equity Price–Earnings Divergence Analysis",
      "category": "Equity research",
      "summary": "A comparison of next-year price changes after earnings and price growth diverge.",
      "question": "What happened the following year when earnings growth exceeded share-price growth?",
      "method": "The analysis subtracts price change from earnings growth, groups observations by the resulting gap, and compares the following year’s price change across the upper and lower groups.",
      "finding": "With 285 observations in each extreme group, the high-gap group had a higher mean next-year price change (64.17% versus 48.40%). Its median was slightly lower (1.29% versus 1.64%).",
      "credit": "",
      "start": "Gap Analysis, cells G4:J6, for group means, medians, and observation counts.",
      "metric": "64.17% vs. 1.29%",
      "label": " Average versus median price change among high earnings growth gap observations.",
      "formats": "Excel",
      "files": [
        {
          "path": "workbooks/earnings-gap.xlsx",
          "label": "Download Excel workbook",
          "download": true,
          "downloadName": "Earnings Gap Analysis.xlsx"
        }
      ]
    },
    {
      "id": "cava",
      "title": "CAVA Capital Structure & Valuation Analysis",
      "category": "Equity research",
      "formats": "PDF",
      "summary": "A management briefing on whether restaurant growth and good cash flow could justify CAVA’s valuation.",
      "question": "What would new restaurant returns need to be to support buying CAVA at its current valuation?",
      "method": "Prepared for a buy-or-sell discussion from an investment banking and private equity analyst’s perspective, the briefing compares CAVA’s trading multiples with peers, traces how the IPO funded expansion, and tests the financing implications of slower traffic and rising build costs.",
      "finding": "CAVA traded at 43.9× EV/EBITDA against a peer average of 25.0×. Revenue growth of 22.4% supported part of the premium, while free cash flow fell from $52.9 million to $26.1 million. Reducing growth to 60 openings per year would preserve cash as new markets mature.",
      "credit": "Mason Conrad",
      "start": "Slides 6–7 weigh the valuation premium against execution risk. Slides 9–10 set out options for expansion and financing.",
      "label": "CAVA EV / EBITDA",
      "metric": "43.9×",
      "files": [
        {
          "path": "documents/CAVA Credit and Financial Analysis.pdf",
          "label": "Read CAVA credit and financial analysis",
          "download": false
        }
      ]
    }
  ],
  "phone": "(720) 751-0675",
  "contactTitle": "Contact me",
  "contactIntro": "Feel free to reach out!",
  "personalBio": "I love anything outdoors. I was on ski patrol throughout high school and am a champion freestyle skier. I also played varsity golf all four years of high school, winning the state championship my senior year and reaching a +2.2 handicap. In addition, I love philosophy, organizational psychology, chess, and pickleball.\n"
};
