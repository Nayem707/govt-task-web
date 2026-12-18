import { OFFICIAL_PORTAL_URL } from '../../../config/appConfig.js'

export const paymentMethods = [
  { name: 'VISA', logo: '/images/payment-logos/visa.webp', style: 'font-black italic tracking-wide text-[#1a1f71]' },
  { name: 'Master Card', logo: '/images/payment-logos/mastercard.webp', style: 'font-extrabold text-[#eb001b]' },
  { name: 'American Express', logo: '/images/payment-logos/american-express.webp', style: 'font-black text-[#2e77bc]' },
  { name: 'bKash', logo: '/images/payment-logos/bkash.webp', style: 'font-extrabold text-[#d12053]' },
  { name: 'Nagad', logo: '/images/payment-logos/nagad.webp', style: 'font-extrabold text-[#f15a24]' },
  { name: 'Rocket', style: 'font-extrabold text-[#8c3494]' },
  { name: 'Upay', logo: '/images/payment-logos/upay.webp', style: 'font-extrabold text-[#00a859]' },
  { name: 'Dmoney', style: 'font-extrabold text-[#1d4ed8]' },
  { name: 'OK Wallet', style: 'font-extrabold text-[#1473e6]' },
  { name: 'Bank Asia', logo: '/images/payment-logos/bank-asia.webp', style: 'font-bold text-[#e31e24]' },
  { name: 'BRAC Bank', logo: '/images/payment-logos/brac-bank.webp', style: 'font-extrabold text-[#0072bc]' },
  { name: 'EBL', logo: '/images/payment-logos/ebl.webp', style: 'font-black tracking-widest text-[#00529b]' },
  { name: 'City Bank', logo: '/images/payment-logos/city-bank.webp', style: 'font-extrabold text-[#ed1c24]' },
  { name: 'UCB', style: 'font-black tracking-widest text-[#e31e24]' },
  { name: 'AB Bank', style: 'font-extrabold text-[#17479e]' },
  { name: 'DBBL', style: 'font-black tracking-widest text-[#f58220]' },
  { name: 'Midland Bank', style: 'font-bold text-[#008b75]' },
  { name: 'MBL Rainbow', style: 'font-extrabold text-[#643c8f]' },
]

export const receiptLinks = [
  { label: 'A-Challan', href: OFFICIAL_PORTAL_URL },
  { label: 'DGePay', href: OFFICIAL_PORTAL_URL },
  { label: 'ShurjoPay', href: OFFICIAL_PORTAL_URL },
]

export const deliveryNotes = [
  {
    title: 'নিয়মিত ডেলিভারি',
    body: 'বায়োমেট্রিক তথ্য দেওয়ার তারিখ থেকে ১৫ কর্মদিবস / ২১ দিনের মধ্যে।',
  },
  {
    title: 'এক্সপ্রেস ডেলিভারি',
    body: 'বায়োমেট্রিক তথ্য দেওয়ার তারিখ থেকে ৭ কর্মদিবস / ১০ দিনের মধ্যে।',
  },
  {
    title: 'সুপার এক্সপ্রেস ডেলিভারি',
    body: 'বায়োমেট্রিক তথ্য দেওয়ার তারিখ থেকে ২ কর্মদিবসের মধ্যে।',
  },
]

export const govEmployeeNotes = [
  'নিয়মিত ফি দিয়ে এক্সপ্রেস সুবিধা পাওয়া যাবে।',
  'এক্সপ্রেস ফি দিয়ে সুপার এক্সপ্রেস সুবিধা পাওয়া যাবে।',
]

