export const OFFICIAL = 'https://www.epassport.gov.bd/landing'

export const nav = [
  { to: '/steps', label: '5 STEPS TO e‑PASSPORT' },
  { to: '/urgent', label: 'Urgent applications' },
  { to: '/instructions', label: 'Instructions' },
  { to: '/fees', label: 'Passport fees' },
  { to: '/status', label: 'Check status' },
  { to: '/contact', label: 'Contact' },
]

export const steps = [
  {
    title: 'Check if the new e-Passport is already available in your area',
    body: 'Confirm that e-Passport services are open at an office near you before you start.',
    actionLabel: 'List of functional e-Passport Offices',
    actionHref: OFFICIAL,
  },
  {
    title: 'Fill in your e-Passport application online',
    body: 'Complete the online form carefully and review every detail before submitting.',
    actionLabel: 'For Online Application Click Here',
    actionHref: OFFICIAL,
  },
  {
    title: 'Pay passport fees',
    body: 'Pay the applicable fee using the payment options and banks listed on the official portal.',
    actionLabel: 'For Passport Fees and Bank List Click Here',
    actionHref: OFFICIAL,
  },
  {
    title: 'Visit your Passport Office for biometric enrolment',
    body: 'Make sure you have all required documents with you when you visit the passport office.',
  },
  {
    title: 'Collect your e-Passport at the passport office',
    body: 'Bring the delivery slip you received during passport enrolment. Authorized representatives (must bring their NID card) can collect the applicant’s new passport.',
  },
]

export const documents = [
  'National ID card or birth registration certificate',
  'Previous passport (for renewal or re-issue)',
  'Supporting documents if you apply under a special category',
  'A working mobile number and email address',
  'Payment method for the application fee',
]

export const notices = [
  [
    'Beware of fake websites and agents',
    'Only apply through the official government portal. Never share your OTP or payment details with anyone.',
  ],
  [
    'Check details before submitting',
    'Name, date of birth and ID numbers must match your documents exactly.',
  ],
  [
    'Latest announcements',
    'Fees, offices and rules can change. See current notices on the official site.',
  ],
]

export const faqs = [
  [
    'How do I start a new application?',
    'Open the official portal, choose “New application”, complete the form, pay the fee and book your biometric appointment.',
  ],
  [
    'How can I check my application status?',
    'Use the status check option on the official portal with the details you received when you applied.',
  ],
  [
    'What if my passport is lost or damaged?',
    'Choose the re-issue option and follow the instructions. Additional documents may be required, so check the official guidance.',
  ],
  [
    'Where can I find current fees and delivery times?',
    'Fees and delivery options are shown during the application on the official portal and may be updated by the authorities.',
  ],
  [
    'Is this page the official website?',
    'No. This is an unofficial design concept. Every button leads to the official portal at epassport.gov.bd.',
  ],
]
