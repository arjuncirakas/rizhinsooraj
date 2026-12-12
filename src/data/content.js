/* ── Central copy, contact details and image mapping ──────────────
 * Single source of copy for the whole site. Text in [square brackets]
 * is a placeholder to be replaced with confirmed details.
 * Image credits: see CREDITS.md.
 */

export const images = {
  doctor: {
    src: '/images/doctor-cutout.webp',
    alt: 'Doctor in a white coat with a stethoscope (temporary stock photograph)',
  },
  processDoctor: {
    src: '/images/process-doctor.jpg',
    alt: 'Dr. Rizhin Sooraj in a white coat (temporary placeholder photograph)',
  },
  doctorPortrait: {
    src: '/images/doctor-portrait.jpg',
    alt: 'Portrait of Dr. Rizhin Sooraj (temporary placeholder photograph)',
  },
  offerPattern: {
    src: '/images/offer-pattern-purple.jpg',
    alt: '',
  },
  heroBackdrop: {
    src: '/images/hero-abstract-3d.jpg',
    alt: '',
  },
  thyroid: {
    src: '/images/thyroid-exam.webp',
    alt: 'Doctor examining a patient’s throat and neck in a clinic',
  },
  parathyroid: {
    src: '/images/surgery-team.webp',
    alt: 'Surgical team performing an operation in an operating theatre',
  },
  adrenal: {
    src: '/images/theatre.webp',
    alt: 'Surgeons operating under theatre lights, with monitoring equipment alongside',
  },
  breast: {
    src: '/images/consultation.webp',
    alt: 'Doctor in a white coat talking with a patient during a consultation',
  },
  ionm: {
    src: '/images/ionm-monitor.webp',
    alt: 'Intraoperative monitor displaying live waveforms in an operating theatre',
  },
  surgicalField: {
    src: '/images/surgical-field.webp',
    alt: 'Gloved hands holding surgical instruments during an operation',
  },
  technology: {
    src: '/images/thyroid-glow.svg',
    alt: 'Stylised illustration of the thyroid gland on the trachea, with a purple glow',
  },
  arcThyroid: {
    src: '/images/arc-thyroid.jpg',
    alt: 'Surgeon gently examining a patient’s neck during a thyroid consultation',
  },
  arcParathyroid: {
    src: '/images/arc-parathyroid.jpg',
    alt: 'Surgical team wearing magnifying loupes operating in a modern theatre',
  },
  arcAdrenal: {
    src: '/images/arc-adrenal.jpg',
    alt: 'Surgeon reviewing an abdominal CT scan on a large display',
  },
  arcBreast: {
    src: '/images/arc-breast.jpg',
    alt: 'Surgeon explaining findings on a tablet to a patient during a breast care consultation',
  },
  arcIonm: {
    src: '/images/arc-ionm.jpg',
    alt: 'Gloved hand holding a nerve stimulator probe beside a monitor showing live nerve signals',
  },
  arcSpy: {
    src: '/images/arc-spy.jpg',
    alt: 'Fluorescence imaging camera above the surgical field, with a perfusion image on the monitor',
  },
  intlWelcome: {
    src: '/images/intl-welcome.jpg',
    alt: 'International patient with a suitcase and medical records being welcomed by a patient coordinator at a hospital reception',
  },
  travel: {
    src: '/images/travel.webp',
    alt: 'Traveller with a suitcase, passport and boarding pass outside an airport terminal',
  },
  records: {
    src: '/images/records.webp',
    alt: 'Person holding a medical form and a pen',
  },
  heroSurgeon: {
    src: '/images/hero-card-surgeon.jpg',
    alt: 'Precision titanium stethoscope on dark frosted glass',
  },
  heroHospitals: {
    src: '/images/hero-card-hospitals.jpg',
    alt: 'Modern hospital glass atrium at twilight',
  },
  heroTech: {
    src: '/images/hero-card-tech.jpg',
    alt: 'Translucent optical lens with glowing violet precision waveform',
  },
  heroInternational: {
    src: '/images/hero-card-international.jpg',
    alt: 'Dark frosted glass globe with glowing violet flight arcs',
  },
}