export const bangladeshFees = [
  {
    title: '৪৮ পৃষ্ঠা, ৫ বছর মেয়াদি ই-পাসপোর্ট',
    rows: [
      ['নিয়মিত ডেলিভারি', '৪,০২৫ টাকা'],
      ['এক্সপ্রেস ডেলিভারি', '৬,৩২৫ টাকা'],
      ['সুপার এক্সপ্রেস ডেলিভারি', '৮,৬২৫ টাকা'],
    ],
  },
  {
    title: '৪৮ পৃষ্ঠা, ১০ বছর মেয়াদি ই-পাসপোর্ট',
    rows: [
      ['নিয়মিত ডেলিভারি', '৫,৭৫০ টাকা'],
      ['এক্সপ্রেস ডেলিভারি', '৮,০৫০ টাকা'],
      ['সুপার এক্সপ্রেস ডেলিভারি', '১০,৩৫০ টাকা'],
    ],
  },
  {
    title: '৬৪ পৃষ্ঠা, ৫ বছর মেয়াদি ই-পাসপোর্ট',
    rows: [
      ['নিয়মিত ডেলিভারি', '৬,৩২৫ টাকা'],
      ['এক্সপ্রেস ডেলিভারি', '৮,৬২৫ টাকা'],
      ['সুপার এক্সপ্রেস ডেলিভারি', '১২,০৭৫ টাকা'],
    ],
  },
  {
    title: '৬৪ পৃষ্ঠা, ১০ বছর মেয়াদি ই-পাসপোর্ট',
    rows: [
      ['নিয়মিত ডেলিভারি', '৮,০৫০ টাকা'],
      ['এক্সপ্রেস ডেলিভারি', '১০,৩৫০ টাকা'],
      ['সুপার এক্সপ্রেস ডেলিভারি', '১৩,৮০০ টাকা'],
    ],
  },
]

export const missionGeneralFees = [
  {
    title: '৪৮ পৃষ্ঠা, ৫ বছর মেয়াদি ই-পাসপোর্ট',
    rows: [
      ['নিয়মিত ডেলিভারি', '১০০ মার্কিন ডলার'],
      ['এক্সপ্রেস ডেলিভারি', '১৫০ মার্কিন ডলার'],
    ],
  },
  {
    title: '৪৮ পৃষ্ঠা, ১০ বছর মেয়াদি ই-পাসপোর্ট',
    rows: [
      ['নিয়মিত ডেলিভারি', '১২৫ মার্কিন ডলার'],
      ['এক্সপ্রেস ডেলিভারি', '১৭৫ মার্কিন ডলার'],
    ],
  },
  {
    title: '৬৪ পৃষ্ঠা, ৫ বছর মেয়াদি ই-পাসপোর্ট',
    rows: [
      ['নিয়মিত ডেলিভারি', '১৫০ মার্কিন ডলার'],
      ['এক্সপ্রেস ডেলিভারি', '২০০ মার্কিন ডলার'],
    ],
  },
  {
    title: '৬৪ পৃষ্ঠা, ১০ বছর মেয়াদি ই-পাসপোর্ট',
    rows: [
      ['নিয়মিত ডেলিভারি', '১৭৫ মার্কিন ডলার'],
      ['এক্সপ্রেস ডেলিভারি', '২২৫ মার্কিন ডলার'],
    ],
  },
]

export const missionLaborStudentFees = [
  {
    title: '৪৮ পৃষ্ঠা, ৫ বছর মেয়াদি ই-পাসপোর্ট',
    rows: [
      ['নিয়মিত ডেলিভারি', '৩০ মার্কিন ডলার'],
      ['এক্সপ্রেস ডেলিভারি', '৪৫ মার্কিন ডলার'],
    ],
  },
  {
    title: '৪৮ পৃষ্ঠা, ১০ বছর মেয়াদি ই-পাসপোর্ট',
    rows: [
      ['নিয়মিত ডেলিভারি', '৫০ মার্কিন ডলার'],
      ['এক্সপ্রেস ডেলিভারি', '৭৫ মার্কিন ডলার'],
    ],
  },
  {
    title: '৬৪ পৃষ্ঠা, ৫ বছর মেয়াদি ই-পাসপোর্ট',
    rows: [
      ['নিয়মিত ডেলিভারি', '১৫০ মার্কিন ডলার'],
      ['এক্সপ্রেস ডেলিভারি', '২০০ মার্কিন ডলার'],
    ],
  },
  {
    title: '৬৪ পৃষ্ঠা, ১০ বছর মেয়াদি ই-পাসপোর্ট',
    rows: [
      ['নিয়মিত ডেলিভারি', '১৭৫ মার্কিন ডলার'],
      ['এক্সপ্রেস ডেলিভারি', '২২৫ মার্কিন ডলার'],
    ],
  },
]
