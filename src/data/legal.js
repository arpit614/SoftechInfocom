// Policy content. Each section: { heading, blocks: [ 'paragraph' | { list: [] } | { subheading } ] }
// Email/address placeholders are filled from src/config/site.js at render time:
//   {{email}}  {{address}}

export const legalPages = {
  'privacy-policy': {
    title: 'Privacy Policy',
    intro: [
      'Softech Infocom Pvt. Ltd. ("Softech Infocom", "Company", "we", "our", or "us") respects the privacy of visitors to our website and is committed to protecting the personal information shared with us.',
      'This Privacy Policy explains how we collect, use, store, and protect information when you visit or interact with our website.',
    ],
    sections: [
      {
        heading: 'Information We Collect',
        blocks: [
          'We may collect the following categories of information:',
          { subheading: 'Personal Information' },
          { list: ['Name', 'Email address', 'Phone number', 'Company name', 'Any information submitted through our contact or enquiry forms.'] },
          { subheading: 'Technical Information' },
          { list: ['IP address', 'Browser type and version', 'Device information', 'Website usage information', 'Pages visited and interaction data.'] },
        ],
      },
      {
        heading: 'How We Use Your Information',
        blocks: [
          'We may use the collected information to:',
          {
            list: [
              'Respond to enquiries and communication requests.',
              'Provide information about our products and services.',
              'Improve website functionality and user experience.',
              'Understand website traffic and usage patterns.',
              'Maintain website security.',
              'Meet applicable legal and regulatory obligations.',
            ],
          },
        ],
      },
      {
        heading: 'Sharing of Information',
        blocks: [
          'We do not sell personal information to third parties.',
          'Information may be shared with authorised service providers, technical partners, or other parties where necessary for website operations, service delivery, or compliance with applicable laws.',
        ],
      },
      {
        heading: 'Data Storage and Security',
        blocks: [
          'We take reasonable technical and organisational measures to protect personal information against unauthorised access, disclosure, alteration, or destruction.',
          'However, no method of internet transmission or electronic storage can be guaranteed to be completely secure.',
        ],
      },
      {
        heading: 'Cookies and Tracking Technologies',
        blocks: [
          'Our website may use cookies and similar technologies to improve functionality, analyse website traffic, and enhance visitor experience.',
          'Visitors may manage cookie preferences through available website controls and browser settings.',
        ],
      },
      {
        heading: 'Data Retention',
        blocks: [
          'We retain personal information only for as long as necessary to fulfil the purposes for which it was collected, comply with legal obligations, and resolve disputes.',
        ],
      },
      {
        heading: 'Your Privacy Rights',
        blocks: [
          'Subject to applicable laws, individuals may request access to, correction of, or deletion of their personal information.',
          'Requests can be submitted through our official contact email.',
        ],
      },
      {
        heading: 'Third-Party Websites',
        blocks: [
          'Our website may contain links to third-party websites. We are not responsible for their privacy policies, security practices, or website content.',
          'Visitors are encouraged to review the privacy policies of such websites.',
        ],
      },
      {
        heading: "Children's Privacy",
        blocks: [
          'Our website is not intentionally designed to collect personal information from children without appropriate authorisation or consent where required by applicable law.',
        ],
      },
      {
        heading: 'Changes to This Policy',
        blocks: ['We may update this Privacy Policy periodically. Changes will be published on this page with the revised effective date.'],
      },
      {
        heading: 'Contact Information',
        contact: { address: true },
        blocks: ['For questions, concerns, or requests relating to this Privacy Policy, please contact:'],
      },
    ],
  },

  'terms-and-conditions': {
    title: 'Terms & Conditions',
    intro: [
      'Welcome to the official website of Softech Infocom Pvt. Ltd. By accessing or using this website, you agree to comply with the following Terms & Conditions.',
    ],
    sections: [
      {
        heading: 'Website Usage',
        blocks: [
          'This website is intended to provide information about Softech Infocom Pvt. Ltd., its products, services, and technology solutions.',
          'You agree not to:',
          {
            list: [
              'Use the website for unlawful purposes.',
              'Attempt to gain unauthorised access to website systems.',
              'Disrupt website functionality or security.',
              'Copy or misuse website content without permission.',
            ],
          },
        ],
      },
      {
        heading: 'Intellectual Property',
        blocks: [
          'All website content, including text, graphics, logos, designs, images, software descriptions, and other materials, is owned by Softech Infocom Pvt. Ltd. or its respective licensors, unless otherwise stated.',
          'Unauthorised copying, reproduction, modification, distribution, or commercial use is prohibited.',
        ],
      },
      {
        heading: 'Product and Service Information',
        blocks: [
          'Information regarding our products and services is provided for general informational purposes.',
          'Product features, functionality, availability, and specifications may change as development progresses.',
          'Certain products may be under development, while others may be available only for internal or limited use.',
        ],
      },
      {
        heading: 'Third-Party Links',
        blocks: [
          'Our website may contain links to third-party websites or platforms.',
          'Softech Infocom Pvt. Ltd. does not control and is not responsible for the content, policies, or practices of such external websites.',
        ],
      },
      {
        heading: 'User Submissions',
        blocks: [
          'Information submitted through website forms must be accurate and lawful.',
          'By submitting information, you confirm that you have the right to share the information provided.',
        ],
      },
      {
        heading: 'Limitation of Liability',
        blocks: [
          'To the extent permitted by applicable law, Softech Infocom Pvt. Ltd. shall not be responsible for indirect or consequential losses arising from the use of this website or reliance on its general information.',
          'Nothing in these terms excludes liability that cannot legally be excluded.',
        ],
      },
      {
        heading: 'Website Availability',
        blocks: [
          'We aim to maintain the availability and functionality of our website. However, uninterrupted access is not guaranteed.',
          'We may modify, suspend, or discontinue website features when necessary.',
        ],
      },
      {
        heading: 'Changes to Terms',
        blocks: ['We reserve the right to update these Terms & Conditions periodically. Updated terms will be published on this page.'],
      },
      {
        heading: 'Governing Law and Jurisdiction',
        blocks: [
          'These Terms & Conditions shall be governed by the laws of India. Disputes shall be subject to the jurisdiction of the competent courts in the applicable jurisdiction.',
        ],
      },
      {
        heading: 'Contact Information',
        contact: {},
        blocks: ['For questions regarding these Terms & Conditions, please contact:'],
      },
    ],
  },

  'cookie-policy': {
    title: 'Cookie Policy',
    intro: ['This Cookie Policy explains how Softech Infocom Pvt. Ltd. uses cookies and similar technologies on its website.'],
    sections: [
      {
        heading: 'What Are Cookies?',
        blocks: ['Cookies are small text files stored on your device when you visit a website. They help websites remember preferences and improve functionality.'],
      },
      {
        heading: 'Types of Cookies',
        blocks: [
          'Our website may use:',
          { subheading: 'Essential Cookies' },
          'Required for basic website functionality and security.',
          { subheading: 'Analytics Cookies' },
          'Help us understand website traffic and visitor interactions.',
          { subheading: 'Preference Cookies' },
          'Help remember user preferences and settings.',
          { subheading: 'Marketing Cookies' },
          'May be used to measure marketing performance or provide relevant content, where implemented and permitted.',
        ],
      },
      {
        heading: 'How We Use Cookies',
        blocks: [
          'Cookies may be used to:',
          {
            list: [
              'Improve website performance.',
              'Understand visitor behaviour.',
              'Remember website preferences.',
              'Support security and functionality.',
              'Analyse website traffic.',
            ],
          },
        ],
      },
      {
        heading: 'Managing Cookies',
        cookieSettings: true,
        blocks: [
          'Visitors can manage or disable cookies through browser settings and any cookie preference tools provided on our website.',
          'Disabling certain cookies may affect some website features.',
        ],
      },
      {
        heading: 'Changes to This Policy',
        blocks: ['We may update this Cookie Policy as our website and technologies evolve.'],
      },
      {
        heading: 'Contact Us',
        contact: {},
        blocks: ['For questions regarding this Cookie Policy:'],
      },
    ],
  },

  disclaimer: {
    title: 'Website Disclaimer',
    intro: ['The information provided on the official website of Softech Infocom Pvt. Ltd. is intended for general informational purposes.'],
    sections: [
      {
        heading: 'Accuracy of Information',
        blocks: [
          'We make reasonable efforts to ensure that the information published on our website is accurate and current. However, we do not guarantee that all information is complete, error-free, or up to date.',
        ],
      },
      {
        heading: 'Product Information',
        blocks: [
          'Descriptions of products, features, and services are indicative and may change during development or implementation.',
          'Some products may be under development, available for internal use, or subject to future modifications.',
        ],
      },
      {
        heading: 'No Professional Advice',
        blocks: [
          'Information available on this website should not be treated as legal, financial, investment, or other professional advice.',
          'Users should obtain appropriate professional guidance before making decisions based on such information.',
        ],
      },
      {
        heading: 'External Links',
        blocks: ['Links to external websites are provided for convenience. We do not control or guarantee the accuracy or reliability of third-party content.'],
      },
      {
        heading: 'Limitation',
        blocks: ["Use of the website and reliance on its information is at the visitor's own discretion, subject to applicable law."],
      },
      {
        heading: 'Contact',
        contact: {},
        blocks: ['For questions regarding this Disclaimer, please contact:'],
      },
    ],
  },

  'refund-policy': {
    title: 'Refund & Cancellation Policy',
    intro: [
      'At Softech Infocom Pvt. Ltd., we aim to provide reliable software products and services.',
      'This policy outlines the general approach towards cancellations and refund requests.',
    ],
    sections: [
      {
        heading: 'Software Development Services',
        blocks: [
          'For customised software development projects, cancellation and refund requests will be governed by the applicable service agreement, project milestones, work completed, and agreed commercial terms.',
        ],
      },
      {
        heading: 'Subscription-Based Products',
        blocks: [
          'For subscription-based products or services, cancellation and refund eligibility will be subject to the applicable product-specific terms and subscription agreement.',
        ],
      },
      {
        heading: 'Refund Requests',
        blocks: ['Customers seeking a refund may submit a request through our official email address, providing relevant transaction and payment details.'],
      },
      {
        heading: 'Refund Processing',
        blocks: [
          'Approved refunds, where applicable, will be processed through the original payment method or another mutually agreed method, in accordance with applicable timelines and payment provider requirements.',
        ],
      },
      {
        heading: 'Policy Changes',
        blocks: ['Softech Infocom Pvt. Ltd. reserves the right to update this policy in accordance with changes in its products, services, and applicable laws.'],
      },
      {
        heading: 'Contact Information',
        contact: {},
        blocks: ['For refund or cancellation-related queries:'],
      },
    ],
  },
};
