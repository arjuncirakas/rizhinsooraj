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
    src: '/images/process-doctor.png',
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
  arcPth: {
    src: '/images/arc-pth.jpg',
    alt: 'Gloved hand loading a sample cartridge into a compact intraoperative PTH analyser',
  },
  arcSlnb: {
    src: '/images/arc-slnb.jpg',
    alt: 'Fluorescence probe over a draped surgical field, with a glowing lymph node on the monitor and blue dye on the tray',
  },
  arcVabb: {
    src: '/images/arc-vabb.jpg',
    alt: 'Handheld vacuum-assisted biopsy device beside an ultrasound probe and monitor',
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
  phone: '+91 70289 87297',
  social: { instagram: 'https://www.instagram.com/dr.rizhinsooraj/', facebook: '', linkedin: '' },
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
  /** “What Do We Offer” strip — left rail + five surgical speciality cards. */
  offer: {
    title: 'What Do We Offer',
    cta: 'Book a Consultation',
    ctaTarget: 'contact',
    featuredIds: ['thyroid-offer', 'parathyroid-offer', 'breast-offer', 'salivary-offer', 'adrenal-offer'],
  },
  defaultActive: 0,
  cards: [
    {
      id: 'thyroid-offer',
      pill: 'Endocrine Surgery',
      title: 'Thyroid Surgery',
      featureLine: 'Thyroid Surgery',
      cta: 'Learn more',
      target: 'locations',
      image: 'arcThyroid',
      pattern: 'offerPattern',
      pos: '50% 30%',
      summary: 'Specialist surgical management for thyroid nodules, goitre, thyroid cancer and complex or revision thyroid conditions.',
      highlights: [
        'Thyroid nodules, goitre & thyroid cancer',
        'Total, hemithyroidectomy & completion thyroidectomy',
        'Central & lateral neck dissection, revision & selected remote-access procedures',
      ],
      actionLabel: 'Book a consultation',
      actionTarget: 'locations',
    },
    {
      id: 'parathyroid-offer',
      pill: 'Endocrine Surgery',
      title: 'Parathyroid Surgery',
      cta: 'Learn more',
      target: 'locations',
      image: 'arcParathyroid',
      pos: '50% 35%',
      summary: 'Focused evaluation and surgical treatment for parathyroid disorders and hypercalcaemia due to parathyroid disease.',
      highlights: [
        'Primary hyperparathyroidism',
        'Parathyroid adenoma localisation & excision',
        'Hypercalcaemia due to parathyroid disease',
      ],
      actionLabel: 'Book a consultation',
      actionTarget: 'locations',
    },
    {
      id: 'breast-offer',
      pill: 'Breast Care',
      title: 'Breast Surgery',
      cta: 'Learn more',
      target: 'locations',
      image: 'arcBreast',
      pos: '50% 35%',
      summary: 'Comprehensive evaluation and surgical care for benign breast disease and breast cancer with a focus on oncological safety and cosmesis.',
      highlights: [
        'Breast lumps, nipple discharge & benign breast disease',
        'Breast cancer surgery & breast-conserving surgery',
        'Oncoplastic breast surgery',
      ],
      actionLabel: 'Book a consultation',
      actionTarget: 'locations',
    },
    {
      id: 'salivary-offer',
      pill: 'Head & Neck',
      title: 'Salivary Gland Surgery',
      cta: 'Learn more',
      target: 'locations',
      image: 'arcIonm',
      pos: '50% 40%',
      summary: 'Careful surgical management of benign and malignant salivary gland conditions with attention to nerve preservation.',
      highlights: [
        'Parotid & submandibular gland tumours and swellings',
        'Careful dissection with facial nerve preservation',
        'Preoperative evaluation and tailored surgical planning',
      ],
      actionLabel: 'Book a consultation',
      actionTarget: 'locations',
    },
    {
      id: 'adrenal-offer',
      pill: 'Endocrine Surgery',
      title: 'Adrenal Surgery',
      cta: 'Learn more',
      target: 'locations',
      image: 'arcAdrenal',
      pos: '50% 35%',
      summary: 'Specialist surgical evaluation and management of functional and non-functional adrenal tumours.',
      highlights: [
        'Adrenal incidentalomas & surgical evaluation of adrenal tumours',
        'Pheochromocytoma & primary aldosteronism',
        'Cushing syndrome due to adrenal disease',
      ],
      actionLabel: 'Book a consultation',
      actionTarget: 'locations',
    },
  ],
}

