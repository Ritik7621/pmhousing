// Run with: npm run seed   (from project root or /database; safe to run again, it updates, it does not duplicate)
// - Schemes below were checked against official government sources on VERIFIED_ON.
// - Guides, updates and properties marked "demo" are sample content only.
import path from "path";
import dotenv from "dotenv";
dotenv.config({ path: path.resolve(__dirname, "../.env") });
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { connectDB } from "./connection";
import { State, SchemeCategory, Scheme, EligibilityRule, User, Article, Update, Property } from "./models";

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const VERIFIED_ON = new Date("2026-11-28");

const STATES = ["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal"];
const UTS = ["Andaman and Nicobar Islands","Chandigarh","Dadra and Nagar Haveli and Daman and Diu","Delhi","Jammu and Kashmir","Ladakh","Lakshadweep","Puducherry"];
const CATEGORIES = [["Housing Schemes","housing"],["Farmers Schemes","farmers"],["Women & Family Schemes","women-family"],["Education & Scholarships","education"],["Healthcare","healthcare"],["Employment & Skills","employment"],["Financial Assistance","financial-assistance"],["Social Welfare","social-welfare"]];

type R = [string, string, any, string, boolean?];
type S = { name: string; cat: string; level: "central" | "state"; state?: string; short: string; purpose: string; benefits: string[]; eligibility: string; income: string; restrictions: string; docs: string[]; steps: string[]; status: "open" | "closed" | "ongoing" | "unknown"; dates: string; faqs: [string, string][]; url: string; rules: R[]; note: string };

