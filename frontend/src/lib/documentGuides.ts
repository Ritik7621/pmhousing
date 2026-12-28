// Eligibility criteria and document checklists for the Buy / Sell / Rent pages and the Home Loan page.
// Rules, fees and lender policies differ, so every page tells people to confirm with the official source or the lender.
export type DocGroup = { title: string; hint?: string; items: { t: string; n?: string }[] };


export const LOAN_DOCS: DocGroup[] = [
  { title: "1. KYC and application", hint: "Needed from every applicant and co-applicant.", items: [
    { t: "Filled and signed application form with photograph" },
    { t: "Identity proof", n: "Any one: Aadhaar, PAN, passport, voter ID or driving licence" },
    { t: "Address proof", n: "Aadhaar, passport, driving licence, or a recent electricity, water or gas bill" },
    { t: "PAN card", n: "Lenders almost always ask for it" },
    { t: "Age and signature proof", n: "Passport, school certificate, or as the lender asks" },
  ] },
  { title: "2. Income proof: salaried", items: [
    { t: "Salary slips", n: "Usually the last 3 months (some lenders ask for 6)" },
    { t: "Form 16 or income tax returns", n: "Usually the last 2 years" },
    { t: "Bank statements with salary credits", n: "Usually the last 6 months" },
    { t: "Employee ID card and appointment or confirmation letter", n: "If the lender asks" },
  ] },
  { title: "3. Income proof: self-employed and professionals", items: [
    { t: "Income tax returns", n: "Usually the last 2 to 3 years, with the computation of income" },
    { t: "Profit and loss statement and balance sheet", n: "Often CA-certified or audited" },
    { t: "Business proof", n: "Registration, GST registration, shop licence or professional certificate" },
    { t: "Business address proof" },
    { t: "Advance tax payment challans", n: "Asked by some lenders" },
    { t: "Bank statements", n: "Usually the last 6 to 12 months" },
  ] },
  { title: "4. Property papers", hint: "Asked once you have chosen the property.", items: [
    { t: "Sale deed, stamped agreement for sale or builder's allotment letter" },
    { t: "Title papers and chain of ownership", n: "For a resale property" },
    { t: "Approved plan and the approvals the builder holds", n: "RERA registration number for new projects" },
    { t: "Society NOC and share certificate", n: "For flats in a society" },
    { t: "Receipts for the down payment you have paid" },
  ] },
  { title: "5. Only if they apply to you", items: [
    { t: "KYC and income papers of the co-applicant or guarantor" },
    { t: "Details of your existing loans and EMIs" },
    { t: "Processing-fee cheque or payment" },
    { t: "For NRIs: passport, visa or work permit, employment papers and overseas or NRE bank statements" },
    { t: "For a loan transfer: NOC and statement from your current lender" },
  ] },
];

export const BUY_DOCS: DocGroup[] = [
  { title: "1. Your own papers", items: [
    { t: "Identity proof", n: "Aadhaar, passport, voter ID or driving licence" },
    { t: "PAN card", n: "Needed for large payments, registration and a home loan" },
    { t: "Address proof and passport-size photographs" },
    { t: "Loan sanction letter", n: "If you are paying with a home loan" },
  ] },
  { title: "2. Papers to ask the seller (resale property)", items: [
    { t: "Sale deed or title deed, and the earlier chain of ownership" },
    { t: "Encumbrance certificate", n: "Shows whether there are loans or claims on the property" },
    { t: "Latest property tax receipts and utility bills" },
    { t: "Mutation / khata / land records", n: "Names differ by state; they show the owner in government records" },
    { t: "Approved building plan, completion and occupancy certificates" },
    { t: "Society NOC, share certificate and no-dues letter", n: "For flats in a society" },
    { t: "Loan closure letter and bank NOC", n: "If the seller had a loan on the property" },
  ] },
  { title: "3. New project from a builder", items: [
    { t: "RERA registration number of the project", n: "Check it on your state's RERA website before you pay" },
    { t: "Allotment letter and builder-buyer agreement" },
    { t: "Approved plan and commencement certificate" },
    { t: "Receipts for every payment you make" },
  ] },
  { title: "4. At registration", items: [
    { t: "Agreement for sale", n: "Records the price, advance paid and the registration date" },
    { t: "Proof of stamp duty and registration fee paid", n: "Both are set by each state" },
    { t: "Two witnesses with ID proof" },
  ] },
];

