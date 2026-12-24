// Central editable content & configuration for Aarohan Institute (Demo Showcase).
// Replace sample placeholders with verified institute details before live deployment.

export const siteData = {
  brand: {
    name: 'Aarohan Institute',
    tagline: 'Structured academic mentorship and competitive exam preparation.',
    demoNotice: 'Demo showcase — editable placeholders shown until verified institute details are supplied.',
    copyrightYear: new Date().getFullYear()
  },

  navLinks: [
    { label: 'Programs', href: '#courses', id: 'courses' },
    { label: 'Results', href: '#results', id: 'results' },
    { label: 'Faculty', href: '#faculty', id: 'faculty' },
    { label: 'Admissions', href: '#contact', id: 'contact' }
  ],

  contact: {
    phoneDisplay: '+91 98XXX XXXXX (Demo Placeholder)',
    phoneHref: 'tel:+919800000000',
    whatsappNumber: '919800000000',
    whatsappDefaultMessage:
      'Hello Aarohan Institute team, I explored your website demo and would like to book a diagnostic session.',
    email: 'admissions@aarohan-demo.example',
    address: 'Academic Plaza, Sector 14, Demo City — 110001 (Replace with Campus Address)',
    timings: 'Mon – Sat · 8:30 AM – 7:30 PM',
    // Set formEndpoint (e.g. Formspree URL or custom REST endpoint) when connecting a live backend.
    formEndpoint: ''
  },

  socialLinks: [
    { label: 'Instagram', href: '#contact', platform: 'instagram' },
    { label: 'YouTube', href: '#contact', platform: 'youtube' },
    { label: 'LinkedIn', href: '#contact', platform: 'linkedin' }
  ],

  hero: {
    brandLabel: 'Aarohan Institute',
    headline: 'Clarity that builds top ranks.',
    headlineLines: ['Clarity that builds', 'top ranks.'],
    supportingText:
      'Structured mentorship, concept-focused learning and consistent academic guidance designed to help students excel in competitive examinations.',
    primaryCta: 'Book a Diagnostic Session',
    secondaryCta: 'Explore Programs',
    highlights: [
      {
        id: 'batches',
        title: 'Small Batch Learning',
        subtitle: 'Focused academic cohorts'
      },
      {
        id: 'mentorship',
        title: 'Dedicated Faculty Mentorship',
        subtitle: 'Subject specialists'
      },
      {
        id: 'practice',
        title: 'Regular Practice & Assessment',
        subtitle: 'Structured error diagnostics'
      }
    ]
  },

  courses: [
    {
      id: 'jee',
      trackNumber: '01',
      title: 'JEE Preparation',
      badge: 'Engineering Track · Demo Program',
      shortDescription:
        'Rigorous multi-concept engineering entrance training combining deep theoretical clarity, derivations, and timed test diagnostics.',
      subjects: ['Physics', 'Chemistry', 'Mathematics'],
      highlights: [
        'Structured modules progressing from fundamentals to advanced problems',
        'Cumulative CBT-style mock tests with detailed error reviews',
        'Dedicated doubt sessions for mechanics, calculus, and organic synthesis'
      ],
      schedulePlaceholder: 'Sample Format: 1-Year / 2-Year Integrated Batches',
      image: '/images/course-jee.jpg',
      imageAlt: 'Focused STEM study setup with notebooks and reference books'
    },
    {
      id: 'foundation',
      trackNumber: '02',
      title: 'Foundation Program',
      badge: 'Classes 8 – 10 · Demo Track',
      shortDescription:
        'Early analytical mastery bridging school academics with Olympiad reasoning and future competitive problem-solving.',
      subjects: ['Mathematics', 'Physics', 'Chemistry', 'Mental Ability'],
      highlights: [
        'Concept-first sessions aligned with school curriculum',
        'Weekly logic drills and foundational Olympiad problem sheets',
        'Regular parent-mentor academic progress briefings'
      ],
      schedulePlaceholder: 'Sample Format: 3–4 Days / Week (Editable)',
      image: '/images/course-foundation.jpg',
      imageAlt: 'Students taking notes in a quiet classroom session'
    },
    {
      id: 'neet',
      trackNumber: '03',
      title: 'NEET Preparation',
      badge: 'Medical Track · Demo Program',
      shortDescription:
        'Precision-focused medical entrance preparation anchored in NCERT mastery, conceptual recall, and accuracy under time limits.',
      subjects: ['Biology (Botany & Zoology)', 'Chemistry', 'Physics'],
      highlights: [
        'Line-by-line NCERT conceptual mapping and diagram reinforcement',
        'High-frequency assertion-reasoning and numerical practice drills',
        'Full-syllabus mock test series with topic-level accuracy reviews'
      ],
      schedulePlaceholder: 'Sample Format: Morning & Evening Batch Options',
      image: '/images/course-neet.jpg',
      imageAlt: 'Science student conducting microscope research in a laboratory'
    }
  ],

  whyAarohan: {
    eyebrow: 'Why Aarohan',
    heading: 'Built around the way students learn.',
    intro:
      'Strong examination performance grows out of daily clarity, attentive mentorship, and deliberate review—never last-minute memorization.',
    images: {
      primary: {
        src: '/images/about-classroom.jpg',
        alt: 'Educator mentoring students inside an interactive classroom',
        caption: 'Guided classroom dialogue & concept verification'
      },
      secondary: {
        src: '/images/about-library.webp',
        alt: 'Quiet academic library desk with open reference books',
        caption: 'Structured self-study & curated practice modules'
      }
    },
    principles: [
      {
        number: '01',
        title: 'Concept Clarity',
        description:
          'First-principles derivations and visual explanations ensure students understand why a method works before applying shortcuts.',
        icon: 'Compass'
      },
      {
        number: '02',
        title: 'Personal Mentorship',
        description:
          'Measured batch sizes and accessible faculty mentors ensure every question is resolved promptly without hesitation.',
        icon: 'UserCheck'
      },
      {
        number: '03',
        title: 'Structured Practice',
        description:
          'Carefully sequenced daily problem sets transition steadily from core NCERT concepts to multi-step competitive challenges.',
        icon: 'Layers'
      },
      {
        number: '04',
        title: 'Consistent Assessment',
        description:
          'Regular topic evaluations paired with calm post-test error diagnostics turn weak chapters into reliable scoring strengths.',
        icon: 'CheckCircle2'
      }
    ]
  },

  results: {
    eyebrow: 'Results & Outcomes (Editable Demo)',
    heading: 'Progress worth celebrating.',
    subtitle:
      'Sample metrics and illustrative student achievement cards below demonstrate layout and structure until verified institute records are added.',
    counters: [
      {
        id: 'mentored',
        value: 1200,
        suffix: '+',
        label: 'Students Mentored (Demo)',
        note: 'Replace with verified enrolment count'
      },
      {
        id: 'tests',
        value: 48,
        suffix: '+',
        label: 'Assessments / Year (Demo)',
        note: 'Sample testing cadence'
      },
      {
        id: 'ratio',
        value: 25,
        prefix: '1:',
        suffix: '',
        label: 'Sample Batch Ratio',
        note: 'Editable cohort benchmark'
      },
      {
        id: 'sessions',
        value: 96,
        suffix: '%',
        label: 'Doubt Resolution (Demo)',
        note: 'Sample service target'
      }
    ],
    toppers: [
      {
        id: 'student-1',
        name: 'Aarav Kulkarni (Sample)',
        exam: 'JEE Preparation Track',
        achievement: 'Demo Placeholder — 99.4%ile',
        quote: 'Daily error journals turned difficult mechanics topics into consistent scoring areas.',
        image: '/images/student-1.jpg',
        imageAlt: 'Portrait of male student smiling in academic setting'
      },
      {
        id: 'student-2',
        name: 'Ananya Sharma (Sample)',
        exam: 'NEET Preparation Track',
        achievement: 'Demo Placeholder — 685 / 720',
        quote: 'Structured NCERT line-by-line testing made biology revision calm and systematic.',
        image: '/images/student-2.jpg',
        imageAlt: 'Portrait of female student holding academic books'
      },
      {
        id: 'student-3',
        name: 'Rohan Deshmukh (Sample)',
        exam: 'Foundation Program',
        achievement: 'Demo Placeholder — Stage-1 Qualifier',
        quote: 'Understanding why formulas work gave me real confidence in Olympiad problems.',
        image: '/images/student-3.jpg',
        imageAlt: 'Portrait of focused male student studying on campus'
      },
      {
        id: 'student-4',
        name: 'Meera Iyer (Sample)',
        exam: 'JEE Preparation Track',
        achievement: 'Demo Placeholder — Top 1% Cohort',
        quote: 'Small-group doubt sessions cleared months of confusion in organic chemistry.',
        image: '/images/student-4.jpg',
        imageAlt: 'Portrait of female student smiling with textbooks'
      }
    ]
  },

  faculty: {
    eyebrow: 'Faculty (Sample Profiles)',
    heading: 'Guidance that makes a difference.',
    subtitle:
      'Editable educator profiles designed to showcase subject specialists, academic credentials, and mentoring philosophy.',
    members: [
      {
        id: 'fac-1',
        name: 'Prof. R. K. Verma (Sample)',
        subject: 'Physics — Mechanics & Electrodynamics',
        qualification: 'Editable Qualification Placeholder · 12+ Yrs Demo',
        bio: 'Focuses on intuitive free-body visualization and clear physical reasoning to simplify complex JEE & NEET problems.',
        image: '/images/faculty-1.jpg',
        imageAlt: 'Senior physics professor standing in front of an academic board'
      },
      {
        id: 'fac-2',
        name: 'Dr. Kavita Nair (Sample)',
        subject: 'Biology & Organic Chemistry',
        qualification: 'Editable Qualification Placeholder · Curriculum Lead Demo',
        bio: 'Specializes in structured NCERT concept mapping, reaction mechanisms, and systematic retention frameworks for medical aspirants.',
        image: '/images/faculty-2.jpg',
        imageAlt: 'Female academic educator portrait in a bright classroom'
      },
      {
        id: 'fac-3',
        name: 'Prof. Siddharth Rao (Sample)',
        subject: 'Mathematics — Calculus & Algebra',
        qualification: 'Editable Qualification Placeholder · Foundation & JEE Demo',
        bio: 'Guides students from foundational algebraic fluency to multi-step graphical and calculus problem solving under timed conditions.',
        image: '/images/faculty-3.jpg',
        imageAlt: 'Mathematics mentor working at a study desk with textbooks'
      }
    ]
  },

  testimonials: {
    eyebrow: 'Student Stories (Sample)',
    heading: 'Real journeys. Meaningful progress.',
    subtitle:
      'Illustrative student perspectives ready to be replaced with verified reflections from your cohorts and parents.',
    items: [
      {
        id: 'test-1',
        studentName: 'Kabir Malhotra (Sample Student)',
        course: 'JEE Preparation',
        tag: 'Sample Story · Replace with Verified Feedback',
        quote:
          'Before joining a structured batch, physics felt like memorizing disconnected equations. Breaking each chapter down to core principles changed how I approached every test.',
        image: '/images/student-5.jpg',
        imageAlt: 'Portrait of Kabir Malhotra sample student'
      },
      {
        id: 'test-2',
        studentName: 'Priya Menon (Sample Student)',
        course: 'NEET Preparation',
        tag: 'Sample Story · Replace with Verified Feedback',
        quote:
          'What helped most was the post-test feedback cycle. Every weekend evaluation was followed by a calm review of slip-ups versus conceptual gaps.',
        image: '/images/student-6.jpg',
        imageAlt: 'Portrait of Priya Menon sample student'
      },
      {
        id: 'test-3',
        studentName: 'Devansh Joshi (Sample Student)',
        course: 'Foundation Program',
        tag: 'Sample Story · Replace with Verified Feedback',
        quote:
          'Starting early in Class 9 gave me a steady advantage. School science became effortless and my speed in mathematics improved week by week.',
        image: '/images/student-1.jpg',
        imageAlt: 'Portrait of Devansh Joshi sample student'
      }
    ]
  },

  cta: {
    eyebrow: 'Admissions',
    heading: 'Your next chapter starts with clarity.',
    supportingText:
      'Take the first step towards your academic goals. Connect with Aarohan Institute and discover the right learning path.',
    primaryButton: 'Book a Diagnostic Session',
    whatsappButton: 'Contact on WhatsApp'
  }
};

export function getWhatsAppUrl(customMessage) {
  const num = siteData.contact.whatsappNumber;
  const text = encodeURIComponent(customMessage || siteData.contact.whatsappDefaultMessage);
  return `https://wa.me/${num}?text=${text}`;
}
