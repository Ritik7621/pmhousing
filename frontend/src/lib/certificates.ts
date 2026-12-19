// Content for /services/<certificate> pages. Rules differ by state, so every page tells people to confirm on the official portal.
export const LINKS_CHECKED = "December 2026";

export type DocGroup = { title: string; hint?: string; items: { t: string; n?: string }[] };
export type Cert = {
  slug: string; title: string; short: string; icon: "baby" | "banknote" | "mappin" | "users";
  intro: string; issuedBy: string; usedFor: string[];
  groups: DocGroup[]; steps: string[]; timeAndFee: string; validity: string; tips: string[];
  statePicker: boolean; links: { label: string; url: string; note?: string }[];
};

export const NATIONAL_LINKS = [
  { label: "National Portal of India: government services", url: "https://services.india.gov.in", note: "Search any state service and open its official page." },
];

// Official state portals (all .gov.in or .nic.in). Portals change, so the page says "confirm on the site".
export const STATE_PORTALS: { state: string; portal: string; url: string }[] = [
  { state: "Bihar", portal: "Service Online Bihar (RTPS)", url: "https://serviceonline.bihar.gov.in" },
  { state: "Delhi", portal: "Delhi e-District", url: "https://edistrict.delhigovt.nic.in" },
  { state: "Gujarat", portal: "Digital Gujarat", url: "https://www.digitalgujarat.gov.in" },
  { state: "Haryana", portal: "Saral Haryana", url: "https://saralharyana.gov.in" },
  { state: "Jharkhand", portal: "JharSewa", url: "https://jharsewa.jharkhand.gov.in" },
  { state: "Madhya Pradesh", portal: "MP e-District", url: "https://mpedistrict.gov.in" },
  { state: "Maharashtra", portal: "Aaple Sarkar", url: "https://aaplesarkar.mahaonline.gov.in" },
  { state: "Rajasthan", portal: "e-Mitra", url: "https://emitra.rajasthan.gov.in" },
  { state: "Uttar Pradesh", portal: "e-District UP (e-Sathi)", url: "https://edistrict.up.gov.in" },
];

const portalSteps = [
  "Choose your state in the box on this page and open its official portal.",
  "Register or log in with your mobile number (some states, like Uttar Pradesh, also ask for Aadhaar e-KYC).",
  "Select the certificate, fill in the form and upload scanned copies of your documents.",
  "Pay the small online fee, then note down your application number.",
  "Track the status on the same portal. When it is approved, download the digitally signed certificate.",
  "No internet? Take the same documents to your nearest CSC / Jan Seva Kendra or the tehsil office.",
];

