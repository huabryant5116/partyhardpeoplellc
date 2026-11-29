/**
 * Party Hard People LLC — Workforce Intelligence & Talent Acquisition System
 * Comprehensive HR Engine: Recruitment, Skills Assessments, Employee Roster, 
 * Training/Safeguarding (CA AB 506), Event Staffing & Controlled AI Assistants.
 */

const WorkforceManager = (() => {
  const STORAGE_KEYS = {
    POSITIONS: 'php_wf_positions',
    APPLICATIONS: 'php_wf_applications',
    COMPETENCIES: 'php_wf_competencies',
    ASSESSMENTS: 'php_wf_assessments',
    EMPLOYEES: 'php_wf_employees',
    TRAINING_MODULES: 'php_wf_training_modules',
    TRAINING_RECORDS: 'php_wf_training_records',
    STAFFING_REQS: 'php_wf_staffing_requirements',
    ASSIGNMENTS: 'php_wf_staffing_assignments',
    AUDIT_LOGS: 'php_wf_audit_logs'
  };

  // Pipeline stages per specifications (Human-controlled transitions only)
  const STAGES = [
    { id: 'app_received', label: '1. Application Received', color: '#94A3B8' },
    { id: 'awaiting_review', label: '2. Awaiting Human Review', color: '#F59E0B' },
    { id: 'interview_invited', label: '3. Interview Invited', color: '#0284C7' },
    { id: 'interview_completed', label: '4. Interview Completed', color: '#8B5CF6' },
    { id: 'skills_assessment', label: '5. Skills Assessment', color: '#EC4899' },
    { id: 'final_review', label: '6. Final Human Review', color: '#6366F1' },
    { id: 'offer_extended', label: '7. Offer Extended', color: '#10B981' },
    { id: 'hired', label: '8. Hired / Onboarding', color: '#059669' },
    { id: 'not_selected', label: '9. Not Selected', color: '#EF4444' },
    { id: 'withdrawn', label: '10. Withdrawn', color: '#64748B' }
  ];

  // Core Job Positions
  // Job postings are created by the owner from the Owner Portal (no placeholder listings).
  const DEFAULT_POSITIONS = [];

  // Competency Rubric Framework (1–5 Scale)
  const DEFAULT_COMPETENCIES = [
    {
      id: 'comp_child_engagement',
      name: 'Child Audience Engagement & Energy Management',
      role: 'Children Entertainer / DJ',
      category: 'Performance',
      description: 'Ability to command the attention of children ages 3–12, motivate participation, adapt to energy shifts, and diffuse shy or frustrated children.',
      rubric: {
        1: 'Struggles to keep children focused; passive mic presence; relies on screen without eye contact.',
        2: 'Engages willing children but loses group attention easily; lacks enthusiasm on microphone.',
        3: 'Consistently keeps 15–25 children engaged; follows scheduled game flow with solid warmth.',
        4: 'Exceptional crowd control; improvises smooth transitions when children lose interest; inclusive.',
        5: 'Master performer; captivates toddlers to pre-teens effortlessly; rave reviews from parents.'
      }
    },
    {
      id: 'comp_audio_tech',
      name: 'Pro Audio & Signal Routing Competency',
      role: 'DJ / Karaoke Host',
      category: 'Technical',
      description: 'Mastery of gain staging, wireless microphone frequency pairing, EQ adjustment for vocals, and eliminating feedback.',
      rubric: {
        1: 'Unfamiliar with basic XLR/TRS cabling; causes audio clipping or screeching feedback.',
        2: 'Can plug in powered speakers but struggles to adjust microphone EQ or solve Bluetooth latency.',
        3: 'Sets up pro PA correctly; balances voice-over-music ducking; adjusts mic levels cleanly.',
        4: 'Rapidly troubleshoots RF interference; dials in crisp warm vocal tone for varied voices.',
        5: 'Studio-level audio execution in challenging acoustic venues (hollow halls, windy outdoor parks).'
      }
    },
    {
      id: 'comp_rigging_safety',
      name: 'Inflatable Rigging & ASTM Anchoring Protocol',
      role: 'Operations & Logistics',
      category: 'Safety & Compliance',
      description: 'Rigorous compliance with wind speed limits (15 mph max), anchor point poundage, overhead power line clearance, and vinyl disinfection.',
      rubric: {
        1: 'Skips anchor points or relies on inadequate weight; ignores slope or overhead hazards.',
        2: 'Anchors castle but needs supervision for correct tie-down knotting or asphalt weight distribution.',
        3: '100% compliant with standard 8-point anchoring; conducts proper pre-inflation ground sweep.',
        4: 'Proactively identifies micro-punctures; executes hospital-grade multi-point sanitization protocol.',
        5: 'Certified safety specialist; expertly manages complex corporate installs and wind anemometer logs.'
      }
    },
    {
      id: 'comp_safeguarding',
      name: 'California AB 506 Child Safeguarding & Safety Awareness',
      role: 'All Youth-Facing Roles',
      category: 'Compliance',
      description: 'Adherence to mandatory reporting guidelines, two-adult rule in private spaces, emergency evacuation, and heat illness prevention.',
      rubric: {
        1: 'Unaware of mandated reporting obligations; leaves children unsupervised.',
        2: 'Understands basic rules but requires prompting on documentation or parent contact protocol.',
        3: 'Holds active AB 506 certification; strictly adheres to two-adult rule; reports any hazard immediately.',
        4: 'Proactively monitors hydration, bouncy castle heat levels, and crowd capacity boundaries.',
        5: 'Exemplary safeguarding leader; trains incoming personnel in best safety and risk-mitigation practices.'
      }
    }
  ];

  // Synthetic Baseline Applicants
  // No placeholder applicants. Sample data for tests lives in tests/fixtures/workforce-fixtures.js.
  const DEFAULT_APPLICATIONS = [];

  // Synthetic Employee Roster (CA AB 5 Compliant)
  // No placeholder staff. Add real team members from the Owner Portal.
  const DEFAULT_EMPLOYEES = [];

  // Helper Methods for Database / Local Storage Adapter
  const loadData = (key, fallback) => {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : fallback;
    } catch (e) {
      console.warn(`Error loading ${key} from storage:`, e);
      return fallback;
    }
  };

  const saveData = (key, data) => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
      // Dispatch custom event for real-time reactive UI update
      window.dispatchEvent(new CustomEvent('workforce-data-changed', { detail: { key } }));
    } catch (e) {
      console.error(`Error saving ${key} to storage:`, e);
    }
  };

  // Log audit trails for all sensitive employee / candidate actions
  const logAudit = (action, details, performedBy = 'Bryant Hua (Super Admin)') => {
    const logs = loadData(STORAGE_KEYS.AUDIT_LOGS, []);
    const entry = {
      id: 'aud_' + Date.now(),
      timestamp: new Date().toISOString(),
      action,
      details,
      performedBy
    };
    logs.unshift(entry);
    saveData(STORAGE_KEYS.AUDIT_LOGS, logs.slice(0, 100)); // Keep latest 100
  };

  // Initialize Default State if empty
  const init = () => {
    if (!localStorage.getItem(STORAGE_KEYS.POSITIONS)) {
      saveData(STORAGE_KEYS.POSITIONS, DEFAULT_POSITIONS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.COMPETENCIES)) {
      saveData(STORAGE_KEYS.COMPETENCIES, DEFAULT_COMPETENCIES);
    }
    if (!localStorage.getItem(STORAGE_KEYS.APPLICATIONS)) {
      saveData(STORAGE_KEYS.APPLICATIONS, DEFAULT_APPLICATIONS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.EMPLOYEES)) {
      saveData(STORAGE_KEYS.EMPLOYEES, DEFAULT_EMPLOYEES);
    }
  };

  // Run initial setup
  init();

  return {
    // Pipeline Stages
    getStages: () => STAGES,

    // Job Positions
    getPositions: (onlyOpen = true) => {
      const positions = loadData(STORAGE_KEYS.POSITIONS, DEFAULT_POSITIONS);
      return onlyOpen ? positions.filter(p => p.isOpen) : positions;
    },
    getPositionById: (id) => {
      const positions = loadData(STORAGE_KEYS.POSITIONS, DEFAULT_POSITIONS);
      return positions.find(p => p.id === id);
    },
    addPosition: (position) => {
      const positions = loadData(STORAGE_KEYS.POSITIONS, DEFAULT_POSITIONS);
      const newPos = {
        ...position,
        id: 'pos_' + Date.now(),
        createdDate: new Date().toISOString().split('T')[0]
      };
      positions.unshift(newPos);
      saveData(STORAGE_KEYS.POSITIONS, positions);
      logAudit('CREATE_JOB_POSITION', `Created position: ${newPos.title}`);
      return newPos;
    },

    // Candidate Applications
    getApplications: (filterStage = null) => {
      const apps = loadData(STORAGE_KEYS.APPLICATIONS, DEFAULT_APPLICATIONS);
      return (filterStage && filterStage !== 'all') ? apps.filter(a => a.stage === filterStage) : apps;
    },
    getApplicationById: (id) => {
      const apps = loadData(STORAGE_KEYS.APPLICATIONS, DEFAULT_APPLICATIONS);
      return apps.find(a => a.id === id);
    },
    getApplication: (id) => {
      const apps = loadData(STORAGE_KEYS.APPLICATIONS, DEFAULT_APPLICATIONS);
      return apps.find(a => a.id === id);
    },
    submitApplication: (appData) => {
      const apps = loadData(STORAGE_KEYS.APPLICATIONS, DEFAULT_APPLICATIONS);
      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      const newApp = {
        ...appData,
        id: 'app_' + Date.now(),
        refCode: `PHP-APP-${randomSuffix}`,
        stage: 'app_received',
        appliedDate: new Date().toISOString().split('T')[0],
        assessments: [],
        adminRating: 0,
        notes: 'Submitted via public careers portal.'
      };
      apps.unshift(newApp);
      saveData(STORAGE_KEYS.APPLICATIONS, apps);
      logAudit('SUBMIT_APPLICATION', `New application submitted by ${newApp.fullName} for ${newApp.positionId}`, 'Applicant Portal');
      return newApp;
    },
    updateApplicationStage: (id, newStage, adminNotes = '') => {
      const apps = loadData(STORAGE_KEYS.APPLICATIONS, DEFAULT_APPLICATIONS);
      const index = apps.findIndex(a => a.id === id);
      if (index === -1) return false;

      const oldStage = apps[index].stage;
      apps[index].stage = newStage;
      if (adminNotes) {
        apps[index].notes = (apps[index].notes ? apps[index].notes + '\n\n' : '') + `[${new Date().toLocaleDateString()}] ${adminNotes}`;
      }
      saveData(STORAGE_KEYS.APPLICATIONS, apps);
      logAudit('UPDATE_APPLICATION_STAGE', `Moved ${apps[index].fullName} from ${oldStage} to ${newStage}. Notes: ${adminNotes}`);
      return apps[index];
    },
    deleteApplication: (id) => {
      let apps = loadData(STORAGE_KEYS.APPLICATIONS, DEFAULT_APPLICATIONS);
      const app = apps.find(a => a.id === id);
      apps = apps.filter(a => a.id !== id);
      saveData(STORAGE_KEYS.APPLICATIONS, apps);
      if (app) {
        logAudit('DELETE_APPLICATION', `Deleted application for ${app.fullName} (${app.refCode || id})`, 'Bryant Hua (Super Admin)');
      }
      return true;
    },
    clearAllApplications: () => {
      saveData(STORAGE_KEYS.APPLICATIONS, []);
      logAudit('PURGE_APPLICATIONS', `Cleared all recruitment pipeline applications`, 'Bryant Hua (Super Admin)');
      return true;
    },
    resetDefaultApplications: () => {
      saveData(STORAGE_KEYS.APPLICATIONS, DEFAULT_APPLICATIONS);
      logAudit('RESET_APPLICATIONS', `Reset recruitment pipeline to default sample applications`, 'Bryant Hua (Super Admin)');
      return true;
    },

    // Skills Assessments (1-5 Rubrics)
    getCompetencies: () => loadData(STORAGE_KEYS.COMPETENCIES, DEFAULT_COMPETENCIES),
    recordAssessment: (appId, competencyId, score, evidence, reviewerName = 'Bryant Hua') => {
      const apps = loadData(STORAGE_KEYS.APPLICATIONS, DEFAULT_APPLICATIONS);
      const app = apps.find(a => a.id === appId);
      if (!app) return false;

      if (!app.assessments) app.assessments = [];
      const existingIdx = app.assessments.findIndex(a => a.competencyId === competencyId);
      const record = {
        competencyId,
        score: parseInt(score, 10),
        evidence: evidence.trim(),
        reviewerName,
        date: new Date().toISOString().split('T')[0]
      };

      if (existingIdx >= 0) {
        app.assessments[existingIdx] = record;
      } else {
        app.assessments.push(record);
      }

      saveData(STORAGE_KEYS.APPLICATIONS, apps);
      logAudit('RECORD_ASSESSMENT', `Recorded score ${score}/5 for ${app.fullName} on ${competencyId}`);
      return true;
    },

    // Convert Candidate to Verified Employee (Human-in-the-loop hiring)
    hireCandidate: (appId, classification = 'Part-Time W-2 (Non-Exempt)', startingHourly = 35.00) => {
      const apps = loadData(STORAGE_KEYS.APPLICATIONS, DEFAULT_APPLICATIONS);
      const app = apps.find(a => a.id === appId);
      if (!app) return false;

      // Update app status
      app.stage = 'hired';
      saveData(STORAGE_KEYS.APPLICATIONS, apps);

      // Create Employee Record
      const employees = loadData(STORAGE_KEYS.EMPLOYEES, DEFAULT_EMPLOYEES);
      const randomSuffix = Math.floor(10 + Math.random() * 90);
      const pos = WorkforceManager.getPositionById(app.positionId);

      const newEmployee = {
        id: 'emp_' + Date.now(),
        employeeCode: `PHP-EMP-${randomSuffix}`,
        fullName: app.fullName,
        email: app.email,
        phone: app.phone,
        classification,
        role: pos ? pos.title : 'Event Specialist',
        countyBase: app.county || 'Orange County',
        serviceRadiusMiles: 35,
        hourlyRate: parseFloat(startingHourly),
        ab506Certified: false, // Requires Live Scan and certification verification
        ab506Expiry: null,
        backgroundCleared: false,
        skills: app.assessments.map(a => a.competencyId),
        status: 'Onboarding',
        hireDate: new Date().toISOString().split('T')[0],
        assignedEventsCount: 0,
        availability: {
          saturday: 'Available',
          sunday: 'Available',
          fridayNight: 'Available',
          weekdays: 'Flexible'
        }
      };

      employees.unshift(newEmployee);
      saveData(STORAGE_KEYS.EMPLOYEES, employees);
      logAudit('HIRE_CANDIDATE', `Officially onboarded ${app.fullName} as ${newEmployee.role} (${classification})`);
      return newEmployee;
    },

    // Employee Management
    getEmployees: () => loadData(STORAGE_KEYS.EMPLOYEES, DEFAULT_EMPLOYEES),
    addEmployee: (empData) => {
      const employees = loadData(STORAGE_KEYS.EMPLOYEES, DEFAULT_EMPLOYEES);
      const randomSuffix = Math.floor(10 + Math.random() * 90);
      const newEmp = {
        id: 'emp_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
        employeeCode: `PHP-EMP-${randomSuffix}`,
        fullName: empData.fullName,
        email: empData.email,
        phone: empData.phone,
        classification: empData.classification || 'Part-Time W-2 (Non-Exempt)',
        role: empData.role || 'Kids Party DJ & Music Host',
        countyBase: empData.countyBase || 'Orange County',
        serviceRadiusMiles: parseInt(empData.serviceRadiusMiles || 35, 10),
        hourlyRate: parseFloat(empData.hourlyRate || 35.00),
        ab506Certified: !!empData.ab506Certified,
        ab506Expiry: empData.ab506Expiry || (empData.ab506Certified ? '2027-10-31' : null),
        backgroundCleared: !!empData.ab506Certified,
        skills: empData.skills || ['comp_child_engagement'],
        status: 'Active',
        hireDate: new Date().toISOString().split('T')[0],
        assignedEventsCount: 0
      };
      employees.unshift(newEmp);
      saveData(STORAGE_KEYS.EMPLOYEES, employees);
      logAudit('ADD_EMPLOYEE', `Added employee ${newEmp.fullName} (${newEmp.role}, ${newEmp.classification})`, 'Executive Admin');
      return newEmp;
    },

    updateEmployee: (empId, updates) => {
      const employees = loadData(STORAGE_KEYS.EMPLOYEES, DEFAULT_EMPLOYEES);
      const emp = employees.find(e => e.id === empId);
      if (!emp) return false;

      Object.assign(emp, updates);
      saveData(STORAGE_KEYS.EMPLOYEES, employees);
      logAudit('UPDATE_EMPLOYEE_ROSTER', `Updated details for ${emp.fullName}`, 'Executive Admin');
      return emp;
    },

    updateEmployeeSafeguarding: (empId, isCertified, expiryDate) => {
      const employees = loadData(STORAGE_KEYS.EMPLOYEES, DEFAULT_EMPLOYEES);
      const emp = employees.find(e => e.id === empId);
      if (!emp) return false;

      emp.ab506Certified = isCertified;
      emp.ab506Expiry = expiryDate;
      emp.backgroundCleared = isCertified;
      saveData(STORAGE_KEYS.EMPLOYEES, employees);
      logAudit('UPDATE_SAFEGUARDING_CERT', `Updated AB 506 certification for ${emp.fullName}: Active until ${expiryDate}`, 'Compliance Officer');
      return true;
    },

    // Event Staffing Matcher: Matches Confirmed Booking requirements with qualified, available staff
    matchCrewForEvent: (eventDate, eventCounty, requiredRole = 'Any', isYouthEvent = true) => {
      const employees = loadData(STORAGE_KEYS.EMPLOYEES, DEFAULT_EMPLOYEES);
      
      return employees.filter(emp => {
        // 1. Must be Active
        if (emp.status !== 'Active') return false;

        // 2. If Youth Event (Kids Birthday, School, Carnival), must be California AB 506 certified per law
        if (isYouthEvent && !emp.ab506Certified) return false;

        // 3. County / Regional matching
        const countyLower = (eventCounty || '').toLowerCase();
        const baseLower = (emp.countyBase || '').toLowerCase();

        let isNearby = false;
        if (baseLower.includes('regional') || baseLower.includes('socal') || baseLower.includes('all')) {
          isNearby = true;
        } else if (countyLower.includes('orange') && baseLower.includes('orange')) {
          isNearby = true;
        } else if (countyLower.includes('los angeles') && (baseLower.includes('los angeles') || baseLower.includes('la'))) {
          isNearby = true;
        } else if (countyLower.includes('san diego') && baseLower.includes('san diego')) {
          isNearby = true;
        } else if (baseLower.includes('orange') && (countyLower.includes('los angeles') || countyLower.includes('san diego'))) {
          // Cross-county coverage within radius
          isNearby = (emp.serviceRadiusMiles || 35) >= 30;
        }

        return isNearby;
      });
    },

    // Interview Management & Candidate Notifications
    scheduleInterview: (appId, { date, time, format = 'Video Audition & Sound Check', locationOrLink = 'https://meet.partyhardpeoplellc.com/audition', interviewer = 'Bryant Hua', notes = '' }) => {
      const apps = loadData(STORAGE_KEYS.APPLICATIONS, DEFAULT_APPLICATIONS);
      const app = apps.find(a => a.id === appId);
      if (!app) return false;

      const pos = WorkforceManager.getPositionById(app.positionId);
      const roleTitle = pos ? pos.title : app.positionId;
      const notificationPreview = `Hello ${app.fullName},\n\nThank you for applying to Party Hard People LLC. We are pleased to invite you to an audition & interview for the ${roleTitle} role:\n\nDate: ${date}\nTime: ${time}\nFormat: ${format}\nLink/Location: ${locationOrLink}\nInterviewer: ${interviewer}\n\nPlease confirm receipt of this invitation.`;

      app.interview = {
        date,
        time,
        format,
        locationOrLink,
        interviewer,
        notes,
        scheduledAt: new Date().toISOString(),
        notificationSent: true,
        notificationPreview,
        status: 'Scheduled'
      };

      if (app.stage === 'app_received' || app.stage === 'awaiting_review') {
        app.stage = 'interview_invited';
      }

      saveData(STORAGE_KEYS.APPLICATIONS, apps);
      logAudit('SCHEDULE_INTERVIEW', `Scheduled ${format} for ${app.fullName} on ${date} at ${time}. Notification generated.`, interviewer);
      return app;
    },

    completeInterview: (appId, feedback, nextStage = 'skills_assessment', interviewer = 'Bryant Hua') => {
      const apps = loadData(STORAGE_KEYS.APPLICATIONS, DEFAULT_APPLICATIONS);
      const app = apps.find(a => a.id === appId);
      if (!app || !app.interview) return false;

      app.interview.status = 'Completed';
      app.interview.feedback = (feedback || '').trim();
      app.interview.completedDate = new Date().toISOString().split('T')[0];
      app.stage = nextStage;

      saveData(STORAGE_KEYS.APPLICATIONS, apps);
      logAudit('COMPLETE_INTERVIEW', `Completed interview for ${app.fullName}. Advanced to ${nextStage}. Feedback: ${feedback}`, interviewer);
      return app;
    },

    // Privacy Protections & PII Masking (California Privacy Best Practices)
    maskEmail: (email) => {
      if (!email || !email.includes('@')) return email || '';
      const [name, domain] = email.split('@');
      const maskedName = name.length > 2 ? name[0] + '***' + name[name.length - 1] : name[0] + '***';
      return `${maskedName}@${domain}`;
    },

    maskPhone: (phone) => {
      if (!phone) return '';
      const digits = phone.replace(/\D/g, '');
      if (digits.length >= 10) {
        return `(${digits.slice(0, 3)}) ***-${digits.slice(-4)}`;
      }
      return phone.slice(0, 3) + '***' + phone.slice(-2);
    },

    // AI Controlled Prompt Builders (Strict Human-in-the-loop)
    aiHelpers: {
      generateApplicantSummaryPrompt: (app) => {
        const compList = WorkforceManager.getCompetencies();
        return `Summarize the documented qualifications for applicant ${app.fullName} applying for ${app.positionId}.
Applicant Bio & Resume: "${app.resumeText}"
Documented Skills Assessments: ${JSON.stringify((app.assessments || []).map(a => ({
          competency: compList.find(c => c.id === a.competencyId)?.name || a.competencyId,
          score: a.score + '/5',
          evidence: a.evidence
        })))}
Provide a 3-bullet factual summary of strengths and potential training opportunities. Do not make an employability decision.`;
      },
      generateStructuredInterviewQuestions: (posTitle) => {
        return [
          {
            topic: "Live Party Troubleshooting",
            question: "Describe a scenario where audio equipment failed or Bluetooth dropped during a high-stakes party moment. What exact steps did you take to maintain crowd momentum?",
            evaluationBenchmark: "Looks for calm problem-solving, backup cable usage, and mic interaction to keep guests entertained."
          },
          {
            topic: "Child Engagement & De-escalation",
            question: "How do you handle a child who feels left out or starts crying during a competitive dance game like musical statues?",
            evaluationBenchmark: "Looks for empathy, positive reinforcement, and seamless inclusive game modifications."
          },
          {
            topic: "California AB 506 Safety Compliance",
            question: "What physical boundaries and mandatory reporting obligations are you expected to uphold when working around minors at private and public events?",
            evaluationBenchmark: "Demonstrates clear understanding of California child safeguarding standards and two-adult rule."
          },
          {
            topic: "Punctuality & Weekend Reliability",
            question: "Weekend events in SoCal often require navigating traffic across LA, OC, and San Diego. How do you plan your transit, load-in buffer, and contingency timing?",
            evaluationBenchmark: "Requires standard 45-60 min pre-party buffer, vehicle readiness, and clear dispatch check-ins."
          }
        ];
      }
    },

    // Audit Logging
    recordAudit: (action, details, actor = 'Bryant Hua') => {
      logAudit(action, details, actor);
    },
    getAuditLogs: () => loadData(STORAGE_KEYS.AUDIT_LOGS, [])
  };
})();