export const site = {
  brand: 'Dr. Rizhin Sooraj',
  logo: 'VdeoKompany',
  nameLead: 'Dr.',
  nameRest: 'Rizhin Sooraj',
  title: 'Endocrine, Thyroid & Breast Surgeon',
  qualifications: 'MBBS | MS | MRCS (Edin) | MCh',
  tagline: 'Specialist surgical care. Personal attention. Thoughtful decisions.',
  cta: 'Book a Consultation',
  copyright: '© 2026 Dr. Rizhin Sooraj. All rights reserved.',
  disclaimer: 'Not medical advice — content on this website is for general information only.',
  region: 'Thiruvananthapuram · Kollam · Attingal, Kerala',
  footerLead: 'Clear answers, ',
  footerRest: 'careful surgical care.',
  /** Footer contacts — empty values are hidden. WhatsApp uses `booking.whatsapp`. */
  email: '',
  phone: '',
  social: { instagram: '', facebook: '', linkedin: '' },
}

export const nav = [
  { label: 'Home', href: '#/' },
  { label: 'International Patients', href: '#/international-patients' },
]

export const home = {
  intro: [
    'Welcome to the practice of Dr. Rizhin Sooraj, an Endocrine, Thyroid and Breast Surgeon providing specialist surgical consultation and treatment in Thiruvananthapuram, Kollam and surrounding regions of Kerala.',
    'My practice focuses on the diagnosis and surgical management of conditions affecting the thyroid, parathyroid, adrenal glands and breast.',
    'Every patient deserves a clear understanding of their diagnosis, the available treatment options and the expected outcomes before making a decision about surgery.',
    'My approach combines evidence-based surgical practice, careful preoperative assessment and a commitment to patient-centred care.',
  ],
  glassCards: [
    { title: 'Endocrine, Thyroid & Breast Surgeon', text: 'Thiruvananthapuram · Kollam · Attingal' },
    { title: 'MBBS | MS | MRCS (Edin) | MCh', text: 'Qualifications' },
  ],
  stats: [
    { value: '4', label: 'Hospital locations' },
    { value: 'MRCS (Edin)', label: 'Royal College of Surgeons of Edinburgh' },
    { value: 'MCh', label: 'Surgical super-speciality' },
  ],
}

export const about = {
  tag: 'About the practice',
  titleLead: 'Clear understanding,',
  titleRest: 'thoughtful decisions.',
}

