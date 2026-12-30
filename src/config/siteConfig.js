/**
 * ============================================================================
 *  IRON HOUSE FITNESS — MASTER BUSINESS CONFIGURATION FILE
 * ============================================================================
 *  This single file controls ALL branding, colors, contact details, pricing,
 *  programs, trainers, gallery photos, testimonials, and FAQs across the site.
 *
 *  To customize this template for a real gym client:
 *    1. Replace the brand identity, phone, WhatsApp, email, and address below.
 *    2. Update `theme` hex codes to match the client's brand palette.
 *    3. Replace fictional demo trainer profiles, testimonials, and images.
 *    4. Set `brand.isDemo` to `false` before final client handover.
 *    5. Update `contact.mapEmbedUrl` with the client's real Google Maps embed URL.
 * ============================================================================
 */

export const siteConfig = {
  /* ------------------------------------------------------------------
   * 1. BRAND IDENTITY (DEMO DATA)
   * ------------------------------------------------------------------ */
  brand: {
    name: 'IRON HOUSE FITNESS',
    shortMark: 'IH',
    tagline: 'Strength • Discipline • Performance',
    foundedYear: 2019,
    isDemo: true, // Set to false when delivering to a live client
    logoUrl: null, // Optional: path to an image logo (e.g., '/images/logo.png')
    footerDescription:
      'A high-performance strength and conditioning sanctuary engineered for serious athletes, dedicated beginners, and everyone committed to building lasting power.',
  },

  /* ------------------------------------------------------------------
   * 2. THEME COLORS (Hex values injected dynamically as CSS variables)
   * ------------------------------------------------------------------ */
  theme: {
    primaryBg: '#090909',
    secondaryBg: '#141414',
    elevatedBg: '#1C1C1C',
    accent: '#E63946',
    accentDark: '#C42A36',
    textPrimary: '#FFFFFF',
    textSecondary: '#A1A1AA',
  },

  /* ------------------------------------------------------------------
   * 3. SEO DEFAULTS
   * ------------------------------------------------------------------ */
  seo: {
    defaultDescription:
      'IRON HOUSE FITNESS — Luxury strength training club offering personal coaching, HIIT, weight training, functional turf, and modern gym memberships.',
  },

  /* ------------------------------------------------------------------
   * 4. NAVIGATION LINKS
   * ------------------------------------------------------------------ */
  navigation: [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Programs', path: '/programs' },
    { label: 'Trainers', path: '/trainers' },
    { label: 'Membership', path: '/membership' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Contact', path: '/contact' },
  ],

  /* ------------------------------------------------------------------
   * 5. CONTACT & LOCATION DETAILS (FICTIONAL DEMO DATA — REPLACE)
   * ------------------------------------------------------------------ */
  contact: {
    phoneDisplay: '+91 98765 43210', // DEMO
    phoneRaw: '+919876543210',       // DEMO
    whatsappNumber: '919876543210',  // DEMO (country code + digits, no + or spaces)
    email: 'hello@ironhousefitness.demo', // DEMO
    address: '42 Onyx Tower, SG Highway, Bodakdev, Ahmedabad, Gujarat 380054', // DEMO
    city: 'Ahmedabad, India',
    hours: [
      { days: 'Mon – Sat', time: '05:30 AM – 10:30 PM' },
      { days: 'Sunday', time: '07:00 AM – 02:00 PM' },
    ],
    // Replace with your client's exact Google Maps Share → Embed iframe src URL
    mapEmbedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=72.5000%2C23.0250%2C72.5300%2C23.0480&layer=mapnik&marker=23.0365%2C72.5150',
    mapDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Bodakdev+SG+Highway+Ahmedabad',
  },

  /* ------------------------------------------------------------------
   * 6. SOCIAL MEDIA LINKS (DEMO PLACEHOLDERS — REPLACE)
   * ------------------------------------------------------------------ */
  socials: {
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
    facebook: 'https://facebook.com',
    twitter: 'https://x.com',
  },

  /* ------------------------------------------------------------------
   * 7. HERO SECTION CONTENT
   * ------------------------------------------------------------------ */
  hero: {
    eyebrow: 'Premier Strength & Conditioning Club',
    headline: 'BUILD YOUR',
    headlineAccent: 'STRONGEST SELF.',
    subheadline:
      'Engineered training floors, competition-grade iron, and elite coaching built for measurable strength, physique transformation, and relentless consistency.',
    primaryCta: { label: 'JOIN THE GYM', to: '/membership' },
    secondaryCta: { label: 'EXPLORE PROGRAMS', to: '/programs' },
    backgroundImage: '/images/hero-gym.jpg',
    highlights: [
      '14,000 Sq. Ft. Performance Floor',
      'Certified Strength Coaches',
      'Open 7 Days A Week',
    ],
  },

  /* ------------------------------------------------------------------
   * 8. GYM STATISTICS (FICTIONAL DEMO METRICS — REPLACE)
   * ------------------------------------------------------------------ */
  stats: [
    { value: 2400, suffix: '+', label: 'Active Members' },
    { value: 18, suffix: '+', label: 'Certified Coaches' },
    { value: 14000, suffix: '', label: 'Sq. Ft. Facility' },
    { value: 9, suffix: '', label: 'Specialized Programs' },
  ],

  /* ------------------------------------------------------------------
   * 9. WHY CHOOSE US PILLARS
   * ------------------------------------------------------------------ */
  whyChooseUs: [
    {
      icon: 'Dumbbell',
      title: 'Competition-Grade Equipment',
      description:
        'Calibrated Olympic barbells, matte-black power racks, heavy dumbbell runs up to 60 kg, and biomechanical selectorized machines.',
    },
    {
      icon: 'ShieldCheck',
      title: 'Expert Coaching Staff',
      description:
        'Every floor trainer holds accredited strength, nutrition, or mobility credentials — guiding proper form from your very first rep.',
    },
    {
      icon: 'Flame',
      title: 'Dedicated Training Zones',
      description:
        'Purpose-built zones for powerlifting, hypertrophy, HIIT turf conditioning, cardio endurance, and guided recovery stretching.',
    },
    {
      icon: 'Clock',
      title: 'Extended Access Hours',
      description:
        'Train before the city wakes up or late after work with reliable morning-to-night access and clean, uncrowded peak management.',
    },
    {
      icon: 'Target',
      title: 'Structured Assessments',
      description:
        'Quarterly and yearly members receive baseline body-composition, movement screening, and goal-based training roadmaps.',
    },
    {
      icon: 'Sparkles',
      title: 'Executive Hygiene Standards',
      description:
        'Hospital-grade air filtration, sanitized benches, modern locker suites, rainfall showers, and chilled towel service.',
    },
  ],

  /* ------------------------------------------------------------------
   * 10. ABOUT US CONTENT (INCLUDES DEMO YEAR, METRICS & AREAS — REPLACE)
   * ------------------------------------------------------------------ */
  about: {
    introEyebrow: 'Our Story',
    introTitle: 'FORGED IN IRON.',
    introHighlight: 'BUILT FOR RESULTS.',
    facilitiesSummary:
      'Four dedicated performance wings totaling 14,000 square feet — engineered to prevent bottlenecks even during peak evening hours.',
    introCopy: [
      'Founded in 2019, IRON HOUSE FITNESS was created to bridge the gap between hardcore powerlifting clubs and modern luxury wellness spaces. We stripped away the gimmicks and invested deeply in what actually transforms bodies: world-class equipment, intelligent lighting, disciplined coaching, and an atmosphere that demands your best effort.',
      'Whether you are stepping under a barbell for the first time or preparing for a strength milestone, our space gives you the structure, accountability, and energy to outperform yesterday.',
    ],
    introImage: '/images/facility-dumbbells.jpg',
    mission:
      'To empower every member with evidence-based training, precision coaching, and a world-class environment where consistency becomes a lifestyle.',
    vision:
      'To be the benchmark strength and conditioning brand known for real transformations, uncompromising equipment standards, and community excellence.',
    philosophy: [
      {
        title: 'Progressive Overload',
        description:
          'Sustainable strength and physique changes happen when training is tracked, structured, and deliberately progressed over time.',
      },
      {
        title: 'Form Before Ego',
        description:
          'Technical mastery protects joints, maximizes muscle recruitment, and guarantees long-term performance for decades to come.',
      },
      {
        title: 'Recovery Is Training',
        description:
          'Mobility work, sleep discipline, and smart nutrition turn intense sessions into visible, measurable results.',
      },
    ],
    facilities: [
      {
        title: 'Heavy Iron & Power Zone',
        area: '4,500 Sq. Ft.',
        description: '8 competition squat racks, deadlift platforms, bumper plates, and specialty bars.',
        image: '/images/strength-deadlift.jpg',
      },
      {
        title: 'Dumbbell & Hypertrophy Floor',
        area: '3,800 Sq. Ft.',
        description: 'Dual urethane dumbbell racks, adjustable benches, cable crossovers, and plate-loaded machines.',
        image: '/images/facility-dumbbells.jpg',
      },
      {
        title: 'HIIT & Functional Turf',
        area: '3,200 Sq. Ft.',
        description: '25-meter sled track, battle ropes, kettlebell walls, plyo boxes, and assault rigs.',
        image: '/images/hiit-ropes.jpg',
      },
      {
        title: 'Cardio & Recovery Suites',
        area: '2,500 Sq. Ft.',
        description: 'Motorized & curved treadmills, rowers, air bikes, stretching deck, and luxury shower suites.',
        image: '/images/hero-gym.jpg',
      },
    ],
    // Replace with real club achievements & ratings before launch
    achievements: [
      { value: 6, suffix: '+', label: 'Years of Excellence' },
      { value: 1850, suffix: '+', label: 'Body Transformations' },
      { value: 4.9, suffix: '/5', label: 'Average Member Rating', static: true },
      { value: 94, suffix: '%', label: 'Annual Renewal Rate' },
    ],
  },

  /* ------------------------------------------------------------------
   * 11. TRAINING PROGRAMS & SERVICES (ALL 9 REQUIRED PROGRAMS)
   * ------------------------------------------------------------------ */
  programs: [
    {
      id: 'strength-training',
      title: 'Strength Training',
      category: 'Strength',
      intensity: 'Moderate – High',
      featured: true,
      image: '/images/strength-deadlift.jpg',
      description:
        'Master the foundational compound lifts — squat, bench, deadlift, and overhead press — with structured periodization built to add raw strength safely.',
      benefits: [
        'Progressive barbell strength cycles with form coaching',
        'Improved bone density, posture, and joint resilience',
        'Measurable weekly PR tracking and force output gains',
      ],
      audience: 'Intermediate lifters and ambitious beginners seeking real functional power.',
    },
    {
      id: 'weight-training',
      title: 'Weight Training',
      category: 'Hypertrophy',
      intensity: 'All Levels',
      featured: true,
      image: '/images/facility-dumbbells.jpg',
      description:
        'Comprehensive resistance workouts using free weights, dual cables, and biomechanically smooth machines to sculpt balanced, symmetrical strength.',
      benefits: [
        'Targeted muscle isolation and balanced symmetry',
        'Adaptable split routines (Push/Pull/Legs, Upper/Lower)',
        'Elevated resting metabolic rate and muscular endurance',
      ],
      audience: 'Members aiming for toned, athletic physiques and everyday strength.',
    },
    {
      id: 'personal-training',
      title: 'Personal Training',
      category: '1-on-1 Coaching',
      intensity: 'Tailored',
      featured: true,
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1200&q=80',
      description:
        'Private one-on-one coaching customized to your body mechanics, schedule, injury history, and performance goals — with relentless accountability.',
      benefits: [
        'Dedicated coach tracking every set, rep, and tempo',
        'Custom workout & practical nutrition guidance',
        'Monthly body-composition and mobility reassessments',
      ],
      audience: 'Busy professionals, beginners, and athletes wanting accelerated results.',
    },
    {
      id: 'cardio-training',
      title: 'Cardio Training',
      category: 'Endurance',
      intensity: 'Low – High',
      featured: false,
      image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1200&q=80',
      description:
        'Build a resilient heart and lungs inside our modern cardio wing outfitted with low-impact rowers, stair climbers, curved treadmills, and air bikes.',
      benefits: [
        'Stronger aerobic base and lower resting heart rate',
        'Heart-rate zone conditioning for smarter fat oxidation',
        'Active recovery sessions that reduce workout soreness',
      ],
      audience: 'Runners, endurance athletes, and anyone prioritizing cardiovascular longevity.',
    },
    {
      id: 'hiit-workouts',
      title: 'HIIT Workouts',
      category: 'Conditioning',
      intensity: 'High Intensity',
      featured: true,
      image: '/images/hiit-ropes.jpg',
      description:
        'Explosive high-intensity interval circuits combining battle ropes, sled drives, kettlebells, and sprint intervals designed to torch calories in 45 minutes.',
      benefits: [
        'Maximum calorie expenditure with sustained afterburn effect',
        'Sharp improvements in agility, speed, and stamina',
        'High-energy small-group sessions that push mental grit',
      ],
      audience: 'Goal-driven members who thrive on fast, challenging conditioning sessions.',
    },
    {
      id: 'functional-training',
      title: 'Functional Training',
      category: 'Mobility & Turf',
      intensity: 'Moderate – High',
      featured: false,
      image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80',
      description:
        'Train movement patterns that translate directly to real life and sport — loaded carries, rotational core stability, kettlebell complexes, and athletic turf drills.',
      benefits: [
        'Greater core stability, balance, and rotational power',
        'Reduced risk of everyday back and shoulder injuries',
        'Enhanced athletic mobility and joint range of motion',
      ],
      audience: 'Athletes, weekend warriors, and active adults wanting pain-free movement.',
    },
    {
      id: 'weight-loss-programs',
      title: 'Weight Loss Programs',
      category: 'Transformation',
      intensity: 'Progressive',
      featured: false,
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80',
      description:
        'A sustainable fat-loss framework pairing metabolic resistance training, strategic conditioning, and realistic habit-based guidance — zero crash dieting.',
      benefits: [
        'Preserve lean muscle while shedding stubborn body fat',
        'Practical macro and portion-control roadmaps',
        'Bi-weekly progress check-ins to maintain momentum',
      ],
      audience: 'Individuals ready for lasting, healthy body-composition transformation.',
    },
    {
      id: 'muscle-building-programs',
      title: 'Muscle Building Programs',
      category: 'Hypertrophy',
      intensity: 'High Volume',
      featured: false,
      image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=80',
      description:
        'Science-backed hypertrophy blocks engineered around mechanical tension, optimal weekly volume, and progressive overload for noticeable lean mass gain.',
      benefits: [
        'Structured 8- and 12-week hypertrophy splits',
        'Focus on mind-muscle connection and tempo control',
        'Surplus nutrition guidelines to maximize clean gains',
      ],
      audience: 'Hard-gainers and dedicated lifters building density and muscular size.',
    },
    {
      id: 'beginner-fitness-programs',
      title: 'Beginner Fitness Programs',
      category: 'Foundations',
      intensity: 'Beginner Friendly',
      featured: false,
      image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=1200&q=80',
      description:
        'Start strong without intimidation. Our structured onboarding builds confidence with fundamental lifts, machine setup, warm-up routines, and gym etiquette.',
      benefits: [
        'Step-by-step orientation on every essential machine',
        'Safe core stability and posture foundation building',
        'Supportive coaching environment designed for consistency',
      ],
      audience: 'First-time gym goers and members returning after a long break.',
    },
  ],

  /* ------------------------------------------------------------------
   * 12. TRAINERS (FICTIONAL DEMO PROFILES — REPLACE BEFORE DELIVERY)
   * ------------------------------------------------------------------ */
  trainers: [
    {
      id: 'aarav-mehta',
      name: 'Aarav Mehta',
      role: 'Head Strength Coach',
      experience: '10+ Years Exp.',
      specialization: 'Powerlifting & Barbell Biomechanics',
      bio: 'Former national-level powerlifter specializing in compound lift mechanics, long-term strength periodization, and injury-resilient programming for dedicated lifters.',
      certifications: ['CSCS', 'CrossFit L2'],
      image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=900&q=80',
      instagram: 'https://instagram.com',
    },
    {
      id: 'kavya-sharma',
      name: 'Kavya Sharma',
      role: 'Senior Conditioning Coach',
      experience: '8+ Years Exp.',
      specialization: 'HIIT, Fat Loss & Women’s Strength',
      bio: 'Known for electric coaching energy and sustainable transformation systems, Kavya guides clients through metabolic conditioning, nutrition habits, and confident barbell lifting.',
      certifications: ['ACE CPT', 'PN-L1 Nutrition'],
      image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=900&q=80',
      instagram: 'https://instagram.com',
    },
    {
      id: 'rohan-deshmukh',
      name: 'Rohan Deshmukh',
      role: 'Hypertrophy Specialist',
      experience: '7+ Years Exp.',
      specialization: 'Muscle Building & Body Recomposition',
      bio: 'Rohan combines evidence-based hypertrophy volume programming with precision biomechanics to help professionals add lean muscle mass efficiently.',
      certifications: ['NASM CPT', 'FMS L1'],
      image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=80',
      instagram: 'https://instagram.com',
    },
    {
      id: 'nisha-kapoor',
      name: 'Nisha Kapoor',
      role: 'Mobility & Functional Coach',
      experience: '6+ Years Exp.',
      specialization: 'Functional Turf, Core & Injury Recovery',
      bio: 'Helping desk professionals and athletes move pain-free, Nisha designs functional training plans centered on spine health, hip mobility, and everyday resilience.',
      certifications: ['ACSM CPT', 'FRCms'],
      image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=900&q=80',
      instagram: 'https://instagram.com',
    },
  ],

  /* ------------------------------------------------------------------
   * 13. MEMBERSHIP PLANS (EDITABLE DEMO PRICES IN INR)
   * ------------------------------------------------------------------ */
  membershipPlans: [
    {
      id: 'monthly',
      name: 'Monthly Plan',
      duration: '1 Month',
      price: 1499,
      priceNote: 'Flexible month-to-month access • Demo pricing',
      description: 'Ideal for testing the facility or training on a short-term commitment.',
      badge: 'Starter',
      featured: false,
      features: [
        'Monthly gym access',
        'Standard equipment access',
        'Basic fitness guidance',
        'Locker & changing room access',
      ],
    },
    {
      id: 'quarterly',
      name: 'Quarterly Plan',
      duration: '3 Months',
      price: 3999,
      priceNote: 'Equivalent to ₹1,333/month • Save ₹498',
      description: 'Built for consistent progress across a focused 12-week training block.',
      badge: 'Popular',
      featured: false,
      features: [
        'Three-month access',
        'All standard facilities',
        'Fitness assessment',
        'Structured starter workout plan',
      ],
    },
    {
      id: 'yearly',
      name: 'Yearly Plan',
      duration: '12 Months',
      price: 9999,
      priceNote: 'Equivalent to ₹833/month • Best overall value',
      description: 'Our premier commitment tier for year-round transformation and priority support.',
      badge: 'Best Value',
      featured: true,
      features: [
        'Twelve-month access',
        'All standard facilities',
        'Fitness assessment',
        'Priority personal training consultation',
        'Quarterly progress & body-comp review',
      ],
    },
  ],

  /* ------------------------------------------------------------------
   * 14. MEMBERSHIP COMPARISON MATRIX
   * ------------------------------------------------------------------ */
  planComparison: [
    { feature: 'Full Strength & Cardio Floor Access', monthly: true, quarterly: true, yearly: true },
    { feature: 'Basic Onboarding Guidance', monthly: true, quarterly: true, yearly: true },
    { feature: 'Locker & Shower Suites', monthly: true, quarterly: true, yearly: true },
    { feature: 'HIIT & Functional Turf Zone', monthly: false, quarterly: true, yearly: true },
    { feature: 'Baseline Fitness Assessment', monthly: false, quarterly: true, yearly: true },
    { feature: 'Priority PT Consultation', monthly: false, quarterly: false, yearly: true },
    { feature: 'Quarterly Progress Reviews', monthly: false, quarterly: false, yearly: true },
  ],

  /* ------------------------------------------------------------------
   * 15. MEMBER TESTIMONIALS (FICTIONAL DEMO DATA)
   * ------------------------------------------------------------------ */
  testimonials: [
    {
      id: 't1',
      name: 'Vikram Patel',
      role: 'Yearly Member • 14 Months',
      result: 'Lost 14 kg & doubled deadlift',
      quote:
        'The atmosphere at Iron House is completely different from crowded commercial gyms. Zero ego, spotless racks, and coaches who actually care about your lifting mechanics.',
      rating: 5,
    },
    {
      id: 't2',
      name: 'Ananya Verma',
      role: 'Quarterly Member • HIIT & Strength',
      result: 'Completed first unassisted pull-up',
      quote:
        'I walked in terrified of the free-weight area. Within three months of coaching and structured programming, strength training became the highlight of my day.',
      rating: 5,
    },
    {
      id: 't3',
      name: 'Siddharth Rao',
      role: 'Yearly Member • Personal Training',
      result: 'Added 6 kg lean muscle in 9 months',
      quote:
        'Lighting, acoustics, heavy calibrated iron, and extended hours make consistency effortless. Best investment I have made in my physical and mental performance.',
      rating: 5,
    },
  ],

  finalCtaImage: '/images/hiit-ropes.jpg',

  /* ------------------------------------------------------------------
   * 16. GALLERY & TRANSFORMATION ITEMS (DEMO TRANSFORMATIONS — REPLACE)
   * ------------------------------------------------------------------ */
  gallery: [
    {
      id: 'g1',
      title: 'Main Powerlifting Hall',
      category: 'Interior',
      image: '/images/hero-gym.jpg',
      alt: 'Symmetrical dark matte-black squat racks and Olympic barbells',
      caption: 'Eight matte-black competition racks under architectural linear lighting.',
    },
    {
      id: 'g2',
      title: 'Free Weight & Dumbbell Deck',
      category: 'Equipment',
      image: '/images/facility-dumbbells.jpg',
      alt: 'Rows of matte-black dumbbells and weight benches in a dark gym',
      caption: 'Precision-balanced urethane dumbbells arranged along textured concrete walls.',
    },
    {
      id: 'g3',
      title: 'Deadlift Platform Session',
      category: 'Training',
      image: '/images/strength-deadlift.jpg',
      alt: 'Athlete setting up for a heavy barbell deadlift with chalk dust',
      caption: 'Heavy pull sessions built on vibration-dampening competition platforms.',
    },
    {
      id: 'g4',
      title: 'HIIT Battle Ropes Zone',
      category: 'Activities',
      image: '/images/hiit-ropes.jpg',
      alt: 'Athlete performing battle ropes HIIT workout in dark studio',
      caption: 'Explosive metabolic conditioning intervals in our turf arena.',
    },
    {
      id: 'g5',
      title: 'Personal Coaching Session',
      category: 'Training',
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1200&q=80',
      alt: 'Coach guiding client during strength session',
      caption: 'One-on-one cueing and progression tracking for every repetition.',
    },
    {
      id: 'g6',
      title: 'Endurance Cardio Line',
      category: 'Equipment',
      image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1200&q=80',
      alt: 'Modern dark indoor gym equipment and cardio training wing',
      caption: 'Performance treadmills, rowers, and air bikes for heart-rate training.',
    },
    {
      id: 'g7',
      title: 'Functional Conditioning',
      category: 'Activities',
      image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80',
      alt: 'Functional barbell workout in a moody gym space',
      caption: 'Full-body barbell complexes and athletic turf circuits.',
    },
    {
      id: 'g8',
      title: 'Strength Hypertrophy Wing',
      category: 'Interior',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80',
      alt: 'Wide luxury gym interior with modern black fitness equipment',
      caption: 'Open floor plan built for distraction-free focus during peak hours.',
    },
  ],

  transformations: [
    {
      id: 'tr1',
      member: 'Arjun S. (Demo)',
      duration: '16 Weeks',
      program: 'Weight Loss & Strength',
      summary: 'Down 11.5 kg body weight while adding 40 kg to his barbell squat total.',
      metric: '-11.5 KG',
      image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'tr2',
      member: 'Meera K. (Demo)',
      duration: '20 Weeks',
      program: 'Personal Training & HIIT',
      summary: 'Dropped 9% body fat, eliminated chronic lower-back stiffness, and hit a 70 kg deadlift.',
      metric: '-9% BF',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'tr3',
      member: 'Dev R. (Demo)',
      duration: '24 Weeks',
      program: 'Muscle Building Program',
      summary: 'Built 5.8 kg of lean mass through disciplined upper/lower hypertrophy blocks.',
      metric: '+5.8 KG',
      image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=900&q=80',
    },
  ],

  /* ------------------------------------------------------------------
   * 17. FREQUENTLY ASKED QUESTIONS
   * ------------------------------------------------------------------ */
  faqs: [
    {
      question: 'Can I book a trial session before buying a membership?',
      answer:
        'Yes. Reach out through our Contact page or WhatsApp button to schedule a guided facility tour and complimentary single-day trial pass.',
    },
    {
      question: 'Are these membership prices final?',
      answer:
        'The INR prices displayed on this demo template (Monthly ₹1,499, Quarterly ₹3,999, Yearly ₹9,999) are editable placeholders. Replace them inside src/config/siteConfig.js with your live club rates and GST details.',
    },
    {
      question: 'Is personal training included in the Yearly Plan?',
      answer:
        'The Yearly Plan includes a complimentary baseline fitness assessment and priority consultation with our coaching team. Dedicated multi-session 1-on-1 training packages are arranged separately at the front desk.',
    },
    {
      question: 'I am a complete beginner. Will trainers help me start?',
      answer:
        'Absolutely. Every new member receives an onboarding orientation covering equipment setup, safe lifting mechanics, and beginner-friendly programming so you feel confident from day one.',
    },
    {
      question: 'Do you accept online payments directly on the website?',
      answer:
        'This website intentionally avoids fake checkout processing. Selecting a plan redirects you to our inquiry form or WhatsApp so membership enrollment can be finalized securely at the club or via your preferred payment gateway.',
    },
  ],
};
