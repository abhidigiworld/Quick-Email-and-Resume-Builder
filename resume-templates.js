// ATS-Optimized Resume Templates
const resumeTemplates = {
    classic: {
        id: 'classic',
        name: 'Classic Professional',
        description: 'Clean, traditional format perfect for all industries',
        category: 'professional',
        atsScore: 95,
        features: ['ATS Optimized', 'All Industries', 'Clean Layout'],
        sections: ['personalInfo', 'objective', 'experience', 'education', 'skills', 'certifications'],
        layout: 'single-column',
        hasPhoto: false,
        colors: {
            primary: '#2c3e50',
            secondary: '#34495e',
            accent: '#3498db'
        }
    },
    
    modern: {
        id: 'modern',
        name: 'Modern Creative',
        description: 'Contemporary design with photo and sidebar layout',
        category: 'creative',
        atsScore: 87,
        features: ['Creative Fields', 'With Photo', 'Modern Design'],
        sections: ['personalInfo', 'photo', 'summary', 'experience', 'education', 'skills', 'projects'],
        layout: 'two-column',
        hasPhoto: true,
        colors: {
            primary: '#9333ea',
            secondary: '#a855f7',
            accent: '#4f46e5'
        }
    },
    
    executive: {
        id: 'executive',
        name: 'Executive Premium',
        description: 'Sophisticated design for senior-level positions',
        category: 'executive',
        atsScore: 92,
        features: ['Senior Level', 'Executive', 'Premium Look'],
        sections: ['personalInfo', 'executiveSummary', 'coreCompetencies', 'professionalExperience', 'education', 'achievements'],
        layout: 'executive',
        hasPhoto: false,
        colors: {
            primary: '#1a365d',
            secondary: '#2d3748',
            accent: '#3182ce'
        }
    },
    
    fresher: {
        id: 'fresher',
        name: 'Fresher Friendly',
        description: 'Perfect for new graduates and entry-level positions',
        category: 'entry-level',
        atsScore: 94,
        features: ['Entry Level', 'Graduates', 'Project Focus'],
        sections: ['personalInfo', 'objective', 'education', 'projects', 'skills', 'internships', 'certifications'],
        layout: 'fresher',
        hasPhoto: false,
        colors: {
            primary: '#059669',
            secondary: '#065f46',
            accent: '#10b981'
        }
    }
};

