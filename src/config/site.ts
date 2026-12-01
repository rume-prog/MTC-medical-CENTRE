/* ============================================================
   MTC Medical Centre — single source of truth.
   Every page and component reads from this file.
   Anything marked // CONFIRM WITH CLIENT needs real details
   before launch — see CONFIRM.md at the project root.
   ============================================================ */

export interface OpeningDay {
  /** Full day name, e.g. "Monday" */
  day: string;
  /** "HH:MM" 24-hour, or null when closed */
  open: string | null;
  close: string | null;
}

export interface Service {
  id: string;
  name: string;
  /** Plain-language description shown on the Services page */
  description: string;
  /** "What's included" list */
  includes: string[];
  /** Preparation note, e.g. fasting */
  preparation: string;
  /** How the service is accessed */
  availability: string;
  /** Rough time needed, shown as guidance only */
  duration: string;
  /** Whether it can be booked through the booking form */
  bookable: boolean;
  faqs: { q: string; a: string }[];
}

export interface Standard {
  title: string;
  text: string;
}

export interface Faq {
  q: string;
  a: string;
}

export const site = {
  /* ---- Identity ---- */
  name: "MTC Medical Centre",
  shortName: "MTC",
  tagline: "Accurate Results, Exceptional Care.",
  mission:
    "To provide high-quality, accessible and compassionate laboratory services that meet the needs of our patients, clinicians, and community.",
  licenceNumber: "[PLACEHOLDER] Practice licence no.", // CONFIRM WITH CLIENT: real licence number

  /* ---- Contact ---- */
  phoneDisplay: "+254 110 535 294",
  phoneTel: "+254110535294",
  whatsappNumber: "254110535294", // digits only, no +
  email: "info@example.com", // CONFIRM WITH CLIENT: real email address
  address: {
    line1: "Euro Towers, Muthithi Road, First Floor, Westlands",
    city: "Nairobi",
    country: "Kenya",
    /** Full single-line address for display */
    full: "Euro Towers, Muthithi Road, First Floor, Westlands, Nairobi, Kenya",
    /** Google Maps search query used for directions + embed */
    mapsQuery: "Euro Towers Muthithi Road Westlands Nairobi",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Euro+Towers+Muthithi+Road+Westlands+Nairobi",
    embedUrl:
      "https://www.google.com/maps?q=Euro+Towers+Muthithi+Road+Westlands+Nairobi&output=embed",
    firstFloorNote:
      "We are on the first floor of Euro Towers, Muthithi Road.", // CONFIRM WITH CLIENT: exact unit/floor
  },

  /* ---- Opening hours (Africa/Nairobi) ----
     CONFIRM WITH CLIENT: verify these are the real lab hours. */
  hours: [
    { day: "Monday", open: "08:00", close: "20:00" },
    { day: "Tuesday", open: "08:00", close: "20:00" },
    { day: "Wednesday", open: "08:00", close: "20:00" },
    { day: "Thursday", open: "08:00", close: "20:00" },
    { day: "Friday", open: "08:00", close: "20:00" },
    { day: "Saturday", open: "08:00", close: "17:00" },
    { day: "Sunday", open: "09:00", close: "13:00" },
  ] as OpeningDay[],

  timeZone: "Africa/Nairobi",

  /* ---- Services ----
     CONFIRM WITH CLIENT: confirm the real test menu for each service.
     To remove Pathology and Histology, delete that one object. */
  services: [
    {
      id: "phlebotomy",
      name: "Phlebotomy (blood collection)",
      description:
        "Safe, quick blood sample collection for your tests — for adults and children.",
      includes: [
        "Venous blood collection",
        "Paediatric and adult collection",
        "Sample labelling and tracking",
        "Collection for all routine and specialised tests", // CONFIRM WITH CLIENT: confirm test menu
      ],
      preparation:
        "Some tests need preparation such as fasting. We will tell you when you book.",
      availability: "Walk in / By appointment",
      duration: "About 10–15 minutes",
      bookable: true,
      faqs: [
        {
          q: "Do I need to fast before giving blood?",
          a: "It depends on the test. We will tell you when you book — some tests require fasting, others do not.", // CONFIRM WITH CLIENT: confirm fasting rules per test
        },
        {
          q: "Can children have samples collected?",
          a: "Yes, paediatric collection is available. Book an appointment so we can allow extra time.", // CONFIRM WITH CLIENT
        },
      ],
    },
    {
      id: "clinical-biochemistry",
      name: "Clinical Biochemistry",
      description:
        "Tests that measure chemicals and enzymes in your blood to assess organ function and metabolism.",
      includes: [
        "Liver and kidney function tests",
        "Blood sugar and HbA1c",
        "Lipid profile",
        "Electrolytes",
        "Thyroid function tests", // CONFIRM WITH CLIENT: confirm full test menu
      ],
      preparation:
        "Some tests need preparation such as fasting. We will tell you when you book.",
      availability: "By appointment",
      duration: "Sample collection about 10–15 minutes",
      bookable: true,
      faqs: [
        {
          q: "How long until I get my results?",
          a: "Routine results are available within 48 hours of sample collection. Complex tests are on request.", // CONFIRM WITH CLIENT: confirm turnaround times
        },
        {
          q: "Do I need to fast for a biochemistry panel?",
          a: "Some tests in this panel need fasting. We will tell you exactly which when you book.", // CONFIRM WITH CLIENT
        },
      ],
    },
    {
      id: "hematology",
      name: "Hematology and Coagulation",
      description:
        "Tests that examine your blood cells and clotting ability.",
      includes: [
        "Full blood count (FBC)",
        "Blood film examination",
        "Clotting tests (PT, APTT, INR)",
        "Sickle cell screening",
        "ESR", // CONFIRM WITH CLIENT: confirm test menu
      ],
      preparation:
        "Some tests need preparation such as fasting. We will tell you when you book.",
      availability: "By appointment",
      duration: "Sample collection about 10–15 minutes",
      bookable: true,
      faqs: [
        {
          q: "How long until I get my results?",
          a: "Routine results are available within 48 hours of sample collection.", // CONFIRM WITH CLIENT
        },
        {
          q: "What is a full blood count?",
          a: "An FBC measures the different cells in your blood — red cells, white cells and platelets — and helps doctors check for a wide range of conditions.",
        },
      ],
    },
    {
      id: "microbiology",
      name: "Microbiology and Infectious Disease Testing",
      description:
        "Testing to identify infections and the organisms that cause them.",
      includes: [
        "Culture and sensitivity",
        "Urine microscopy and culture",
        "Stool microscopy and culture",
        "Malaria testing",
        "Wound and swab cultures", // CONFIRM WITH CLIENT: confirm test menu
      ],
      preparation:
        "Some tests need preparation such as fasting. We will tell you when you book.",
      availability: "By appointment",
      duration:
        "Sample collection about 10–15 minutes; culture results may take longer",
      bookable: true,
      faqs: [
        {
          q: "How long do culture results take?",
          a: "Cultures can take longer than routine tests because organisms need time to grow. We will tell you the expected timeframe when you book.", // CONFIRM WITH CLIENT
        },
        {
          q: "What sample do I need to provide?",
          a: "It depends on the test — blood, urine, stool or a swab. We will explain exactly what is needed when you book.",
        },
      ],
    },
    {
      id: "immunology",
      name: "Immunology",
      description:
        "Tests that measure antibodies and markers related to immune response.",
      includes: [
        "HIV screening",
        "Hepatitis B and C screening",
        "Pregnancy test (hCG)",
        "Allergy and autoimmune markers", // CONFIRM WITH CLIENT: confirm test menu
      ],
      preparation:
        "Some tests need preparation such as fasting. We will tell you when you book.",
      availability: "By appointment",
      duration: "Sample collection about 10–15 minutes",
      bookable: true,
      faqs: [
        {
          q: "Is my testing confidential?",
          a: "Yes. Results and personal information are kept private in line with local regulations.",
        },
        {
          q: "How long until I get my results?",
          a: "Routine results are available within 48 hours of sample collection.", // CONFIRM WITH CLIENT
        },
      ],
    },
    {
      id: "urinalysis",
      name: "Urinalysis",
      description:
        "Simple urine tests that can reveal a lot about your health.",
      includes: [
        "Urine dipstick",
        "Urine microscopy",
        "Urine culture",
        "24-hour urine collection", // CONFIRM WITH CLIENT: confirm test menu
      ],
      preparation:
        "Some tests need preparation such as fasting. We will tell you when you book.",
      availability: "Walk in / By appointment",
      duration: "About 10 minutes",
      bookable: true,
      faqs: [
        {
          q: "How should I collect a urine sample?",
          a: "We will give you clear instructions and a clean container when you arrive.",
        },
        {
          q: "How long until I get my results?",
          a: "Routine results are available within 48 hours of sample collection.", // CONFIRM WITH CLIENT
        },
      ],
    },
    {
      id: "pathology",
      name: "Pathology and Histology",
      description:
        "Examination of tissues and cells to help diagnose conditions.", // CONFIRM WITH CLIENT: confirm whether this service is offered
      includes: [
        "Histology processing",
        "Cytology",
        "Tissue sample examination", // CONFIRM WITH CLIENT: confirm full test menu
      ],
      preparation:
        "Some tests need preparation such as fasting. We will tell you when you book.",
      availability: "By appointment",
      duration: "Depends on the test — we will advise when you book",
      bookable: true,
      faqs: [
        {
          q: "Do I need a referral for pathology tests?",
          a: "In most cases a doctor's request form is needed. Call us to confirm what is required for your test.", // CONFIRM WITH CLIENT
        },
        {
          q: "How long do pathology results take?",
          a: "Turnaround depends on the test. We will give you an estimated timeframe when you book.", // CONFIRM WITH CLIENT
        },
      ],
    },
  ] as Service[],

  /* ---- Service standards (from the lab's service charter) ----
     CONFIRM WITH CLIENT: confirm each claim before launch. */
  standards: [
    {
      title: "Accuracy",
      text: "All tests are performed under strict internal and external quality control programs.", // CONFIRM WITH CLIENT: confirm QC accreditation (e.g. KEPHIS/ISO)
    },
    {
      title: "Confidentiality",
      text: "Results and personal information are kept private, in line with local regulations.",
    },
    {
      title: "Wait times",
      text: "We aim to collect your sample within 20 minutes of arrival for scheduled appointments.", // CONFIRM WITH CLIENT
    },
    {
      title: "Turnaround",
      text: "Routine results within 48 hours of sample collection; complex tests on request.", // CONFIRM WITH CLIENT: confirm turnaround times
    },
    {
      title: "Professionalism",
      text: "Our staff are identifiable by name badges.", // CONFIRM WITH CLIENT
    },
    {
      title: "Safety",
      text: "A clean, safe and sterile environment for every sample.",
    },
  ] as Standard[],

  rightsNote:
    "You have the right to respectful service, clear information about your tests, and access to your results. You are responsible for providing accurate information, following preparation instructions, and attending your appointment on time.", // CONFIRM WITH CLIENT
  complaintsNote:
    "If you have a complaint or feedback, please tell us in person, by phone or by email. Complaints are acknowledged within 2 working days, with a full response within 7 working days.", // CONFIRM WITH CLIENT: confirm complaints policy

  /* ---- Booking ---- */
  booking: {
    visitTypes: [
      "New patient",
      "Follow-up test",
      "Walk-in",
      "Corporate / group", // CONFIRM WITH CLIENT: confirm booking types offered
    ],
    /** Prep note shown under the service field */
    prepNote:
      "Some tests need preparation such as fasting. We will tell you when we confirm. For pricing, please call us.",
  },

  /* ---- FAQs (site-wide, shown on FAQ page) ---- */
  faqs: [
    {
      q: "Do I need to fast before my test?",
      a: "It depends on the test. Some tests require fasting and others do not. We will tell you exactly what is needed when you book or when you arrive.",
    },
    {
      q: "What should I bring?",
      a: "A doctor's request form if you have one, plus your ID. If you have taken any medicine recently, tell our team when you book.",
    },
    {
      q: "How long do results take?",
      a: "Routine results are available within 48 hours of sample collection. Culture and complex tests may take longer — we will give you an estimated timeframe when you book.", // CONFIRM WITH CLIENT: confirm turnaround times
    },
    {
      q: "How will I get my results?",
      a: "We will explain how results are released when you book. Your results and personal information are kept private in line with local regulations.", // CONFIRM WITH CLIENT: confirm result delivery method
    },
    {
      q: "Can I walk in without booking?",
      a: "Yes — walk-ins are welcome during opening hours for most tests. Booking ahead means you are seen sooner, especially at busy times.",
    },
    {
      q: "How do I give feedback or make a complaint?",
      a: "Tell us in person, call us on +254 110 535 294, or email us. Complaints are acknowledged within 2 working days, with a full response within 7 working days.", // CONFIRM WITH CLIENT: confirm complaints policy
    },
    {
      q: "Do you offer home sample collection?",
      a: "Please call us to ask about home collection — availability depends on your location and the tests required.", // CONFIRM WITH CLIENT: confirm whether home collection is offered
    },
  ] as Faq[],

  /* ---- Social / external links ---- */
  social: {
    // CONFIRM WITH CLIENT: add real profile URLs when available
    facebook: "",
    instagram: "",
    linkedin: "",
  },

  /* ---- SEO defaults ---- */
  seo: {
    siteUrl: "https://mtcmedical.co.ke", // CONFIRM WITH CLIENT: real domain
    defaultTitle: "MTC Medical Centre — Diagnostic Laboratory in Nairobi",
    defaultDescription:
      "MTC Medical Centre is a diagnostic laboratory in Westlands, Nairobi offering blood tests, clinical biochemistry, hematology, microbiology, immunology, urinalysis and pathology. Book a test online or call us.",
    // ogImage: add "/og-image.png" (1200×630) once a real image exists — CONFIRM WITH CLIENT
  },
} as const;

export type Site = typeof site;