export const RENT_DOCS: DocGroup[] = [
  { title: "1. Tenant", items: [
    { t: "Identity proof", n: "Aadhaar, passport, voter ID or driving licence" },
    { t: "PAN card", n: "Some landlords ask for it, and it is needed to claim HRA benefits in some cases" },
    { t: "Passport-size photographs and permanent address proof" },
    { t: "Proof of work or study", n: "Offer letter, recent salary slip or college ID, as the landlord asks" },
    { t: "Police verification form", n: "Required for tenants in many cities" },
  ] },
  { title: "2. Landlord", items: [
    { t: "Proof of ownership", n: "Sale deed, property tax receipt or a utility bill in the owner's name" },
    { t: "Identity proof and PAN of the owner" },
    { t: "Society NOC or permission to give the flat on rent", n: "Where the society needs it" },
    { t: "Bank details for rent payments" },
  ] },
  { title: "3. Rent agreement", hint: "Rules, stamp duty and registration differ by state.", items: [
    { t: "Written rent agreement on stamp paper", n: "Names, rent, deposit, notice period, maintenance and who pays what" },
    { t: "Registration of the agreement", n: "Usually needed when the lease is longer than 11 or 12 months. Check your state" },
    { t: "Receipt for the security deposit" },
    { t: "Rent receipts every month" },
    { t: "List and photos of the condition of the home", n: "Helps when the deposit is returned" },
  ] },
];

// ------------------------------------------------------------ eligibility criteria
export const BUY_CRITERIA: DocGroup[] = [
  { title: "1. Who can buy", items: [
    { t: "You are an adult (18 or older) who can sign a contract", n: "A minor can own property only through a guardian, and some purchases need court permission" },
    { t: "You are an Indian citizen, or an NRI / OCI buying a home or commercial property", n: "Under FEMA, NRIs and OCIs cannot buy agricultural land, plantation property or a farmhouse. They can inherit them" },
    { t: "You are buying a flat, a house or a non-agricultural plot", n: "In Maharashtra, agricultural land can generally be bought only by an agriculturist. A non-farmer needs the Collector's permission, or the land must be converted or exempt" },
  ] },
  { title: "2. The property must have", items: [
    { t: "A clear title with no dispute", n: "Check the chain of ownership with a property lawyer" },
    { t: "No unpaid loans or dues", n: "Check the encumbrance record and the property tax receipts" },
    { t: "Approved plan and completion or occupancy certificate" },
    { t: "MahaRERA registration, if it is a project", n: "Needed for projects larger than 500 sq m or with more than 8 apartments" },
    { t: "Society NOC and no-dues letter", n: "For flats in a society" },
  ] },
  { title: "3. Money and registration", items: [
    { t: "PAN card and payment through the bank" },
    { t: "Stamp duty and registration fee are paid", n: "Commonly quoted: Mumbai 6%, Pune / Pimpri-Chinchwad / Thane / Nagpur 7%; a woman buying in her own name pays 1 percentage point less. Registration fee 1%, capped at Rs 30,000" },
  ] },
  { title: "4. If you need a home loan", items: [
    { t: "You meet the lender's age, income and credit score rules", n: "See the home loan eligibility page" },
  ] },
];