/** About showcase: philosophy-led editorial header + six expanding cards. Copy drawn from content.md. */
export const aboutShowcase = {
  eyebrow: 'About the practice',
  lines: [
    { text: 'Clear understanding,', tone: 'dark' },
    { text: 'thoughtful decisions.', tone: 'light' },
  ],
  portrait: {
    image: 'doctorPortrait',
    name: 'Dr. Rizhin Sooraj',
    role: 'Endocrine, Thyroid & Breast Surgeon',
    pos: '50% 12%',
  },
  lead: 'Specialist surgical consultation and treatment in Thiruvananthapuram, Kollam and surrounding regions of Kerala.',
  left: 'My practice focuses on the diagnosis and surgical management of conditions affecting the thyroid, parathyroid, adrenal glands and breast.',
  right: 'Every patient deserves a clear understanding of their diagnosis, the available treatment options and the expected outcomes before making a decision about surgery. My approach combines evidence-based surgical practice, careful preoperative assessment and a commitment to patient-centred care.',
  /** “What We Do” strip — left rail + four static cards (reference layout). */
  offer: {
    title: 'What We Do',
    cta: 'Book a Consultation',
    ctaTarget: 'contact',
    note: 'Specialist surgical care. Personal attention. Thoughtful decisions.',
    featuredIds: ['endocrine', 'ionm', 'places'],
  },
  defaultActive: 0,
  cards: [
    {
      id: 'quals',
      pill: 'Qualifications',
      title: 'MCh Trained',
      cta: 'View profile',
      target: 'about',
      image: 'heroSurgeon',
      pos: '50% 50%',
      fit: 'cover',
      summary: 'Super-speciality surgical training dedicated to endocrine, thyroid and breast conditions with evidence-based clinical judgement.',
      highlights: [
        'MBBS, MS, MRCS (Edinburgh) & MCh',
        'Dedicated focus on thyroid, parathyroid, adrenal & breast surgery',
        'Careful preoperative assessment and transparent patient counselling',
      ],
      actionLabel: 'Book a consultation',
      actionTarget: 'contact',
    },
    {
      id: 'endocrine',
      pill: 'Specialities',
      title: 'Endocrine Care',
      featureLine: 'Specialist Care, Thoughtfully Delivered',
      cta: 'Explore',
      target: 'areas',
      image: 'thyroid',
      pattern: 'offerPattern',
      pos: '50% 30%',
      summary: 'Comprehensive surgical management for benign and malignant disorders of the thyroid, parathyroid, adrenal glands and breast.',
      highlights: [
        'Thyroid nodules, goitre, thyroid cancer & revision surgery',
        'Primary, secondary & tertiary hyperparathyroidism',
        'Laparoscopic adrenal surgery & oncoplastic breast care',
      ],
      actionLabel: 'Explore specialities',
      actionTarget: 'areas',
    },
    {
      id: 'ionm',
      pill: 'Nerve Safety',
      title: 'IONM Guided',
      cta: 'Learn more',
      target: 'technology',
      image: 'ionm',
      pos: '50% 40%',
      summary: 'Intraoperative Nerve Monitoring helps identify and verify recurrent laryngeal nerve function in real time during thyroid and parathyroid surgery, supporting careful dissection when indicated.',
      highlights: [
        'Continuous & intermittent nerve integrity verification',
        'Added safety in complex, large goitre and revision cases',
        'Focused on preserving voice quality and swallowing function',
      ],
      actionLabel: 'View surgical technology',
      actionTarget: 'technology',
    },
    {
      id: 'spy',
      pill: 'Imaging',
      title: 'SPY Vision',
      cta: 'Learn more',
      target: 'technology',
      image: 'technology',
      pos: '50% 45%',
      glowArt: true,
      summary: 'SPY near-infrared fluorescence imaging provides real-time visualisation of tissue perfusion and parathyroid viability during surgery.',
      highlights: [
        'Real-time blood flow & perfusion assessment',
        'Helps protect parathyroid glands during thyroidectomy',
        'Supports confident intraoperative decision-making',
      ],
      actionLabel: 'View surgical technology',
      actionTarget: 'technology',
    },
    {
      id: 'places',
      pill: 'Hospitals',
      title: '4 Locations',
      cta: 'Book visit',
      target: 'locations',
      image: 'adrenal',
      pos: '50% 40%',
      summary: 'Specialist consultations and surgical care available across four established hospital centres in southern Kerala — Travancore Medicity in Kollam, PRS Hospital and SP Medifort Hospital in Thiruvananthapuram, and KTCT Hospital in Attingal — so patients can access care closer to home with coordinated follow-up.',
      highlights: [
        'Travancore Medicity, Kollam, Kerala',
        'PRS Hospital & SP Medifort Hospital, Thiruvananthapuram, Kerala',
        'KTCT Hospital, Attingal, Kerala',
      ],
      actionLabel: 'See hospital locations',
      actionTarget: 'locations',
    },
    {
      id: 'global',
      pill: 'Global Care',
      title: 'International',
      cta: 'Learn more',
      route: '#/international-patients',
      image: 'heroInternational',
      pos: '50% 50%',
      summary: 'Structured pre-arrival review, consultation scheduling and surgical care coordination for patients travelling from abroad.',
      highlights: [
        'Pre-visit medical record & imaging review',
        'Coordinated consultation, surgery and recovery timelines',
        'Clear communication for patients and accompanying family',
      ],
      actionLabel: 'International patient guide',
      actionRoute: '#/international-patients',
    },
  ],
}

