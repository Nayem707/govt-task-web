/**
 * Demo/UI-only data for the user portal.
 * Not real government records — replace with API data later.
 */

export const DEMO_NOTICE =
  'এটি ডেমো তথ্য। কোনো সরকারি আবেদন এখান থেকে জমা হয় না — আসল আবেদন epassport.gov.bd-এ করুন।'

export const DEMO_APPLICATIONS = [
  {
    id: 'EP-2026-100421',
    type: 'নতুন ই-পাসপোর্ট',
    typeKey: 'new',
    status: 'biometric',
    submittedAt: '2026-11-12',
    updatedAt: '2026-12-02',
    office: 'ঢাকা পাসপোর্ট অফিস',
    applicantName: 'Demo User',
    nidHint: '••••-••••-1234',
    timeline: [
      { id: 't1', label: 'আবেদন তৈরি', at: '2026-11-12', done: true },
      { id: 't2', label: 'ফি পরিশোধ', at: '2026-11-13', done: true },
      { id: 't3', label: 'বায়োমেট্রিক অপেক্ষমাণ', at: '2026-12-02', done: false },
      { id: 't4', label: 'প্রক্রিয়াকরণ', at: null, done: false },
      { id: 't5', label: 'ডেলিভারি', at: null, done: false },
    ],
  },
  {
    id: 'EP-2025-088912',
    type: 'নবায়ন',
    typeKey: 'renewal',
    status: 'ready',
    submittedAt: '2025-08-04',
    updatedAt: '2025-09-20',
    office: 'চট্টগ্রাম পাসপোর্ট অফিস',
    applicantName: 'Demo User',
    nidHint: '••••-••••-1234',
    timeline: [
      { id: 't1', label: 'আবেদন তৈরি', at: '2025-08-04', done: true },
      { id: 't2', label: 'ফি পরিশোধ', at: '2025-08-05', done: true },
      { id: 't3', label: 'বায়োমেট্রিক সম্পন্ন', at: '2025-08-18', done: true },
      { id: 't4', label: 'প্রক্রিয়াকরণ', at: '2025-09-01', done: true },
      { id: 't5', label: 'সংগ্রহের জন্য প্রস্তুত', at: '2025-09-20', done: true },
    ],
  },
  {
    id: 'EP-2024-055301',
    type: 'পুনঃইস্যু',
    typeKey: 'reissue',
    status: 'rejected',
    submittedAt: '2024-03-21',
    updatedAt: '2024-04-10',
    office: 'সিলেট পাসপোর্ট অফিস',
    applicantName: 'Demo User',
    nidHint: '••••-••••-1234',
    timeline: [
      { id: 't1', label: 'আবেদন তৈরি', at: '2024-03-21', done: true },
      { id: 't2', label: 'নথি যাচাই', at: '2024-03-28', done: true },
      { id: 't3', label: 'আবেদন প্রত্যাখ্যাত', at: '2024-04-10', done: true },
    ],
  },
]

export const STATUS_META = {
  draft: { label: 'খসড়া', tone: 'slate' },
  pending: { label: 'অপেক্ষমাণ', tone: 'amber' },
  biometric: { label: 'বায়োমেট্রিক', tone: 'sky' },
  processing: { label: 'প্রক্রিয়াধীন', tone: 'brand' },
  ready: { label: 'প্রস্তুত', tone: 'emerald' },
  rejected: { label: 'প্রত্যাখ্যাত', tone: 'red' },
}

export const DEMO_NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'বায়োমেট্রিক অ্যাপয়েন্টমেন্ট মনে করিয়ে দেওয়া',
    body: 'EP-2026-100421 — অফিসে প্রয়োজনীয় কাগজপত্র নিয়ে উপস্থিত হোন।',
    category: 'application',
    createdAt: '2026-12-15T09:30:00+06:00',
    read: false,
  },
  {
    id: 'n2',
    title: 'পাসপোর্ট সংগ্রহের জন্য প্রস্তুত',
    body: 'EP-2025-088912 সংগ্রহের জন্য প্রস্তুত। ডেলিভারি স্লিপ সাথে রাখুন।',
    category: 'delivery',
    createdAt: '2026-12-10T14:05:00+06:00',
    read: false,
  },
  {
    id: 'n3',
    title: 'ডেমো পোর্টাল নোটিশ',
    body: 'এই পোর্টালটি নকশা নমুনা। আসল সেবা শুধু সরকারি ওয়েবসাইটে।',
    category: 'system',
    createdAt: '2026-12-01T11:00:00+06:00',
    read: true,
  },
]

export const DEMO_PROFILE = {
  fullName: 'Demo User',
  email: 'citizen@example.com',
  phone: '+880 17XX-XXXXXX',
  nidHint: '••••-••••-1234',
  address: 'ডেমো ঠিকানা, ঢাকা',
  preferredLanguage: 'bn',
}

export const DEMO_ACTIVITY = [
  {
    id: 'a1',
    text: 'EP-2026-100421 স্ট্যাটাস আপডেট — বায়োমেট্রিক অপেক্ষমাণ',
    at: '2026-12-02',
  },
  {
    id: 'a2',
    text: 'EP-2025-088912 সংগ্রহের জন্য প্রস্তুত',
    at: '2025-09-20',
  },
  {
    id: 'a3',
    text: 'ডেমো সেশনে লগ ইন',
    at: '2026-12-18',
  },
]

export function getDemoApplication(id) {
  if (!id) return null
  return DEMO_APPLICATIONS.find((item) => item.id === id) ?? null
}

export function filterDemoApplications({ status = 'all', search = '' } = {}) {
  const q = search.trim().toLowerCase()
  return DEMO_APPLICATIONS.filter((item) => {
    if (status !== 'all' && item.status !== status) return false
    if (!q) return true
    return (
      item.id.toLowerCase().includes(q) ||
      item.type.toLowerCase().includes(q) ||
      item.office.toLowerCase().includes(q)
    )
  })
}
