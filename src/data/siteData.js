// Central editable content & configuration for Aarohan Institute (Demo Showcase).
// Replace sample placeholders with verified institute details before live deployment.

export const siteData = {
  brand: {
    name: 'Aarohan Institute',
    tagline: 'Structured Academic Mentorship & Competitive Exam Preparation',
    demoNotice: 'Demo Showcase — Illustrative placeholders shown until institute details are supplied',
    admissionsBadge: 'Admissions 2026–27',
    copyrightYear: new Date().getFullYear(),
    logoSubtext: 'ACADEMIC EXCELLENCE'
  },

  navLinks: [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Courses', href: '#courses', id: 'courses' },
    { label: 'Results', href: '#results', id: 'results' },
    { label: 'Faculty', href: '#faculty', id: 'faculty' },
    { label: 'Contact', href: '#contact', id: 'contact' }
  ],

  contact: {
    phoneDisplay: '+91 98XXX XXXXX (Demo Placeholder)',
    phoneHref: 'tel:+919800000000',
    whatsappNumber: '919800000000', // Replace with institute WhatsApp number in country-code format without '+'
    whatsappDefaultMessage:
      'Hello Aarohan Institute team, I explored your website demo and would like to know more about admissions and course batches.',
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
    admissionsLabel: 'Admissions 2026–27 · Academic Session Demo',
    headline: 'Excellence Is Not An Accident.',
    supportingText:
      'It is built through discipline, dedication and the right guidance.',
    primaryCta: 'Explore Courses',
    secondaryCta: 'Start Your Journey',
    plateCaption: 'Fig. I — Championship Honor & Merit Laurels'
  },

  trustHighlights: [
    {
      id: 'guidance',
      numeral: 'I',
      title: 'Expert Guidance',
      description: 'Structured mentorship from dedicated subject specialists.'
    },
    {
      id: 'concepts',
      numeral: 'II',
      title: 'Concept-Based Learning',
      description: 'First-principles clarity before problem-solving speed.'
    },
    {
      id: 'practice',
      numeral: 'III',
      title: 'Regular Practice',
      description: 'Daily problem sets and disciplined test reviews.'
    },
    {
      id: 'mentorship',
      numeral: 'IV',
      title: 'Personal Mentorship',
      description: 'Individual progress tracking and doubt-clearing support.'
    }
  ],

  courses: [
    {
      id: 'jee',
      trackNumber: '01',
      title: 'JEE Preparation',
      badge: 'Engineering Track · Demo Program',
      shortDescription:
        'Rigorous multi-concept engineering entrance training combining deep theory, multi-step derivations and timed analysis.',
      subjects: ['Physics', 'Chemistry', 'Mathematics'],
      highlights: [
        'Structured modules progressing from core NCERT to advanced problems',
        'Cumulative CBT-style mock examinations with error diagnostics',
        'Dedicated doubt clinics for mechanics, calculus and organic synthesis'
      ],
      schedulePlaceholder: 'Sample Format: 1-Year / 2-Year Integrated Batches',
      image: '/images/course-jee.jpg',
      imageAlt: 'Focused STEM study setup with notebooks, derivations and engineering reference books'
    },
    {
      id: 'foundation',
      trackNumber: '02',
      title: 'Foundation Program',
      badge: 'Classes 8 – 10 · Demo Track',
      shortDescription:
        'Early analytical mastery that bridges school boards with Olympiad and future entrance problem-solving.',
      subjects: ['Mathematics', 'Physics', 'Chemistry', 'Mental Ability'],
      highlights: [
        'Concept-first classroom sessions aligned with school curriculum',
        'Weekly logic drills & foundational Olympiad problem sheets',
        'Regular parent-mentor academic progress briefings'
      ],
      schedulePlaceholder: 'Sample Format: 3–4 Days / Week (Editable)',
      image: '/images/course-foundation.jpg',
      imageAlt: 'Students taking notes at classroom desks during a foundation study session'
    },
    {
      id: 'neet',
      trackNumber: '03',
      title: 'NEET Preparation',
      badge: 'Medical Track · Demo Program',
      shortDescription:
        'Precision-focused medical entrance preparation anchored in NCERT mastery, conceptual recall and speed-accuracy balance.',
      subjects: ['Biology (Botany & Zoology)', 'Chemistry', 'Physics'],
      highlights: [
        'Line-by-line NCERT conceptual mapping and diagram reinforcement',
        'High-frequency assertion-reasoning and numerical practice drills',
        'Full-syllabus mock test series with topic-level accuracy reviews'
      ],
      schedulePlaceholder: 'Sample Format: Morning & Evening Batch Options',
      image: '/images/course-neet.jpg',
      imageAlt: 'Science student working with a microscope in a biology and chemistry laboratory'
    }
  ],

  whyChooseUs: {
    eyebrow: 'The Aarohan Ethos',
    heading: 'More Than Just Classroom Learning.',
    intro:
      'Consistent ranks are built through daily intellectual discipline, clear mental models and attentive scholarly mentorship—never last-minute cramming.',
    images: {
      primary: {
        src: '/images/about-classroom.jpg',
        alt: 'Educator mentoring students inside an interactive academic classroom',
        caption: 'PLATE 01 — Guided classroom dialogue & concept verification'
      },
      secondary: {
        src: '/images/about-library.webp',
        alt: 'Quiet academic library and structured study desk with open reference books',
        caption: 'PLATE 02 — Disciplined self-study & curated practice archives'
      }
    },
    pillars: [
      {
        number: '01',
        title: 'Experienced Faculty',
        tag: 'Scholarly Pedigree',
        description:
          'Concept delivery led by dedicated subject mentors who break complex derivations into intuitive, memorable steps.'
      },
      {
        number: '02',
        title: 'Structured Learning',
        tag: 'Sequenced Rigour',
        description:
          'Carefully sequenced syllabi, graded practice sheets and revision milestones ensure zero gaps across the academic calendar.'
      },
      {
        number: '03',
        title: 'Regular Assessments',
        tag: 'Diagnostic Precision',
        description:
          'Topic quizzes and full-length simulated tests paired with post-test error analysis transform exam pressure into calm execution.'
      },
      {
        number: '04',
        title: 'Individual Attention',
        tag: 'Focused Cohorts',
        description:
          'Measured batch sizes and dedicated one-on-one doubt-clearing hours ensure every student progresses with clarity.'
      }
    ]
  },

  results: {
    eyebrow: 'Academic Outcomes (Demo Showcase)',
    heading: 'Every Effort Moves You Forward.',
    subtitle:
      'Illustrative metrics, cohort progression records and sample student spotlights demonstrate how verified institute honours can be presented.',
    counters: [
      {
        id: 'mentored',
        value: 1200,
        suffix: '+',
        label: 'Students Mentored (Sample)',
        note: 'Replace with verified enrolment count'
      },
      {
        id: 'tests',
        value: 48,
        suffix: '+',
        label: 'Structured Mock Tests / Year',
        note: 'Sample assessment cadence'
      },
      {
        id: 'ratio',
        value: 25,
        prefix: '1:',
        suffix: '',
        label: 'Target Mentor–Student Ratio',
        note: 'Illustrative cohort standard'
      },
      {
        id: 'sessions',
        value: 96,
        suffix: '%',
        label: 'Doubt Resolution Within 24h',
        note: 'Sample academic benchmark'
      }
    ],
    growthTimeline: [
      { year: '2022', value: 58, label: 'Sample Cohort A' },
      { year: '2023', value: 69, label: 'Sample Cohort B' },
      { year: '2024', value: 78, label: 'Sample Cohort C' },
      { year: '2025', value: 87, label: 'Sample Cohort D' },
      { year: '2026', value: 94, label: 'Demo Target Benchmark' }
    ],
    toppers: [
      {
        id: 'student-1',
        name: 'Aarav Kulkarni (Sample)',
        exam: 'JEE Preparation Track',
        achievement: 'Illustrative Demo — 99.4%ile',
        quote: 'Daily error logs helped turn weak mechanics topics into scoring strengths.',
        image: '/images/student-1.jpg',
        imageAlt: 'Portrait of male college-prep student smiling in academic setting'
      },
      {
        id: 'student-2',
        name: 'Ananya Sharma (Sample)',
        exam: 'NEET Preparation Track',
        achievement: 'Illustrative Demo — 685 / 720',
        quote: 'Consistent NCERT line-by-line testing made biology revision effortless.',
        image: '/images/student-2.jpg',
        imageAlt: 'Portrait of female medical-aspirant student holding books'
      },
      {
        id: 'student-3',
        name: 'Rohan Deshmukh (Sample)',
        exam: 'Foundation Program',
        achievement: 'Illustrative Demo — Stage-1 Qualifier',
        quote: 'Learning why formulas work gave me confidence in Olympiad problems.',
        image: '/images/student-3.jpg',
        imageAlt: 'Portrait of focused male student studying on campus'
      },
      {
        id: 'student-4',
        name: 'Meera Iyer (Sample)',
        exam: 'JEE Preparation Track',
        achievement: 'Illustrative Demo — Top 1% Cohort',
        quote: 'Small-group doubt clinics cleared months of confusion in organic chemistry.',
        image: '/images/student-4.jpg',
        imageAlt: 'Portrait of female student smiling with academic textbooks'
      }
    ]
  },

  methodology: {
    eyebrow: 'Pedagogical Architecture',
    heading: 'Concept. Practice. Precision.',
    subtitle:
      'A four-stage academic rhythm engineered to turn abstract classroom ideas into composed exam-day mastery.',
    stages: [
      {
        step: '01',
        title: 'Concept Learning',
        description:
          'Interactive visual explanations and first-principles derivations ensure you grasp the underlying logic before memorizing a single equation.',
        formulaTag: 'First Principles',
        icon: 'Lightbulb'
      },
      {
        step: '02',
        title: 'Practice',
        description:
          'Graded Daily Practice Problems (DPPs) transition steadily from foundational drills to multi-concept competitive challenges.',
        formulaTag: 'Deliberate Drills',
        icon: 'PenTool'
      },
      {
        step: '03',
        title: 'Assessment',
        description:
          'Timed cumulative examinations replicate real exam pressure, sharpening speed, question selection and composure.',
        formulaTag: 'Exam Simulation',
        icon: 'ClipboardCheck'
      },
      {
        step: '04',
        title: 'Improvement',
        description:
          'Post-test diagnostic reviews and targeted mentor check-ins isolate conceptual vs. calculation errors for measurable rank improvement.',
        formulaTag: 'Iterative Mastery',
        icon: 'TrendingUp'
      }
    ]
  },

  faculty: {
    eyebrow: 'Academic Mentors (Editable Demo Profiles)',
    heading: 'Learn From Scholars Who Guide You.',
    subtitle:
      'Illustrative faculty profiles below are ready to be updated with your institute educators and academic credentials.',
    members: [
      {
        id: 'fac-1',
        plate: 'MENTOR I',
        name: 'Prof. R. K. Verma (Sample)',
        subject: 'Physics — Mechanics & Electrodynamics',
        qualification: 'Editable Qualification Placeholder · 12+ Yrs Demo',
        bio: 'Focuses on intuitive free-body visualization and physical intuition to simplify high-weightage JEE & NEET problems.',
        image: '/images/faculty-1.jpg',
        imageAlt: 'Senior physics professor with glasses standing in front of an academic chalkboard'
      },
      {
        id: 'fac-2',
        plate: 'MENTOR II',
        name: 'Dr. Kavita Nair (Sample)',
        subject: 'Biology & Organic Chemistry',
        qualification: 'Editable Qualification Placeholder · Curriculum Lead Demo',
        bio: 'Specializes in structured NCERT concept mapping, mechanism trees and retention frameworks for medical entrance aspirants.',
        image: '/images/faculty-2.jpg',
        imageAlt: 'Female academic educator portrait in a bright classroom environment'
      },
      {
        id: 'fac-3',
        plate: 'MENTOR III',
        name: 'Prof. Siddharth Rao (Sample)',
        subject: 'Mathematics — Calculus & Algebra',
        qualification: 'Editable Qualification Placeholder · Foundation & JEE Demo',
        bio: 'Guides students from foundational algebraic fluency to multi-step graphical and calculus problem solving under timed pressure.',
        image: '/images/faculty-3.jpg',
        imageAlt: 'Mathematics mentor wearing glasses working at a desk with study materials'
      }
    ]
  },

  testimonials: {
    eyebrow: 'Student Perspectives (Demo)',
    heading: 'Voices Behind The Ranks.',
    subtitle:
      'Illustrative testimonials showcasing editorial presentation until verified student and parent reflections are supplied.',
    backdropImage: '/images/about-library.webp',
    items: [
      {
        id: 'test-1',
        studentName: 'Kabir Malhotra (Sample Student)',
        course: 'JEE Preparation',
        tag: 'Sample Testimonial · Replace with Verified Review',
        quote:
          'Before joining a structured batch, physics felt like memorizing disconnected equations. Breaking each chapter down to three core principles changed how I approached every mock paper.',
        image: '/images/student-5.jpg',
        imageAlt: 'Student portrait for Kabir Malhotra sample testimonial'
      },
      {
        id: 'test-2',
        studentName: 'Priya Menon (Sample Student)',
        course: 'NEET Preparation',
        tag: 'Sample Testimonial · Replace with Verified Review',
        quote:
          'What stood out most was the post-test feedback loop. Every weekend assessment was followed by a calm review of slip-ups versus conceptual gaps, building real composure.',
        image: '/images/student-6.jpg',
        imageAlt: 'Student portrait for Priya Menon sample testimonial'
      },
      {
        id: 'test-3',
        studentName: 'Devansh Joshi (Sample Student)',
        course: 'Foundation Program',
        tag: 'Sample Testimonial · Replace with Verified Review',
        quote:
          'Starting early in Class 9 gave me a decisive head start. School science became intuitive, and my problem-solving speed in mathematics strengthened week by week.',
        image: '/images/student-1.jpg',
        imageAlt: 'Student portrait for Devansh Joshi sample testimonial'
      }
    ]
  },

  cta: {
    eyebrow: 'Academic Counselling',
    heading: 'Your Next Chapter Starts Here.',
    supportingText:
      'Take the first considered step toward your academic goals. Speak directly with our mentors and find the right structured batch.',
    primaryButton: 'Enquire About Admissions',
    whatsappButton: 'Contact on WhatsApp'
  }
};

export function getWhatsAppUrl(customMessage) {
  const num = siteData.contact.whatsappNumber;
  const text = encodeURIComponent(customMessage || siteData.contact.whatsappDefaultMessage);
  return `https://wa.me/${num}?text=${text}`;
}