export const areas = {
  tag: 'Specialities',
  titleLines: ['Areas of Special', 'Interest'],
  /*
   * Arc carousel cards. Areas reuse `items` below; the two technology cards
   * reuse `technology.techs` (see Home.jsx). Subtitles are short summaries of
   * the supplied lists, not new claims.
   */
  cards: [
    { id: 'thyroid', kind: 'area', subtitle: 'Nodules, goitre & cancer', image: 'arcThyroid' },
    { id: 'parathyroid', kind: 'area', subtitle: 'Hyperparathyroidism', image: 'arcParathyroid' },
    { id: 'adrenal', kind: 'area', subtitle: 'Tumours & incidentalomas', image: 'arcAdrenal' },
    { id: 'breast', kind: 'area', subtitle: 'Lumps & breast cancer', image: 'arcBreast' },
    { id: 'ionm', kind: 'tech', title: 'Nerve Monitoring (IONM)', subtitle: 'Nerve function in surgery', image: 'arcIonm' },
    { id: 'spy', kind: 'tech', title: 'SPY Fluorescence Imaging', subtitle: 'Real-time tissue perfusion', image: 'arcSpy' },
  ],
  items: [
    {
      id: 'thyroid',
      title: 'Thyroid Surgery',
      image: 'thyroid',
      list: [
        'Thyroid nodules and goitre',
        'Thyroid cancer',
        'Total and hemithyroidectomy',
        'Completion thyroidectomy',
        'Central and lateral neck dissection',
        'Revision thyroid surgery',
        'Selected minimally invasive and remote-access thyroid procedures',
      ],
    },
    {
      id: 'parathyroid',
      title: 'Parathyroid Surgery',
      image: 'parathyroid',
      list: [
        'Primary hyperparathyroidism',
        'Parathyroid adenoma',
        'Hypercalcaemia due to parathyroid disease',
        'Surgical management of parathyroid disorders',
      ],
    },
    {
      id: 'adrenal',
      title: 'Adrenal Surgery',
      image: 'adrenal',
      list: [
        'Adrenal incidentalomas',
        'Pheochromocytoma',
        'Primary aldosteronism',
        'Cushing syndrome due to adrenal disease',
        'Surgical evaluation of adrenal tumours',
      ],
    },
    {
      id: 'breast',
      title: 'Breast Surgery',
      image: 'breast',
      list: [
        'Breast lumps and benign breast disease',
        'Breast cancer surgery',
        'Breast-conserving surgery',
        'Oncoplastic breast surgery',
        'Evaluation of nipple discharge and other breast symptoms',
      ],
    },
  ],
}

export const technology = {
  tag: 'Advanced Surgical Technology',
  titleLead: 'Advanced Surgical',
  titleRest: 'Technology',
  points: [
    {
      id: 'nerve-id',
      title: 'Nerve identification',
      text: 'The recurrent laryngeal nerve lies close to the thyroid gland and requires careful identification and preservation during thyroid surgery.',
      tech: 'ionm',
      side: 'left',
    },
    {
      id: 'nerve-fn',
      title: 'Nerve function',
      text: 'When indicated, IONM may be used as an adjunct to careful surgical dissection and visual identification of the nerve.',
      tech: 'ionm',
      side: 'left',
    },
    {
      id: 'para-perf',
      title: 'Parathyroid perfusion',
      text: 'In selected cases, fluorescence imaging may help assess perfusion of parathyroid glands.',
      tech: 'spy',
      side: 'right',
    },
    {
      id: 'tissue',
      title: 'Tissue viability',
      text: 'In selected cases, fluorescence imaging may help assess blood supply to selected tissues and tissue viability during surgery.',
      tech: 'spy',
      side: 'right',
    },
  ],
  techs: [
    {
      id: 'ionm',
      title: 'Intraoperative Neuromonitoring (IONM)',
      paragraphs: [
        'The recurrent laryngeal nerve plays an important role in vocal cord movement and voice production. It lies close to the thyroid gland and requires careful identification and preservation during thyroid surgery.',
        'Intraoperative neuromonitoring (IONM) uses specialised equipment to help identify and assess the function of nerves during surgery.',
        'When indicated, IONM may be used as an adjunct to careful surgical dissection and visual identification of the nerve.',
        'It can provide additional information about nerve function during selected thyroid and neck procedures.',
        'IONM does not replace sound surgical technique, but it can be a useful additional tool in appropriate cases.',
      ],
    },
    {
      id: 'spy',
      title: 'SPY Fluorescence Imaging',
      paragraphs: [
        'Fluorescence imaging using indocyanine green (ICG) allows surgeons to assess tissue perfusion during selected surgical procedures.',
        'The SPY fluorescence imaging system can provide real-time visual information about blood flow and tissue perfusion.',
      ],
      listLead: 'In selected cases, fluorescence imaging may help assess:',
      list: ['Perfusion of parathyroid glands', 'Blood supply to selected tissues', 'Tissue viability during surgery'],
      after: [
        'The use of fluorescence imaging depends on the clinical indication, equipment availability and suitability of the procedure.',
      ],
    },
  ],
}

