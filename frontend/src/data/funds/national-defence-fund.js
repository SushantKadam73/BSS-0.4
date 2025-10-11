/**
 * National Defence Fund (NDF) - Complete Data Module
 * Managed by: Prime Minister's Office
 * Established: 1962 (Sino-Indian War)
 */

export const NDF_DATA = {
  
  // ========== METADATA ==========
  meta: {
    id: "ndf",
    slug: "national-defence-fund",
    name: "National Defence Fund",
    shortName: "NDF",
    tagline: "Supporting Armed Forces and Their Families Since 1962",
    establishedYear: 1962,
    managedBy: "Prime Minister's Office",
    category: "Armed Forces Welfare",
    officialUrl: "https://ndf.gov.in",
    featuredImage: "/images/flag and soldiers_1755323045336.png"
  },

  // ========== IMPACT STATS (Indian formatting) ==========
  impact: {
    totalCorpus: 1448.38,           // Crores (FY 2024-25)
    beneficiariesSupported: 49189,   // Cumulative scholarships (2006-24)
    yearlyDisbursement: 140.00,      // Crores (approx via PMSS)
    fiscalYear: "2024-25"
  },

  // ========== BENEFICIARY TYPES ==========
  beneficiaryTypes: [
    "Armed Forces Personnel",
    "Paramilitary Forces",
    "State Police Personnel",
    "Railway Protection Force"
  ],

  // ========== SUPPORT TYPES ==========
  supportTypes: [
    "Educational Scholarships (PMSS)",
    "Immediate Relief",
    "Welfare Grants",
    "Emergency Support"
  ],

  // ========== BANK ACCOUNTS (CLEAN) ==========
  bankAccounts: [
    {
      bank: "State Bank of India",
      accountName: "National Defence Fund",
      accountNumber: "Managed through SBI (Exclusive Collection Bank)",
      ifscCode: "Available on official portal",
      branch: "Multiple branches nationwide",
      primary: true,
      note: "Donations can be made online via official portal or through any SBI branch"
    }
  ],

  // ========== GRATITUDE SECTION ==========
  gratitude: {
    heading: "Empowering Education, Honoring Service",
    impacts: [
      {
        icon: "GraduationCap",
        title: "PM Scholarship Scheme",
        description: "8,150 annual scholarships for children of armed forces & police personnel"
      },
      {
        icon: "BookOpen",
        title: "Educational Resources",
        description: "₹126.50 lakh annually for books and reading materials across forces"
      },
      {
        icon: "Shield",
        title: "Emergency Welfare",
        description: "Immediate relief during conflicts and support for families in need"
      }
    ],
    closingMessage: "From the 1962 Sino-Indian War to today, NDF has stood by our defenders. Your contribution continues this legacy of national gratitude."
  },

  // ========== CONTENT SECTIONS with Component Mapping ==========
  sections: [
    
    // OVERVIEW SECTION
    {
      id: "overview",
      navLabel: "Overview",
      title: "Fund Overview",
      icon: "Info",
      component: "RichText",
      priority: "high",
      data: {
        content: `The National Defence Fund is one of India's oldest and most prestigious welfare funds, established in **1962** during the Sino-Indian War to support the welfare of armed forces personnel and their families.

**Key Highlights:**

• Established in **1962** during Sino-Indian War
• Managed by **Prime Minister's Office** (highest level)
• Current corpus: **₹1,448.38 crores** (FY 2024-25)
• Executive Committee chaired by **Prime Minister of India**
• Accounts maintained with **Reserve Bank of India**
• **100% tax deduction** under Section 80G

**Distinguished Governance:**

Unlike other funds, NDF is directly administered by the PMO with an Executive Committee comprising the Prime Minister, Defence Minister, Finance Minister, and Home Minister - reflecting its national importance.

**No Government Funding:**
NDF operates entirely on voluntary contributions from citizens, organizations, and corporates. It accepts NO government budgetary support, ensuring public contributions directly benefit beneficiaries.`,
        keyStats: [
          { label: "Established", value: "1962", icon: "Calendar" },
          { label: "Current Corpus", value: "₹1,448.38 Cr", icon: "TrendingUp" },
          { label: "Scholarships (2006-24)", value: "49,189", icon: "GraduationCap" },
          { label: "Annual Scholarships", value: "8,150", icon: "Users" }
        ]
      }
    },

    // BANKING SECTION - HIGH PRIORITY
    {
      id: "banking",
      navLabel: "Donate",
      title: "How to Contribute to NDF",
      icon: "Building2",
      component: "BankAccounts",
      priority: "high",
      data: {
        disclaimer: "NDF is managed by Prime Minister's Office. All donations go directly to the fund. Bhartiya Sena Seva does not process any transactions.",
        accounts: [
          {
            bank: "State Bank of India (Exclusive Collection Bank)",
            accountName: "National Defence Fund",
            accountNumber: "Available on official portal",
            ifscCode: "Varies by branch",
            primary: true,
            note: "Donations accepted at any SBI branch nationwide"
          }
        ],
        instructions: `**How to Donate to NDF:**

**Online Donations:**
1. Visit **https://ndf.gov.in/en/online-donation**
2. Or visit **https://pmindia.gov.in**
3. Select donation amount
4. Complete payment through secure gateway
5. Receive instant acknowledgment

**Bank Transfer (SBI - Exclusive Partner):**
1. Visit any State Bank of India branch
2. Request NDF donation form
3. Provide PAN for tax certificate
4. Submit with payment (cash/cheque/DD)

**Cheque/Demand Draft:**
1. Draw in favor of **"National Defence Fund"**
2. Payable at New Delhi
3. Mail to: Prime Minister's Office, South Block, New Delhi - 110011

**Tax Benefits:**
• **100% deduction** under Section 80G(2)(a)(ii) of Income Tax Act
• PAN: **AAAGN0009F**
• Tax certificate issued automatically

**Important Notes:**
• Conditional donations are **NOT accepted**
• Anonymous donations accepted but no tax certificate
• Foreign contributions welcome
• No government budgetary support - 100% voluntary contributions`,
        contactInfo: {
          address: "Prime Minister's Office, South Block, New Delhi - 110011",
          email: ["Contact through official website"],
          phone: ["Available on PMO website"],
          whatsapp: "Not available"
        }
      }
    },

    // BENEFICIARIES SECTION
    {
      id: "beneficiaries",
      navLabel: "Beneficiaries",
      title: "Who Benefits from This Fund",
      icon: "Users",
      component: "RichText",
      priority: "high",
      data: {
        content: `### Primary Beneficiary Categories

**Armed Forces Personnel & Families:**
• Army, Navy, Air Force personnel
• Dependents including widows and children
• Personnel injured or martyred in service

**Paramilitary Forces:**
• Central Reserve Police Force (CRPF)
• Border Security Force (BSF)
• Central Industrial Security Force (CISF)
• Indo-Tibetan Border Police (ITBP)
• Sashastra Seema Bal (SSB)
• Assam Rifles

**Additional Beneficiaries (from 2019-20):**
• **State Police Personnel** martyred in terror/Naxal attacks
• Railway Protection Force personnel
• Special Protection Group (SPG) personnel and families

---

### Prime Minister's Scholarship Scheme (PMSS)

**Flagship Program since 2006-07:**

**Scholarship Details:**
• **Total Annual Scholarships:** 8,150
• **Girls:** ₹3,000/month
• **Boys:** ₹2,500/month
• **Duration:** Entire course (professional/technical studies)

**Eligibility:**
• Children of armed forces personnel
• Children of paramilitary forces personnel
• Children of state police personnel (martyred in terror/Naxal attacks - added 2019-20)
• Merit-based selection through National Scholarship Portal

**Cumulative Impact (2006-24):**
• **Total Scholarships Disbursed:** 49,189
• **Total Amount Disbursed:** ₹139.94 crores
• Covering engineering, medicine, business administration, and other professional courses

---

### Other Welfare Programs

**SPG Family Welfare Fund:**
• ₹15 lakh released annually for Special Protection Group families

**Books & Reading Materials Grant:**
• ₹126.50 lakh disbursed annually
• Distributed among Army, Air Force, Navy, and Coast Guard
• Enhances knowledge and skill development

**Immediate Relief Grants:**
• Emergency support during conflicts
• Welfare assistance for families in distress
• Quick disbursement for urgent needs

---

### Application Process

**For PMSS:**
1. Apply through **National Scholarship Portal** (scholarships.gov.in)
2. Merit-based selection
3. Verification by respective force headquarters
4. Approval by NDF Executive Committee
5. Direct benefit transfer to student accounts

**Processing Timeline:**
• Application period: Annual (check portal for dates)
• Selection: Based on merit and eligibility
• Disbursement: Monthly throughout course duration

---

### Expansion & Inclusivity

**2019-20 Major Expansion:**
The Prime Minister expanded PMSS to include children of state police personnel martyred in terror and Naxal attacks, recognizing their sacrifice in internal security operations. This significantly increased the scope and impact of the scholarship program.`
      }
    },

    // FINANCIAL PERFORMANCE
    {
      id: "financials",
      navLabel: "Financials",
      title: "Financial Performance",
      icon: "TrendingUp",
      component: "FinancialTable",
      priority: "medium",
      data: {
        description: "Complete financial transparency with annual statements published through Prime Minister's Office. Accounts maintained with Reserve Bank of India.",
        disbursements: [
          {
            fiscalYear: "2024-25",
            receipts: 130.95,
            expenditure: 78.79,
            closingBalance: 1448.38
          },
          {
            fiscalYear: "2023-24",
            receipts: 119.29,
            expenditure: 60.43,
            closingBalance: 1396.22
          },
          {
            fiscalYear: "2022-23",
            receipts: 110.74,
            expenditure: 77.76,
            closingBalance: 1337.36
          },
          {
            fiscalYear: "2021-22",
            receipts: 90.64,
            expenditure: 70.75,
            closingBalance: 1304.38
          },
          {
            fiscalYear: "2020-21",
            receipts: 87.04,
            expenditure: 52.51,
            closingBalance: 1284.49
          }
        ],
        corpusGrowth: [
          { year: "2004", corpus: 106.00 },
          { year: "2021", corpus: 1284.49 },
          { year: "2025", corpus: 1448.38 }
        ],
        taxBenefit: {
          section: "80G(2)(a)(ii)",
          description: "100% deduction under Section 80G of the Income Tax Act, 1961 - highest category of tax exemption",
          deduction: "100% (no qualifying limit)",
          pan: "AAAGN0009F"
        },
        notablePoints: [
          "No government budgetary support - 100% voluntary contributions",
          "Accounts maintained with Reserve Bank of India",
          "Annual statements published by PMO",
          "Subject to RTI Act and parliamentary oversight",
          "Conditional donations not accepted"
        ]
      }
    },

    // HISTORICAL TIMELINE
    {
      id: "history",
      navLabel: "History",
      title: "Historical Milestones",
      icon: "Clock",
      component: "Timeline",
      priority: "medium",
      data: {
        events: [
          {
            year: 1962,
            title: "Fund Establishment During Sino-Indian War",
            description: "National Defence Fund established by Government of India during the Sino-Indian War to support defense efforts and personnel welfare through voluntary contributions.",
            image: null,
            imagePlaceholder: "Historical photos from 1962 Sino-Indian War or fund establishment documents"
          },
          {
            year: 1965,
            title: "Nizam of Hyderabad's Contribution",
            description: "Nizam contributed 425 kg gold through National Defence Gold Scheme at 6.5% interest (not donation as popularly believed). Clarified via RTI in 2019.",
            image: null,
            imagePlaceholder: "Historical document or museum exhibit of gold contribution"
          },
          {
            year: 2004,
            title: "Growing Corpus",
            description: "Fund corpus reached ₹106 crores, demonstrating sustained public confidence and contributions over four decades.",
            image: null
          },
          {
            year: 2006,
            date: "Academic Year 2006-07",
            title: "Launch of PM Scholarship Scheme",
            description: "Prime Minister's Scholarship Scheme introduced to provide educational support for children of armed forces and paramilitary personnel.",
            image: null,
            imagePlaceholder: "PMSS launch event or scholarship distribution ceremony"
          },
          {
            year: 2019,
            title: "Digital Transformation & PMSS Expansion",
            description: "Enhanced online donation platforms launched. PMSS expanded to include children of state police personnel martyred in terror/Naxal attacks.",
            image: null,
            imagePlaceholder: "Digital portal screenshots or expansion announcement"
          },
          {
            year: 2022,
            title: "National Scholarship Portal Integration",
            description: "PMSS fully integrated with National Scholarship Portal (scholarships.gov.in) for streamlined merit-based selection and disbursement.",
            image: null
          },
          {
            year: 2025,
            title: "Corpus Exceeds ₹1,400 Crores",
            description: "NDF corpus reached ₹1,448.38 crores, with cumulative 49,189 scholarships disbursed since 2006. Fund continues strong growth trajectory.",
            image: null,
            imagePlaceholder: "Impact infographic or milestone celebration"
          }
        ]
      }
    },

    // NEWS & MEDIA
    {
      id: "media",
      navLabel: "Media",
      title: "News & Media Coverage",
      icon: "Image",
      component: "MediaGallery",
      priority: "low",
      data: {
        description: "Historical documentation, scholarship ceremonies, and media coverage of NDF activities.",
        items: [
          {
            type: "image",
            src: "/images/flag and soldiers_1755323045336.png",
            caption: "Armed forces personnel - primary beneficiaries",
            alt: "Indian armed forces personnel"
          },
          {
            type: "image",
            src: "/images/flag and salute of police.png",
            caption: "Police forces now included in PMSS (from 2019)",
            alt: "Police personnel flag salute"
          }
        ],
        placeholders: [
          {
            title: "PMSS Scholarship Ceremonies",
            description: "Scholarship distribution events, award ceremonies, beneficiary testimonials",
            expectedType: "image",
            quantity: "10-15 photos"
          },
          {
            title: "Historical Archives",
            description: "1962 establishment documents, early contribution records, RBI documentation",
            expectedType: "image",
            quantity: "5-8 documents"
          },
          {
            title: "Media Coverage",
            description: "Newspaper coverage of fund activities, RTI revelations about Nizam's gold, fraud alerts",
            expectedType: "image",
            quantity: "8-10 articles"
          },
          {
            title: "Success Stories",
            description: "PMSS beneficiaries' achievements, family testimonials, educational outcomes",
            expectedType: "image",
            quantity: "10-12 stories"
          }
        ]
      }
    },

    // VERIFICATION SOURCES
    {
      id: "sources",
      navLabel: "Sources",
      title: "Verification & Official Sources",
      icon: "FileCheck",
      component: "SourceList",
      priority: "low",
      data: {
        description: "All information verified from Prime Minister's Office and official government documentation.",
        categories: [
          {
            name: "Official Government Sources",
            sources: [
              {
                name: "National Defence Fund Official Website",
                url: "https://ndf.gov.in",
                type: "Primary Authority",
                verified: true
              },
              {
                name: "Prime Minister's Office",
                url: "https://pmindia.gov.in",
                type: "Governing Authority"
              },
              {
                name: "National Scholarship Portal",
                url: "https://scholarships.gov.in",
                type: "PMSS Administration"
              },
              {
                name: "Ministry of Defence",
                url: "https://mod.gov.in",
                type: "Beneficiary Coordination"
              }
            ]
          },
          {
            name: "Financial & Audit Documentation",
            sources: [
              {
                name: "Reserve Bank of India Records",
                description: "RBI maintains all NDF accounts and provides financial oversight",
                type: "Account Management"
              },
              {
                name: "Annual Financial Statements",
                description: "Published by PMO with complete income and expenditure details",
                type: "Financial Transparency"
              },
              {
                name: "Income Tax Department",
                description: "80G exemption verification and PAN registration (AAAGN0009F)",
                type: "Tax Documentation"
              }
            ]
          },
          {
            name: "Government Reports",
            sources: [
              {
                name: "PIB Press Releases",
                description: "Official announcements on PMSS expansion, fund activities",
                type: "Government Press"
              },
              {
                name: "RTI Responses",
                description: "2019 RTI clarification on Nizam's gold contribution",
                type: "Right to Information"
              },
              {
                name: "Parliamentary Records",
                description: "Questions and answers in Parliament about NDF operations",
                type: "Parliamentary Oversight"
              }
            ]
          },
          {
            name: "Historical & Reference Sources",
            sources: [
              {
                name: "Vision IAS Archives",
                description: "Historical documentation and educational resources",
                type: "Research Documentation"
              },
              {
                name: "RBI Museum Documentation",
                description: "Historical records of gold scheme and early contributions",
                type: "Museum Archives"
              },
              {
                name: "Ministry of Defence Annual Reports",
                description: "Historical data from 2004 and subsequent years",
                type: "Annual Documentation"
              }
            ]
          }
        ],
        dataQuality: "A",
        lastVerified: "January 2025",
        notes: "NDF benefits from highest level of governance (PMO) and transparency through RBI account management. All data verified from official government sources and parliamentary records."
      }
    }
  ]
};