// Field Configurations for Resume Forms
const resumeFieldConfigs = {
    personalInfo: {
        title: 'Personal Information',
        icon: 'fas fa-user',
        fields: [
            {
                name: 'fullName',
                label: 'Full Name',
                type: 'text',
                required: true,
                placeholder: 'e.g., Abhishek Kumar Sharma',
                validation: {
                    minLength: 2,
                    pattern: /^[a-zA-Z\s]+$/,
                    message: 'Please enter a valid full name'
                }
            },
            {
                name: 'email',
                label: 'Email Address',
                type: 'email',
                required: true,
                placeholder: 'e.g., abhishek.sharma@email.com',
                validation: {
                    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: 'Please enter a valid email address'
                }
            },
            {
                name: 'phone',
                label: 'Phone Number',
                type: 'tel',
                required: true,
                placeholder: 'e.g., +91 9915857465',
                validation: {
                    pattern: /^[\+]?[\d\s\-\(\)]+$/,
                    message: 'Please enter a valid phone number'
                }
            },
            {
                name: 'location',
                label: 'Location',
                type: 'text',
                required: true,
                placeholder: 'e.g., Mumbai, Maharashtra, India',
                validation: {
                    minLength: 3,
                    message: 'Please enter your location'
                }
            },
            {
                name: 'linkedin',
                label: 'LinkedIn Profile',
                type: 'url',
                required: false,
                placeholder: 'e.g., linkedin.com/in/yourprofile',
                validation: {
                    pattern: /^(https?:\/\/)?(www\.)?linkedin\.com\/in\/[a-zA-Z0-9-]+\/?$/,
                    message: 'Please enter a valid LinkedIn URL'
                }
            },
            {
                name: 'portfolio',
                label: 'Portfolio/Website',
                type: 'url',
                required: false,
                placeholder: 'e.g., yourportfolio.com',
                validation: {
                    pattern: /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/,
                    message: 'Please enter a valid URL'
                }
            }
        ]
    },
    
    objective: {
        title: 'Career Objective',
        icon: 'fas fa-bullseye',
        fields: [
            {
                name: 'objective',
                label: 'Career Objective',
                type: 'textarea',
                required: true,
                placeholder: 'Write a compelling 2-3 sentence career objective that highlights your goals and value proposition...',
                maxLength: 300,
                rows: 4,
                tips: [
                    'Keep it concise and specific to the role you\'re targeting',
                    'Highlight your key strengths and career goals',
                    'Use action words and quantifiable achievements',
                    'Tailor it to match the job description keywords'
                ]
            }
        ]
    },
    
    summary: {
        title: 'Professional Summary',
        icon: 'fas fa-user-tie',
        fields: [
            {
                name: 'summary',
                label: 'Professional Summary',
                type: 'textarea',
                required: true,
                placeholder: 'Write a powerful 3-4 sentence summary showcasing your experience, skills, and achievements...',
                maxLength: 400,
                rows: 5,
                tips: [
                    'Start with your years of experience and key expertise',
                    'Include 2-3 major achievements with numbers',
                    'Mention relevant skills and technologies',
                    'End with your career goals or what you bring to employers'
                ]
            }
        ]
    },
    
    executiveSummary: {
        title: 'Executive Summary',
        icon: 'fas fa-crown',
        fields: [
            {
                name: 'executiveSummary',
                label: 'Executive Summary',
                type: 'textarea',
                required: true,
                placeholder: 'Write a compelling executive summary highlighting your leadership experience, strategic achievements, and vision...',
                maxLength: 500,
                rows: 6,
                tips: [
                    'Emphasize leadership roles and team size managed',
                    'Include strategic initiatives you\'ve led',
                    'Quantify business impact and revenue growth',
                    'Mention industry expertise and market knowledge'
                ]
            }
        ]
    },
    
    experience: {
        title: 'Work Experience',
        icon: 'fas fa-briefcase',
        dynamic: true,
        fields: [
            {
                name: 'jobTitle',
                label: 'Job Title',
                type: 'text',
                required: true,
                placeholder: 'e.g., Senior Software Developer'
            },
            {
                name: 'company',
                label: 'Company',
                type: 'text',
                required: true,
                placeholder: 'e.g., TechCorp Solutions'
            },
            {
                name: 'location',
                label: 'Location',
                type: 'text',
                required: false,
                placeholder: 'e.g., Mumbai, India'
            },
            {
                name: 'startDate',
                label: 'Start Date',
                type: 'month',
                required: true
            },
            {
                name: 'endDate',
                label: 'End Date',
                type: 'month',
                required: false,
                placeholder: 'Leave blank if current position'
            },
            {
                name: 'isCurrentJob',
                label: 'This is my current position',
                type: 'checkbox'
            },
            {
                name: 'achievements',
                label: 'Key Achievements & Responsibilities',
                type: 'list',
                required: true,
                placeholder: 'e.g., Led a team of 5 developers to deliver a mobile app with 100K+ downloads',
                tips: [
                    'Start each point with an action verb (Led, Developed, Implemented)',
                    'Include quantifiable results (percentages, numbers, timeframes)',
                    'Focus on achievements, not just responsibilities',
                    'Use keywords relevant to your target job'
                ]
            }
        ]
    },
    
    professionalExperience: {
        title: 'Professional Experience',
        icon: 'fas fa-chart-line',
        dynamic: true,
        fields: [
            {
                name: 'position',
                label: 'Position',
                type: 'text',
                required: true,
                placeholder: 'e.g., Chief Technology Officer'
            },
            {
                name: 'organization',
                label: 'Organization',
                type: 'text',
                required: true,
                placeholder: 'e.g., Fortune 500 Company'
            },
            {
                name: 'duration',
                label: 'Duration',
                type: 'text',
                required: true,
                placeholder: 'e.g., 2020 - Present'
            },
            {
                name: 'keyAccomplishments',
                label: 'Key Accomplishments',
                type: 'list',
                required: true,
                placeholder: 'e.g., Spearheaded digital transformation initiative resulting in 40% efficiency gain',
                tips: [
                    'Focus on strategic initiatives and leadership achievements',
                    'Include business impact and financial results',
                    'Mention team sizes and organizational scope',
                    'Highlight innovation and transformation projects'
                ]
            }
        ]
    },
    
    education: {
        title: 'Education',
        icon: 'fas fa-graduation-cap',
        dynamic: true,
        fields: [
            {
                name: 'degree',
                label: 'Degree',
                type: 'text',
                required: true,
                placeholder: 'e.g., Bachelor of Technology in Computer Science'
            },
            {
                name: 'institution',
                label: 'Institution',
                type: 'text',
                required: true,
                placeholder: 'e.g., Indian Institute of Technology, Delhi'
            },
            {
                name: 'year',
                label: 'Graduation Year',
                type: 'number',
                required: true,
                placeholder: 'e.g., 2022',
                min: 1950,
                max: new Date().getFullYear() + 4
            },
            {
                name: 'grade',
                label: 'Grade/CGPA',
                type: 'text',
                required: false,
                placeholder: 'e.g., 8.5/10 or 85%'
            },
            {
                name: 'achievements',
                label: 'Academic Achievements',
                type: 'list',
                required: false,
                placeholder: 'e.g., Dean\'s List, Scholarship recipient, Research publications'
            }
        ]
    },
    
    skills: {
        title: 'Technical Skills',
        icon: 'fas fa-cogs',
        fields: [
            {
                name: 'technicalSkills',
                label: 'Technical Skills',
                type: 'tags',
                required: true,
                placeholder: 'e.g., Java, Python, React, AWS',
                categories: ['Programming Languages', 'Frameworks', 'Databases', 'Cloud Platforms', 'Tools'],
                suggestions: [
                    'JavaScript', 'Python', 'Java', 'React', 'Node.js', 'Angular', 'Vue.js',
                    'HTML', 'CSS', 'TypeScript', 'PHP', 'C++', 'C#', '.NET', 'Spring Boot',
                    'MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'AWS', 'Azure', 'GCP',
                    'Docker', 'Kubernetes', 'Git', 'Jenkins', 'Jira', 'Agile', 'Scrum'
                ]
            },
            {
                name: 'softSkills',
                label: 'Soft Skills',
                type: 'tags',
                required: false,
                placeholder: 'e.g., Leadership, Communication, Problem Solving',
                suggestions: [
                    'Leadership', 'Communication', 'Problem Solving', 'Team Management',
                    'Project Management', 'Strategic Planning', 'Critical Thinking',
                    'Time Management', 'Adaptability', 'Collaboration', 'Mentoring'
                ]
            }
        ]
    },
    
    coreCompetencies: {
        title: 'Core Competencies',
        icon: 'fas fa-star',
        fields: [
            {
                name: 'competencies',
                label: 'Core Competencies',
                type: 'tags',
                required: true,
                placeholder: 'e.g., Strategic Leadership, Digital Transformation, P&L Management',
                suggestions: [
                    'Strategic Leadership', 'Digital Transformation', 'P&L Management',
                    'Business Development', 'Team Building', 'Change Management',
                    'Market Analysis', 'Budget Management', 'Stakeholder Relations',
                    'Innovation Management', 'Risk Assessment', 'Operational Excellence'
                ]
            }
        ]
    },
    
    projects: {
        title: 'Projects',
        icon: 'fas fa-project-diagram',
        dynamic: true,
        fields: [
            {
                name: 'projectName',
                label: 'Project Name',
                type: 'text',
                required: true,
                placeholder: 'e.g., E-commerce Mobile Application'
            },
            {
                name: 'description',
                label: 'Description',
                type: 'textarea',
                required: true,
                placeholder: 'Brief description of the project, your role, and impact...',
                rows: 3
            },
            {
                name: 'technologies',
                label: 'Technologies Used',
                type: 'tags',
                required: true,
                placeholder: 'e.g., React Native, Node.js, MongoDB'
            },
            {
                name: 'duration',
                label: 'Duration',
                type: 'text',
                required: false,
                placeholder: 'e.g., 6 months'
            },
            {
                name: 'link',
                label: 'Project Link',
                type: 'url',
                required: false,
                placeholder: 'e.g., github.com/yourproject or live demo URL'
            }
        ]
    },
    
    internships: {
        title: 'Internships',
        icon: 'fas fa-user-graduate',
        dynamic: true,
        fields: [
            {
                name: 'position',
                label: 'Position',
                type: 'text',
                required: true,
                placeholder: 'e.g., Software Development Intern'
            },
            {
                name: 'company',
                label: 'Company',
                type: 'text',
                required: true,
                placeholder: 'e.g., Microsoft India'
            },
            {
                name: 'duration',
                label: 'Duration',
                type: 'text',
                required: true,
                placeholder: 'e.g., June 2023 - August 2023'
            },
            {
                name: 'keyLearnings',
                label: 'Key Learnings & Contributions',
                type: 'list',
                required: true,
                placeholder: 'e.g., Developed REST APIs using Node.js, improving system efficiency by 25%'
            }
        ]
    },
    
    certifications: {
        title: 'Certifications',
        icon: 'fas fa-certificate',
        dynamic: true,
        fields: [
            {
                name: 'certificationName',
                label: 'Certification Name',
                type: 'text',
                required: true,
                placeholder: 'e.g., AWS Certified Solutions Architect'
            },
            {
                name: 'issuingOrganization',
                label: 'Issuing Organization',
                type: 'text',
                required: true,
                placeholder: 'e.g., Amazon Web Services'
            },
            {
                name: 'issueDate',
                label: 'Issue Date',
                type: 'month',
                required: true
            },
            {
                name: 'expiryDate',
                label: 'Expiry Date',
                type: 'month',
                required: false,
                placeholder: 'Leave blank if no expiry'
            },
            {
                name: 'credentialId',
                label: 'Credential ID',
                type: 'text',
                required: false,
                placeholder: 'e.g., ABC123XYZ'
            }
        ]
    },
    
    achievements: {
        title: 'Key Achievements',
        icon: 'fas fa-trophy',
        fields: [
            {
                name: 'achievements',
                label: 'Professional Achievements',
                type: 'list',
                required: true,
                placeholder: 'e.g., Led digital transformation resulting in $2M cost savings annually',
                tips: [
                    'Focus on quantifiable business results',
                    'Include leadership and strategic accomplishments',
                    'Mention awards, recognitions, and notable achievements',
                    'Highlight innovation and process improvements'
                ]
            }
        ]
    },
    
    photo: {
        title: 'Professional Photo',
        icon: 'fas fa-camera',
        fields: [
            {
                name: 'profilePhoto',
                label: 'Upload Photo',
                type: 'file',
                required: false,
                accept: 'image/*',
                tips: [
                    'Use a professional headshot with good lighting',
                    'Wear formal or business casual attire',
                    'Ensure the background is clean and neutral',
                    'File size should be under 2MB'
                ]
            }
        ]
    }
};

