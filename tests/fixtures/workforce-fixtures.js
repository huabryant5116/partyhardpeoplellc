/**
 * TEST-ONLY sample data for tests/workforce-suite.html.
 * These are fictional people and job posts. They are NOT loaded on the live website.
 */
window.WF_TEST_FIXTURES = {
  positions: [
    {
      id: 'pos_kids_dj',
      title: "Lead Kids Party DJ & Music Host",
      department: "Entertainment",
      county: "Los Angeles & Orange County",
      employmentType: "Part-Time (W-2)",
      payRange: "$35.00 – $55.00 / hr + Tips",
      isOpen: true,
      description: "Host high-energy children's birthday celebrations, school carnivals, and family galas. Lead interactive dance games, musical statues, freeze dance, and curate family-safe playlists.",
      requirements: [
        "High-energy microphone presence with charismatic public speaking skills",
        "Experience entertaining children (ages 3–12) in party or camp settings",
        "Valid CA Driver License & reliable transportation capable of transporting sound gear",
        "Must pass California AB 506 Live Scan fingerprint background clearance"
      ],
      equipmentProvided: "Full active PA speakers, wireless handheld microphones, iPad controller, and lighting truss.",
      featured: true,
      createdDate: "2026-10-15"
    },
    {
      id: 'pos_karaoke_host',
      title: "Private VIP Karaoke Lounge Host & Audio Tech",
      department: "Entertainment",
      county: "Orange County & San Diego",
      employmentType: "Part-Time (W-2)",
      payRange: "$30.00 – $48.00 / hr + Tips",
      isOpen: true,
      description: "Deliver unforgettable private karaoke lounge experiences for adult milestone birthdays, backyard mixers, and corporate retreats. Manage tablet digital song queues and balance audio mixer levels.",
      requirements: [
        "Familiarity with pro audio signal routing, feedback control, and wireless mic frequencies",
        "Warm, welcoming hospitality demeanor; comfortable managing song rotations",
        "Available Friday evenings, Saturdays, and Sundays",
        "Reliable transportation with proof of valid CA auto insurance"
      ],
      equipmentProvided: "50,000+ song offline karaoke system, twin studio wireless mics, pro mixer, and video monitor.",
      featured: true,
      createdDate: "2026-10-18"
    },
    {
      id: 'pos_bounce_tech',
      title: "Commercial Inflatables & Rigging Operations Tech",
      department: "Operations & Logistics",
      county: "Los Angeles, OC & San Diego",
      employmentType: "Part-Time (W-2)",
      payRange: "$24.00 – $32.00 / hr + Mileage",
      isOpen: true,
      description: "Safely deliver, inspect, anchor, inflate, and hospital-grade sanitize commercial pastel bounce houses, tables, and party furniture at client venues and public parks.",
      requirements: [
        "Ability to lift 75+ lbs safely using heavy-duty hand trucks and vehicle ramps",
        "Strict adherence to ASTM safety standards, turf staking, and heavy sandbag weighting",
        "Punctual, dependable, and communicative with dispatch coordinators",
        "Clean California driving record (Class C)"
      ],
      equipmentProvided: "Company vehicle / cargo van for approved drivers, commercial blowers, dollies, and safety gear.",
      featured: true,
      createdDate: "2026-10-12"
    },
    {
      id: 'pos_corp_coordinator',
      title: "Corporate & Community Event Operations Supervisor",
      department: "Management",
      county: "Regional SoCal",
      employmentType: "Part-Time to Full-Time",
      payRange: "$28.00 – $40.00 / hr",
      isOpen: true,
      description: "Oversee onsite field execution for corporate picnics, school PTA carnivals, and brand activations. Liaise with venue managers, verify $2M COI compliance, and coordinate multi-member crew setups.",
      requirements: [
        "2+ years experience in live event production, catering logistics, or festival management",
        "Exceptional problem-solving abilities and calm demeanor under tight timelines",
        "Proficiency with shift check-ins and client handover sign-offs"
      ],
      equipmentProvided: "Company tablet, production radio kit, corporate apparel, and setup toolkit.",
      featured: false,
      createdDate: "2026-10-20"
    }
  ],
  applications: [
    {
      id: 'app_1001',
      refCode: 'PHP-APP-1001',
      positionId: 'pos_kids_dj',
      fullName: 'Marcus Vance',
      email: 'm.vance.music@gmail.com',
      phone: '(562) 884-2190',
      city: 'Long Beach',
      county: 'Los Angeles County',
      portfolioUrl: 'https://instagram.com/djmarcuskids',
      resumeText: '6 years experience as interactive DJ and camp music director. Expert in freeze dance, Disney soundtracks, and toddler musical games. Clean CA driving record.',
      stage: 'skills_assessment',
      appliedDate: '2026-10-16',
      notes: 'Demonstrated incredible charisma on phone screener. Work sample video showed great energy with 20+ kids.',
      adminRating: 4,
      interviewDate: '2026-10-22',
      assessments: [
        { competencyId: 'comp_child_engagement', score: 5, evidence: 'Submitted video of hosting 7th birthday musical statues; kept all 24 children laughing and participating.' },
        { competencyId: 'comp_audio_tech', score: 4, evidence: 'Owns DDJ-FLX4 controller and Electro-Voice speakers; knows proper gain staging.' },
        { competencyId: 'comp_safeguarding', score: 4, evidence: 'Completed YMCA youth camp counselor training in 2025.' }
      ]
    },
    {
      id: 'app_1002',
      refCode: 'PHP-APP-1002',
      positionId: 'pos_bounce_tech',
      fullName: 'Carlos Hernandez',
      email: 'carlos.h.rigging@outlook.com',
      phone: '(714) 492-7811',
      city: 'Anaheim',
      county: 'Orange County',
      portfolioUrl: '',
      resumeText: 'Former warehouse lead and equipment delivery driver. Clean DMV Class C. Certified forklift operator, experienced with commercial vinyl cleaning and tent anchoring.',
      stage: 'final_review',
      appliedDate: '2026-10-18',
      notes: 'Very punctual, physical fitness verified, Live Scan fingerprint submission pending.',
      adminRating: 5,
      interviewDate: '2026-10-21',
      assessments: [
        { competencyId: 'comp_rigging_safety', score: 5, evidence: 'Demonstrated precise knowledge of California park anchoring rules and 50lb sandbag weights.' },
        { competencyId: 'comp_safeguarding', score: 4, evidence: 'Passed preliminary background check disclosure; ready for Live Scan.' }
      ]
    },
    {
      id: 'app_1003',
      refCode: 'PHP-APP-1003',
      positionId: 'pos_karaoke_host',
      fullName: 'Elena Rostova',
      email: 'elena.sing.la@gmail.com',
      phone: '(310) 650-3342',
      city: 'Culver City',
      county: 'Los Angeles County',
      portfolioUrl: 'https://youtube.com/shorts/elenavocals',
      resumeText: 'Berklee College of Music graduate. 4 years private event vocal host, lounge singer, and karaoke host. Exceptional hospitality skills.',
      stage: 'interview_invited',
      appliedDate: '2026-10-21',
      notes: 'Invited for Zoom audio & microphone presence interview scheduled for Thursday 2pm.',
      adminRating: 4,
      interviewDate: '2026-10-25',
      assessments: []
    },
    {
      id: 'app_1004',
      refCode: 'PHP-APP-1004',
      positionId: 'pos_kids_dj',
      fullName: 'Jessica Chen',
      email: 'jchen.creative@yahoo.com',
      phone: '(619) 320-9981',
      city: 'Chula Vista',
      county: 'San Diego County',
      portfolioUrl: 'https://tiktok.com/@jessicaparties',
      resumeText: 'Early childhood education student at SDSU. Bilingual (English/Spanish). 3 years hosting preschool music classes and birthday face-painting & dance.',
      stage: 'awaiting_review',
      appliedDate: '2026-10-23',
      notes: 'New submission. Fluent in Spanish which will be great for South San Diego County bookings.',
      adminRating: 0,
      interviewDate: null,
      assessments: []
    }
  ],
  employees: [
    {
      id: 'emp_01',
      employeeCode: 'PHP-EMP-01',
      fullName: 'DeAndre Washington',
      email: 'deandre@partyhardpeople.com',
      phone: '(323) 555-0144',
      classification: 'Part-Time W-2 (Non-Exempt)',
      role: 'Senior Kids DJ & MC',
      countyBase: 'Los Angeles County',
      serviceRadiusMiles: 35,
      hourlyRate: 45.00,
      ab506Certified: true,
      ab506Expiry: '2027-08-15',
      backgroundCleared: true,
      skills: ['Kids DJ', 'Musical Games', 'Pro Audio', 'Freeze Dance'],
      status: 'Active',
      hireDate: '2025-04-10',
      assignedEventsCount: 42,
      availability: {
        saturday: 'All-Day',
        sunday: 'All-Day',
        fridayNight: 'Available',
        weekdays: 'After 3pm'
      }
    },
    {
      id: 'emp_02',
      employeeCode: 'PHP-EMP-02',
      fullName: 'Samantha Miller',
      email: 'samantha@partyhardpeople.com',
      phone: '(949) 555-0182',
      classification: 'Part-Time W-2 (Non-Exempt)',
      role: 'Operations & Inflatables Tech Lead',
      countyBase: 'Orange County',
      serviceRadiusMiles: 40,
      hourlyRate: 28.00,
      ab506Certified: true,
      ab506Expiry: '2027-05-20',
      backgroundCleared: true,
      skills: ['Bounce House Rigging', 'Generators', 'Hospital Sanitization', 'Park Staking'],
      status: 'Active',
      hireDate: '2025-06-01',
      assignedEventsCount: 38,
      availability: {
        saturday: 'All-Day',
        sunday: 'All-Day',
        fridayNight: 'Available',
        weekdays: 'Flexible'
      }
    },
    {
      id: 'emp_03',
      employeeCode: 'PHP-EMP-03',
      fullName: 'Mateo Morales',
      email: 'mateo@partyhardpeople.com',
      phone: '(619) 555-0199',
      classification: 'Part-Time W-2 (Non-Exempt)',
      role: 'VIP Karaoke Host & Sound Tech',
      countyBase: 'San Diego County',
      serviceRadiusMiles: 30,
      hourlyRate: 38.00,
      ab506Certified: true,
      ab506Expiry: '2027-09-10',
      backgroundCleared: true,
      skills: ['VIP Karaoke', 'Club Lighting Truss', 'Acoustic Patio Audio', 'Bilingual'],
      status: 'Active',
      hireDate: '2025-09-15',
      assignedEventsCount: 19,
      availability: {
        saturday: 'All-Day',
        sunday: 'Morning / Afternoon',
        fridayNight: 'Available',
        weekdays: 'None'
      }
    }
  ]
};