/** Technology showcase: intro, banner and capability rows. Copy drawn from `technology`, `home` and `site` above. */
export const techShowcase = {
  eyebrow: 'Advanced Surgical Technology',
  titleLines: ['Technology that', 'supports careful surgery'],
  capsLink: 'How care unfolds',
  band: {
    pattern: 'heroBackdrop',
    footerTitle: 'Advanced Surgical Technology',
    items: [
      {
        no: '01',
        title: 'Intraoperative Neuromonitoring',
        text: 'Intraoperative neuromonitoring (IONM) uses specialised equipment to help identify and assess the function of nerves during surgery.',
      },
      {
        no: '02',
        title: 'SPY Fluorescence Imaging',
        text: 'The SPY fluorescence imaging system can provide real-time visual information about blood flow and tissue perfusion.',
      },
      {
        no: '03',
        title: 'Sound Surgical Technique',
        text: 'IONM does not replace sound surgical technique, but it can be a useful additional tool in appropriate cases.',
      },
    ],
  },
  story: {
    open:
      'The recurrent laryngeal nerve plays an important role in vocal cord movement and voice production. It lies close to the thyroid gland and requires careful identification and preservation during thyroid surgery.',
    chapters: [],
    close:
      'IONM does not replace sound surgical technique, but it can be a useful additional tool in appropriate cases.',
  },
  banner: [
    {
      value: 'MCh',
      label: 'Surgical super-speciality',
      text: 'Endocrine, thyroid and breast surgeon, with MBBS, MS and MRCS (Edin) from the Royal College of Surgeons of Edinburgh.',
    },
    { value: '4', label: 'Hospital locations', text: 'Consultations across Thiruvananthapuram, Kollam and Attingal.' },
    {
      value: 'IONM',
      label: 'Nerve monitoring',
      text: 'Helps identify and assess nerve function during selected thyroid and neck procedures.',
    },
    {
      value: 'SPY',
      label: 'Fluorescence imaging',
      text: 'Real-time visual information about blood flow and tissue perfusion, including parathyroid glands in selected cases.',
    },
  ],
  process: {
    eyebrow: '4 Clear Steps',
    title: 'Careful Process, Thoughtful Decisions',
    titleLead: 'Careful Process,',
    titleRest: 'Thoughtful Decisions',
    intro: 'From the first conversation to recovery, every stage of care is planned with clarity, evidence and personal attention.',
    image: 'processDoctor',
    steps: [
      {
        no: '01',
        title: 'Specialist Consultation',
        text: 'Discuss your diagnosis, available options and expected outcomes before any decision about surgery.',
      },
      {
        no: '02',
        title: 'Careful Assessment',
        text: 'Evidence-based preoperative assessment for thyroid, parathyroid, adrenal and breast conditions.',
      },
      {
        no: '03',
        title: 'Guided Surgery',
        text: 'When indicated, IONM and SPY fluorescence imaging support careful surgical dissection.',
      },
      {
        no: '04',
        title: 'Recovery & Follow-up',
        text: 'Postoperative care and follow-up arrangements are planned with clarity and personal attention.',
      },
    ],
    ctaBar: 'Specialist surgical care across Kerala hospitals',
    cta: 'Book a Consultation',
  },
  benefits: {
    eyebrow: 'Technology That Supports Care',
    title: 'Advanced Surgical Advantages',
    intro:
      'When indicated, IONM and SPY fluorescence imaging using ICG support careful surgical dissection — providing real-time information on nerve function, blood flow and tissue viability.',
    cards: [
      {
        id: 'ionm',
        kind: 'feature',
        title: 'Nerve Monitoring',
        text: 'IONM helps identify and assess nerve function during selected thyroid and neck procedures.',
      },
      {
        id: 'field',
        kind: 'photo',
        title: 'Surgical Precision',
        image: 'surgicalField',
        pos: '50% 45%',
      },
      {
        id: 'quote',
        kind: 'quote',
        text: 'Technology supports careful dissection — it never replaces sound surgical technique.',
      },
      {
        id: 'spy',
        kind: 'solution',
        title: 'SPY Imaging',
        text: 'Real-time perfusion insight for parathyroid glands and selected tissues using ICG.',
      },
      {
        id: 'care',
        kind: 'photo',
        title: 'Patient-Centred Care',
        image: 'breast',
        pos: '50% 35%',
      },
    ],
  },
}