export const CERTS: Cert[] = [
  {
    slug: "birth-certificate", title: "Birth Certificate", short: "Register a birth and download the certificate", icon: "baby",
    intro: "A birth must be registered with the local registrar (usually through the hospital, municipality or gram panchayat). The certificate is the main proof of date and place of birth.",
    issuedBy: "Local registrar of births and deaths (municipal corporation, nagar palika or gram panchayat), through the Civil Registration System (CRS).",
    usedFor: ["School admission", "Aadhaar, passport and driving licence", "Voter ID", "Marriage registration", "Government jobs and benefits"],
    groups: [
      { title: "New birth (registered within 21 days)", hint: "Registration within 21 days is normally free.", items: [
        { t: "Birth report from the hospital", n: "Discharge slip or birth intimation given by the hospital or health centre" },
        { t: "Parents' ID proof", n: "Aadhaar card of father and mother" },
        { t: "Parents' address proof", n: "Electricity bill, ration card or voter ID" },
        { t: "Parents' marriage certificate", n: "Asked in some states only" },
        { t: "Mobile number and email", n: "Needed to sign up on the CRS portal" },
      ] },
      { title: "Late registration (after 21 days)", hint: "Rules, fees and approvals differ by state.", items: [
        { t: "All papers listed above" },
        { t: "Affidavit / self-declaration", n: "Stating the date and place of birth and the reason for the delay" },
        { t: "Any proof of birth you have", n: "Vaccination card, school record or hospital papers" },
        { t: "Magistrate / SDM order", n: "Needed in many states when the delay is more than one year" },
        { t: "Late fee", n: "Paid on the portal or at the registrar's office" },
      ] },
      { title: "Add or correct a name", items: [
        { t: "Existing birth certificate" },
        { t: "Proof of the correct name", n: "School record or Aadhaar" },
        { t: "Parents' ID proof" },
        { t: "Affidavit", n: "Requirement differs by state" },
      ] },
    ],
    steps: [
      "Hospital births are usually reported to the registrar by the hospital itself. Ask the hospital for the registration number.",
      "Open the CRS portal (link in the box on this page) and choose 'General Public Sign Up'.",
      "Fill the birth registration form and upload the documents.",
      "Submit, note your application number and track it on the portal.",
      "When approved, download the digitally signed certificate. It has a QR code you can use to verify it.",
      "Home birth or no internet? Apply at the gram panchayat or municipal office with the same documents.",
    ],
    timeAndFee: "Often issued in about 7 days. Registration inside 21 days is usually free; late registration and extra copies may cost a fee set by the state. Confirm on the portal.",
    validity: "A birth certificate does not expire.",
    tips: [
      "For children born on or after 1 October 2023, the amended Registration of Births and Deaths Act makes the birth certificate the single proof of date of birth for school admission, driving licence, Aadhaar, voter list and similar uses.",
      "Check the name, date of birth and parents' names the moment you receive it. Corrections are slower later.",
      "Old births (before the digital system) may be available on your state or municipal portal instead of CRS.",
    ],
    statePicker: false,
    links: [
      { label: "CRS portal: apply, track and sign up", url: "https://crsorgi.gov.in", note: "Official Civil Registration System of India" },
      { label: "Download or verify a certificate", url: "https://dc.crsorgi.gov.in" },
    ],
  },
  {
    slug: "income-certificate", title: "Income Certificate", short: "Proof of your family's yearly income", icon: "banknote",
    intro: "An income certificate states your family's total yearly income. It is issued by the revenue department of your state and is needed for many benefits that have an income limit.",
    issuedBy: "Tehsildar / SDM (revenue department), applied for through the state e-District portal.",
    usedFor: ["Scholarships and fee waivers", "Income limits in housing schemes such as PMAY", "Free or subsidised treatment under health schemes", "Education loans", "Reserved-category and EWS applications (separate certificates, see tips)"],
    groups: [
      { title: "Identity and address", items: [
        { t: "Aadhaar card", n: "Some states need Aadhaar e-KYC on the portal" },
        { t: "Passport-size photograph" },
        { t: "Address proof", n: "Electricity bill, ration card or voter ID" },
        { t: "Ration card copy", n: "Asked in some states, for example Uttar Pradesh" },
        { t: "Mobile number linked to Aadhaar" },
      ] },
      { title: "Proof of income (give what applies to you)", items: [
        { t: "Salary slips / Form 16 / employer certificate", n: "If you or your family are salaried" },
        { t: "Latest income tax return (ITR)", n: "If you file one" },
        { t: "Land records, khatauni or khasra with crop details", n: "For farmers" },
        { t: "Self-declaration of business income", n: "For shop owners and self-employed, sometimes with bank statements" },
        { t: "Pension slip", n: "For pensioners" },
        { t: "Self-declaration / affidavit of family income", n: "Needed in almost every state" },
      ] },
      { title: "Other papers sometimes asked", items: [
        { t: "Age proof", n: "School leaving certificate or birth certificate" },
        { t: "Previous income certificate", n: "When you renew" },
      ] },
    ],
    steps: portalSteps,
    timeAndFee: "Usually 7 to 21 days (Uttar Pradesh lists 20 days). A small service and portal fee applies. Confirm on your state portal.",
    validity: "Usually valid for one financial year (some states 6 months to 1 year). Apply again when it expires.",
    tips: [
      "Income certificate, EWS certificate and OBC non-creamy layer certificate are different papers with different rules. Choose the exact certificate your form asks for.",
      "Declare the income of the whole family as your state defines it. A wrong declaration can cancel the certificate and the benefit.",
      "Keep one scanned set of documents ready. Most portals accept PDF or JPG up to a small size limit.",
    ],
    statePicker: true, links: [],
  },
  {
    slug: "residence-certificate", title: "Residence (Domicile) Certificate", short: "Proof that you live in a state or district", icon: "mappin",
    intro: "A residence or domicile certificate proves that you are a resident of a state or district. Some states call it 'residence', others 'domicile' or 'mool niwas / adhivas praman patra'.",
    issuedBy: "Tehsildar / SDM / circle officer (revenue department), through the state e-District portal.",
    usedFor: ["State-quota college admissions", "Scholarships", "State government jobs", "Ration card and local welfare schemes", "Proof of address for other certificates"],
    groups: [
      { title: "Identity", items: [
        { t: "Aadhaar card" },
        { t: "Passport-size photograph" },
        { t: "Mobile number" },
      ] },
      { title: "Proof that you live there (any one or two)", items: [
        { t: "Electricity or water bill" },
        { t: "Ration card or voter ID" },
        { t: "Property tax receipt, ownership papers or rent agreement" },
        { t: "Certificate from ward councillor / gram pradhan / sarpanch", n: "Asked in Uttar Pradesh and some other states" },
      ] },
      { title: "Proof of how long you have lived there", hint: "Many states ask for a minimum number of years. Check your state's rule.", items: [
        { t: "School records", n: "Transfer certificate or marksheets showing the school's location" },
        { t: "Birth certificate showing the birth place" },
        { t: "Parents' or family's domicile / residence papers" },
      ] },
      { title: "Declaration and special cases", items: [
        { t: "Self-declaration / affidavit of residence" },
        { t: "Husband's domicile and marriage certificate", n: "For married women in some states" },
      ] },
    ],
    steps: portalSteps,
    timeAndFee: "Usually 7 to 20 days (Madhya Pradesh lists 7 working days, Uttar Pradesh 20 days). Small fee. Confirm on your state portal.",
    validity: "Lifetime in some states (for example Uttar Pradesh and Madhya Pradesh), limited in others. Check the validity printed on your certificate.",
    tips: [
      "Apply in the state or district where you actually live. The issuing officer may verify your address.",
      "Use the same name spelling as your Aadhaar and school records.",
      "Residence certificate (local) and domicile certificate (state) can be different papers. Choose the one your form asks for.",
    ],
    statePicker: true, links: [],
  },
  {
    slug: "caste-certificate", title: "Caste Certificate", short: "SC / ST / OBC certificate", icon: "users",
    intro: "A caste certificate confirms that you belong to a Scheduled Caste (SC), Scheduled Tribe (ST) or Other Backward Class (OBC) listed by the government. It is needed to use reservation and caste-based benefits.",
    issuedBy: "SDM / Tehsildar / circle officer (revenue department), through the state e-District portal.",
    usedFor: ["Reservation in education and jobs", "Scholarships", "Caste-based government schemes and loans", "Contesting reserved seats in local elections"],
    groups: [
      { title: "Identity and photo", items: [
        { t: "Aadhaar card", n: "Some states need Aadhaar e-KYC on the portal" },
        { t: "Passport-size photograph" },
        { t: "Mobile number" },
      ] },
      { title: "Address", items: [
        { t: "Address proof", n: "Electricity bill, ration card or voter ID" },
        { t: "Proof that your family lived in the state in the cut-off year", n: "Asked for SC / ST in many states (the year in the Presidential Order, commonly 1950)" },
      ] },
      { title: "Proof of caste (any that you have)", items: [
        { t: "Caste certificate of your father, grandfather or paternal relatives" },
        { t: "School leaving certificate that shows the caste" },
        { t: "Old land or revenue records that show the caste" },
        { t: "Ration card copy", n: "Asked in some states" },
      ] },
      { title: "Declarations", items: [
        { t: "Self-declaration / affidavit of caste" },
        { t: "Certificate from ward member / village head", n: "Asked in Uttar Pradesh and some other states" },
      ] },
      { title: "Only for OBC applicants", hint: "A caste certificate does not show 'creamy layer' status.", items: [
        { t: "Non-creamy layer (NCL) certificate", n: "A separate certificate based on family income and assets. Apply for it separately when a form asks for it." },
        { t: "Income proof for the NCL application", n: "Salary slip, income certificate or land records" },
      ] },
    ],
    steps: portalSteps,
    timeAndFee: "Usually 7 to 21 days (Uttar Pradesh lists 20 days). A small service and portal fee applies. Confirm on your state portal.",
    validity: "SC / ST certificates are generally valid for life. OBC and NCL certificates often have a time limit. Check your certificate.",
    tips: [
      "Your caste must be on the list of your own state. A caste can be OBC in one state and not listed in another. For central government jobs and colleges the central list is used.",
      "Families that moved from another state may need a separate 'migrant' caste certificate. Some states (for example Jharkhand) issue these. Ask the tehsil office.",
      "Apply for the caste certificate first if you also need an OBC non-creamy layer certificate. Many offices ask for the caste certificate as proof.",
    ],
    statePicker: true, links: [],
  },
];

