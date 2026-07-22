import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  pillars = [
    { icon: '💻', title: 'Technology', desc: 'Software development, web, mobile, and digital transformation solutions for modern businesses.' },
    { icon: '🎓', title: 'Training', desc: 'Digital skills, computer literacy, and coding education for individuals and organisations.' },
    { icon: '🚀', title: 'Empowerment', desc: 'Career guidance, employability skills, and youth development programmes.' },
    { icon: '🌍', title: 'Community', desc: 'Entrepreneurship support, professional writing, and community development programmes.' }
  ];

  featuredServices = [
    { num: '01', icon: '🖥️', title: 'Technology Solutions', summary: 'Custom software, web & mobile development, systems integration, API development, and digital transformation.' },
    { num: '02', icon: '📚', title: 'Digital Skills Training', summary: 'Microsoft Office, Google Workspace, cybersecurity awareness, and AI literacy for beginners.' },
    { num: '03', icon: '👾', title: 'Coding & Technology Education', summary: 'Coding for kids & teens, STEM workshops, and full-stack dev training for youth and adults.' },
    { num: '04', icon: '🎯', title: 'Career Guidance & Education Support', summary: 'Career assessments, university & TVET applications, NSFAS, bursaries, learnerships, and career expos.' },
    { num: '05', icon: '💼', title: 'Employability & Professional Development', summary: 'CV writing, interview prep, LinkedIn optimisation, job search coaching, and personal branding.' },
    { num: '06', icon: '⚡', title: 'Youth Empowerment Programmes', summary: 'Leadership, mentorship, public speaking, financial literacy, and youth leadership camps.' },
    { num: '07', icon: '🏢', title: 'Entrepreneurship Support', summary: 'Business planning, company profiles, proposal writing, funding readiness, and tender guidance.' },
    { num: '08', icon: '🤝', title: 'Community Development', summary: 'Digital literacy campaigns, Women in Tech, STEM initiatives, holiday camps, and mentorship.' },
    { num: '09', icon: '✍️', title: 'Professional Writing Services', summary: 'Business proposals, funding proposals, SOPs, policy documents, training manuals, and reports.' },
    { num: '10', icon: '🎓', title: 'Corporate Training & Workshops', summary: 'Digital skills, leadership, team building, customer service, and change management workshops.' },
    { num: '11', icon: '🎤', title: 'Event Facilitation', summary: 'Career expos, youth conferences, technology bootcamps, keynote addresses, and panel discussions.' },
    { num: '12', icon: '🌟', title: 'Signature Programmes', summary: 'Future Leaders Academy, Code4Future, Women in Tech Initiative, Work Ready Programme, and more.' },
  ];

  whyUs = [
    'Proudly South African, locally grounded',
    'Integrated technology + human development approach',
    'Solutions for individuals, businesses, schools & NGOs',
    'Experienced in both urban and underserved communities',
    'Growing portfolio of future services (EdTech, SETA, incubator)'
  ];

  visualCards = [
    { icon: '🏆', label: 'Proven Expertise', desc: 'Technology meets education' },
    { icon: '🤲', label: 'People-First', desc: 'Human development at the core' },
    { icon: '🌱', label: 'Future-Focused', desc: 'Growing with the industry' },
    { icon: '📍', label: 'South African', desc: 'Built for our context' }
  ];
}