// ATS Keywords by Industry
const atsKeywords = {
    technology: [
        'software development', 'programming', 'coding', 'debugging', 'testing',
        'agile', 'scrum', 'DevOps', 'CI/CD', 'cloud computing', 'microservices',
        'API', 'database', 'full-stack', 'frontend', 'backend', 'mobile development'
    ],
    
    management: [
        'leadership', 'team management', 'strategic planning', 'project management',
        'budget management', 'stakeholder management', 'process improvement',
        'change management', 'performance management', 'business development'
    ],
    
    marketing: [
        'digital marketing', 'content marketing', 'SEO', 'SEM', 'social media',
        'brand management', 'campaign management', 'market research', 'analytics',
        'conversion optimization', 'lead generation', 'customer acquisition'
    ],
    
    finance: [
        'financial analysis', 'budgeting', 'forecasting', 'risk management',
        'compliance', 'auditing', 'financial reporting', 'investment analysis',
        'cost control', 'financial modeling', 'regulatory compliance'
    ],
    
    sales: [
        'sales management', 'business development', 'client relations', 'negotiation',
        'lead generation', 'pipeline management', 'CRM', 'customer retention',
        'territory management', 'quota achievement', 'relationship building'
    ]
};

// Template-specific ATS optimization rules
const atsOptimizationRules = {
    keywordDensity: {
        min: 2,
        max: 8,
        optimal: 4
    },
    
    sectionOrder: {
        classic: ['personalInfo', 'objective', 'experience', 'education', 'skills', 'certifications'],
        modern: ['personalInfo', 'summary', 'experience', 'education', 'skills', 'projects'],
        executive: ['personalInfo', 'executiveSummary', 'coreCompetencies', 'professionalExperience', 'education', 'achievements'],
        fresher: ['personalInfo', 'objective', 'education', 'projects', 'skills', 'internships', 'certifications']
    },
    
    formatting: {
        useStandardHeadings: true,
        avoidGraphics: true,
        useSimpleFonts: true,
        maintainWhiteSpace: true,
        useStandardDateFormats: true
    }
};

