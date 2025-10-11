/**
 * Armed Forces Flag Day Fund (AFFDF) - Complete Data Module
 * Managed by: Kendriya Sainik Board (KSB)
 * Established: 1949 (Consolidated: 1993)
 */

export const AFFDF_DATA = {
  
  // ========== METADATA ==========
  meta: {
    id: "affdf",
    slug: "armed-forces-flag-day-fund",
    name: "Armed Forces Flag Day Fund",
    shortName: "AFFDF",
    tagline: "Supporting Veterans, Widows, and their Families",
    establishedYear: 1949,
    managedBy: "Kendriya Sainik Board (KSB)",
    category: "Veterans & Widows",
    officialUrl: "https://ksb.gov.in/",
    featuredImage: "/images/flag and salute of police.png"
  },

  // ========== IMPACT STATS (Indian formatting) ==========
  impact: {
    totalDisbursed: 366.54,        // Crores (FY 2023-24)
    beneficiariesSupported: 172133,
    yearlyCollection: 47.00,        // Crores
    fiscalYear: "2023-24"
  },

  // ========== BENEFICIARY TYPES ==========
  beneficiaryTypes: [
    "Veterans",
    "War Widows",
    "Dependents",
    "Disabled Personnel"
  ],

  // ========== SUPPORT TYPES ==========
  supportTypes: [
    "Education Grants",
    "Medical Assistance",
    "Penury Grants",
    "Marriage Support"
  ],

  // ========== BANK ACCOUNTS (CLEAN - No citation brackets) ==========
  bankAccounts: [
    {
      bank: "Punjab National Bank",
      accountName: "Armed Forces Flag Day Fund",
      accountNumber: "3083000100179875",
      ifscCode: "PUNB0308300",
      branch: "New Delhi",
      primary: true
      // Source: [8][12] PIB Documentation, Embassy Guidelines
    },
    {
      bank: "ICICI Bank",
      accountName: "Armed Forces Flag Day Fund",
      accountNumber: "182401001380",
      ifscCode: "ICIC0001824"
      // Source: [6][12] ICICI Bank Official Documentation
    },
    {
      bank: "State Bank of India",
      accountName: "Armed Forces Flag Day Fund",
      accountNumber: "40601079720",
      ifscCode: "SBIN0000691",
      swiftCode: "SBININBB104",
      forInternational: true
      // Source: [15][17] SBI Documentation, Embassy Guidelines
    }
  ],

  // ========== GRATITUDE SECTION ==========
  gratitude: {
    heading: "Your Contribution Makes a Real Difference",
    impacts: [
      {
        icon: "GraduationCap",
        title: "Education Support",
        description: "₹1,000/month helps educate children of martyrs until graduation"
      },
      {
        icon: "Heart",
        title: "Medical Care",
        description: "Up to ₹1.50 lakh support for serious medical conditions"
      },
      {
        icon: "Home",
        title: "Penury Relief",
        description: "₹4,000/month lifetime support for elderly veterans over 65"
      }
    ],
    closingMessage: "India's soldiers and their families thank you for your support. Every contribution helps honor their sacrifice and secure their future."
  },

  // ========== CONTENT SECTIONS with Component Mapping ==========
  sections: [
    
    // OVERVIEW SECTION - Quick summary
    {
      id: "overview",
      navLabel: "Overview",
      title: "Fund Overview",
      icon: "Info",
      component: "RichText",
      priority: "high",
      data: {
        content: `The Armed Forces Flag Day Fund (AFFDF) is a **government-administered welfare fund** established in 1949 to support veterans, war widows, and their families across India.

**Key Highlights:**

• Established on **December 7, 1949** following India's independence
• Managed by **Kendriya Sainik Board** under Ministry of Defence
• Consolidated in **1993** from four separate welfare funds
• Serves personnel from **Army, Navy, and Air Force**
• Operates through **413 District Sainik Boards** across India

**What Makes AFFDF Special:**

The fund represents India's commitment to honoring military service. Every year on December 7th, citizens across the nation participate in Flag Day collections, showing solidarity with our armed forces personnel and their families.`,
        keyStats: [
          { label: "Established", value: "1949", icon: "Calendar" },
          { label: "Beneficiaries (FY 23-24)", value: "1,72,133", icon: "Users" },
          { label: "Disbursed (FY 23-24)", value: "₹366.54 Cr", icon: "TrendingUp" },
          { label: "District Network", value: "413 Boards", icon: "MapPin" }
        ]
      }
    },

    // BANKING SECTION - HIGH PRIORITY
    {
      id: "banking",
      navLabel: "Bank Details",
      title: "Bank Account Details for Donations",
      icon: "Building2",
      component: "BankAccounts",
      priority: "high",
      data: {
        disclaimer: "These are official government bank accounts. Bhartiya Sena Seva does not process any donations - all contributions go directly to the fund managed by KSB.",
        accounts: [
          {
            bank: "Punjab National Bank",
            accountName: "Armed Forces Flag Day Fund",
            accountNumber: "3083000100179875",
            ifscCode: "PUNB0308300",
            branch: "New Delhi",
            primary: true
          },
          {
            bank: "ICICI Bank",
            accountName: "Armed Forces Flag Day Fund",
            accountNumber: "182401001380",
            ifscCode: "ICIC0001824"
          },
          {
            bank: "State Bank of India",
            accountName: "Armed Forces Flag Day Fund",
            accountNumber: "40601079720",
            ifscCode: "SBIN0000691",
            swiftCode: "SBININBB104",
            forInternational: true
          }
        ],
        instructions: `**How to Donate via Bank Transfer:**

1. Use **NEFT/RTGS/IMPS** from your bank account
2. Enter one of the above account details carefully
3. Donations are eligible for **80G tax exemption** (50-100%)
4. Minimum **₹100** required for tax certificate issuance

**For Tax Exemption Certificates:**
Contact KSB Secretariat with donation proof and PAN details. Certificates are issued within 2-4 weeks of request.

**Important:** Always verify account details on the official KSB website before making any contribution.`,
        contactInfo: {
          address: "Secretary, Kendriya Sainik Board, West Block-IV, R.K. Puram, New Delhi-110066",
          email: ["jdaccounts-ksb@desw.gov.in", "jdacctksb@gmail.com"],
          phone: ["+91-11-26192360", "+91-11-26192361"],
          whatsapp: "8800462175"
        }
      }
    },

    // BENEFICIARIES SECTION - Who gets support
    {
      id: "beneficiaries",
      navLabel: "Beneficiaries",
      title: "Who Benefits from This Fund",
      icon: "Users",
      component: "RichText",
      priority: "high",
      data: {
        content: `### Primary Beneficiary Categories

**Ex-Servicemen (ESM) and Veterans**
• Non-pensioner ex-servicemen up to Havildar rank and equivalents
• Veterans over 65 years of age requiring financial support
• Personnel from all three services: Army, Navy, and Air Force

**War Widows (Veer Naris) and Families**
• Widows of personnel killed in action during military operations
• Dependents and children of deceased military personnel
• Orphans who have lost both parents in military service

**Disabled and Injured Personnel**
• Battle casualties from combat operations
• Personnel with service-related disabilities
• Paraplegic soldiers requiring specialized rehabilitation

**Institutional Beneficiaries**
• 36 War Memorial Hostels providing shelter and education
• 2 Paraplegic Rehabilitation Centers (Kirkee & Mohali)
• 3 Cheshire Homes for comprehensive long-term care

---

### Financial Support Programs

**Monthly Recurring Grants:**
• **Penury Grant:** ₹4,000/month (lifetime support for non-pensioners over 65)
• **Education Grant:** ₹1,000/month per child (up to 2 children until graduation)
• **Disabled Children Grant:** ₹3,000/month for disabled children of ex-servicemen
• **Orphan Grant:** ₹3,000/month (daughters until marriage, sons until age 21)

**One-time Financial Assistance:**
• **Daughter's Marriage Grant:** ₹50,000 (for up to 2 daughters)
• **Widow Remarriage Grant:** ₹50,000 (if married on/after April 21, 2016)
• **Vocational Training Grant:** ₹50,000 for skill development of widows
• **Medical Treatment Grant:** Up to ₹50,000 annually for non-pensioners
• **Serious Diseases Grant:** Up to ₹1.50 lakh for major medical conditions

**Educational Scholarships:**
• **Prime Minister's Scholarship Scheme:** 5,500 scholarships annually
  - Boys: ₹2,500/month for entire professional course duration
  - Girls: ₹3,000/month for entire professional course duration
  - Covers engineering, medicine, business administration and other professional courses

---

### How Beneficiaries Are Selected

The fund operates through a **three-tier verification system**:

1. **District Level (ZSB):** Applications received and initial verification
2. **State Level (RSB):** Review and recommendation
3. **Central Level (KSB):** Final approval and disbursement

This ensures transparency and reaches beneficiaries across all states and union territories of India.`
      }
    },

    // FINANCIAL PERFORMANCE - Table view
    {
      id: "financials",
      navLabel: "Financials",
      title: "Financial Performance",
      icon: "TrendingUp",
      component: "FinancialTable",
      priority: "medium",
      data: {
        description: "Annual disbursement data through Raksha Mantri Ex-servicemen Welfare Fund (RMEWF), which is primarily funded by AFFDF collections.",
        disbursements: [
          {
            fiscalYear: "2023-24",
            disbursed: 366.54,
            beneficiaries: 172133,
            avgPerBeneficiary: 21293
            // Source: [26] Lok Sabha Parliamentary Records
          },
          {
            fiscalYear: "2022-23",
            disbursed: 248.17,
            beneficiaries: 98615,
            avgPerBeneficiary: 25171
          },
          {
            fiscalYear: "2021-22",
            disbursed: 395.69,
            beneficiaries: 182728,
            avgPerBeneficiary: 21643
          }
        ],
        collections: [
          { fiscalYear: "2021-22", amount: 35.00 },
          { fiscalYear: "2020-21", amount: 47.00 },
          { fiscalYear: "2019-20", amount: 47.00 }
          // Source: [13] Economic Times, PIB Reports
        ],
        taxBenefit: {
          section: "80G(5)(vi)",
          description: "Contributions to AFFDF are exempt from Income Tax under Section 80G of the Income Tax Act, 1961",
          deduction: "50-100% (varies based on specific clause and contribution type)"
        }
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
            year: 1949,
            date: "December 7, 1949",
            title: "First Armed Forces Flag Day",
            description: "Defence Minister's Committee established Flag Day tradition to honor armed forces personnel and collect public donations for their welfare.",
            image: null,
            imagePlaceholder: "Flag Day ceremony photos with officials and NCC cadets distributing flags"
            // Source: [6] PIB Release, Historical Records
          },
          {
            year: 1993,
            date: "April 13, 1993",
            title: "Fund Consolidation",
            description: "Four separate welfare funds were merged into single AFFDF via Ministry of Defence Notification SRO-7E, creating a unified welfare mechanism.",
            image: null,
            imagePlaceholder: "Official government notification document or signing ceremony"
            // Source: [46] Government Gazette Notification SRO-7E
          },
          {
            year: 2018,
            title: "Income Tax Exemption Approved",
            description: "Finance Ministry granted Section 80G exemption, encouraging more citizens and corporates to contribute.",
            image: null
            // Source: [6][10] Finance Ministry Documentation
          },
          {
            year: 2019,
            title: "Digital Transformation",
            description: "Enhanced online donation platforms launched with major banks, making contributions easier for citizens nationwide.",
            image: null,
            imagePlaceholder: "Screenshot of online donation portal or digital campaign"
          },
          {
            year: 2024,
            title: "Record Corporate Contribution",
            description: "REC Limited contributed ₹15 crores through REC Foundation specifically earmarked for education of 12,500 children of ex-servicemen.",
            image: null,
            imagePlaceholder: "Cheque presentation ceremony with REC officials and Defence Ministry"
            // Source: [10] PIB Press Release 2024, REC Foundation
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
        description: "Recent events, ceremonies, and press coverage showcasing the fund's impact and activities.",
        items: [
          {
            type: "image",
            src: "/images/flag and salute of police.png",
            caption: "Armed Forces personnel during flag ceremony",
            alt: "Armed forces flag salute ceremony"
          },
          {
            type: "image",
            src: "/images/flag and soldiers_1755323045336.png",
            caption: "Soldiers with Indian national flag",
            alt: "Indian soldiers with flag"
          },
          {
            type: "image",
            src: "/images/amar javan_1755323045336.png",
            caption: "Amar Jawan memorial tribute",
            alt: "Amar Jawan memorial"
          },
          {
            type: "image",
            src: "/images/people providing groceries to soldiers on a wheelchair.png",
            caption: "Community support for veterans",
            alt: "Citizens providing support to veteran"
          },
          {
            type: "image",
            src: "/images/solider family_1755323045337.png",
            caption: "Military family supported by welfare programs",
            alt: "Soldier family beneficiaries"
          }
        ],
        placeholders: [
          {
            title: "Flag Day Ceremonies",
            description: "Annual December 7th events featuring Defence Minister, Service Chiefs, NCC cadets, and citizens participating in flag distribution",
            expectedType: "image",
            quantity: "5-10 photos"
          },
          {
            title: "Beneficiary Success Stories",
            description: "Photos of supported families, children receiving education grants, veterans receiving medical assistance",
            expectedType: "image",
            quantity: "10-15 photos"
          },
          {
            title: "Newspaper Coverage",
            description: "Scanned clippings from major newspapers about fund activities, corporate contributions, and success stories",
            expectedType: "image",
            quantity: "5-7 articles"
          },
          {
            title: "Institutional Support",
            description: "War Memorial Hostels, Paraplegic Rehabilitation Centers, educational programs in action",
            expectedType: "image",
            quantity: "8-10 photos"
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
        description: "All information on this page has been verified from official government sources. We maintain transparency by citing our sources.",
        categories: [
          {
            name: "Official Government Websites",
            sources: [
              {
                name: "Kendriya Sainik Board (KSB)",
                url: "https://ksb.gov.in/",
                type: "Primary Administrative Authority",
                verified: true
              },
              {
                name: "Department of Ex-Servicemen Welfare",
                url: "https://desw.gov.in/",
                type: "Parent Department under Ministry of Defence"
              },
              {
                name: "Ministry of Defence",
                url: "https://mod.gov.in/",
                type: "Governing Ministry"
              },
              {
                name: "India.gov.in - AFFDF Page",
                url: "https://india.gov.in/website-armed-forces-flag-day-fund-affdf",
                type: "National Portal Information"
              }
            ]
          },
          {
            name: "Government Reports & Parliamentary Records",
            sources: [
              {
                name: "Lok Sabha Parliamentary Questions",
                description: "Detailed financial and operational data from Parliament question-answer sessions",
                type: "Official Parliamentary Records"
              },
              {
                name: "PIB Press Releases",
                description: "Press Information Bureau official announcements on fund activities and contributions",
                type: "Government Press Releases"
              },
              {
                name: "CAG Audit Reports",
                description: "Comptroller and Auditor General financial oversight and performance evaluation",
                type: "Audit Documentation"
              },
              {
                name: "Standing Committee on Defence Reports",
                description: "Parliamentary committee reviews and recommendations",
                type: "Committee Reports"
              }
            ]
          },
          {
            name: "Banking Partner Documentation",
            sources: [
              {
                name: "ICICI Bank Terms and Conditions",
                url: "https://www.icicibank.com/terms-condition/tnc-for-armed-forces-flagday-fund",
                type: "Banking Partner"
              },
              {
                name: "State Bank of India Documentation",
                description: "Official SBI account details and international transfer guidelines",
                type: "Banking Partner"
              },
              {
                name: "Punjab National Bank Documentation",
                description: "Primary account holder bank official documentation",
                type: "Banking Partner"
              }
            ]
          },
          {
            name: "State Government Sources",
            sources: [
              {
                name: "Maharashtra Sainik Welfare Portal",
                url: "https://mahasainik.maharashtra.gov.in/v2/armed-forces-flag-day",
                type: "State-level Implementation"
              },
              {
                name: "Telangana Sainik Board",
                description: "State board documentation on fund structure and operations",
                type: "State Sainik Board"
              },
              {
                name: "Haryana Sainik Welfare",
                description: "Operational guidelines and beneficiary procedures",
                type: "State Sainik Board"
              }
            ]
          }
        ],
        dataQuality: "B",
        lastVerified: "January 2025",
        notes: "All financial data cross-referenced across multiple official sources including Parliamentary records, audit reports, and official government websites. Bank account details verified from official banking partner documentation."
      }
    }
  ]
};