export const locations = {
  tag: 'Hospitals & Consultation Locations',
  titleLead: 'Hospitals &',
  titleRest: 'Consultation Locations',
  intro:
    'Dr. Rizhin Sooraj provides specialist consultation and surgical care through multiple hospital locations in Kerala.',
  note: 'Please contact the respective hospital or the clinic appointment team to confirm consultation timings, availability and appointment requirements.',
  watermark: 'Thyroid',
  bookCta: 'Book consultation',
  mapCta: 'Get directions',
  items: [
    {
      name: 'Travancore Medicity',
      city: 'Kollam, Kerala',
      label: 'Kollam',
      side: 'Consultation & surgery',
      points: ['Specialist surgical consultation', 'Thyroid, parathyroid & adrenal surgery', 'Breast evaluation & breast surgery'],
    },
    {
      name: 'PRS Hospital',
      city: 'Thiruvananthapuram, Kerala',
      label: 'PRS',
      side: 'Thiruvananthapuram',
      points: ['Outpatient specialist consultation', 'Thyroid nodule & goitre assessment', 'Surgical planning & pre-operative work-up'],
    },
    {
      name: 'SP Medifort Hospital',
      city: 'Thiruvananthapuram, Kerala',
      label: 'Medifort',
      side: 'Thiruvananthapuram',
      points: ['Endocrine & breast surgical care', 'Planned surgery & inpatient care', 'Hospital admission & recovery support'],
    },
    {
      name: 'KTCT Hospital',
      city: 'Attingal, Kerala',
      label: 'Attingal',
      side: 'Consultation & review',
      points: ['Specialist consultation closer to home', 'Investigation review & treatment options', 'Follow-up after surgery'],
    },
  ],
}

/**
 * WhatsApp booking. `whatsapp` = doctor's number in international format, digits only
 * (e.g. '919876543210'). While empty, WhatsApp opens with the message drafted and lets
 * the visitor pick the chat.
 */
export const booking = {
  whatsapp: '917028987297',
  doctor: 'Dr. Rizhin Sooraj',
  greeting: 'Hello Dr. Rizhin Sooraj, I would like to enquire about a consultation.',
  title: 'Book a consultation',
  intro: 'Share a few details. We will open WhatsApp with your request ready to send to Dr. Rizhin Sooraj.',
  submit: 'Continue on WhatsApp',
  footnote: 'Your details are not stored on this website. The clinic team will confirm the final slot on WhatsApp.',
  times: [
    { id: 'morning', label: 'Morning', range: '9 AM – 12 PM' },
    { id: 'afternoon', label: 'Afternoon', range: '12 PM – 4 PM' },
    { id: 'evening', label: 'Evening', range: '4 PM – 7 PM' },
  ],
}

/** Site navigation (fixed bar over the hero). `target` = section id on Home; `contact` resolves per page. */
export const heroNav = [
  { label: 'About', target: 'about' },
  { label: 'Specialities', target: 'areas' },
  { label: 'Technology', target: 'technology' },
  { label: 'Hospitals', target: 'locations' },
  { label: 'International', href: '#/international-patients' },
  { label: 'Contact', target: 'contact' },
]

/** Nav shown on the International Patients page — its own sections only. */
export const intlNav = [
  { label: 'Journey', target: 'ip-journey' },
  { label: 'Documents', target: 'ip-docs' },
  { label: 'Planning', target: 'ip-plan' },
  { label: 'Contact', target: 'ip-contact' },
]

/** Full-bleed photographic hero. Every line below restates facts already given on this site. */
export const heroContent = {
  cta: 'Book a Consultation',
  title: 'Dr. Rizhin Sooraj',
  role: 'Endocrine, Thyroid & Breast Surgeon',
  qualifications: 'MBBS · MS · MRCS (Edin) · MCh',
  intro: 'Specialist surgical care. Personal attention. Thoughtful decisions.',
  background: {
    src: '/images/hero-abstract-3d.jpg',
    srcSmall: '/images/hero-abstract-3d.jpg',
  },
  pills: [
    { label: 'Thyroid Surgery', target: 'areas' },
    { label: 'Parathyroid Surgery', target: 'areas' },
    { label: 'Adrenal Surgery', target: 'areas' },
    { label: 'Breast Surgery', target: 'areas' },
    { label: 'IONM & SPY', target: 'technology' },
  ],
  /** Hero feature card (content.md) */
  bento: [
    {
      kind: 'feature',
      title: 'International Patients',
      text: 'Specialist care in Kerala — help coordinating consultations, records review and treatment planning.',
      route: '#/international-patients',
    },
  ],
}

export const floatBar = {
  text: 'Specialist surgical care. Personal attention. Thoughtful decisions.',
  cta: 'Book a Consultation',
}

