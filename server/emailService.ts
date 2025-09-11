// Email service using SendGrid integration
import { MailService } from '@sendgrid/mail';

const mailService = new MailService();

// Initialize SendGrid only if API key is available
const initializeEmailService = () => {
  if (process.env.SENDGRID_API_KEY) {
    mailService.setApiKey(process.env.SENDGRID_API_KEY);
    return true;
  }
  return false;
};

interface EmailParams {
  to: string;
  from: string;
  subject: string;
  text?: string;
  html?: string;
}

export async function sendEmail(params: EmailParams): Promise<boolean> {
  if (!initializeEmailService()) {
    console.log('SendGrid not configured - email notification skipped');
    return false;
  }

  try {
    await mailService.send({
      to: params.to,
      from: params.from,
      subject: params.subject,
      text: params.text,
      html: params.html,
    });
    console.log(`Email sent successfully to ${params.to}`);
    return true;
  } catch (error) {
    console.error('SendGrid email error:', error);
    return false;
  }
}

// Send notification to admin about new waitlist signup
export async function sendWaitlistNotification(submission: {
  name: string;
  email: string;
  company?: string | null;
  location?: string | null;
  message?: string | null;
}): Promise<boolean> {
  const adminEmail = process.env.ADMIN_EMAIL || 'contact@provendinggroup.com';
  const fromEmail = process.env.SENDGRID_FROM_EMAIL || 'notifications@provendinggroup.com';
  
  const emailText = `
New Waitlist Signup:

Name: ${submission.name}
Email: ${submission.email}
Company: ${submission.company || 'Not provided'}
Location: ${submission.location || 'Not provided'}
Message: ${submission.message || 'Not provided'}

Visit your admin dashboard to manage this submission.
  `;

  const emailHtml = `
    <h2>New Waitlist Signup</h2>
    <p><strong>Name:</strong> ${submission.name}</p>
    <p><strong>Email:</strong> ${submission.email}</p>
    <p><strong>Company:</strong> ${submission.company || 'Not provided'}</p>
    <p><strong>Location:</strong> ${submission.location || 'Not provided'}</p>
    <p><strong>Message:</strong> ${submission.message || 'Not provided'}</p>
    <br>
    <p>Visit your admin dashboard to manage this submission.</p>
  `;

  return await sendEmail({
    to: adminEmail,
    from: fromEmail,
    subject: `New Waitlist Signup - ${submission.name}`,
    text: emailText,
    html: emailHtml,
  });
}

// Send notification to admin about new contact form submission
export async function sendContactNotification(submission: {
  name: string;
  email: string;
  phone?: string | null;
  company?: string | null;
  location?: string | null;
  message: string;
  callback?: boolean | null;
}): Promise<boolean> {
  const adminEmail = process.env.ADMIN_EMAIL || 'contact@provendinggroup.com';
  const fromEmail = process.env.SENDGRID_FROM_EMAIL || 'notifications@provendinggroup.com';
  
  const emailText = `
New Contact Form Submission:

Name: ${submission.name}
Email: ${submission.email}
Phone: ${submission.phone || 'Not provided'}
Company: ${submission.company || 'Not provided'}
Location: ${submission.location || 'Not provided'}
Message: ${submission.message}
Callback Requested: ${submission.callback ? 'Yes' : 'No'}

${submission.callback ? 'URGENT: This customer has requested a callback within 24 hours.' : ''}
  `;

  const emailHtml = `
    <h2>New Contact Form Submission</h2>
    <p><strong>Name:</strong> ${submission.name}</p>
    <p><strong>Email:</strong> ${submission.email}</p>
    <p><strong>Phone:</strong> ${submission.phone || 'Not provided'}</p>
    <p><strong>Company:</strong> ${submission.company || 'Not provided'}</p>
    <p><strong>Location:</strong> ${submission.location || 'Not provided'}</p>
    <p><strong>Message:</strong> ${submission.message}</p>
    <p><strong>Callback Requested:</strong> ${submission.callback ? 'Yes' : 'No'}</p>
    ${submission.callback ? '<p style="color: red; font-weight: bold;">URGENT: This customer has requested a callback within 24 hours.</p>' : ''}
  `;

  return await sendEmail({
    to: adminEmail,
    from: fromEmail,
    subject: `New Contact Request - ${submission.name}${submission.callback ? ' (CALLBACK REQUESTED)' : ''}`,
    text: emailText,
    html: emailHtml,
  });
}