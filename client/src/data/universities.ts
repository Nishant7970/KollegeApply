import type { UniversityContent, UniversitySlug } from '../types/university'

const BASE_INTAKE_YEARS = ['2025', '2026', '2027']

export const UNIVERSITY_MAP: Record<UniversitySlug, UniversityContent> = {
  sunrise: {
    id: 'sunrise',
    name: 'Sunrise University',
    tagline: 'Ignite your potential with industry-ready programs.',
    hero: {
      badge: 'Admissions 2025 Open',
      headline: 'Lead the future of technology with Sunrise University',
      subheadline:
        'UGC-recognised private university in Rajasthan with a legacy of delivering multi-disciplinary, outcome-based learning for over 15 years.',
      gradient: 'from-sunrise-primary/95 via-orange-500/90 to-sunrise-dark/95',
      imageUrl:
        'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1600&q=80',
      imageAlt: 'Students collaborating inside a modern university innovation lab',
      stats: [
        { label: 'Programs Offered', value: '80+' },
        { label: 'Career Partners', value: '200+' },
        { label: 'Acre Smart Campus', value: '35' },
      ],
      highlights: [
        'AICTE & UGC approved programmes',
        'Centre of Excellence for Emerging Tech',
        'International credit transfer pathways',
      ],
    },
    overview: {
      summary:
        'Sunrise University, Alwar offers career-focused undergraduate and postgraduate programmes across Engineering, Management, Pharmacy, Agriculture, and Applied Sciences with strong industry alliances and global collaborations.',
      points: [
        {
          title: 'Experiential Curriculum',
          description:
            'Project-based learning with mandatory industry internships and live consulting assignments each semester.',
        },
        {
          title: 'Career Mentoring',
          description:
            'Personalised mentorship, aptitude training, and pre-placement bootcamps supported by 200+ hiring partners.',
        },
        {
          title: 'Global Exposure',
          description:
            'Semester abroad options with partner universities in the UK, Australia, and Singapore.',
        },
      ],
      approvals: ['UGC', 'AICTE', 'NAAC Candidate', 'PCI', 'BCI'],
      location: 'Alwar, Rajasthan',
      established: 2011,
    },
    courses: [
      {
        name: 'B.Tech Computer Science & Engineering',
        duration: '4 Years',
        eligibility: '10+2 with Physics, Chemistry & Mathematics (Min. 50%)',
        description:
          'Advanced curriculum covering AI, Cloud, Cybersecurity with 6-month industry co-op and choice-based specialisations.',
        format: 'Full-time | Choice Based Credit System',
      },
      {
        name: 'MBA (Marketing & Analytics)',
        duration: '2 Years',
        eligibility: 'Graduation with minimum 50% aggregate + SUNMAT/CAT/MAT/XAT',
        description:
          'Dual-specialisation MBA with live capstone projects, analytics lab access and Ivy League faculty masterclasses.',
        format: 'Full-time | Trimester Pattern',
      },
      {
        name: 'B.Sc. Agriculture',
        duration: '4 Years',
        eligibility: '10+2 in Science (Physics, Chemistry, Biology/Maths) with 50%',
        description:
          'ICAR-aligned curriculum with experiential learning farms, precision agriculture labs, and agri-entrepreneurship incubation.',
      },
      {
        name: 'B.Pharm',
        duration: '4 Years',
        eligibility: '10+2 (PCM/PCB) with minimum 50%',
        description:
          'State-of-the-art pharmaceutical labs accredited by PCI with industry immersion in R&D centres and hospitals.',
      },
    ],
    facilities: [
      {
        title: 'Innovation & Makers Lab',
        description:
          '24x7 innovation centre equipped with AR/VR, 3D printing, robotics, and NVIDIA-powered AI computing pods.',
        icon: '🚀',
      },
      {
        title: 'Smart Hostels',
        description:
          'Separate hostels with biometric access, high-speed Wi-Fi, hygienic dining, and dedicated wellness lounges.',
        icon: '🏡',
      },
      {
        title: 'Sports & Recreation',
        description:
          'Olympic-sized swimming pool, synthetic athletics track, indoor stadium, and fitness trainers on campus.',
        icon: '🏅',
      },
      {
        title: 'Centre for Career Advancement',
        description:
          'On-campus corporate resource centre conducting mock interviews, aptitude masterclasses, and alumni networking.',
        icon: '💼',
      },
    ],
    placements: {
      headline: '96% students placed in 2024 with dream profiles across IT, BFSI, and Core Engineering.',
      averagePackage: '₹6.8 LPA',
      highestPackage: '₹22 LPA',
      topRecruiters: ['Infosys', 'HCLTech', 'Accenture', 'Tata AIG', 'Mahindra & Mahindra'],
      highlights: [
        'Industry co-supervised projects every semester',
        'Capgemini Centre of Excellence for Digital Transformation',
        'Dedicated startup incubation fund for student-led ventures',
      ],
    },
    resources: {
      brochureUrl: 'https://drive.google.com/file/d/1x-sunrise-brochure/view',
      virtualTourUrl: 'https://www.youtube.com/watch?v=sunrise-campus-tour',
      contactNumber: '+91-98765-43210',
      email: 'admissions@sunriseuniversity.edu.in',
    },
    form: {
      courseOptions: [
        'B.Tech Computer Science & Engineering',
        'B.Tech AI & ML',
        'MBA Marketing & Analytics',
        'MBA HR & Finance',
        'B.Sc. Agriculture',
        'B.Pharm',
        'BBA',
      ],
      intakeYears: BASE_INTAKE_YEARS,
    },
    meta: {
      title: 'Sunrise University Admissions 2025 | Apply for B.Tech, MBA, Agriculture',
      description:
        'Explore Sunrise University admissions for 2025. Check eligibility, course-wise fees, placements, scholarships and apply online for B.Tech, MBA, B.Sc. Agriculture and more.',
    },
  },
  amity: {
    id: 'amity',
    name: 'Amity University',
    tagline: 'Global leadership with India’s largest private education network.',
    hero: {
      badge: 'Top Ranked Private University',
      headline: 'Shape your global career with Amity University',
      subheadline:
        'NAAC A+ accredited university with world-class infrastructure, international faculty, and industry-driven curricula across 300+ programmes.',
      gradient: 'from-amity-primary/95 via-blue-500/90 to-amity-dark/95',
      imageUrl:
        'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80',
      imageAlt: 'Amity University students celebrating convocation on campus',
      stats: [
        { label: 'Global Campuses', value: '15' },
        { label: 'Alumni Network', value: '250k+' },
        { label: 'Research Labs', value: '300+' },
      ],
      highlights: [
        'QS Ranking: Top 3% globally',
        'Ivy league exchange partnerships',
        '₹75 Cr annual scholarships',
      ],
    },
    overview: {
      summary:
        'Amity University is renowned for its international collaborations, research-driven pedagogy, and robust placement ecosystem that connects students with over 500 Fortune 500 companies.',
      points: [
        {
          title: 'International Curriculum',
          description:
            'Curriculum benchmarked with top global universities, backed by faculty from Stanford, MIT, and IITs.',
        },
        {
          title: 'Research & Innovation',
          description:
            'State-of-the-art research labs with 1,800+ patents filed, and funded projects from DRDO, DST, and World Bank.',
        },
        {
          title: 'Holistic Development',
          description:
            'Amity Innovation Incubator, Military Training Camp, and Harvard business simulations for leadership development.',
        },
      ],
      approvals: ['UGC', 'AIU', 'NAAC A+', 'WASC', 'QAA (UK)'],
      location: 'Noida, Uttar Pradesh',
      established: 2005,
    },
    courses: [
      {
        name: 'B.Tech Computer Science (AI & Data Science)',
        duration: '4 Years',
        eligibility: '10+2 with PCM and minimum 60% aggregate',
        description:
          'AICTE-approved B.Tech program with IBM Center of Excellence, NVIDIA Deep Learning Institute certifications, and semester abroad option.',
        format: 'Full-time | Choice Based Credit System',
      },
      {
        name: 'Integrated BBA + MBA',
        duration: '5 Years',
        eligibility: '10+2 with minimum 60% aggregate (Any Stream)',
        description:
          'Fast-track management program with Harvard simulations, Bloomberg labs, and international immersion in Singapore/London.',
      },
      {
        name: 'BA (Hons) Journalism & Mass Communication',
        duration: '3 Years',
        eligibility: '10+2 with 60% aggregate',
        description:
          'Hands-on media program with 24x7 live studio, news bulletin production, and internships at Times Group, NDTV, and CNBC.',
      },
      {
        name: 'M.Sc Biotechnology',
        duration: '2 Years',
        eligibility: 'B.Sc in Life Sciences / Biotechnology with 60%',
        description:
          'Research-intensive program with access to 300+ biotech labs, collaborations with Max Healthcare, and global faculty residencies.',
      },
    ],
    facilities: [
      {
        title: 'Hitech Innovation & Incubation Hub',
        description:
          '₹100 crore innovation hub with dedicated startup accelerator, fab lab, and seed funding for student ventures.',
        icon: '💡',
      },
      {
        title: 'Global Amphitheatre Campus',
        description:
          '65-acre Wi-Fi campus featuring digital classrooms, moot courts, design studios, and smart hostels with concierge services.',
        icon: '🏛️',
      },
      {
        title: 'Amity Innovation Incubator',
        description:
          'Nationally acclaimed incubator with mentorship from CXOs, tie-ups with NASSCOM 10K and Amazon AWS Activate credits.',
        icon: '🌐',
      },
      {
        title: 'Wellness & Leadership Centre',
        description:
          'Military training, yoga, Olympic-level sports, and mental wellness lounge managed by certified psychologists.',
        icon: '🧘‍♀️',
      },
    ],
    placements: {
      headline: 'Amity’s Corporate Resource Centre enabled 37,000+ placements in 2024 across 30+ sectors.',
      averagePackage: '₹8.5 LPA',
      highestPackage: '₹45 LPA (International)',
      topRecruiters: ['Google', 'Microsoft', 'Deloitte', 'KPMG', 'Amazon'],
      highlights: [
        '500+ corporate partners for campus hiring',
        'Dedicated international placement cell',
        'Global alumni mentorship program',
      ],
    },
    resources: {
      brochureUrl: 'https://drive.google.com/file/d/1x-amity-brochure/view',
      virtualTourUrl: 'https://www.youtube.com/watch?v=amity-virtual-tour',
      contactNumber: '+91-99990-12345',
      email: 'admissions@amity.edu',
    },
    form: {
      courseOptions: [
        'B.Tech Computer Science (AI & Data Science)',
        'B.Tech Mechanical Engineering',
        'Integrated BBA + MBA',
        'MBA Finance',
        'BA (Hons) Journalism & Mass Communication',
        'M.Sc Biotechnology',
        'B.Des Fashion Design',
      ],
      intakeYears: BASE_INTAKE_YEARS,
    },
    meta: {
      title: 'Amity University Admissions 2025 | Global Placements & Scholarships',
      description:
        'Discover Amity University admissions for 2025 across Engineering, Management, Media, Biotechnology and Design. View placements, scholarships, and apply online.',
    },
  },
}

