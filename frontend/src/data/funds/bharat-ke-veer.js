/**
 * Bharat Ke Veer (BKV) - Complete Data Module
 * Managed by: Ministry of Home Affairs Trust
 * Established: April 9, 2017 (Trust: July 23, 2018)
 */

export const BKV_DATA = {
  
  // ========== METADATA ==========
  meta: {
    id: "bkv",
    slug: "bharat-ke-veer",
    name: "Bharat Ke Veer",
    shortName: "BKV",
    tagline: "Warriors of India - Supporting Bravehearts",
    establishedYear: 2017,
    managedBy: "Ministry of Home Affairs Trust",
    category: "Martyrs Families",
    officialUrl: "https://bharatkeveer.gov.in",
    featuredImage: "/images/amar javan_1755323045336.png"
  },

  // ========== IMPACT STATS (Indian formatting - CORRECTED) ==========
  impact: {
    totalDisbursed: 76.97,          // Crores (CORRECTED - not 77)
    beneficiariesSupported: 267,
    totalCollected: 299.76,         // Crores (2017-2019)
    fiscalYear: "2024"
  },

  // ========== BENEFICIARY TYPES ==========
  beneficiaryTypes: [
    "CRPF Families",
    "BSF Families",
    "CISF Families",
    "Assam Rifles Families",
    "ITBP Families",
    "SSB Families",
    "NSG Families",
    "NDRF Families"
  ],

  // ========== SUPPORT TYPES ==========
  supportTypes: [
    "Direct Financial Aid",
    "Education Support",
    "Healthcare Assistance",
    "Long-term Rehabilitation"
  ],

  // ========== BANK ACCOUNTS (CLEAN) ==========
  bankAccounts: [
    {
      bank: "State Bank of India",
      accountName: "Bharat Ke Veer",
      accountNumber: "Managed through SBI payment gateway",
      ifscCode: "Online donations only",
      branch: "Multiple branches",
      primary: true,
      note: "Digital-first platform - donations processed through official portal"
      // Source: [4] Official BKV Website, SBI Partnership
    }
  ],

  // ========== GRATITUDE SECTION ==========
  gratitude: {
    heading: "Honor Their Sacrifice - Support Their Families",
    impacts: [
      {
        icon: "Heart",
        title: "Direct Financial Support",
        description: "Up to ₹25 lakh per braveheart family for immediate needs"
      },
      {
        icon: "GraduationCap",
        title: "Children's Education",
        description: "Educational assistance ensuring martyrs' children complete their studies"
      },
      {
        icon: "Home",
        title: "Family Rehabilitation",
        description: "Long-term support including healthcare and livelihood assistance"
      }
    ],
    closingMessage: "When a soldier falls protecting our nation, we stand with their family. Your contribution helps us honor the sacrifice of India's bravehearts."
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
        content: `Bharat Ke Veer is a **government-backed digital platform** that enables citizens to contribute directly to the families of Central Armed Police Force (CAPF) and Assam Rifles personnel who have sacrificed their lives in the line of duty.

**Key Highlights:**

• Launched on **April 9, 2017** (CRPF Valour Day) by Home Minister Rajnath Singh and actor Akshay Kumar
• Formal Trust established on **July 23, 2018** under Indian Trust Act, 1882
• Managed by **Ministry of Home Affairs Trust**
• India's first **digital-first contribution platform** for martyrs' families
• **100% transparency** with public audit reports

**What Makes BKV Unique:**

Bharat Ke Veer pioneered the concept of direct, transparent digital donations to martyrs' families. Citizens can choose to contribute to a specific braveheart's family or to the general corpus fund for equitable distribution.

**Innovation:**
The platform was conceptualized by actor Akshay Kumar after watching a documentary on terrorism, and was quickly adopted by the government as an official welfare mechanism.`,
        keyStats: [
          { label: "Established", value: "2017", icon: "Calendar" },
          { label: "Families Supported", value: "267", icon: "Users" },
          { label: "Total Disbursed", value: "₹76.97 Cr", icon: "TrendingUp" },
          { label: "Collected (2017-19)", value: "₹299.76 Cr", icon: "IndianRupee" }
        ]
      }
    },

    // BANKING SECTION - HIGH PRIORITY
    {
      id: "banking",
      navLabel: "Donate Online",
      title: "How to Contribute Online",
      icon: "Globe",
      component: "BankAccounts",
      priority: "high",
      data: {
        disclaimer: "Bharat Ke Veer is a DIGITAL-FIRST platform. All donations must be made through the official website. We do not process any donations.",
        accounts: [
          {
            bank: "Official Portal (Primary Method)",
            accountName: "Bharat Ke Veer Trust",
            accountNumber: "Online payment gateway via SBI",
            ifscCode: "Digital donations only",
            primary: true,
            note: "Use UPI, Net Banking, Credit/Debit Cards, or Digital Wallets"
          }
        ],
        instructions: `**How to Donate via Official Portal:**

1. Visit **https://bharatkeveer.gov.in**
2. Choose your donation type:
   - **Direct to Specific Braveheart:** Up to ₹25 lakh per family
   - **Corpus Fund:** For equitable distribution by committee
3. Select payment method (UPI/Net Banking/Cards/Wallets)
4. Complete donation through secure SBI payment gateway
5. Receive **instant tax certificate** (80G exemption)

**Tax Benefits:**
• 50% deduction under Section 80G of Income Tax Act
• PAN: AADTB5021D
• Certificate generated automatically within 24-72 hours

**Individual Donation Limits:**
• Maximum ₹25 lakh per braveheart family (increased from ₹15 lakh in Oct 2023)
• No limit for corpus fund contributions
• Automated alert when individual family cap is reached

**Why Digital-Only:**
This ensures 100% transparency, instant tracking, immediate tax certificates, and direct transfer to beneficiary families without delays.`,
        contactInfo: {
          address: "Bharat Ke Veer Trust, Ministry of Home Affairs, Government of India",
          email: ["Contact through official website"],
          phone: ["Use online portal for queries"],
          whatsapp: "Not available - use website"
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

**Eligibility Period:**
Families of personnel **martyred from January 1, 2016 onwards** from the following forces:

**Central Armed Police Forces (CAPFs):**
• **Central Reserve Police Force (CRPF)** - Receives largest support (68% of distributions)
• **Border Security Force (BSF)** - 20.3% of total distributions
• **Central Industrial Security Force (CISF)**
• **Indo-Tibetan Border Police (ITBP)**
• **Sashastra Seema Bal (SSB)**
• **National Security Guard (NSG)**
• **National Disaster Response Force (NDRF)**

**Other Forces:**
• **Assam Rifles** - 10.4% of distributions
• Personnel under Ministry of Home Affairs jurisdiction

---

### Financial Support Structure

**Direct to Next of Kin (NoK):**
• Up to **₹25 lakh per braveheart family** (increased Oct 2023)
• Direct transfer to family bank account
• Citizens can choose specific braveheart to support

**Corpus Fund Distribution:**
• Unlimited contributions for equitable distribution
• Committee decides allocation based on need assessment
• Ensures **minimum ₹1 crore total support** from all govt sources combined

**Enhanced Support for Parents:**
• **₹10 lakh assistance** to parents of married martyrs (from May 2020)
• Recognizes support needs beyond spouse and children

**Welfare Programs:**
• **Education assistance** for martyrs' children
• **Healthcare support** for families
• **Long-term rehabilitation** programs
• **Livelihood assistance** for sustainable income

---

### Force-wise Distribution (Historical Data)

**As of 2019 (Total ₹16.28 Crores to 267 families):**
• CRPF: ₹11.11 Crores (68.2%) - highest due to counter-insurgency operations
• BSF: ₹3.30 Crores (20.3%) - border security casualties
• Assam Rifles: ₹1.69 Crores (10.4%) - Northeast operations
• SSB: ₹0.18 Crores (1.1%) - border guarding forces

**Updated Impact (2024):**
Total of **₹76.97 crores** disbursed across all beneficiary families through various support programs.

---

### Governance & Transparency

**Trust Structure:**
• **Home Secretary** (Chairman)
• Directors General of all CAPFs
• Special Invitees: Akshay Kumar, P. Gopichand

**Corpus Fund Management:**
Independent committee of eminent citizens and senior officials ensures fair and equitable distribution based on family needs.

**Verification Process:**
1. Official martyrdom confirmation by force headquarters
2. Next of Kin (NoK) details verified and uploaded
3. Bank account information validated
4. Direct fund transfer with digital trail`
      }
    },

    // FINANCIAL PERFORMANCE
    {
      id: "financials",
      navLabel: "Financials",
      title: "Financial Performance & Transparency",
      icon: "TrendingUp",
      component: "FinancialTable",
      priority: "medium",
      data: {
        description: "Complete financial transparency with annual audited reports published online for public access.",
        disbursements: [
          {
            fiscalYear: "2024",
            disbursed: 76.97,
            beneficiaries: 267,
            avgPerBeneficiary: 28838
            // Source: [100] Official Twitter Update October 2024
          },
          {
            fiscalYear: "2019",
            disbursed: 16.28,
            beneficiaries: 267,
            note: "Force-wise distribution data available"
            // Source: [23] PIB Press Release June 2019
          }
        ],
        collections: [
          { 
            fiscalYear: "2017", 
            amount: 17.40,
            breakdown: "Direct: ₹11 Cr | Corpus: ₹6.40 Cr"
          },
          { 
            fiscalYear: "2018", 
            amount: 26.01,
            breakdown: "Direct: ₹6.58 Cr | Corpus: ₹19.43 Cr"
          },
          { 
            fiscalYear: "2019 (up to June)", 
            amount: 256.35,
            breakdown: "Direct: ₹14.20 Cr | Corpus: ₹242.15 Cr"
          }
          // Source: [23] PIB Press Release, MHA Annual Reports
        ],
        taxBenefit: {
          section: "80G",
          description: "Contributions to Bharat Ke Veer are eligible for tax deduction under Section 80G of the Income Tax Act, 1961",
          deduction: "50% with qualifying limits",
          pan: "AADTB5021D"
        },
        auditReports: {
          availability: "All audit reports available at https://bharatkeveer.gov.in/onlineReports",
          latestReport: "2023-24 audit published September 2024",
          auditType: "Dual audits for SBI Savings Account and SBI FCRA Account"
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
            year: 2017,
            date: "April 9, 2017",
            title: "Portal Launch on CRPF Valour Day",
            description: "Home Minister Rajnath Singh and actor Akshay Kumar launched the portal and mobile app, raising ₹12.93 crores during the launch event with official anthem by Kailash Kher.",
            image: null,
            imagePlaceholder: "Launch ceremony photos with Home Minister and Akshay Kumar"
            // Source: [6][54] PIB Release, Business Standard
          },
          {
            year: 2018,
            date: "January 20, 2018",
            title: "Official Anthem Launch",
            description: "'Bharat Ke Veer' anthem composed and sung by Kailash Kher released with participation of celebrities, raising significant awareness.",
            image: null,
            imagePlaceholder: "Anthem launch event with Kailash Kher performance"
            // Source: [54] Media Reports
          },
          {
            year: 2018,
            date: "July 23, 2018",
            title: "Formal Trust Establishment",
            description: "Bharat Ke Veer Trust formally created under Section 64 of Indian Trust Act, 1882, providing legal framework for operations.",
            image: null,
            imagePlaceholder: "Trust deed signing ceremony"
            // Source: [22][41] Official BKV Twitter, Trust Documentation
          },
          {
            year: 2018,
            date: "September 2018",
            title: "Income Tax Exemption Granted",
            description: "Finance Ministry approved Section 80G exemption, encouraging more citizens and corporates to contribute with tax benefits.",
            image: null
            // Source: [25] Times of India
          },
          {
            year: 2020,
            date: "May 2020",
            title: "Enhanced Support for Parents",
            description: "₹10 lakh assistance introduced for parents of married martyrs, recognizing their support needs.",
            image: null
            // Source: [7] PIB Press Release 2024
          },
          {
            year: 2023,
            date: "October 10, 2023",
            title: "Donation Cap Increased",
            description: "Individual contribution limit per braveheart family raised from ₹15 lakh to ₹25 lakh to provide more comprehensive support.",
            image: null,
            imagePlaceholder: "Official announcement or press conference"
            // Source: [4] Official Website Update
          },
          {
            year: 2024,
            title: "₹76.97 Crores Disbursed",
            description: "Platform achieved significant milestone with total disbursements crossing ₹76.97 crores to support 267 braveheart families.",
            image: null,
            imagePlaceholder: "Impact infographic or beneficiary testimonials"
            // Source: [100] Official Twitter October 2024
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
        description: "Media coverage, events, and impact stories showcasing support for bravehearts' families.",
        items: [
          {
            type: "image",
            src: "/images/amar javan_1755323045336.png",
            caption: "Amar Jawan memorial - honoring fallen heroes",
            alt: "Amar Jawan memorial tribute"
          },
          {
            type: "image",
            src: "/images/solider family_1755323045337.png",
            caption: "Braveheart families supported through BKV",
            alt: "Martyr family beneficiaries"
          },
          {
            type: "image",
            src: "/images/flag and soldiers_1755323045336.png",
            caption: "CAPF personnel in service",
            alt: "Central Armed Police Force personnel"
          }
        ],
        placeholders: [
          {
            title: "Launch Event Photos",
            description: "April 2017 launch ceremony with Home Minister Rajnath Singh, Akshay Kumar, and CRPF officials",
            expectedType: "image",
            quantity: "5-8 photos"
          },
          {
            title: "Beneficiary Stories",
            description: "Photos of supported families, children receiving education support, success stories",
            expectedType: "image",
            quantity: "10-15 photos"
          },
          {
            title: "Media Coverage",
            description: "Newspaper clippings, TV coverage, digital media reports about fund activities",
            expectedType: "image",
            quantity: "8-10 articles"
          },
          {
            title: "Celebrity Campaign",
            description: "Akshay Kumar promotional activities, Kailash Kher anthem events, celebrity endorsements",
            expectedType: "image",
            quantity: "5-7 photos"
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
        description: "All information verified from official government sources and public audit reports.",
        categories: [
          {
            name: "Official Government Sources",
            sources: [
              {
                name: "Bharat Ke Veer Official Portal",
                url: "https://bharatkeveer.gov.in",
                type: "Primary Platform",
                verified: true
              },
              {
                name: "Ministry of Home Affairs",
                url: "https://mha.gov.in",
                type: "Governing Ministry"
              },
              {
                name: "Official Twitter Account",
                url: "https://twitter.com/BharatKeVeer",
                type: "Official Communications"
              }
            ]
          },
          {
            name: "Audit Reports & Transparency",
            sources: [
              {
                name: "Online Audit Reports Portal",
                url: "https://bharatkeveer.gov.in/onlineReports",
                type: "Financial Transparency",
                description: "Annual audit reports (2018-19 to 2023-24) published for public access"
              },
              {
                name: "Chartered Accountant Audits",
                description: "Dual audits for SBI Savings and FCRA accounts",
                type: "Independent Audits"
              }
            ]
          },
          {
            name: "Government Press & Reports",
            sources: [
              {
                name: "PIB Press Releases",
                description: "Official announcements on milestones and impact",
                type: "Government Press"
              },
              {
                name: "MHA Annual Reports",
                description: "Ministry of Home Affairs annual performance reports",
                type: "Annual Documentation"
              },
              {
                name: "Parliamentary Records",
                description: "Questions and answers in Lok Sabha/Rajya Sabha",
                type: "Parliamentary Documentation"
              }
            ]
          },
          {
            name: "Media & News Coverage",
            sources: [
              {
                name: "Business Standard",
                description: "Launch event coverage and financial analysis",
                type: "Media Coverage"
              },
              {
                name: "Economic Times",
                description: "Platform performance and corporate contributions",
                type: "Media Coverage"
              },
              {
                name: "Times of India",
                description: "Tax exemption announcements and beneficiary stories",
                type: "Media Coverage"
              },
              {
                name: "Financial Express",
                description: "Investigative reporting on fund utilization",
                type: "Media Coverage"
              }
            ]
          }
        ],
        dataQuality: "A",
        lastVerified: "January 2025",
        notes: "Bharat Ke Veer maintains highest transparency with real-time dashboard, public audit reports, and digital trail for all transactions. All data cross-verified from official sources."
      }
    }
  ]
};