// NOTE: only facts confirmed on official sources are written here. Anything not confirmed is left out.
const SCHEMES: S[] = [
  { name: "Pradhan Mantri Awas Yojana - Gramin (PMAY-G)", cat: "housing", level: "central", url: "https://pmayg.nic.in/",
    short: "Financial help for eligible rural households without a pucca house to build one with basic amenities.",
    purpose: "To help rural households that live in kutcha or dilapidated houses, or have no house, to build a safe pucca house.",
    benefits: ["Assistance of Rs 1.20 lakh per house in plain areas and Rs 1.30 lakh in hilly states, difficult areas and Integrated Action Plan districts", "Up to Rs 12,000 for a toilet through convergence with Swachh Bharat Mission (Gramin)", "Paid work for 95 days under MGNREGA for house construction", "Minimum house size is 25 sq. m, including a dedicated cooking area"],
    eligibility: "Households are selected using housing-deprivation parameters from the Socio-Economic and Caste Census (SECC) 2011 data. The list is validated by the Gram Sabha.",
    income: "Selection is based on housing-deprivation parameters, not on a single income figure. See the official criteria.",
    restrictions: "For rural areas only. Urban households should see PMAY-Urban 2.0.",
    docs: ["Aadhaar number (used for registration and payments)", "Any other documents the Gram Panchayat or the official portal asks for"],
    steps: ["Check whether your household is on the beneficiary list prepared from SECC 2011 and verified by the Gram Sabha.", "Register through the official portal (pmayg.nic.in) or the UMANG app, as the official page directs.", "If you think your household is missing, contact your Gram Panchayat or Block office."],
    status: "unknown", dates: "Check the official portal for the current status of enrolment.",
    faqs: [["Who selects the beneficiaries?", "Households are selected from SECC 2011 housing-deprivation data and the list is validated by the Gram Sabha."], ["Is there help for a toilet?", "Yes. Through convergence with Swachh Bharat Mission (Gramin), up to Rs 12,000 is available."]],
    rules: [], note: "pmayg.nic.in; PIB; MyScheme (myscheme.gov.in/schemes/pmay-g); Lok Sabha reply" },

  { name: "Pradhan Mantri Awas Yojana - Urban 2.0 (PMAY-U 2.0)", cat: "housing", level: "central", url: "https://pmay-urban.gov.in/",
    short: "Help for urban EWS, LIG and MIG families to build, buy or rent an affordable house, including a home-loan interest subsidy.",
    purpose: "To provide a pucca house to eligible urban families who do not own one, through four verticals.",
    benefits: ["Central assistance of up to Rs 2.50 lakh per house under the Beneficiary-Led Construction and Affordable Housing in Partnership verticals", "Interest subsidy of 4% on home loans up to Rs 25 lakh, with central subsidy of up to Rs 1.80 lakh paid in five yearly instalments", "Affordable Rental Housing for urban migrants and workers"],
    eligibility: "Families in the EWS, LIG or MIG category who live in urban areas and have no pucca house anywhere in India.",
    income: "Annual household income: EWS up to Rs 3 lakh, LIG Rs 3 to 6 lakh, MIG Rs 6 to 9 lakh.",
    restrictions: "Families that have already taken a housing benefit from the Central, State or local government in the last 20 years are not eligible.",
    docs: ["Identity proof", "Address or residence proof", "Income proof", "Any extra documents your Urban Local Body asks for"],
    steps: ["Open the unified web portal of PMAY-U 2.0 (pmay-urban.gov.in).", "Apply online, or apply through a Common Service Centre (CSC) or your Urban Local Body.", "Choose the vertical that suits you and follow the instructions on the portal."],
    status: "ongoing", dates: "The scheme runs for five years from 1 September 2024.",
    faqs: [["Which income groups can apply?", "EWS (up to Rs 3 lakh), LIG (Rs 3 to 6 lakh) and MIG (Rs 6 to 9 lakh) annual household income."], ["Can I apply if I got housing help earlier?", "Not if you took a housing benefit from the Central, State or local government in the last 20 years."]],
    rules: [["ownsHouse", "eq", false, "Family does not own a pucca house anywhere in India"], ["annualIncome", "lte", 900000, "Annual household income up to Rs 9,00,000 (EWS/LIG/MIG limit)"]],
    note: "PMAY-U 2.0 operational guidelines, FAQ and PIB (pmaymis.gov.in, pmay-urban.gov.in)" },

  { name: "Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)", cat: "farmers", level: "central", url: "https://pmkisan.gov.in/",
    short: "Income support of Rs 6,000 a year to eligible landholding farmer families, paid in three instalments.",
    purpose: "To supplement the financial needs of farmer families for farm inputs.",
    benefits: ["Rs 6,000 per year per eligible farmer family", "Paid in three equal instalments of Rs 2,000, about every four months", "Money goes directly to the Aadhaar-seeded bank account through Direct Benefit Transfer (DBT)"],
    eligibility: "Landholding farmer families with cultivable land. Some categories are excluded under the scheme's exclusion criteria.",
    income: "Read the exclusion criteria in the official FAQ before applying.",
    restrictions: "Land details must be seeded on the PM-KISAN portal. Families in the excluded categories are not eligible.",
    docs: ["Aadhaar-seeded bank account", "Land details or land records", "Completion of e-KYC"],
    steps: ["Register as a new farmer on pmkisan.gov.in, or visit your nearest Common Service Centre (CSC).", "Complete e-KYC as the portal asks.", "Use the portal to check your registration and payment status."],
    status: "ongoing", dates: "Instalments are released through the year. Check the portal for the latest one.",
    faqs: [["How much do I get and how often?", "Rs 6,000 per year, paid as three instalments of Rs 2,000 each."], ["Who is not eligible?", "The scheme has a list of excluded categories. See the exclusion criteria in the official FAQ."]],
    rules: [["occupation", "eq", "farmer", "Applicant is a farmer (the scheme is for landholding farmer families)", false]],
    note: "PIB, pmkisan.gov.in FAQ, services.india.gov.in" },

  { name: "Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (AB PM-JAY)", cat: "healthcare", level: "central", url: "https://pmjay.gov.in/",
    short: "Cashless hospital cover of up to Rs 5 lakh per family per year for entitled families, and for all senior citizens aged 70 and above.",
    purpose: "To protect poor and vulnerable families from the cost of hospital treatment.",
    benefits: ["Cashless, paperless cover of up to Rs 5 lakh per family per year for listed secondary and tertiary hospital care", "Treatment at empanelled public and private hospitals", "Senior citizens aged 70 and above get cover up to Rs 5 lakh per year, whatever their income (Ayushman Vay Vandana)", "Senior citizens aged 70+ in families already covered get an additional top-up cover for themselves"],
    eligibility: "Poor and vulnerable families entitled under the scheme, and all senior citizens aged 70 years and above.",
    income: "Senior citizens aged 70 and above are covered irrespective of income. For other families, entitlement is decided under the scheme rules.",
    restrictions: "Those covered under CGHS, ECHS or CAPF schemes may need to choose between that scheme and AB PM-JAY. Check the official page.",
    docs: ["Identity proof (such as Aadhaar)", "Aadhaar-linked mobile number"],
    steps: ["Check your eligibility on the official portal (pmjay.gov.in) or the Ayushman app, or call the helpline 14555.", "If you are eligible, get your Ayushman card as the portal or your state health agency explains.", "Use the card for cashless treatment at an empanelled hospital."],
    status: "ongoing", dates: "Ongoing. No fixed application window.",
    faqs: [["How much is the cover?", "Up to Rs 5 lakh per family per year for listed hospital treatment."], ["Do senior citizens need to be poor to get cover?", "No. Citizens aged 70 and above are covered irrespective of income."]],
    rules: [], note: "pmjay.gov.in, NHA, PIB, pmindia.gov.in, mohfw.gov.in" },

  { name: "Sukanya Samriddhi Yojana (SSY)", cat: "women-family", level: "central", url: "https://www.indiapost.gov.in/",
    short: "A government savings account for a girl child, opened by a parent or guardian at a post office or authorised bank.",
    purpose: "To help families save for a girl child's future.",
    benefits: ["Interest rate set by the Government and reviewed every quarter", "Deposit between Rs 250 and Rs 1.5 lakh in each financial year", "Deposits for 15 years from opening; the account runs for 21 years", "Account can be transferred between post offices and banks anywhere in India"],
    eligibility: "The account is opened by a parent or legal guardian for a girl child who is below 10 years of age and a resident of India.",
    income: "No income limit is mentioned in the sources we checked.",
    restrictions: "Only for a girl child below 10 years at the time of opening. Check India Post for the current interest rate.",
    docs: ["Birth certificate of the girl child", "Identity proof of the parent or guardian", "Address proof", "Photograph", "Account-opening form"],
    steps: ["Visit a post office or an authorised bank that offers the scheme.", "Fill in the account-opening form and attach the documents.", "Make the first deposit of at least Rs 250."],
    status: "ongoing", dates: "Ongoing. The account can be opened any time before the girl turns 10.",
    faqs: [["What is the minimum deposit?", "Rs 250 in a financial year. The maximum is Rs 1.5 lakh."], ["How long can I deposit?", "For 15 years from the date of opening. The account runs for 21 years."]],
    rules: [], note: "wb.gov.in scheme page, India Post and other published scheme rules" },

  { name: "Mukhyamantri Kanya Sumangala Yojana (Uttar Pradesh)", cat: "women-family", level: "state", state: "uttar-pradesh", url: "https://mksy.up.gov.in/",
    short: "Uttar Pradesh scheme that gives financial help to an eligible girl child in stages, from birth to higher education.",
    purpose: "To support the birth, health and education of girl children in Uttar Pradesh.",
    benefits: ["Total assistance of Rs 25,000 for an eligible girl child, paid in six stages (as announced by the UP Government)", "For example, Rs 1,000 after full vaccination up to one year, and Rs 2,000 on admission to the first class (as shown on MyScheme)"],
    eligibility: "Girl children in families living in Uttar Pradesh. Only residents of Uttar Pradesh can apply.",
    income: "Family annual income up to Rs 3 lakh (as published; please confirm on the official portal).",
    restrictions: "Uttar Pradesh residents only. Limited to two girl children per family, with special provisions for twins and adoption. Confirm current figures on mksy.up.gov.in.",
    docs: ["Birth certificate of the girl child", "Income certificate", "Proof of Uttar Pradesh residence"],
    steps: ["Open the official portal (mksy.up.gov.in) and use the Citizen Services option to register or log in.", "Fill in the details of the girl child, parents or guardians, and family income.", "Offline applications can be made at the District Women Welfare / Social Welfare office."],
    status: "ongoing", dates: "Ongoing. Check the portal for the current process.",
    faqs: [["Can someone from another state apply?", "No. Only residents of Uttar Pradesh can apply."]],
    rules: [["annualIncome", "lte", 300000, "Annual family income up to Rs 3,00,000 (as published; confirm on mksy.up.gov.in)"]],
    note: "mksy.up.gov.in, MyScheme (myscheme.gov.in/schemes/ksy), UP Government announcements" },

  { name: "PM Vishwakarma Scheme", cat: "employment", level: "central", url: "https://pmvishwakarma.gov.in/",
    short: "Recognition, skill training, a toolkit grant and low-interest loans for artisans and craftspeople in notified trades.",
    purpose: "To support traditional artisans and craftspeople with skills, tools, credit and market support.",
    benefits: ["PM Vishwakarma certificate and ID card", "Basic training of 5 to 7 days and advanced training of 15 days or more, with a stipend of Rs 500 per day", "Toolkit incentive of up to Rs 15,000 in e-vouchers", "Collateral-free loans: Rs 1 lakh first, then Rs 2 lakh, at a concessional 5% interest rate", "Marketing support"],
    eligibility: "Artisans and craftspeople who work with their hands and tools in one of the trades covered by the scheme, such as carpenter, boat maker, blacksmith, goldsmith, potter, sculptor, cobbler, mason, basket maker and tailor.",
    income: "Not stated in the sources we checked.",
    restrictions: "Only for the trades notified under the scheme. The second loan needs a standard first loan account and digital transactions or advanced training.",
    docs: ["Documents asked for during registration on the PM Vishwakarma portal"],
    steps: ["Register on the official portal (pmvishwakarma.gov.in) or through a Common Service Centre.", "Complete skill verification and basic training.", "Receive the toolkit incentive and apply for the first loan tranche."],
    status: "ongoing", dates: "The scheme runs for five years, up to 2027-28.",
    faqs: [["Is there a helpline?", "Yes. PIB lists the toll-free number 1800-267-7777."]],
    rules: [], note: "pmvishwakarma.gov.in, MyScheme, India.gov.in, PIB" },

  { name: "National Scholarship Portal (NSP)", cat: "education", level: "central", url: "https://scholarships.gov.in/",
    short: "One online portal to find and apply for many central and state scholarships, from school to PhD.",
    purpose: "To bring many scholarship schemes onto one portal so students can apply easily.",
    benefits: ["One place to apply for many schemes, including pre-matric and post-matric scholarships", "Schemes for SC, ST, OBC/EBC/DNT, minority and disabled students, among others", "One-Time Registration (OTR) so you do not repeat your basic details"],
    eligibility: "Each scholarship has its own rules on class, category and family income. For example, the PM YASASVI scholarships for OBC, EBC and DNT students have an annual family income ceiling of Rs 2.5 lakh.",
    income: "Differs by scholarship. Read the rules of the scheme you choose.",
    restrictions: "Application windows and eligibility differ for every scholarship and every year.",
    docs: ["Identity details as the portal asks", "Details of your school or college and previous marks", "Income and category certificates where the scheme needs them"],
    steps: ["Open scholarships.gov.in and complete the One-Time Registration (OTR).", "Look at the 'All Scholarships' list and pick the scheme that matches you.", "Fill in the application and submit it before the scheme's last date."],
    status: "ongoing", dates: "Every scholarship has its own opening and closing dates each year. Check the portal.",
    faqs: [["Is there one common deadline?", "No. Each scholarship has its own dates. Check the 'All Scholarships' page."]],
    rules: [], note: "scholarships.gov.in, PIB (PM YASASVI), India.gov.in" },
];