export const international = {
  title: 'International Patients',
  subtitle: 'Specialist Surgical Care in Kerala, India',
  focus: 'Thyroid · Parathyroid · Adrenal · Breast',
  bookCta: 'Book a Consultation',
  heroLinks: [
    { value: '06', label: 'Treatment Journey', target: 'ip-journey' },
    { value: '07', label: 'Documents to Share', target: 'ip-docs' },
    { value: 'Enquire', label: 'International Patients', target: 'ip-contact' },
  ],
  prepTitleLead: 'Documents &',
  prepTitleRest: 'Planning Your Visit',
  documentsLabel: 'Records',
  documentsNote: 'Share before you travel',
  documentsCta: 'Share on WhatsApp',
  documentsMessage: 'Hello, I am an international patient and would like to share my medical records for review.',
  planningLabel: 'Visit',
  planningNote: 'Consultation, treatment & review',
  contactMessage: 'Hello, I am an international patient and would like to enquire about a consultation with Dr. Rizhin Sooraj.',
  /** International enquiry email — shown as a button once set. */
  email: '',
  paragraphs: [
    'Dr. Rizhin Sooraj welcomes enquiries from international patients seeking specialist evaluation and surgical treatment for thyroid, parathyroid, adrenal and breast conditions.',
    'Patients travelling from abroad can receive assistance with coordinating consultations, reviewing medical records and planning their treatment journey.',
  ],
  offerTag: 'What We Offer',
  offerTitleLead: 'Care arranged',
  offerTitleRest: 'for patients travelling from abroad',
  offers: [
    {
      title: 'Specialist evaluation',
      text: 'Consultation for thyroid, parathyroid, adrenal and breast conditions, with clear discussion of diagnosis, options and expected outcomes.',
    },
    {
      title: 'Records & coordination',
      text: 'Help reviewing medical records before travel, and coordinating consultations, investigations and surgical planning where appropriate.',
    },
    {
      title: 'Surgery & follow-up',
      text: 'When surgery is recommended, hospital arrangements, expected admission and postoperative follow-up can be planned before you return home.',
    },
  ],
  journeyTag: 'Your Treatment Journey',
  journeyTitleLead: 'Your Treatment',
  journeyTitleRest: 'Journey',
  journey: [
    { no: '1', title: 'Initial Enquiry', text: 'Contact our team with your medical concern and preferred dates of travel.' },
    {
      no: '2',
      title: 'Medical Record Review',
      text: 'Share your available medical records, including imaging, laboratory reports, biopsy or FNAC reports and previous treatment details.',
    },
    {
      no: '3',
      title: 'Specialist Consultation',
      text: 'A consultation will be arranged to discuss your diagnosis, further investigations and possible treatment options.',
    },
    {
      no: '4',
      title: 'Treatment Planning',
      text: 'If surgery is recommended, the proposed procedure, hospital arrangements, expected admission and estimated costs can be discussed.',
    },
    {
      no: '5',
      title: 'Hospital Admission & Surgery',
      text: 'Surgical treatment will be planned according to your clinical condition and the availability of appropriate hospital facilities.',
    },
    {
      no: '6',
      title: 'Recovery & Follow-up',
      text: 'Postoperative care and follow-up arrangements will be discussed before you return home.',
    },
  ],
  documentsTag: 'Documents to Share',
  documents: [
    'Passport identification page',
    'Previous medical records',
    'Ultrasound, CT or MRI reports',
    'FNAC or biopsy reports',
    'Relevant blood investigations',
    'Previous operation notes, if applicable',
    'Current medication list',
  ],
  planningTag: 'Planning Your Visit',
  planning: [
    'Our team can help coordinate medical appointments and provide information regarding hospital admission, expected duration of stay and follow-up requirements.',
    'International patients are advised to plan sufficient time in India for consultation, investigations, treatment and postoperative review.',
    'Medical visa requirements, travel arrangements and accommodation should be confirmed independently with the appropriate authorities and service providers.',
  ],
  contactTag: 'Contact for International Patient Enquiries',
  contactLead:
    'Please contact our international patient coordination team for appointment scheduling and treatment enquiries.',
  contacts: [
    { label: 'Email', value: '[International patient email]' }, // PLACEHOLDER
    { label: 'WhatsApp', value: '[International patient contact]' }, // PLACEHOLDER
  ],
  closing: 'We look forward to helping you make informed decisions about your surgical care.',
}
