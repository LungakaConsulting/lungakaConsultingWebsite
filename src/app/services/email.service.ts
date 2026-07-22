import { Injectable } from '@angular/core';
import emailjs, { type EmailJSResponseStatus } from '@emailjs/browser';

/**
 * ──────────────────────────────────────────────────────────────────────────────
 * HOW TO GET YOUR EMAILJS KEYS  (one-time 5-minute setup)
 * ──────────────────────────────────────────────────────────────────────────────
 * 1. Go to https://www.emailjs.com and sign up for a FREE account.
 *
 * 2. Add an Email Service:
 *    Dashboard → Email Services → Add New Service → choose Gmail
 *    → connect your Google account (ntombiehadebe@gmail.com)
 *    → copy the  SERVICE ID  and paste it below as EMAILJS_SERVICE_ID.
 *
 * 3. Create an Email Template:
 *    Dashboard → Email Templates → Create New Template
 *    Paste this into the template body:
 *    ──────────────────────────────────────────────
 *    New message from the Lungaka Consulting website:
 *
 *    Name:    {{from_name}}
 *    Email:   {{from_email}}
 *    Phone:   {{phone}}
 *    Service: {{service}}
 *
 *    Message:
 *    {{message}}
 *    ──────────────────────────────────────────────
 *    Set "To Email" to:  ntombiehadebe@gmail.com
 *    Set "From Name" to: {{from_name}}
 *    Set "Reply To" to:  {{from_email}}
 *    Save the template → copy the  TEMPLATE ID  → paste below.
 *
 * 4. Get your Public Key:
 *    Dashboard → Account → General → Public Key
 *    Copy it and paste it below as EMAILJS_PUBLIC_KEY.
 * ──────────────────────────────────────────────────────────────────────────────
 */

const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';   // e.g. 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';  // e.g. 'template_xyz789'
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';   // e.g. 'user_AbCdEfGhIjK'

export interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class EmailService {
  constructor() {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }

  sendContactEmail(data: ContactFormData): Promise<EmailJSResponseStatus> {
    const templateParams = {
      from_name: `${data.firstName} ${data.lastName}`,
      from_email: data.email,
      phone:      data.phone || 'Not provided',
      service:    data.service || 'Not specified',
      message:    data.message,
      to_email:   'ntombiehadebe@gmail.com',
    };

    return emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams);
  }
}
