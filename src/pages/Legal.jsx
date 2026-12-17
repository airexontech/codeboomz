import React from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { PHONE_DISPLAY } from '../lib/leads';

// Registered name of the business, used on every legal page.
// TODO: replace with the exact registered company name if it differs.
const LEGAL_NAME = 'CodeBoomz';
const ADDRESS = 'Survey No.6, MR Prime, 1st floor, BP Raju Marg, Whitefields, Kondapur, Hyderabad, Telangana 500084, India';
const UPDATED = '16 December 2026';

const PAGES = {
  privacy: {
    path: '/privacy-policy',
    title: 'Privacy Policy',
    description: 'How CodeBoomz collects, uses and protects the personal data you share with us through our website, forms, calls and WhatsApp.',
    sections: [
      ['Who we are', [
        `${LEGAL_NAME} ("we", "us") runs codeboomz.com and provides technology and AI training online and at our classroom at ${ADDRESS}.`,
        'For any privacy question, write to info@codeboomz.com or call ' + PHONE_DISPLAY + '.',
      ]],
      ['What we collect', [
        'Details you give us: your name, mobile and WhatsApp number, email address, the course you are interested in, your current status (for example student or working professional), your preferred mode of learning and any message you send.',
        'Details from your quiz answers, if you take the FDE Readiness Check and choose to send your result to us.',
        'Payment details are handled by our payment provider. We do not store your full card or bank details.',
        'Your visit to our website, if you send us a form: the pages you opened, how long you spent on each, how you reached us (for example Google or an ad, including the ad campaign, keyword and Google click ID in the link you opened) and whether you used a phone or computer. This is kept in your browser tab while you browse and reaches us only with the form you submit.',
        'Device and usage data such as pages visited, browser type and approximate location, collected through cookies and similar tools.',
      ]],
      ['Why we use it', [
        'To respond to your enquiry, understand which courses interest you, call you back and book your demo class.',
        'To enrol you, run your classes and send class updates.',
        'To send you information about courses and offers, only if you have ticked the consent box. You can withdraw this consent at any time.',
        'To measure and improve our website and advertising.',
      ]],
      ['Who we share it with', [
        'Google (Google Sheets and Apps Script), which stores enquiries from our website forms.',
        'Our email provider (Hostinger) for emails to and from our team.',
        'WhatsApp (Meta) when you message us or we reply on WhatsApp.',
        'Meta (Facebook and Instagram) for advertising measurement through the Meta Pixel.',
        'Google Analytics and Microsoft Clarity, which show us how visitors use our website. Clarity records clicks, scrolling and page movement; what you type in our forms is hidden from these recordings.',
        'Our payment provider when you pay a fee.',
        'We do not sell your personal data.',
      ]],
      ['Cookies and pixels', [
        'Our website uses the Meta Pixel to measure visits and enquiries from our ads. We may also use Google Analytics and Microsoft Clarity to understand visits and improve the website.',
        'You can block or delete cookies in your browser settings, and control ad personalisation in your Facebook and Google account settings.',
      ]],
      ['How long we keep it', [
        'We keep enquiry details for as long as needed to respond and follow up, and student records for as long as needed to provide the course, issue certificates and meet legal requirements. We then delete or anonymise them.',
      ]],
      ['Your rights', [
        'You can ask to see, correct or delete your personal data, or withdraw your consent for marketing messages, by emailing info@codeboomz.com. You can also reply STOP to any marketing message.',
      ]],
      ['Grievances', [
        `Grievance contact: ${LEGAL_NAME}, ${ADDRESS}. Email: info@codeboomz.com. We will acknowledge your complaint and respond within the time required by law.`,
      ]],
    ],
  },
  terms: {
    path: '/terms',
    title: 'Terms and Conditions',
    description: 'Terms for using codeboomz.com and enrolling in CodeBoomz courses.',
    sections: [
      ['About these terms', [
        `These terms apply when you use codeboomz.com or enrol in a course offered by ${LEGAL_NAME}. By using the website or enrolling, you agree to them.`,
      ]],
      ['Courses and enrolment', [
        'Course content, schedules, mentors and mode (online or classroom) are described on our website and confirmed when you enrol. We may update course content to keep it current with industry practice.',
        'Your seat is confirmed once we receive the fee or the first instalment agreed with you in writing.',
      ]],
      ['Fees and payments', [
        'Fees, EMI options and due dates are shared by our counsellor and confirmed in writing before you pay. Please read our Refund Policy before paying.',
      ]],
      ['Your responsibilities', [
        'Attend classes, complete assignments and follow the code of conduct shared with your batch.',
        'Do not share your class login, recordings or course material with others.',
      ]],
      ['Certificates', [
        'A course completion certificate is issued after you complete the course requirements, including the projects for your program.',
      ]],
      ['Career support', [
        'We help with resumes, interview preparation and job openings where offered for your program. Getting a job depends on your own effort, skills and the job market, and is not guaranteed unless we have agreed otherwise in writing.',
      ]],
      ['Intellectual property', [
        `Course material, videos and the content of this website belong to ${LEGAL_NAME} and may not be copied or resold. Projects you build are yours to show in your portfolio.`,
      ]],
      ['Liability', [
        'We work to keep the website and classes available and accurate, but cannot promise they will always be free of errors or interruptions.',
      ]],
      ['Governing law', [
        'These terms are governed by the laws of India. Courts in Hyderabad, Telangana have jurisdiction.',
      ]],
      ['Contact', [`${LEGAL_NAME}, ${ADDRESS}. Email: info@codeboomz.com. Phone: ${PHONE_DISPLAY}.`]],
    ],
  },
  refund: {
    path: '/refund-policy',
    title: 'Refund Policy',
    description: 'How cancellations and refunds work for CodeBoomz courses.',
    sections: [
      ['Free demo class', [
        'Demo classes are free. You do not need to pay anything to attend one.',
      ]],
      ['Before you pay', [
        'Our counsellor shares the fee, payment schedule and refund terms for your batch in writing before you pay. Those written terms apply to your enrolment.',
      ]],
      ['How to request a refund', [
        'Email admissions@codeboomz.com from the email or phone number you enrolled with. Include your name, course, batch and payment reference.',
        'We will acknowledge your request and explain the outcome by email. Approved refunds are paid back to the original payment method.',
      ]],
      ['EMI and loans', [
        'If you paid through an EMI or education loan provider, cancellation also follows that provider’s terms.',
      ]],
      ['Batch changes', [
        'If we cancel or postpone a batch, you can move to another batch or ask for a refund of the amount paid for it.',
      ]],
      ['Contact', [`Email admissions@codeboomz.com or call ${PHONE_DISPLAY}.`]],
    ],
  },
};

export default function Legal({ page }) {
  const p = PAGES[page];
  return (
    <>
      <Seo title={`${p.title} | CodeBoomz`} description={p.description} path={p.path} />
      <main className="cb-page">
        <section className="cb-legal">
          <div className="cb-container cb-narrow">
            <span className="cb-kicker">Legal</span>
            <h1>{p.title}</h1>
            <p className="cb-legal-updated">Last updated: {UPDATED}</p>
            {p.sections.map(([heading, paras]) => (
              <section key={heading}>
                <h2>{heading}</h2>
                {paras.map((t) => <p key={t}>{t}</p>)}
              </section>
            ))}
            <p className="cb-legal-links">
              See also: <Link to="/privacy-policy">Privacy Policy</Link> · <Link to="/terms">Terms and Conditions</Link> · <Link to="/refund-policy">Refund Policy</Link>
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
