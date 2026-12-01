/* ============================================================
   MTC MEDICAL CENTRE — SITE CONFIGURATION
   ------------------------------------------------------------
   THIS IS THE ONLY FILE YOU NEED TO EDIT to change laboratory
   details across the whole website. Look for items marked
   [PLACEHOLDER] and // CONFIRM WITH CLIENT comments.
   ============================================================ */

window.CLINIC = {

  /* ---- Identity ---- */
  name: "MTC Medical Centre",
  shortName: "MTC",
  tagline: "Accurate Results, Exceptional Care.",
  mission: "To provide high-quality, accessible and compassionate laboratory services that meet the needs of our patients, clinicians, and community.",
  licenceNumber: "[PLACEHOLDER] Practice licence no.", // CONFIRM WITH CLIENT: real licence number

  /* ---- Contact ---- */
  phoneDisplay: "+254 110 535 294",
  phoneTel: "+254110535294",
  email: "info@mtcmedical.co.ke", // CONFIRM WITH CLIENT: confirm this is the correct email address
  whatsappNumber: "254110535294",

  /* ---- Address & map ----
     CONFIRM WITH CLIENT: verify the exact address and spelling
     (Medical Centre vs Medical Center). */
  address: {
    street: "Euro Towers, Muthithi Road, First Floor, Westlands",
    area: "Nairobi, Kenya",
    mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=Euro+Towers+Muthithi+Road+Westlands+Nairobi",
    embedUrl: "https://www.google.com/maps?q=Euro+Towers+Muthithi+Road+Westlands+Nairobi&output=embed"
  },

  /* ---- Opening hours (Africa/Nairobi) ----
     Format: [ ["Day name", "HH:MM", "HH:MM"], ... ]
     Use null for closed days. Times are 24-hour.
     CONFIRM WITH CLIENT: verify these are the real opening hours. */
  hours: [
    ["Monday",    "08:00", "20:00"],
    ["Tuesday",   "08:00", "20:00"],
    ["Wednesday", "08:00", "20:00"],
    ["Thursday",  "08:00", "20:00"],
    ["Friday",    "08:00", "20:00"],
    ["Saturday",  "08:00", "17:00"],
    ["Sunday",    "09:00", "13:00"]
  ],

  /* ---- Appointment booking ----
     method: "whatsapp" | "formspree" | "both"
     formspreeId: your Formspree form ID (e.g. "xwxyzabc") once you create a form at formspree.io */
  booking: {
    method: "whatsapp",          // change to "formspree" or "both" when ready
    formspreeId: "YOUR_FORMSPREE_ID", // CONFIRM WITH CLIENT: create a form at formspree.io and paste the ID here; requests go to the clinic email
    visitTypes: [
      "New patient",
      "Follow-up test",
      "Walk-in",
      "Corporate / group" // CONFIRM WITH CLIENT: confirm booking types offered
    ],
    timeSlots: [] // unused — slots are generated hourly from `hours` above
  },

  /* ---- Services (single source for Services page, booking dropdown
     and hero quick links — do not duplicate this list anywhere else).
     bookable: false means the service cannot be booked online.
     Lines marked // CONFIRM WITH CLIENT need real lab details. */
  services: [
    {
      id: "phlebotomy",
      name: "Phlebotomy (blood collection)",
      description: "Safe, quick blood sample collection for your tests.",
      includes: [
        "Venous blood collection",
        "Paediatric and adult collection",
        "Sample labelling and tracking",
        "Collection for all routine and specialised tests" // CONFIRM WITH CLIENT: confirm test menu
      ],
      availability: "Walk in / By appointment",
      bookable: true,
      whatToExpect: [
        "Register at reception and show your doctor's request form if you have one",
        "A phlebotomist collects your sample — usually a few minutes",
        "You receive instructions on when and how to collect your results"
      ],
      whatToBring: "A doctor's request form if you have one, plus your ID. Some tests need fasting — we will tell you when you book.",
      duration: "About 10–15 minutes",
      faqs: [
        { q: "Do I need to fast before giving blood?", a: "It depends on the test. We will tell you when you book — some tests require fasting, others do not." }, // CONFIRM WITH CLIENT: confirm fasting rules per test
        { q: "Can children have samples collected?", a: "Yes, paediatric collection is available. Book an appointment so we can allow extra time." } // CONFIRM WITH CLIENT
      ]
    },
    {
      id: "clinical-biochemistry",
      name: "Clinical Biochemistry",
      description: "Tests that measure chemicals and enzymes in your blood to assess organ function and metabolism.",
      includes: [
        "Liver and kidney function tests",
        "Blood sugar and HbA1c",
        "Lipid profile",
        "Electrolytes",
        "Thyroid function tests" // CONFIRM WITH CLIENT: confirm full test menu
      ],
      availability: "By appointment",
      bookable: true,
      whatToExpect: [
        "Book a slot and arrive with your request form",
        "We collect your sample at your appointment",
        "Results are released as soon as they are verified — routine results within 48 hours"
      ],
      whatToBring: "A doctor's request form if you have one, plus your ID. Some tests need fasting — we will tell you when you book.",
      duration: "Sample collection about 10–15 minutes",
      faqs: [
        { q: "How long until I get my results?", a: "Routine results are available within 48 hours of sample collection. Complex tests are on request." }, // CONFIRM WITH CLIENT: confirm turnaround times
        { q: "Do I need to fast for a biochemistry panel?", a: "Some tests in this panel need fasting. We will tell you exactly which when you book." } // CONFIRM WITH CLIENT
      ]
    },
    {
      id: "hematology",
      name: "Hematology and Coagulation",
      description: "Tests that examine your blood cells and clotting ability.",
      includes: [
        "Full blood count (FBC)",
        "Blood film examination",
        "Clotting tests (PT, APTT, INR)",
        "Sickle cell screening",
        "ESR" // CONFIRM WITH CLIENT: confirm test menu
      ],
      availability: "By appointment",
      bookable: true,
      whatToExpect: [
        "Book a slot and arrive with your request form",
        "We collect your sample at your appointment",
        "Results are released once verified by our laboratory team"
      ],
      whatToBring: "A doctor's request form if you have one, plus your ID. Some tests need fasting — we will tell you when you book.",
      duration: "Sample collection about 10–15 minutes",
      faqs: [
        { q: "How long until I get my results?", a: "Routine results are available within 48 hours of sample collection." }, // CONFIRM WITH CLIENT
        { q: "What is a full blood count?", a: "An FBC measures the different cells in your blood — red cells, white cells and platelets — and helps doctors check for a wide range of conditions." }
      ]
    },
    {
      id: "microbiology",
      name: "Microbiology and Infectious Disease Testing",
      description: "Testing to identify infections and the organisms that cause them.",
      includes: [
        "Culture and sensitivity",
        "Urine microscopy and culture",
        "Stool microscopy and culture",
        "Malaria testing",
        "Wound and swab cultures" // CONFIRM WITH CLIENT: confirm test menu
      ],
      availability: "By appointment",
      bookable: true,
      whatToExpect: [
        "Book a slot and arrive with your request form",
        "We collect your sample — some tests need a specific sample type, which we will explain",
        "Results are released once verified; cultures may take longer than routine tests"
      ],
      whatToBring: "A doctor's request form if you have one, plus your ID. Some tests need fasting — we will tell you when you book.",
      duration: "Sample collection about 10–15 minutes; culture results may take longer",
      faqs: [
        { q: "How long do culture results take?", a: "Cultures can take longer than routine tests because organisms need time to grow. We will tell you the expected timeframe when you book." }, // CONFIRM WITH CLIENT
        { q: "What sample do I need to provide?", a: "It depends on the test — blood, urine, stool or a swab. We will explain exactly what is needed when you book." }
      ]
    },
    {
      id: "immunology",
      name: "Immunology",
      description: "Tests that measure antibodies and markers related to immune response.",
      includes: [
        "HIV screening",
        "Hepatitis B and C screening",
        "Pregnancy test (hCG)",
        "Allergy and autoimmune markers" // CONFIRM WITH CLIENT: confirm test menu
      ],
      availability: "By appointment",
      bookable: true,
      whatToExpect: [
        "Book a slot and arrive with your request form",
        "We collect your sample at your appointment",
        "Results are released once verified — your privacy is fully protected"
      ],
      whatToBring: "A doctor's request form if you have one, plus your ID. Some tests need fasting — we will tell you when you book.",
      duration: "Sample collection about 10–15 minutes",
      faqs: [
        { q: "Is my testing confidential?", a: "Yes. Results and personal information are kept private in line with local regulations." },
        { q: "How long until I get my results?", a: "Routine results are available within 48 hours of sample collection." } // CONFIRM WITH CLIENT
      ]
    },
    {
      id: "urinalysis",
      name: "Urinalysis",
      description: "Simple urine tests that can reveal a lot about your health.",
      includes: [
        "Urine dipstick",
        "Urine microscopy",
        "Urine culture",
        "24-hour urine collection" // CONFIRM WITH CLIENT: confirm test menu
      ],
      availability: "Walk in / By appointment",
      bookable: true,
      whatToExpect: [
        "Book a slot or walk in during opening hours",
        "We collect your urine sample — a mid-stream sample is usually needed",
        "Results are released once verified"
      ],
      whatToBring: "A doctor's request form if you have one, plus your ID. Some tests need fasting — we will tell you when you book.",
      duration: "About 10 minutes",
      faqs: [
        { q: "How should I collect a urine sample?", a: "We will give you clear instructions and a clean container when you arrive." },
        { q: "How long until I get my results?", a: "Routine results are available within 48 hours of sample collection." } // CONFIRM WITH CLIENT
      ]
    },
    {
      id: "pathology",
      name: "Pathology and Histology",
      description: "Examination of tissues and cells to help diagnose conditions.",
      includes: [
        "Histology processing",
        "Cytology",
        "Tissue sample examination" // CONFIRM WITH CLIENT: confirm whether this service is offered and the full test menu
      ],
      availability: "By appointment",
      bookable: true,
      whatToExpect: [
        "Contact us first to discuss your requirements",
        "We explain what sample is needed and how to prepare",
        "Results are released once verified by our pathology team"
      ],
      whatToBring: "A doctor's request form if you have one, plus your ID. Some tests need fasting — we will tell you when you book.",
      duration: "Depends on the test — we will advise when you book",
      faqs: [
        { q: "Do I need a referral for pathology tests?", a: "In most cases a doctor's request form is needed. Call us to confirm what is required for your test." }, // CONFIRM WITH CLIENT
        { q: "How long do pathology results take?", a: "Turnaround depends on the test. We will give you an estimated timeframe when you book." } // CONFIRM WITH CLIENT
      ]
    }
  ],

  /* ---- Service standards (shown on the Services page) ----
     Every item needs real lab confirmation before launch. */
  standards: [
    { title: "Accuracy", text: "All tests are performed under strict internal and external quality control programs." }, // CONFIRM WITH CLIENT: confirm QC accreditation (e.g. KEPHIS/ISO)
    { title: "Confidentiality", text: "Results and personal information are kept private, in line with local regulations." },
    { title: "Wait times", text: "We aim to collect your sample within 20 minutes of arrival for scheduled appointments." }, // CONFIRM WITH CLIENT
    { title: "Turnaround", text: "Routine results within 48 hours of sample collection; complex tests on request." }, // CONFIRM WITH CLIENT: confirm turnaround times
    { title: "Professionalism", text: "Our staff are identifiable by name badges." }, // CONFIRM WITH CLIENT
    { title: "Safety", text: "A clean, safe and sterile environment for every sample." }
  ],
  rightsNote: "You have the right to respectful service, clear information about your tests, and access to your results. You are responsible for providing accurate information, following preparation instructions, and attending your appointment on time.", // CONFIRM WITH CLIENT
  complaintsNote: "If you have a complaint or feedback, please tell us. Complaints are acknowledged within 2 working days, with a full response within 7 working days.", // CONFIRM WITH CLIENT: confirm complaints policy

  /* ---- "Not sure which service?" finder (Services page) ----
     Maps a common situation to a service id from the list above. */
  serviceFinder: [
    { situation: "I need a blood test or blood sample collected", serviceId: "phlebotomy" },
    { situation: "My doctor asked for a blood chemistry or organ function test", serviceId: "clinical-biochemistry" },
    { situation: "I need a full blood count or clotting test", serviceId: "hematology" },
    { situation: "I need testing for an infection", serviceId: "microbiology" },
    { situation: "I need an HIV, hepatitis or pregnancy test", serviceId: "immunology" },
    { situation: "I need a urine test", serviceId: "urinalysis" },
    { situation: "I need a tissue or cell examination", serviceId: "pathology" }
  ],

  /* ---- Quick links on the home page ---- */
  quickLinks: [
    { label: "Book a blood test",  href: "book.html?service=Phlebotomy%20(blood%20collection)#booking-form", icon: "flask" },
    { label: "Book a lab test",    href: "book.html?service=Clinical%20Biochemistry#booking-form", icon: "flask" },
    { label: "Get directions",     href: "contact.html", icon: "pin" },
    { label: "Call us",            href: "tel:+254110535294", icon: "phone" }
  ]
};
