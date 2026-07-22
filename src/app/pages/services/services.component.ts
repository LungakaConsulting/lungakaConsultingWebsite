import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

export interface ServiceItem {
  title: string;
  items: string[];
}

export interface ServiceCategory {
  num: string;
  icon: string;
  title: string;
  color: string;
  desc: string;
  services: ServiceItem[];
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent {
  activeCategory: number | null = null;

  categories: ServiceCategory[] = [
    {
      num: '01', icon: '🖥️', title: 'Technology Solutions',
      color: '#0066cc',
      desc: 'End-to-end technology solutions including custom software, web, mobile, systems integration, and digital transformation.',
      services: [
        {
          title: 'Custom Software Development',
          items: [
            'Custom Software Development',
            'Mobile Application Development',
            'Website Design & Development',
            'Business System Development',
            'School Management Systems',
            'Customer Portals',
            'Membership Management Systems',
            'Booking & Reservation Systems',
            'Workflow Automation',
          ]
        },
        {
          title: 'Consulting & Integration',
          items: [
            'Digital Transformation Consulting',
            'IT Project Management',
            'Business Process Automation',
            'Software Maintenance & Support',
            'Systems Integration',
            'API Development & Integration',
          ]
        }
      ]
    },
    {
      num: '02', icon: '📚', title: 'Digital Skills Training',
      color: '#7c3aed',
      desc: 'Practical digital literacy and productivity training for individuals and organisations.',
      services: [
        {
          title: 'Computer Literacy',
          items: [
            'Computer Literacy',
            'Microsoft Word Training',
            'Microsoft Excel Training',
            'Microsoft PowerPoint Training',
            'Microsoft Outlook Training',
            'Internet & Email Skills',
            'Google Workspace Training',
          ]
        },
        {
          title: 'Digital Awareness',
          items: [
            'Cybersecurity Awareness',
            'Digital Productivity Training',
            'AI Literacy for Beginners',
          ]
        }
      ]
    },
    {
      num: '03', icon: '👾', title: 'Coding & Technology Education',
      color: '#059669',
      desc: 'Age-appropriate coding and technology education for children, teens, youth, and adults.',
      services: [
        {
          title: 'For Children & Teens',
          items: [
            'Coding for Kids',
            'Coding for Teens',
            'STEM Workshops',
          ]
        },
        {
          title: 'For Youth & Adults',
          items: [
            'Introduction to Programming',
            'Java Programming Fundamentals',
            'Web Development Fundamentals',
            'Mobile App Development Basics',
            'Database Fundamentals',
            'Git & GitHub Training',
            'Software Development Career Preparation',
          ]
        }
      ]
    },
    {
      num: '04', icon: '🎯', title: 'Career Guidance & Education Support',
      color: '#dc2626',
      desc: 'Structured career support from subject choice through to university, NSFAS, bursary and internship applications.',
      services: [
        {
          title: 'Career Guidance',
          items: [
            'Career Guidance Workshops',
            'Career Assessments',
            'Subject Choice Guidance',
            'Parent Career Information Sessions',
          ]
        },
        {
          title: 'Application Support',
          items: [
            'University Application Support',
            'TVET College Application Support',
            'NSFAS Application Assistance',
            'Bursary Application Assistance',
            'Learnership Application Support',
            'Internship Application Support',
          ]
        },
        {
          title: 'Events',
          items: [
            'Career Expos',
          ]
        }
      ]
    },
    {
      num: '05', icon: '💼', title: 'Employability & Professional Development',
      color: '#d97706',
      desc: 'Skills and tools to help you compete confidently in the job market.',
      services: [
        {
          title: 'Professional Development',
          items: [
            'CV Writing',
            'Cover Letter Writing',
            'LinkedIn Profile Optimisation',
            'Interview Preparation',
            'Workplace Readiness Training',
            'Professional Communication Skills',
            'Personal Branding',
            'Networking Skills',
            'Job Search Coaching',
          ]
        }
      ]
    },
    {
      num: '06', icon: '⚡', title: 'Youth Empowerment Programmes',
      color: '#0891b2',
      desc: 'Holistic personal development to equip young people for life, leadership, and work.',
      services: [
        {
          title: 'Personal & Leadership Development',
          items: [
            'Leadership Development',
            'Mentorship Programmes',
            'Personal Development Workshops',
            'Goal Setting & Vision Planning',
            'Confidence Building',
            'Public Speaking Training',
            'Financial Literacy',
            'Entrepreneurship Awareness',
            'Youth Leadership Camps',
            'Community Development Projects',
          ]
        }
      ]
    },
    {
      num: '07', icon: '🏢', title: 'Entrepreneurship Support',
      color: '#be185d',
      desc: 'Practical support for aspiring and early-stage entrepreneurs — from idea to market.',
      services: [
        {
          title: 'Business Development',
          items: [
            'Business Registration Guidance',
            'Business Plan Development',
            'Company Profile Development',
            'Proposal Writing',
            'Business Strategy Workshops',
            'Business Process Improvement',
            'Funding Readiness Support',
            'Tender Readiness Guidance',
            'Digital Marketing Basics',
          ]
        }
      ]
    },
    {
      num: '08', icon: '🤝', title: 'Community Development',
      color: '#16a34a',
      desc: 'Outreach and awareness programmes that uplift communities through digital inclusion and opportunity.',
      services: [
        {
          title: 'Community Programmes',
          items: [
            'School Career Days',
            'Youth Development Workshops',
            'Community Digital Literacy Campaigns',
            'Women in Technology Programmes',
            'STEM Awareness Initiatives',
            'Holiday Technology Camps',
            'Community Innovation Challenges',
            'Community Mentorship Programmes',
          ]
        }
      ]
    },
    {
      num: '09', icon: '✍️', title: 'Professional Writing Services',
      color: '#6d28d9',
      desc: 'High-quality professional documents that represent you or your organisation at its best.',
      services: [
        {
          title: 'Document Development',
          items: [
            'Company Profiles',
            'Business Proposals',
            'Funding Proposals',
            'Training Manuals',
            'Standard Operating Procedures (SOPs)',
            'Policy & Procedure Documents',
            'Professional Presentations',
            'Reports & Documentation',
          ]
        }
      ]
    },
    {
      num: '10', icon: '🎓', title: 'Corporate Training & Workshops',
      color: '#0f766e',
      desc: 'Tailored training and development workshops for corporate, government, and institutional clients.',
      services: [
        {
          title: 'Training Programmes',
          items: [
            'Digital Skills Training',
            'Leadership Workshops',
            'Team Building Sessions',
            'Customer Service Training',
            'Communication Skills Training',
            'Technology Awareness Workshops',
            'Change Management Workshops',
          ]
        }
      ]
    },
    {
      num: '11', icon: '🎤', title: 'Event Facilitation',
      color: '#ea580c',
      desc: 'Professionally facilitated events and sessions for any audience, scale, and context.',
      services: [
        {
          title: 'Events & Sessions',
          items: [
            'Career Expos',
            'Youth Conferences',
            'Leadership Seminars',
            'Technology Bootcamps',
            'School Workshops',
            'Community Information Sessions',
            'Panel Discussions',
            'Guest Speaking & Keynote Addresses',
          ]
        }
      ]
    },
    {
      num: '12', icon: '🌟', title: 'Signature Programmes',
      color: '#b45309',
      desc: 'Flagship programmes designed to create lasting, transformational impact in people and communities.',
      services: [
        {
          title: 'Lungaka Signature Programmes',
          items: [
            'Lungaka Future Leaders Academy',
            'Career Compass Programme',
            'Code4Future — Coding for Schools',
            'Digital Skills for All',
            'Women in Tech Initiative',
            'Future Entrepreneurs Programme',
            'Work Ready Programme',
            'STEM Discovery Programme',
            'Holiday Tech Academy',
            'Rural Youth Empowerment Initiative',
          ]
        }
      ]
    }
  ];

  futureServices = [
    'SETA-accredited training (through accreditation or partnerships)',
    'Learnership programme management',
    'Internship coordination',
    'Graduate development programmes',
    'Education technology (EdTech) platforms',
    'Online learning academy',
    'Digital innovation hub',
    'Business incubator for young entrepreneurs',
  ];

  toggleCategory(index: number) {
    this.activeCategory = this.activeCategory === index ? null : index;
  }
}
