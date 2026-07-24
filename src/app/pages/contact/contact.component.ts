import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmailService } from '../../services/email.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  private emailService = inject(EmailService);

  form = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  };

  status: 'idle' | 'sending' | 'success' | 'error' = 'idle';
  errorMessage = '';

  contactInfo = [
    { icon: '📧', label: 'Email', value: 'ntombiehadebe@gmail.com' },
    { icon: '📱', label: 'Phone', value: '+27 83 752 1674' },
    { icon: '📍', label: 'Location', value: 'No 8 St Remy, 22 Rush Close\nArundo Estate, Centurion 0157' }
  ];

  interestTags = [
    'Software Development',
    'Web Development',
    'Mobile Apps',
    'Digital Skills Training',
    'Career Guidance',
    'Youth Empowerment',
    'Professional Writing',
    'Event Facilitation',
    'Entrepreneurship Support',
    'Digital Transformation'
  ];

  serviceOptions = [
    'Technology Solutions',
    'Digital Skills Training',
    'Coding & Technology Education',
    'Career Guidance & Education Support',
    'Employability & Professional Development',
    'Youth Empowerment Programmes',
    'Entrepreneurship Support',
    'Community Development',
    'Professional Writing Services',
    'Corporate Training & Workshops',
    'Event Facilitation',
    'Signature Programmes',
    'Other / Not Sure'
  ];

  get isSending() { return this.status === 'sending'; }
  get isSuccess() { return this.status === 'success'; }
  get isError()   { return this.status === 'error'; }

  async onSubmit(event: Event) {
    event.preventDefault();

    if (!this.form.firstName || !this.form.email || !this.form.message) {
      this.status = 'error';
      this.errorMessage = 'Please fill in your name, email, and message before sending.';
      return;
    }

    this.status = 'sending';
    this.errorMessage = '';

    try {
      await this.emailService.sendContactEmail(this.form);
      this.status = 'success';
      // Reset form after success
      setTimeout(() => {
        this.form = { firstName: '', lastName: '', email: '', phone: '', service: '', message: '' };
        this.status = 'idle';
      }, 6000);
    } catch (err: any) {
      this.status = 'error';
      this.errorMessage = 'Something went wrong. Please try again or email us directly at ntombiehadebe@gmail.com.';
      console.error('EmailJS error:', err);
    }
  }
}
