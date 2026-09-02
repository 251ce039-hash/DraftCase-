export const MOCK_CASES = [
  {
    id: 'case-nda-101',
    title: 'Mutual Non-Disclosure Agreement for FinTech Merger',
    category: 'Contracts',
    categoryColor: '#2563eb',
    difficulty: 'Beginner',
    difficultyColor: '#16a34a',
    estimatedTime: '25 mins',
    documentType: 'Non-Disclosure Agreement',
    summary: 'Draft an airtight confidentiality and non-disclosure agreement between Apex Capital and FinFlow Technologies regarding proprietary algorithms during pre-acquisition due diligence.',
    client: 'Apex Capital Ventures LLC',
    jurisdiction: 'Delaware / Common Law',
    background: `Apex Capital is initiating preliminary merger discussions with FinFlow Technologies. Both parties will disclose confidential machine learning models, customer transaction records, and trade secrets. 
    
Your task is to draft a Mutual Non-Disclosure Agreement that protects both parties, establishes a strict 3-year term of confidentiality, explicitly defines 'Confidential Information', contains standard exclusions, and includes injunctive relief in case of breach.`,
    checklist: [
      { id: 'c1', label: 'Define Disclosing and Receiving Parties with effective date', required: true },
      { id: 'c2', label: 'Clear and comprehensive definition of Confidential Information', required: true },
      { id: 'c3', label: 'Standard carve-outs / exclusions (public knowledge, prior knowledge)', required: true },
      { id: 'c4', label: 'Non-disclosure obligations & standard of care (Reasonable care)', required: true },
      { id: 'c5', label: 'Term of Agreement (3 years) & Return of materials clause', required: true },
      { id: 'c6', label: 'Remedies clause including Right to Injunctive Relief', required: false },
    ],
    starterTemplate: `MUTUAL NON-DISCLOSURE AGREEMENT

This Mutual Non-Disclosure Agreement ("Agreement") is entered into on [Date], by and between Apex Capital Ventures LLC ("Apex") and FinFlow Technologies Inc. ("FinFlow") (collectively referred to as the "Parties").

1. PURPOSE
The Parties wish to explore a potential business relationship regarding corporate merger and technology evaluation (the "Purpose").

2. CONFIDENTIAL INFORMATION
"Confidential Information" shall mean all non-public information disclosed by one Party to the other Party, including but not limited to source code, algorithms, financial forecasts, customer records, and technical specifications.

3. EXCLUSIONS
Confidential Information does not include information that:
(a) is or becomes publicly known through no breach of this Agreement;
(b) was already in the receiving party's lawful possession prior to disclosure;
(c) is independently developed without reference to the disclosing party's information.

4. OBLIGATIONS OF RECEIVING PARTY
The receiving party agrees to hold all Confidential Information in strict confidence and use at least reasonable care to prevent unauthorized disclosure or use.

5. TERM AND TERMINATION
This Agreement shall remain in effect for a period of three (3) years from the Effective Date.

6. INJUNCTIVE RELIEF
The Parties acknowledge that any breach of this Agreement may cause irreparable harm for which monetary damages alone would be inadequate, and agree that the non-breaching party shall be entitled to seek injunctive relief.

IN WITNESS WHEREOF, the Parties have executed this Agreement as of the date first written above.`,
    sampleFeedback: {
      score: 92,
      grade: 'A',
      strengths: [
        'Well-defined confidentiality scope covering algorithms and trade secrets.',
        'Proper inclusion of standard exclusions protecting both entities.',
        'Clear term duration (3 years) explicitly stated in Section 5.',
        'Injunctive relief clause drafted with precise legal terminology.',
      ],
      areasForImprovement: [
        'Consider specifying the governing law and arbitration venue (e.g. Delaware Courts).',
        'Add a clause for required disclosures under court order or subpoena with notice obligations.',
      ],
    },
  },
  {
    id: 'case-notice-202',
    title: 'Legal Notice for Commercial Payment Default',
    category: 'Litigation & Pleadings',
    categoryColor: '#7c3aed',
    difficulty: 'Intermediate',
    difficultyColor: '#d97706',
    estimatedTime: '35 mins',
    documentType: 'Legal Demand Notice',
    summary: 'Draft a formal statutory legal demand notice on behalf of Nexus Logistics against Zenith Retail for non-payment of $85,000 in freight invoices.',
    client: 'Nexus Logistics Pvt Ltd',
    jurisdiction: 'Commercial Civil Law',
    background: `Nexus Logistics provided interstate freight transportation services to Zenith Retail under Service Agreement #NX-2025. Invoices totaling $85,000 for shipments delivered in November-December remained unpaid past the 30-day credit period despite multiple email reminders.

Your senior counsel has asked you to draft a formal Legal Notice giving Zenith Retail 15 days to settle the outstanding debt along with 18% p.a. penal interest, failing which civil suit for recovery and damages will be instituted.`,
    checklist: [
      { id: 'c1', label: 'Advocate details and client authorization recital', required: true },
      { id: 'c2', label: 'Chronological statement of facts, invoices, and service delivery', required: true },
      { id: 'c3', label: 'Exact quantification of outstanding principal amount and interest rate', required: true },
      { id: 'c4', label: 'Specific statutory notice period (15 days) to make payment', required: true },
      { id: 'c5', label: 'Explicit warning of civil litigation and costs upon default', required: true },
    ],
    starterTemplate: `LEGAL NOTICE
BY REGISTERED POST WITH ACKNOWLEDGEMENT DUE / EMAIL

Date: [Date]

TO:
The Board of Directors,
Zenith Retail Private Limited,
[Address]

UNDER INSTRUCTIONS FROM MY CLIENT:
Nexus Logistics Private Limited, having its corporate office at [Client Address], I hereby serve upon you this Legal Notice:

1. My Client is a premier logistics service provider and entered into a Master Transportation Agreement dated [Date] with you for freight services.

2. In accordance with the agreed terms, My Client duly executed shipments and raised invoices bearing numbers INV-1041 to INV-1049 totaling an aggregate sum of $85,000 (Eighty-Five Thousand Dollars).

3. Despite receiving the consignments in good condition and acknowledging receipt without protest, you have willfully failed and neglected to remit payment within the mandatory 30-day credit window.

4. Consequently, you are liable to pay the principal sum of $85,000 along with interest calculated @ 18% per annum from the date each invoice fell due until realization.

5. I hereby call upon you to pay the entire outstanding sum of $85,000 along with accrued interest and notice fees of $500 within fifteen (15) days of receipt of this notice, failing which My Client shall initiate appropriate civil legal proceedings against you at your sole cost and consequence.

Advocate for Nexus Logistics`,
    sampleFeedback: {
      score: 88,
      grade: 'B+',
      strengths: [
        'Correctly identified client authorization and representative capacity.',
        'Clear statement of claim with invoice breakdown and total debt.',
        'Proper 15-day cure notice provided with notice costs.',
      ],
      areasForImprovement: [
        'Specify the exact bank account details or payment method for compliance.',
        'State the preservation of rights to claim additional business damages.',
      ],
    },
  },
  {
    id: 'case-bail-303',
    title: 'Regular Bail Application in Commercial Fraud Allegation',
    category: 'Criminal Law',
    categoryColor: '#dc2626',
    difficulty: 'Advanced',
    difficultyColor: '#b91c1c',
    estimatedTime: '45 mins',
    documentType: 'Bail Petition',
    summary: 'Draft a regular bail application before the Sessions Court for an accused accountant charged with alleged misappropriation of company funds.',
    client: 'Rahul Sharma (Accused / Applicant)',
    jurisdiction: 'Criminal Procedure Code',
    background: `Applicant Rahul Sharma, a 34-year-old junior accountant, has been remanded to judicial custody for 21 days pursuant to FIR No. 89/2026 alleging offenses under Section 420 (Cheating) and 409 (Criminal Breach of Trust). 

The prosecution claims he authorized fraudulent vendor payments. The applicant asserts he acted purely under the written directions of the CFO, had zero access to bank release tokens, has deep roots in society, has cooperated fully with investigating officers, and has no prior criminal history. All relevant company records have already been seized by the police.`,
    checklist: [
      { id: 'c1', label: 'Court jurisdiction, case number, and parties formatting', required: true },
      { id: 'c2', label: 'Recital of arrest date, custody duration, and charges', required: true },
      { id: 'c3', label: 'Grounds of bail: no flight risk, deep roots in society, no tampering', required: true },
      { id: 'c4', label: 'Documentary custody assertion (investigation completed/documents seized)', required: true },
      { id: 'c5', label: 'Undertaking to abide by conditions and furnish solvent sureties', required: true },
    ],
    starterTemplate: `IN THE COURT OF THE PRINCIPAL SESSIONS JUDGE AT [DISTRICT]

BAIL APPLICATION NO. _____ OF 2026

IN THE MATTER OF:
Rahul Sharma, S/o [Father's Name],
Aged about 34 years, Residing at [Address]
(Presently in Judicial Custody)                          ... APPLICANT / ACCUSED

VERSUS

State (Represented by the Inspector of Police, [Police Station]) ... RESPONDENT

APPLICATION UNDER SECTION 437/439 OF THE CODE OF CRIMINAL PROCEDURE FOR GRANT OF REGULAR BAIL

MOST RESPECTFULLY SHOWETH:

1. The Applicant has been falsely implicated in Crime / FIR No. 89/2026 registered by the Respondent Police Station for alleged offenses punishable under Sections 420 and 409.

2. The Applicant is an innocent junior accountant who has been in judicial custody since [Date], totaling over 21 days of incarceration.

3. GROUNDS FOR BAIL:
a. The entire investigation is documentary in nature. All company ledgers, laptops, and hard drives have already been seized by the investigating agency; hence, there is zero possibility of evidence tampering.
b. The Applicant has deep societal roots, is the sole breadwinner for his elderly parents and minor daughter, and is not a flight risk.
c. The Applicant undertakes to cooperate fully with trial proceedings, surrender his passport, and not contact any witnesses.

PRAYER:
Wherefore, it is most respectfully prayed that this Hon'ble Court may be pleased to enlarge the Applicant on regular bail on such terms and conditions as deemed fit in the interest of justice.

ADVOCATE FOR THE APPLICANT`,
    sampleFeedback: {
      score: 95,
      grade: 'A+',
      strengths: [
        'Accurate criminal procedural formatting and statutory invoking.',
        'Strong substantive arguments on documentary nature and lack of custody necessity.',
        'Comprehensive bail undertakings provided in the grounds and prayer.',
      ],
      areasForImprovement: [
        'Could include a citation of landmark Supreme Court rulings on bail jurisprudence (e.g., "Bail is rule, jail is exception").',
      ],
    },
  },
  {
    id: 'case-trademark-404',
    title: 'Cease & Desist Letter for Trademark Infringement',
    category: 'Intellectual Property',
    categoryColor: '#0891b2',
    difficulty: 'Beginner',
    difficultyColor: '#16a34a',
    estimatedTime: '20 mins',
    documentType: 'Cease & Desist Letter',
    summary: 'Draft a trademark infringement Cease & Desist notice protecting "VeriDraft" against a confusingly similar competing product "VeraDraft Pro".',
    client: 'VeriDraft Legal Technologies Inc.',
    jurisdiction: 'Lanham Act / Trademark Law',
    background: `VeriDraft Legal Technologies holds registered trademarks for "VeriDraft" in Class 42 (legal software). A competing startup recently launched an identical legal document assistant titled "VeraDraft Pro" using similar color branding and typography, causing consumer confusion in the market.`,
    checklist: [
      { id: 'c1', label: 'Proof of prior use and registered trademark registration details', required: true },
      { id: 'c2', label: 'Demonstration of confusing similarity and market overlap', required: true },
      { id: 'c3', label: 'List of specific demands (cease use, transfer domain, account for profits)', required: true },
      { id: 'c4', label: 'Deadline for written compliance confirmation (7 business days)', required: true },
    ],
    starterTemplate: `CEASE AND DESIST NOTICE
CONFIDENTIAL - FOR SETTLEMENT PURPOSES ONLY

Date: [Date]

TO:
The Management,
VeraDraft Pro / [Infringing Entity],
[Address]

RE: DEMAND TO CEASE AND DESIST INFRINGEMENT OF REGISTERED TRADEMARK "VERIDRAFT"

Dear Sir/Madam,

We represent VeriDraft Legal Technologies Inc. ("VeriDraft"), the exclusive owner of the registered trademark "VERIDRAFT" (Registration No. [Reg-Number] in Class 42).

It has come to our client's attention that you are marketing a legal technology tool under the mark "VeraDraft Pro". 

1. TRADEMARK INFRINGEMENT & CONFUSION
Your use of the mark "VeraDraft Pro" is phonetically, visually, and conceptually identical or confusingly similar to our client's registered trademark, causing actual consumer confusion in the legal market.

2. DEMANDS
We hereby demand that within seven (7) business days of receipt of this letter, you:
(a) Immediately cease and desist from all marketing, advertising, and distribution under the mark "VeraDraft Pro";
(b) Decommission the associated website domain and social handles;
(c) Provide written confirmation and undertaking that you will not adopt any confusingly similar mark in the future.

If you fail to comply, our client will pursue all available legal remedies including injunctive relief and statutory damages.

Sincerely,
Counsel for VeriDraft Legal Technologies Inc.`,
    sampleFeedback: {
      score: 90,
      grade: 'A',
      strengths: [
        'Clear identification of trademark registration and classes.',
        'Concise and enforceable demand list with a 7-day timeline.',
      ],
      areasForImprovement: [
        'Add a demand for an accounting of gross revenues generated during the infringing period.',
      ],
    },
  },
]