async function main() {
  await connectDB();
  console.log("Connected. Seeding...");
  for (const n of STATES) await State.updateOne({ slug: slugify(n) }, { $set: { name: n, slug: slugify(n), type: "state" } }, { upsert: true });
  for (const n of UTS) await State.updateOne({ slug: slugify(n) }, { $set: { name: n, slug: slugify(n), type: "ut" } }, { upsert: true });
  for (const [name, slug] of CATEGORIES) await SchemeCategory.updateOne({ slug }, { $set: { name, slug } }, { upsert: true });
  const cats = Object.fromEntries((await SchemeCategory.find().lean<any[]>()).map((c) => [c.slug, c._id]));
  const states = Object.fromEntries((await State.find().lean<any[]>()).map((s) => [s.slug, s._id]));

  // Remove the old placeholder schemes from earlier versions
  const old = await Scheme.find({ slug: /^sample-/ }).lean<any[]>();
  for (const o of old) { await EligibilityRule.deleteMany({ scheme: o._id }); await Scheme.deleteOne({ _id: o._id }); }
  if (old.length) console.log(`Removed ${old.length} old demo schemes.`);

  for (const d of SCHEMES) {
    const slug = slugify(d.name.replace(/\(.*?\)/g, ""));
    const doc = await Scheme.findOneAndUpdate({ slug }, { $set: {
      name: d.name, slug, shortDescription: d.short, category: cats[d.cat], level: d.level, states: d.state ? [states[d.state]] : [],
      purpose: d.purpose, benefits: d.benefits, eligibilityOverview: d.eligibility, incomeRequirements: d.income, restrictions: d.restrictions,
      requiredDocuments: d.docs, howToApply: d.steps, applicationStatus: d.status, applicationDates: d.dates,
      faqs: d.faqs.map(([question, answer]) => ({ question, answer })), officialSourceUrl: d.url,
      dataStatus: "verified", lastVerifiedAt: VERIFIED_ON, published: true,
    } }, { upsert: true, new: true });
    await EligibilityRule.deleteMany({ scheme: doc._id });
    for (const [field, operator, value, label, required] of d.rules)
      await EligibilityRule.create({ scheme: doc._id, field, operator, value, label, required: required !== false, sourceNote: d.note });
  }
  console.log(`${SCHEMES.length} verified schemes ready.`);

  const D = new Date("2026-12-01");
  type G = { slug: string; title: string; category: string; kind: "guide" | "article"; status: "verified" | "editorial"; excerpt: string; intro: string; who: string; docs: string[]; steps: string[]; body?: string; tips: string[]; url: string; faqs: [string, string][]; tags: string[] };
  const GUIDES: G[] = [
    { slug: "aadhaar-update-guide", title: "Aadhaar Update Guide", category: "citizen-services", kind: "guide", status: "verified", tags: ["aadhaar", "uidai"],
      excerpt: "How to update your name, address, date of birth, mobile number and documents in Aadhaar, online and at an Aadhaar centre.",
      intro: "Aadhaar details such as name, address, date of birth, gender, mobile number and email can be updated. Some updates can be done online on the myAadhaar portal. Others need a visit to an Aadhaar centre.",
      who: "Any Aadhaar number holder who needs to correct or refresh details. UIDAI also encourages people whose Aadhaar was made many years ago and never updated to refresh their proof of identity and proof of address documents.",
      docs: ["Your Aadhaar number", "A mobile number linked to your Aadhaar (for the OTP)", "Proof of Identity (PoI) and Proof of Address (PoA) from UIDAI's list of supporting documents", "For a date-of-birth correction: a supporting document from UIDAI's list, such as a birth certificate or passport"],
      steps: ["Open the myAadhaar portal (myaadhaar.uidai.gov.in) and log in with your Aadhaar number.", "Enter the OTP sent to your registered mobile number.", "Choose 'Document Update' (or the address update option) and check the details shown on screen.", "Pick your proof of identity and proof of address from the list and upload clear copies.", "Submit the request and keep the reference number to check the status later.", "For updates the online portal does not offer, such as biometrics, visit your nearest Aadhaar Enrolment or Update Centre."],
      body: "Fees and time. Charges apply for updates at an Aadhaar centre. UIDAI has made online document update free for a limited period, so check the current fee on the UIDAI website before you pay. UIDAI says an update can take 30 to 90 days, depending on its type.\n\nNo valid address proof? UIDAI can send an Address Validation Letter that you can use to update your address.\n\nIf your request is rejected, you can complain on the UIDAI grievance portal or call the toll-free helpline 1947.",
      tips: ["Never share your OTP with anyone.", "Use only the official UIDAI websites (uidai.gov.in and myaadhaar.uidai.gov.in).", "Do not pay agents extra money for services that have an official fee."],
      url: "https://uidai.gov.in/en/my-aadhaar/update-aadhaar",
      faqs: [["What can I update online?", "UIDAI's online portal offers address update and document update. For other updates, visit an Aadhaar centre."], ["Is there a helpline?", "Yes. The UIDAI toll-free helpline is 1947."]] },
    { slug: "pan-card-guide", title: "PAN Card Application Guide", category: "citizen-services", kind: "guide", status: "verified", tags: ["pan", "income tax"],
      excerpt: "How to apply for a new PAN card or an Instant e-PAN, and which official websites to use.",
      intro: "PAN (Permanent Account Number) is a ten-character alphanumeric number issued by the Income Tax Department, as a PAN card or as an e-PAN.",
      who: "Indian citizens apply using Form 49A, and foreign citizens use Form 49AA. The Instant e-PAN facility on the Income Tax e-Filing portal needs a valid Aadhaar number and a mobile number linked to it.",
      docs: ["For Instant e-PAN: a valid Aadhaar number, a mobile number linked to Aadhaar for the OTP, and access to DigiLocker", "For a regular application (Form 49A): proof of identity, proof of address and proof of date of birth"],
      steps: ["Open the Income Tax e-Filing portal (incometax.gov.in) and choose 'Instant e-PAN' under Quick Links.", "Click 'Get New e-PAN', enter your Aadhaar number and confirm with the OTP sent to your Aadhaar-linked mobile.", "Follow the steps on screen. You can download your e-PAN once it is issued.", "Or apply on the portal of Protean (formerly NSDL eGov) or UTIITSL, or visit one of their PAN centres, using Form 49A."],
      body: "Fees. A fee applies when you apply through Protean or UTIITSL. The Income Tax Department's 'Apply for PAN' page lists the current charges.",
      tips: ["Apply only through the Income Tax e-Filing portal, Protean or UTIITSL.", "The Income Tax Department warns taxpayers not to reply to emails that ask for credit card, bank or other financial details.", "Never share your OTP with anyone."],
      url: "https://www.incometaxindia.gov.in/en/tax-services/apply-for-pan",
      faqs: [["Who issues PAN?", "The Income Tax Department issues PAN. Protean and UTIITSL are the service providers that accept applications."]] },
    { slug: "voter-id-guide", title: "Voter ID Guide", category: "citizen-services", kind: "guide", status: "verified", tags: ["voter", "epic", "election"],
      excerpt: "How to register as a new voter with Form 6, correct your details and download your digital voter ID.",
      intro: "A Voter ID (EPIC) is issued to people whose names are in the electoral roll. You get on the roll by applying with Form 6.",
      who: "Indian citizens who are 18 years old on a qualifying date: 1 January, 1 April, 1 July or 1 October. Overseas (NRI) voters use Form 6A.",
      docs: ["Proof of age, such as a birth certificate or school leaving certificate (needed if you are between 18 and 21)", "Proof of address", "A passport-size photograph"],
      steps: ["Go to voters.eci.gov.in or open the Voter Helpline app and log in with your mobile number.", "Choose new voter registration and fill in Form 6.", "Upload your documents and submit. Note the reference ID to track your application.", "You can also apply offline at the Electoral Registration Officer's office or through your Booth Level Officer (BLO)."],
      body: "Other forms. Form 8 is used for corrections and for shifting your address, Form 7 for deletion, and Form 6B to link Aadhaar with your voter ID.\n\nAfter approval you can download your digital voter card (e-EPIC) from voters.eci.gov.in. You can check your name in the electoral roll at electoralsearch.eci.gov.in. The Election Commission helpline is 1950.",
      tips: ["Apply only on the official Voters' Service Portal or the Voter Helpline app.", "A person should not be enrolled in more than one electoral roll.", "Never share your OTP with anyone."],
      url: "https://voters.eci.gov.in/",
      faqs: [["Can I apply before I turn 18?", "You can apply once you are 18 on one of the qualifying dates (1 January, 1 April, 1 July or 1 October)."], ["Which helpline can I call?", "The Election Commission helpline is 1950."]] },
    { slug: "ration-card-guide", title: "Ration Card Guide", category: "citizen-services", kind: "guide", status: "verified", tags: ["ration", "nfsa", "food"],
      excerpt: "How ration cards work, who issues them and how to apply through your state's food department.",
      intro: "Ration cards are issued by state and Union Territory governments to eligible households. They let a household buy subsidised food grain under the National Food Security Act, 2013.",
      who: "Eligible households identified by your State or UT under the Act (Antyodaya Anna Yojana or Priority Household cards). Eligibility rules and the process differ by state. By law, the eldest woman aged 18 or above in an eligible household is treated as the head of the household for the ration card.",
      docs: ["The documents differ by state. Check your state food department's portal for the exact list."],
      steps: ["Find your state's Food, Civil Supplies and Consumer Affairs department website. The NFSA portal (nfsa.gov.in) lists the state portals.", "Choose the 'new ration card' or similar option on your state portal and fill in the form.", "Upload your documents and submit, or apply offline at the department's office or a Common Service Centre, as your state allows.", "Keep the acknowledgement number to track your application on the state portal."],
      body: "One Nation One Ration Card. Under this Aadhaar-based portability arrangement, beneficiaries can buy their entitled grain from ration shops anywhere in India.",
      tips: ["Apply only on your state government's official website or office.", "Do not pay agents extra money for a ration card.", "Never share your OTP with anyone."],
      url: "https://nfsa.gov.in/portal/apply",
      faqs: [["Is there one national website to apply?", "No. Each state or Union Territory issues its own ration cards, so you apply on your state's portal or at the local office."]] },
    { slug: "housing-documents-checklist", title: "Housing Documents Checklist", category: "housing", kind: "article", status: "editorial", tags: ["property", "documents"],
      excerpt: "A general checklist of papers to ask for and check before you buy a house or flat.",
      intro: "Before you pay for a property, ask for the papers below and check them carefully. This is a general list. The exact papers depend on the property and the state.",
      who: "Anyone planning to buy a house, flat or plot.",
      docs: ["Sale deed or title documents, and the earlier chain of ownership", "Encumbrance certificate, to see if there are any loans or claims on the property", "Approved building plan", "Latest property tax receipts and utility bills", "For a ready or resale flat: society no-objection certificate and possession or occupancy papers", "For a new project: the RERA registration number of the project"],
      steps: ["Ask the seller or builder for the documents above and keep copies.", "For a new project, check that it is registered with your state's RERA authority on the state RERA website.", "Ask a qualified lawyer to check the title and the other papers before you pay.", "Pay by traceable banking methods and get a receipt for every payment."],
      body: "PMHousing lists properties posted by owners, agents and builders. We do not check or guarantee any listing, so please verify everything yourself.",
      tips: ["Never pay a booking amount before you have seen the papers.", "Be careful of prices that look too good to be true.", "Confirm the seller's identity and ownership."],
      url: "https://www.india.gov.in/",
      faqs: [["What is RERA?", "RERA is the real estate regulator law. New projects have to register with the state RERA authority, and the registration details are public on the state RERA website."]] },
    { slug: "home-loan-basics", title: "Home Loan Basics for First-Time Buyers", category: "financial-guides", kind: "article", status: "editorial", tags: ["home loan", "emi"],
      excerpt: "What an EMI is, what lenders check, and simple things to compare before you take a home loan.",
      intro: "A home loan is repaid in equal monthly instalments called EMIs. Each EMI has two parts: the interest on the amount you still owe, and a part of the loan itself. In the early years more of the EMI goes to interest.",
      who: "First-time home buyers who want to understand how a home loan works.",
      docs: ["Identity proof", "Address proof", "Income proof and bank statements", "Property papers, once you have chosen a property"],
      steps: ["Use the EMI calculator on this site to see the monthly EMI for different loan amounts, rates and tenures.", "Check how much loan you may get with the loan eligibility calculator. It is only an estimate.", "Compare lenders on the interest rate, processing fee, prepayment charges and whether the rate is fixed or floating.", "Check if you are eligible for a government interest subsidy, such as under PMAY-Urban 2.0.", "Apply with the lender you choose and read the loan agreement fully before you sign."],
      body: "What lenders usually check: your income, your existing EMIs, your credit score and the property papers. Lenders usually limit your total EMIs to a share of your income, so a smaller existing EMI can mean a bigger loan.\n\nA longer tenure lowers the EMI but raises the total interest you pay. Our EMI calculator uses the standard reducing-balance formula, and its results are estimates, not loan offers.",
      tips: ["Keep your EMI at a level you can pay comfortably every month.", "Ask for all charges in writing.", "Do not pay anyone to 'guarantee' a loan approval."],
      url: "https://www.india.gov.in/",
      faqs: [["Is the EMI calculator exact?", "It uses the standard reducing-balance formula. Your lender's offer can differ because of fees and rate changes."]] },
  ];
  await Article.deleteMany({ dataStatus: "demo" });
  for (const g of GUIDES) await Article.updateOne({ slug: g.slug }, { $set: {
    slug: g.slug, title: g.title, category: g.category, kind: g.kind, excerpt: g.excerpt, intro: g.intro, whoCanUse: g.who, requiredDocuments: g.docs, steps: g.steps,
    body: g.body ?? "", safetyTips: g.tips, officialUrl: g.url, tags: g.tags, faqs: g.faqs.map(([question, answer]) => ({ question, answer })),
    published: true, dataStatus: g.status, publishedAt: D, lastVerifiedAt: g.status === "verified" ? D : undefined, authorName: "PMHousing Editorial Team",
  } }, { upsert: true });
  console.log(`${GUIDES.length} guides ready.`);

  await Update.deleteMany({ title: /^Demo update/ });
  await Update.updateOne({ title: "PM-KISAN 22nd instalment released on 13 March 2026" }, { $set: {
    title: "PM-KISAN 22nd instalment released on 13 March 2026", category: "farmers", sourceUrl: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/mar/doc2026319829701.pdf",
    summary: "PIB reports that the 22nd instalment of PM-KISAN was released on 13 March 2026. Later instalments may have been released since. Check pmkisan.gov.in for the latest.",
    published: true, dataStatus: "verified", publishedAt: new Date("2026-03-13"), lastVerifiedAt: VERIFIED_ON } }, { upsert: true });

  const gone = await Property.deleteMany({ dataStatus: "demo" });
  if (gone.deletedCount) console.log(`Removed ${gone.deletedCount} old demo properties.`);

  const email = (process.env.ADMIN_EMAIL ?? "").toLowerCase(), pw = process.env.ADMIN_PASSWORD ?? "";
  if (email && pw.length >= 8) {
    await User.updateOne({ email }, { $set: { name: "Admin", email, role: "admin", passwordHash: await bcrypt.hash(pw, 12) } }, { upsert: true });
    console.log(`Admin user ready: ${email}`);
  } else console.log("ADMIN_EMAIL / ADMIN_PASSWORD (min 8 chars) not set - admin user NOT created.");
  // The website caches data for ~2 minutes, so new seed data shows after that (or after any admin change).
  console.log("Seed complete.");
  await mongoose.disconnect();
}
main().catch((e) => { console.error(e); process.exit(1); });