export const SELL_CRITERIA: DocGroup[] = [
  { title: "1. Who can sell", items: [
    { t: "You are the registered owner, and every co-owner agrees and signs" },
    { t: "Or you hold a registered power of attorney from the owner" },
    { t: "Or you are the legal heir and you have the succession papers" },
    { t: "You are an adult of sound mind", n: "Property of a minor needs a court's permission" },
    { t: "Your allotment letter allows the sale", n: "Flats from MHADA, SRA or a housing board can have a lock-in period or need permission" },
  ] },
  { title: "2. The property can be sold", items: [
    { t: "Clear title and no dispute pending" },
    { t: "Home loan is closed, or the lender gives its NOC" },
    { t: "Property tax, electricity and society dues are cleared" },
    { t: "It is not agricultural land being sold to a non-farmer", n: "Agricultural land can generally be sold only to an agriculturist in Maharashtra" },
    { t: "Approved plan and occupancy certificate are available" },
  ] },
  { title: "3. On the seller's side", items: [
    { t: "PAN card and a bank account for the payment" },
    { t: "You have spoken to a chartered accountant about tax", n: "TDS and capital gains tax may apply, and NRI sellers have extra rules" },
  ] },
];

export const RENT_CRITERIA: DocGroup[] = [
  { title: "1. Landlord (licensor)", items: [
    { t: "Is the owner, or has the owner's written authority to let the home" },
    { t: "Has the society's NOC, where the society needs one" },
    { t: "Will register the leave and licence agreement", n: "Registration is compulsory in Maharashtra, whatever the period" },
    { t: "Will report the tenant to the police, as the city requires" },
  ] },
  { title: "2. Tenant (licensee)", items: [
    { t: "Is an adult with valid ID and address proof" },
    { t: "Can pay the deposit and the rent", n: "The landlord may ask for an offer letter, salary slip or college ID" },
    { t: "Agrees to a written, registered agreement" },
    { t: "Gives the details needed for police intimation" },
  ] },
  { title: "3. Agreement in Maharashtra", hint: "Figures are indicative. The IGR Maharashtra calculator shows the exact amount.", items: [
    { t: "Written leave and licence agreement, under Section 55 of the Maharashtra Rent Control Act, 1999" },
    { t: "Registered with the Sub-Registrar, whether it is for one month or five years", n: "You can e-register it on the IGR Maharashtra website" },
    { t: "Stamp duty of about 0.25% of the total licence fee for the period, plus an amount for the deposit", n: "Unless the agreement says otherwise, the tenant usually pays" },
    { t: "Registration fee of about Rs 1,000 in municipal corporation areas (reported)" },
  ] },
];

export const LOAN_CRITERIA: DocGroup[] = [
  { title: "1. The applicant", hint: "Typical ranges. Each lender sets its own rules.", items: [
    { t: "Age: at least 18 to 21, and the loan ends by the time you are 60 to 70", n: "Salaried people are often asked to finish by retirement age. Self-employed people can often go to 65 or 70" },
    { t: "A stable income", n: "Typical minimum quoted: Rs 15,000 to 25,000 a month for salaried applicants" },
    { t: "Work or business history", n: "Salaried: usually 1 to 3 years of experience. Self-employed: usually about 3 years in the business" },
    { t: "Indian resident (NRIs are accepted by some lenders with extra papers)" },
  ] },
  { title: "2. Credit health", items: [
    { t: "Credit (CIBIL) score of 750 or more for the best rate", n: "700 to 750 is often accepted at a higher rate. Below 650 most lenders say no" },
    { t: "Existing EMIs and credit card dues are low enough", n: "Most lenders keep total fixed payments (FOIR) at about 40 to 55% of net monthly income" },
    { t: "No recent loan defaults" },
  ] },
  { title: "3. The loan and the property", items: [
    { t: "You can pay the down payment", n: "RBI limits the loan to 90% of the property value up to Rs 30 lakh, 80% from Rs 30 to 75 lakh, and 75% above Rs 75 lakh" },
    { t: "The property has a clear title, an approved plan and the required approvals" },
  ] },
  { title: "4. For the PMAY-U 2.0 interest subsidy (optional)", hint: "A central subsidy that also applies in Maharashtra cities.", items: [
    { t: "Annual household income up to Rs 9 lakh" },
    { t: "No pucca house anywhere in India" },
    { t: "Loan up to Rs 25 lakh and house value up to Rs 35 lakh" },
  ] },
];


