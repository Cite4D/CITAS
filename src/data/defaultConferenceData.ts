import { ConferenceConfig } from '../types/conference';

export const defaultConferenceData: ConferenceConfig = {
  version: 8,
  lastUpdated: new Date().toISOString(),
  acronym: 'CITAS 2027',
  fullName: 'International Conference on Innovation, Technology, and Analytics for Society',
  datesText: 'February 23–24, 2027',
  venueBrief: 'De La Salle University Manila, Henry Sy Sr. Hall, Pardo & Verdure Hall',
  venueDetailed: 'Pardo & Verdure Hall, DLSU Henry Sy Sr. Hall, 2401 Taft Ave, Malate, Manila.',
  venueMapQuery: 'Henry Sy Sr. Hall, De La Salle University, Taft Avenue, Manila',
  backgroundText: [
    'The International Conference on Innovation, Technology and Analytics for Society (CITAS) 2027 is a three-day academic conference to be held on February 16 to 18, 2027 at De La Salle University, Manila, Philippines.',
    'The conference will gather faculty, researchers, students, and representatives of partner institutions to share work on innovation, technology, and analytics and their application specifically to society. It will also serve as a venue for students and aspiring researchers to present their research and capstone projects to an external audience.'
  ],
  objectives: [
    'Provide a forum for the presentation and discussion of research and applied work in innovation, technology, and analytics.',
    'Strengthen linkages with local and international academic, government, and industry partners.',
    'Give students, particularly BSIT / BSIS / MSIT capstone and research teams, the opportunity to present before invited guests and professionals.',
    'Host visiting guests through a welcome dinner and a technical workshop.'
  ],
  publicationNote: 'This conference will handle full papers, extended abstracts, and posters with possible publication at the Philippine Computing Journal in cooperation with editor Mr. Nathaniel Oco.',
  importantDates: [
    {
      id: 'd1',
      dateStr: 'January 16, 2027 (Saturday)',
      title: 'Deadline for Paper Submission',
      notes: 'Initial manuscript submission via online form.',
      isHighlight: true
    },
    {
      id: 'd2',
      dateStr: 'January 23, 2027 (Saturday)',
      title: 'Notification of Acceptance',
      notes: 'Review outcomes and reviewers feedback released to authors.'
    },
    {
      id: 'd3',
      dateStr: 'February 5, 2027 (Friday)',
      title: 'Deadline for Registration',
      notes: 'Author and participant registration deadline.'
    },
    {
      id: 'd4',
      dateStr: 'February 23–24, 2027 (Tuesday–Wednesday)',
      title: 'Main Conference',
      notes: 'Main conference paper and poster presentations.'
    }
  ],
  scheduleEmbedUrl: 'https://docs.google.com/document/d/e/2PACX-1vTCpr_YW6dy7R5AZcPX2GtMKArNot7s5lzNEyqK3inxrTbQH9pIS_hVi9o7nRBVpT2JjXqZUDRAWP2X/pub',
  programSchedule: [
    {
      dayTitle: 'Day 1: Welcome Dinner',
      dateStr: 'February 16, 2027 (Tuesday)',
      items: [
        {
          time: '5:30 PM',
          description: 'Welcome Program and Networking Dinner'
        }
      ]
    },
    {
      dayTitle: 'Day 2: Main Conference Proper (Whole Day)',
      dateStr: 'February 17, 2027 (Wednesday)',
      items: [
        {
          time: '08:00 - 09:00 AM',
          description: 'Registration & Morning Coffee'
        },
        {
          time: '09:00 - 10:00 AM',
          description: 'Opening Program & Keynotes'
        },
        {
          time: '10:00 - 11:30 AM',
          description: 'Oral Presentations for Full Papers (Parallel Sessions)'
        },
        {
          time: '11:30 - 12:00 NN',
          description: 'Keynote Address'
        },
        {
          time: '12:00 - 1:00 PM',
          description: 'Lunch Break & Networking'
        },
        {
          time: '1:00 - 2:00 PM',
          description: 'Afternoon Keynotes'
        },
        {
          time: '2:00 - 3:30 PM',
          description: 'Oral Presentations for Full Papers and Extended Abstracts (Parallel Sessions)'
        },
        {
          time: '3:30 - 5:00 PM',
          description: 'Poster Presentations for Ongoing Student Research'
        },
        {
          time: '5:00 - 6:00 PM',
          description: 'Closing Remarks & Awarding Ceremony'
        },
        {
          time: '6:00 PM',
          description: 'Conference Dinner'
        }
      ]
    },
    {
      dayTitle: 'Day 3: Technical Visit & Cultural Tour',
      dateStr: 'February 18, 2027 (Thursday)',
      items: [
        {
          time: '9:00 - 11:30 AM',
          description: 'Technical Visit to Philippine Port Authority (PMO NCR North)'
        },
        {
          time: '11:30 - 1:30 PM',
          description: 'Lunch and Cultural Tour at Historic Intramuros for International Guests'
        }
      ]
    }
  ],
  invitedSpeakers: [
    {
      name: 'TBA',
      affiliation: 'Changwon National University, South Korea',
      topicOrRole: 'Invited Keynote Speaker'
    },
    {
      name: 'TBA',
      affiliation: 'CQUniversity, Australia',
      topicOrRole: 'Invited Keynote Speaker'
    },
    {
      name: 'TBA',
      affiliation: 'Advanced Science and Technology Institute, Department of Science and Technology',
      topicOrRole: 'Government Technology Keynote'
    },
    {
      name: 'TBA',
      affiliation: 'Universiti Tenaga Nasional (UNITEN), Malaysia',
      topicOrRole: 'Invited Keynote Speaker'
    },
    {
      name: 'TBA',
      affiliation: 'CEO and Co-Founder, Quantum Frontiers PH',
      topicOrRole: 'Industry Keynote Speaker'
    }
  ],
  invitedPartners: [
    'Changwon National University, South Korea',
    'Universiti Tenaga Nasional (UNITEN), Malaysia',
    'CQUniversity, Australia',
    'Cybersec Clinic PH / The Asia Foundation',
    'DOST - Advanced Science and Technology Institute (ASTI)',
    'Bangko Sentral ng Pilipinas (BSP)',
    'Quantum Frontiers PH',
    'Philippine Port Authority (PPA)',
    'Philippine Society of Information Technology Educators (PSITE)'
  ],
  committeeLeadership: [
    { role: 'General Chair', name: 'Dr. Ryan Ebardo', affiliation: 'DLSU, Philippines' },
    { role: 'Co-Chair', name: 'Dr. Jaehun Park', affiliation: 'Changwon National University, South Korea' },
    { role: 'Co-Chair', name: 'Dr. Santoso Wibowo', affiliation: 'CQUniversity, Australia' },
    { role: 'Co-Chair', name: 'Dr. Norshuhani Zamin', affiliation: 'UNITEN, Malaysia' },
    { role: 'Program and Operation Chair', name: 'Dr. Raphael Gonda', affiliation: 'DLSU, Philippines' }
  ],
  committeeMembers: [
    { name: 'Dr. Hosung Kim', affiliation: 'Changwon National University, South Korea' },
    { name: 'Dr. Si-Il Sung', affiliation: 'Kyonggi University, South Korea' },
    { name: 'Dr. Michelle Bernabe', affiliation: 'University of St. La Salle, Philippines' },
    { name: 'Dr. Marnel Peradilla', affiliation: 'DLSU, Philippines' },
    { name: 'Mr. Dylan Josh Lopez', affiliation: 'Chung Hua University, Taiwan' },
    { name: 'Mr. Roger Luis Uy', affiliation: 'DLSU, Philippines' },
    { name: 'Mr. John Byron Tuazon', affiliation: 'DLSU, Philippines' },
    { name: 'Mr. Aris Pulumbarit', affiliation: 'DLSU, Philippines' },
    { name: 'Mr. Oliver Malabanan', affiliation: 'DLSU, Philippines' }
  ],
  studentCommittee: [
    'Ms. Rodelene Joy Leonorio',
    'Mr. Francis Cabredo'
  ],
  topics: [
    'Artificial intelligence and expert systems',
    'Big data analytics and applications',
    'Decision support systems',
    'Electric vehicles and smart energy systems',
    'Fault detection',
    'Fuzzy systems and rough sets',
    'Fuzzy optimization and decision making',
    'Guidance and navigation systems',
    'Human-machine learning',
    'Human science for intelligent systems',
    'Hybrid intelligent systems',
    'Image and speech signal processing',
    'Information theory and applications',
    'Intelligent information systems',
    'Intelligent systems for IoT',
    'Knowledge-based systems',
    'Knowledge discovery and data mining',
    'Learning systems',
    'Machine learning and deep learning',
    'Neural networks',
    'Optimal, adaptive, predictive control',
    'Optimization techniques',
    'Power systems',
    'Process mining and process analytics',
    'Quantum computing and applications',
    'Real-time systems',
    'Robotics and motion control',
    'Signal and image processing',
    'Smart manufacturing and IoT',
    'Transportation control and applications',
    'Transportation information engineering',
    'Web services and cloud computing'
  ],
  registrationFees: [
    {
      participantType: 'Local Student Presenter (Paper or Poster)',
      amount: 'PHP 2,500.00',
      notes: 'Requires valid student ID / verification'
    },
    {
      participantType: 'Local Professional Presenter (Paper or Poster)',
      amount: 'PHP 5,000.00',
      notes: 'Faculty, industry practitioners, and researchers'
    },
    {
      participantType: 'International Presenter (Student or Faculty)',
      amount: 'USD 150.00',
      notes: 'Foreign delegates and authors'
    },
    {
      participantType: 'Conference Attendee (Non-Presenter)',
      amount: 'PHP 1,500.00',
      notes: ''
    }
  ],
  submissionGuidelines: {
    formatName: 'Two-Column ACL Format (A4 Size)',
    pageLimit: 'For regular paper submissions: up to six (6) pages of content, and extended abstracts: up to (2) pages of content, excluding references and appendices',
    summary: 'Submissions should describe unpublished completed original work or extended abstracts. Authors intending to submit should follow the two-column ACL format. Please note that CITAS is not an ACL event; the ACL template is adopted solely for formatting consistency.',
    templateLatexUrl: 'https://github.com/acl-org/acl-style-files',
    templateDocxUrl: 'https://2023.aclweb.org/calls/style_and_formatting/',
    portalUrl: 'https://forms.gle/zcJwr1Lb78QzjysG8',
    blindReviewRules: [
      'No page number should appear in the paper.',
      'Submissions will be judged based on relevance, technical strength, significance, opportunities, and interest to attendees.',
      'As reviewing will be double-blind, authors must not indicate their names and affiliations in the submitted papers.',
      'Accepted papers will be presented orally or as posters as determined by the committee. Oral papers and abstracts of poster papers will be included in the proceedings.'
    ]
  },
  contactPerson: {
    name: 'Raphael Wilwayco Gonda, PhD',
    title: 'Research Head, Center for ICT for Development (CITE4D) & Assistant Professor',
    department: 'Department of Information Technology, College of Computer Studies',
    institution: 'De La Salle University - Manila',
    phone: '+63962-045-3891',
    email: 'cite4d@dlsu.edu.ph | raphael.gonda@dlsu.edu.ph'
  }
};