export const getCert = (slug: string) => CERTS.find((c) => c.slug === slug);

// Papers for selling a property (shown on /property/sell)
export const SELLER_DOCS: DocGroup[] = [
  { title: "1. Ownership papers", hint: "Buyers and their lawyers check these first.", items: [
    { t: "Registered sale deed / title deed", n: "The original, plus earlier deeds that show how the property reached you (chain of title)" },
    { t: "Allotment or possession letter", n: "For builder flats and development-authority plots" },
    { t: "Mutation / khata / khatauni / jamabandi records", n: "Name depends on your state; shows your name in the government record" },
    { t: "Gift deed, partition deed or will with probate", n: "If you got the property by gift, family partition or will" },
    { t: "Legal heir or succession certificate, and death certificate", n: "If you inherited the property" },
  ] },
  { title: "2. Dues and clearances", items: [
    { t: "Encumbrance certificate", n: "From the Sub-Registrar office. Shows there is no mortgage or registered dues on the property" },
    { t: "Latest property tax receipts" },
    { t: "Electricity, water and gas bills with no dues" },
    { t: "Society NOC and maintenance no-dues letter", n: "For flats in a society or gated community" },
  ] },
  { title: "3. Approvals (flats, houses and builder projects)", items: [
    { t: "Approved building plan" },
    { t: "Completion certificate and occupancy certificate" },
    { t: "RERA registration number", n: "For projects and builder or agent sales" },
    { t: "NOC from the housing board / development authority", n: "Where the property needs one" },
  ] },
  { title: "4. If there is a home loan on the property", items: [
    { t: "Loan statement and foreclosure letter from the bank" },
    { t: "Loan closure letter and bank NOC", n: "Plus the bank's release of your original papers" },
  ] },
  { title: "5. Seller identity and authority", items: [
    { t: "PAN card and Aadhaar card of every owner" },
    { t: "Address proof and passport-size photographs" },
    { t: "Consent and ID of all co-owners", n: "Everyone named on the title must agree to the sale" },
    { t: "Registered power of attorney", n: "Only if someone else is signing for you" },
    { t: "Passport, OCI / PIO card and overseas address proof", n: "For NRI / OCI sellers, who also have extra tax rules" },
  ] },
  { title: "6. At the time of sale", items: [
    { t: "Agreement to sell", n: "Records price, advance paid and the date for registration" },
    { t: "Stamp duty and registration charges", n: "Set by each state. The buyer usually pays, but it can be agreed otherwise" },
    { t: "Two witnesses with ID proof", n: "Needed at the Sub-Registrar office on the day" },
    { t: "Sale deed registered at the Sub-Registrar office", n: "Buyer, seller and witnesses go in person (or through a registered power of attorney)" },
  ] },
];