export const LOTTERY_CRITERIA: DocGroup[] = [
  { title: "1. Who can apply", hint: "For MHADA and CIDCO lotteries in Maharashtra. Each lottery brochure has the final rules.", items: [
    { t: "You are 18 years or older on the day you apply" },
    { t: "You have a valid Maharashtra domicile certificate", n: "Recent lotteries asked for 15 years of residence in Maharashtra. CIDCO excludes ex-servicemen from this" },
    { t: "Your annual family income fits the group of the flat you apply for" },
    { t: "Only one application per family", n: "Asked by CIDCO schemes" },
  ] },
  { title: "2. House ownership rules", items: [
    { t: "MHADA: you do not own a residential property in the area of the MHADA board that runs the lottery" },
    { t: "CIDCO, EWS flats: you, your spouse and unmarried children do not own a pucca house anywhere in India" },
    { t: "CIDCO, LIG flats: you, your spouse and unmarried children do not own a house in Navi Mumbai" },
  ] },
  { title: "3. Income groups (annual family income)", hint: "Limits are set per lottery and can change. Confirm in the brochure.", items: [
    { t: "MHADA, main urban regions: EWS up to Rs 6 lakh, LIG up to Rs 9 lakh, MIG up to Rs 12 lakh, HIG above Rs 12 lakh", n: "From MHADA's official FAQ" },
    { t: "MHADA, other areas: EWS up to Rs 4.5 lakh, LIG up to Rs 7.5 lakh, MIG up to Rs 12 lakh" },
    { t: "CIDCO: EWS up to Rs 6 lakh, LIG above Rs 6 lakh", n: "The booklet of each scheme gives the upper limit for LIG" },
    { t: "Applying for a higher group is allowed in one direction only", n: "MHADA: EWS can apply for any higher group. CIDCO: EWS can apply for LIG, but LIG cannot apply for EWS" },
  ] },
  { title: "4. Before you apply", items: [
    { t: "I will apply only on the official portal", n: "housing.mhada.gov.in for MHADA, booking.cidcohomes.com for CIDCO" },
    { t: "I have the earnest money deposit (EMD) ready", n: "CIDCO schemes reported Rs 75,000 for EWS and Rs 1.5 lakh or Rs 2 lakh plus GST for LIG. It is refunded if you do not win" },
    { t: "I will declare income and house ownership truthfully", n: "They are checked after you win, and a wrong declaration can cancel the allotment" },
  ] },
];

export const LOTTERY_DOCS: DocGroup[] = [
  { title: "1. Identity", items: [
    { t: "Aadhaar card and a mobile number linked to Aadhaar" },
    { t: "PAN card" },
    { t: "Email ID and a recent passport-size photograph" },
  ] },
  { title: "2. Proof of eligibility", items: [
    { t: "Maharashtra domicile certificate", n: "Apply on the Aaple Sarkar portal or at the tehsil office" },
    { t: "Income proof for the financial year named in the brochure", n: "Income certificate, ITR or salary slips" },
    { t: "Caste or other reservation certificate", n: "Only if you apply under a reserved category" },
    { t: "PMAY registration proof and the LIG form", n: "Asked by CIDCO schemes, as the booklet says" },
  ] },
  { title: "3. Money and bank", items: [
    { t: "Bank account details or a cancelled cheque for refunds" },
    { t: "Proof of the application fee and the EMD you paid" },
  ] },
  { title: "4. After you win", items: [
    { t: "Original documents for verification", n: "The brochure tells you the date and place" },
    { t: "Affidavits or declarations, if the brochure asks for them" },
  ] },
];

// ------------------------------------------------------------ papers for selling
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
