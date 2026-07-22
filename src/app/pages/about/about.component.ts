import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent {
  values = [
    'Excellence in everything we deliver',
    'Integrity and transparency',
    'People-first, always',
    'Accessibility and inclusivity',
    'Continuous learning and innovation'
  ];

  audiences = [
    { icon: '🏢', title: 'Small & Medium Businesses', desc: 'Custom software, digital transformation, and professional development services.' },
    { icon: '🏫', title: 'Schools & Colleges', desc: 'School management systems, career guidance, coding education, and tech awareness.' },
    { icon: '🎓', title: 'Students & Youth', desc: 'Career guidance, coding education, employability skills, and youth empowerment.' },
    { icon: '💼', title: 'Job Seekers', desc: 'CV writing, interview preparation, LinkedIn optimisation, and workplace readiness.' },
    { icon: '🌍', title: 'NGOs & Community Organisations', desc: 'Websites, digital literacy campaigns, community development programmes.' },
    { icon: '🏠', title: 'Churches & Religious Organisations', desc: 'Websites, membership systems, and community engagement platforms.' },
    { icon: '👩‍💻', title: 'Aspiring Entrepreneurs', desc: 'Business planning, digital marketing basics, and funding readiness support.' },
    { icon: '🤝', title: 'Corporate & Government', desc: 'Training, event facilitation, professional writing, and digital strategy.' }
  ];

  steps = [
    { title: 'Understand', desc: 'We start by listening — understanding your context, challenges, and goals.' },
    { title: 'Design', desc: 'We design a tailored solution or programme that fits your specific needs and budget.' },
    { title: 'Deliver', desc: 'We implement, train, and deliver with quality and professionalism.' },
    { title: 'Support', desc: 'We stay connected to ensure lasting impact and long-term success.' }
  ];
}