// Sample Data for Pre-filling Forms
const sampleResumeData = {
    classic: {
        personalInfo_fullName: 'Abhishek Kumar Sharma',
        personalInfo_email: 'abhishek.sharma@email.com',
        personalInfo_phone: '+91 9915857465',
        personalInfo_location: 'Mumbai, Maharashtra, India',
        personalInfo_linkedin: 'linkedin.com/in/abhishek-sharma',
        personalInfo_portfolio: 'abhishekportfolio.com',
        
        objective_objective: 'Dedicated Software Developer with 2+ years of experience in full-stack development. Seeking to leverage expertise in JavaScript, React, and Node.js to contribute to innovative projects at a forward-thinking technology company.',
        
        skills_technicalSkills: ['JavaScript', 'React', 'Node.js', 'Python', 'MySQL', 'AWS', 'Git', 'Docker'],
        skills_softSkills: ['Problem Solving', 'Team Leadership', 'Communication', 'Project Management'],
        
        // Experience data (first item)
        'experience_0_jobTitle': 'Software Developer',
        'experience_0_company': 'TechCorp Solutions',
        'experience_0_location': 'Mumbai, India',
        'experience_0_startDate': '2022-06',
        'experience_0_endDate': '',
        'experience_0_isCurrentJob': true,
        'experience_0_achievements': [
            'Developed responsive web applications using React and Node.js, serving 10,000+ daily users',
            'Improved application performance by 40% through code optimization and caching strategies',
            'Led a team of 3 junior developers on a critical client project, delivered 2 weeks ahead of schedule',
            'Implemented automated testing procedures, reducing bugs by 60%'
        ],
        
        // Education data (first item)
        'education_0_degree': 'Bachelor of Technology in Computer Science',
        'education_0_institution': 'Indian Institute of Technology, Delhi',
        'education_0_year': 2022,
        'education_0_grade': '8.5/10',
        'education_0_achievements': ['Dean\'s List for 3 consecutive semesters', 'Winner of Inter-College Coding Competition 2021']
    },
    
    modern: {
        personalInfo_fullName: 'Priya Patel',
        personalInfo_email: 'priya.patel@gmail.com',
        personalInfo_phone: '+91 8765432109',
        personalInfo_location: 'Bangalore, Karnataka, India',
        personalInfo_linkedin: 'linkedin.com/in/priya-patel-designer',
        personalInfo_portfolio: 'priyacreates.com',
        
        summary_summary: 'Creative UI/UX Designer with 3+ years of experience in crafting user-centered digital experiences. Specialized in mobile app design and user research. Passionate about creating intuitive interfaces that solve real-world problems.',
        
        skills_technicalSkills: ['Figma', 'Adobe Creative Suite', 'Sketch', 'InVision', 'Principle', 'HTML/CSS', 'JavaScript'],
        skills_softSkills: ['Creative Thinking', 'User Research', 'Presentation Skills', 'Collaboration'],
        
        'experience_0_jobTitle': 'Senior UI/UX Designer',
        'experience_0_company': 'DesignHub Studio',
        'experience_0_location': 'Bangalore, India',
        'experience_0_startDate': '2021-08',
        'experience_0_endDate': '',
        'experience_0_isCurrentJob': true,
        'experience_0_achievements': [
            'Designed mobile app interfaces for 5+ clients, achieving average 4.8/5 user satisfaction rating',
            'Conducted user research sessions with 100+ participants, improving product usability by 35%',
            'Created design systems and component libraries, reducing design time by 50%',
            'Mentored 2 junior designers and established design review processes'
        ],
        
        'projects_0_projectName': 'HealthTracker Mobile App',
        'projects_0_description': 'Designed a comprehensive health tracking app with personalized dashboard, workout routines, and nutrition tracking. Led user research and created wireframes, prototypes, and final designs.',
        'projects_0_technologies': ['Figma', 'Principle', 'InVision', 'User Research'],
        'projects_0_duration': '4 months',
        'projects_0_link': 'behance.net/priya-healthtracker'
    },
    
    executive: {
        personalInfo_fullName: 'Rajesh Kumar Singh',
        personalInfo_email: 'rajesh.singh@corporate.com',
        personalInfo_phone: '+91 9876543210',
        personalInfo_location: 'Delhi, India',
        personalInfo_linkedin: 'linkedin.com/in/rajesh-singh-cto',
        
        executiveSummary_executiveSummary: 'Visionary Technology Executive with 15+ years of experience leading digital transformation initiatives in Fortune 500 companies. Proven track record of scaling engineering teams from 10 to 200+ members, driving $50M+ in cost savings through automation, and launching products that serve millions of users globally.',
        
        coreCompetencies_competencies: ['Strategic Leadership', 'Digital Transformation', 'Team Building', 'P&L Management', 'Technology Strategy', 'Agile Methodologies'],
        
        'professionalExperience_0_position': 'Chief Technology Officer',
        'professionalExperience_0_organization': 'GlobalTech Enterprises',
        'professionalExperience_0_duration': '2019 - Present',
        'professionalExperience_0_keyAccomplishments': [
            'Spearheaded company-wide digital transformation, resulting in 40% increase in operational efficiency',
            'Built and scaled engineering organization from 50 to 200+ professionals across 3 countries',
            'Led development of flagship product serving 5M+ users, generating $100M+ annual revenue',
            'Implemented DevOps practices reducing deployment time from days to hours',
            'Established innovation lab resulting in 12 patents and 3 new product lines'
        ],
        
        'achievements_achievements': [
            'Featured in "Top 50 CTOs to Watch" by TechLeadership Magazine (2023)',
            'Keynote speaker at 15+ international technology conferences',
            'Led acquisition and integration of 3 technology startups worth $200M+',
            'Reduced infrastructure costs by $10M annually through cloud optimization'
        ]
    },
    
    fresher: {
        personalInfo_fullName: 'Ananya Gupta',
        personalInfo_email: 'ananya.gupta2024@gmail.com',
        personalInfo_phone: '+91 7654321098',
        personalInfo_location: 'Pune, Maharashtra, India',
        personalInfo_linkedin: 'linkedin.com/in/ananya-gupta-2024',
        personalInfo_portfolio: 'ananyacodes.github.io',
        
        objective_objective: 'Recent Computer Science graduate with strong foundation in software development and data structures. Seeking an entry-level software engineering position to apply my technical skills and contribute to innovative projects while growing in a collaborative environment.',
        
        skills_technicalSkills: ['Java', 'Python', 'C++', 'React', 'Spring Boot', 'MySQL', 'Git', 'Linux'],
        skills_softSkills: ['Quick Learning', 'Problem Solving', 'Team Collaboration', 'Attention to Detail'],
        
        'education_0_degree': 'Bachelor of Engineering in Computer Science',
        'education_0_institution': 'Pune Institute of Computer Technology',
        'education_0_year': 2024,
        'education_0_grade': '9.1/10',
        'education_0_achievements': ['First Class with Distinction', 'President of Computer Science Club', 'Winner of State-level Hackathon 2023'],
        
        'projects_0_projectName': 'E-Library Management System',
        'projects_0_description': 'Developed a comprehensive library management system with features for book cataloging, user management, and automated fine calculation. Implemented using Java Spring Boot with MySQL database.',
        'projects_0_technologies': ['Java', 'Spring Boot', 'MySQL', 'HTML/CSS', 'JavaScript'],
        'projects_0_duration': '3 months',
        'projects_0_link': 'github.com/ananya/library-system',
        
        'internships_0_position': 'Software Development Intern',
        'internships_0_company': 'StartupTech Solutions',
        'internships_0_duration': 'June 2023 - August 2023',
        'internships_0_keyLearnings': [
            'Developed REST APIs using Node.js and Express, handling 1000+ daily requests',
            'Implemented automated testing using Jest, achieving 90%+ code coverage',
            'Collaborated with cross-functional team using Agile methodologies',
            'Gained hands-on experience with cloud deployment using AWS'
        ],
        
        'certifications_0_certificationName': 'AWS Certified Cloud Practitioner',
        'certifications_0_issuingOrganization': 'Amazon Web Services',
        'certifications_0_issueDate': '2024-01',
        'certifications_0_credentialId': 'AWS-CCP-2024-001'
    }
};

// Export for use in resume builder
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        resumeTemplates,
        resumeFieldConfigs,
        atsKeywords,
        atsOptimizationRules,
        sampleResumeData
    };
} else {
    window.resumeTemplates = resumeTemplates;
    window.resumeFieldConfigs = resumeFieldConfigs;
    window.atsKeywords = atsKeywords;
    window.atsOptimizationRules = atsOptimizationRules;
    window.sampleResumeData = sampleResumeData;
} 