export const areas = {
  tag: 'Specialities',
  titleLines: ['Areas of', 'Specialities'],
  /*
   * Arc carousel cards. Areas reuse `items` below; the two technology cards
   * reuse `technology.techs` (see Home.jsx). Subtitles are short summaries of
   * the supplied lists, not new claims.
   */
  cards: [
    {
      id: 'ionm',
      kind: 'tech',
      title: 'Nerve Monitoring (IONM)',
      fullTitle: 'Intraoperative Neuromonitoring (IONM)',
      subtitle: 'Nerve function in surgery',
      image: 'arcIonm',
      paragraphs: ['Real-time monitoring to help identify and assess the function of nerves during thyroid surgery.'],
    },
    {
      id: 'icg',
      kind: 'tech',
      title: 'ICG Parathyroid Imaging',
      fullTitle: 'ICG Camera-Based Parathyroid Identification',
      subtitle: 'Gland identification',
      image: 'arcSpy',
      paragraphs: [
        'Indocyanine Green (ICG) fluorescence imaging for identification of parathyroid glands and assessment of their vascularity.',
      ],
    },
    {
      id: 'pth',
      kind: 'tech',
      title: 'Intraoperative PTH',
      fullTitle: 'Intraoperative PTH Monitoring',
      subtitle: 'Confirms adenoma removal',
      image: 'arcPth',
      paragraphs: [
        'Rapid measurement of parathyroid hormone (PTH) during surgery to confirm successful removal of a parathyroid adenoma.',
      ],
    },
    {
      id: 'sentinel',
      kind: 'tech',
      title: 'Sentinel Node Mapping',
      fullTitle: 'Dual-Dye Sentinel Lymph Node Mapping',
      subtitle: 'Dual-dye staging',
      image: 'arcSlnb',
      paragraphs: [
        'Combined methylene blue and Indocyanine Green (ICG) technique for sentinel lymph node identification and staging, which increases the sensitivity of lymph node assessment in breast cancer surgery.',
      ],
    },
    {
      id: 'vabb',
      kind: 'tech',
      title: 'Vacuum Breast Biopsy',
      fullTitle: 'Vacuum-Assisted Breast Biopsy (VABB)',
      subtitle: 'Image-guided biopsy',
      image: 'arcVabb',
      paragraphs: [
        'Minimally invasive, image-guided vacuum-assisted biopsy for diagnosis and removal of selected benign breast lesions, often without conventional open surgery.',
      ],
    },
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

/** Instagram reel marquee shown over the 3D stage on Home. `cover` (optional) is a /public image path per reel. */
/** Doctor's direct channels. Empty `email` / `facebook` render as "coming soon". */
export const doctorContact = {
  phone: '+917028987297',
  phoneLabel: '+91 70289 87297',
  whatsapp: '917028987297',
  email: '',
  instagram: 'https://www.instagram.com/dr.rizhinsooraj/',
  instagramHandle: '@dr.rizhinsooraj',
  facebook: '',
}

/** Contact bars shared by Home and International. `waText` pre-fills the WhatsApp message. */
export function contactSteps({ waText = '', phoneNote = 'Appointments and consultation enquiries', emailNote = 'Share reports and detailed queries' } = {}) {
  const c = doctorContact
  const wa = `https://wa.me/${c.whatsapp}${waText ? `?text=${encodeURIComponent(waText)}` : ''}`
  return [
    {
      no: '01',
      icon: 'phone',
      label: 'Call or WhatsApp',
      value: c.phoneLabel,
      note: phoneNote,
      actions: [
        { icon: 'phone', label: 'Call', href: `tel:${c.phone}` },
        { icon: 'whatsapp', label: 'WhatsApp', href: wa, external: true },
      ],
    },
    {
      no: '02',
      icon: 'mail',
      label: 'Email',
      value: c.email || 'Email address coming soon',
      note: emailNote,
      href: c.email ? `mailto:${c.email}` : '',
    },
    {
      no: '03',
      icon: 'instagram',
      label: 'Instagram',
      value: c.instagramHandle,
      note: 'Patient education and updates',
      href: c.instagram,
      external: true,
    },
    {
      no: '04',
      icon: 'facebook',
      label: 'Facebook',
      value: c.facebook ? 'Dr. Rizhin Sooraj' : 'Facebook page coming soon',
      note: 'News, events and announcements',
      href: c.facebook,
      external: true,
    },
  ]
}

export const instagram = {
  handle: 'dr.rizhinsooraj',
  profile: 'https://www.instagram.com/dr.rizhinsooraj/',
  eyebrow: 'On Instagram',
  title: 'Follow @dr.rizhinsooraj',
  cta: 'Visit profile',
  watch: 'Watch reel',
  reels: [
    'DfXGIecEaGN', 'Df6XtmMH2zM', 'DgSifp5NgzH', 'Dgh3q6VhXmD', 'DgxSLmMsa8A', 'DhIaca2BbV8', 'DeJvCenDNBs',
    'DePEDJpEkyz', 'Deb0j28AjSK', 'DgZ8tAISA7C', 'Dgml34QgEOz', 'DeEz9cmpqAh', 'Dd9U-6NChqi', 'DgsXXv4CRBl',
  ].map((id) => ({ id, url: `https://www.instagram.com/reel/${id}/`, cover: `/images/reels/${id}.jpg` })),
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
    eyebrow: 'Get in Touch',
    title: 'Connect with Dr. Rizhin Sooraj',
    titleLead: 'Connect with',
    titleRest: 'Dr. Rizhin Sooraj',
    intro: 'For appointments, second opinions or questions about your reports, reach the doctor directly through any of these channels.',
    image: 'processDoctor',
    steps: contactSteps(),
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
  { label: 'Specialities', target: 'areas' },
  { label: 'Offerings', target: 'about' },
  { label: 'Reels', target: 'technology' },
  { label: 'Connect', target: 'tech-capabilities' },
  { label: 'Hospitals', target: 'locations' },
  { label: 'International', href: '#/international-patients' },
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
  subtitle: 'Specialist Surgical Care in Kerala, India',
  focus: 'Thyroid · Parathyroid · Adrenal · Breast',
  bookCta: 'Book a Consultation',
  bookText: 'Help with consultations, records review and treatment planning before you travel.',
  journeyTag: '6 Clear Steps',
  journeyTitleLead: 'Your Treatment',
  journeyTitleRest: 'Journey',
  journey: [
    { no: '01', title: 'Initial Enquiry', text: 'Share your medical concern and preferred travel dates.' },
    { no: '02', title: 'Records Review', text: 'Send imaging, lab, biopsy or FNAC reports and previous treatment details.' },
    { no: '03', title: 'Specialist Consultation', text: 'Discuss your diagnosis, further investigations and treatment options.' },
    { no: '04', title: 'Treatment Planning', text: 'If surgery is advised, review the procedure, hospital stay and estimated costs.' },
    { no: '05', title: 'Admission & Surgery', text: 'Surgery is planned around your condition and the right hospital facilities.' },
    { no: '06', title: 'Recovery & Follow-up', text: 'Postoperative care and follow-up are arranged before you return home.' },
  ],
  prepTitleLead: 'Documents &',
  prepTitleRest: 'Planning Your Visit',
  documentsLabel: 'Records',
  documentsTag: 'Documents to Share',
  documentsNote: 'Share before you travel',
  documentsCta: 'Share on WhatsApp',
  documentsMessage: 'Hello, I am an international patient and would like to share my medical records for review.',
  documents: [
    'Passport identification page',
    'Previous medical records',
    'Ultrasound, CT or MRI reports',
    'FNAC or biopsy reports',
    'Relevant blood investigations',
    'Previous operation notes',
    'Current medication list',
  ],
  planningLabel: 'Visit',
  planningTag: 'Planning Your Visit',
  planningNote: 'Consultation, treatment & review',
  planning: [
    'Appointments, admission and length of stay coordinated for you',
    'Allow time for consultation, investigations, surgery and review',
    'Confirm visa, travel and accommodation independently',
  ],
  contactTag: 'Get in Touch',
  contactTitleLead: 'International',
  contactTitleRest: 'Patient Enquiries',
  contactLead: 'Reach Dr. Rizhin Sooraj directly to schedule a consultation or share your reports before you travel.',
  contactMessage: 'Hello, I am an international patient and would like to enquire about a consultation with Dr. Rizhin Sooraj.',
}