export const MOCK_STUDENT_STATS = {
  name: 'Alex Vance',
  university: 'National Law University',
  studentId: 'LAW-2026-884',
  casesCompleted: 8,
  averageScore: 91,
  currentStreakDays: 5,
  draftingHours: 14.5,
  skills: [
    { name: 'Contract Drafting', level: 94 },
    { name: 'Pleadings & Notices', level: 88 },
    { name: 'Criminal Petitions', level: 92 },
    { name: 'Legal Precision & Citations', level: 85 },
  ],
  recentDrafts: [
    {
      id: 'draft-1',
      caseId: 'case-nda-101',
      title: 'Mutual Non-Disclosure Agreement for FinTech Merger',
      category: 'Contracts',
      lastEdited: 'Today, 2:15 PM',
      score: 92,
      status: 'Reviewed',
      grade: 'A',
    },
    {
      id: 'draft-2',
      caseId: 'case-notice-202',
      title: 'Legal Notice for Commercial Payment Default',
      category: 'Litigation & Pleadings',
      lastEdited: 'Yesterday',
      score: 88,
      status: 'Reviewed',
      grade: 'B+',
    },
    {
      id: 'draft-3',
      caseId: 'case-bail-303',
      title: 'Regular Bail Application in Commercial Fraud Allegation',
      category: 'Criminal Law',
      lastEdited: '3 days ago',
      score: 95,
      status: 'Reviewed',
      grade: 'A+',
    },
  ],
}
