export const STORAGE_KEY = 'epassport-accessibility-settings'

export const FONT_SIZE_STEPS = [
  { level: 1, scale: 1, label: '100%' },
  { level: 2, scale: 1.125, label: '112%' },
  { level: 3, scale: 1.25, label: '125%' },
  { level: 4, scale: 1.5, label: '150%' },
  { level: 5, scale: 1.75, label: '175%' },
]

export const WIDGET_POSITIONS = [
  { id: 'bottom-right', label: 'নিচে ডান', className: 'bottom-5 right-5' },
  { id: 'bottom-left', label: 'নিচে বাম', className: 'bottom-5 left-5' },
  { id: 'top-right', label: 'উপরে ডান', className: 'top-24 right-5' },
  { id: 'top-left', label: 'উপরে বাম', className: 'top-24 left-5' },
]

export const PROFILES = [
  {
    id: 'motor',
    label: 'মোটর প্রতিবন্ধী',
    description: 'বড় কার্সর, কীবোর্ড নেভিগেশন ও অ্যানিমেশন বন্ধ',
    patch: {
      largeCursor: true,
      keyboardNav: true,
      stopAnimations: true,
      fontSizeLevel: 3,
    },
  },
  {
    id: 'blind',
    label: 'দৃষ্টিহীন',
    description: 'উচ্চ কনট্রাস্ট ও বড় ফন্ট',
    patch: {
      contrast: true,
      highlightHeadings: true,
      highlightLinks: true,
      fontSizeLevel: 4,
      fontWeight: true,
    },
  },
  {
    id: 'colorblind',
    label: 'বর্ণান্ধ',
    description: 'মনোক্রোম ও স্পষ্ট কনট্রাস্ট',
    patch: {
      monochrome: true,
      contrast: true,
      highlightLinks: true,
    },
  },
  {
    id: 'dyslexia',
    label: 'ডিসলেক্সিয়া',
    description: 'ডিসলেক্সিয়া ফন্ট ও বাড়তি ব্যবধান',
    patch: {
      dyslexiaFont: true,
      letterSpacing: true,
      lineHeight: true,
      fontSizeLevel: 3,
    },
  },
  {
    id: 'lowVision',
    label: 'দৃষ্টি প্রতিবন্ধী',
    description: 'বড় ফন্ট, হাইলাইট ও কনট্রাস্ট',
    patch: {
      fontSizeLevel: 4,
      contrast: true,
      highlightHeadings: true,
      highlightLinks: true,
      largeCursor: true,
    },
  },
  {
    id: 'cognitive',
    label: 'জ্ঞানীয় ও শিক্ষণ',
    description: 'সরল লেআউট ও কম বিভ্রান্তি',
    patch: {
      textSimplifier: true,
      pageStructure: true,
      stopAnimations: true,
      letterSpacing: true,
      lineHeight: true,
      hideImages: true,
    },
  },
  {
    id: 'seizure',
    label: 'মৃগী ও অপস্মার',
    description: 'অ্যানিমেশন বন্ধ ও কম স্যাচুরেশন',
    patch: {
      stopAnimations: true,
      saturation: true,
      hideImages: false,
    },
  },
  {
    id: 'adhd',
    label: 'এডিএইচডি',
    description: 'পঠন গাইড ও ফোকাস সহায়তা',
    patch: {
      readingGuide: true,
      stopAnimations: true,
      highlightHeadings: true,
      hideImages: true,
    },
  },
]

export const DEFAULT_SETTINGS = {
  profile: null,
  language: 'bn',
  largeWidget: false,
  fontSizeLevel: 1,
  highlightHeadings: false,
  highlightLinks: false,
  dyslexiaFont: false,
  letterSpacing: false,
  lineHeight: false,
  fontWeight: false,
  contrast: false,
  saturation: false,
  monochrome: false,
  textColor: '',
  headingColor: '',
  backgroundColor: '',
  textSimplifier: false,
  pageStructure: false,
  keyboardNav: false,
  darkMode: false,
  hideImages: false,
  readingGuide: false,
  stopAnimations: false,
  largeCursor: false,
  widgetPosition: 'bottom-right',
}

export const CONTENT_TOGGLES = [
  { key: 'highlightHeadings', label: 'শিরোনাম হাইলাইট' },
  { key: 'highlightLinks', label: 'লিংক হাইলাইট' },
  { key: 'dyslexiaFont', label: 'ডিসলেক্সিয়া ফন্ট' },
  { key: 'letterSpacing', label: 'অক্ষর ব্যবধান' },
  { key: 'lineHeight', label: 'লাইন উচ্চতা' },
  { key: 'fontWeight', label: 'ফন্ট ওজন' },
]

export const COLOR_TOGGLES = [
  { key: 'contrast', label: 'কনট্রাস্ট' },
  { key: 'saturation', label: 'স্যাচুরেশন' },
  { key: 'monochrome', label: 'মনোক্রোম' },
]

export const COLOR_PICKERS = [
  { key: 'textColor', label: 'টেক্সট রং' },
  { key: 'headingColor', label: 'শিরোনাম রং' },
  { key: 'backgroundColor', label: 'ব্যাকগ্রাউন্ড রং' },
]

export const COLOR_SWATCHES = [
  '#ffffff',
  '#000000',
  '#ff7f27',
  '#3f84ed',
  '#ed4c5c',
  '#8ed124',
]

export const TOOL_TOGGLES = [
  { key: 'textSimplifier', label: 'লেখা সরলকারী' },
  { key: 'pageStructure', label: 'পৃষ্ঠার কাঠামো' },
  { key: 'keyboardNav', label: 'কীবোর্ড নেভিগেশন' },
  { key: 'darkMode', label: 'ডার্ক মোড' },
  { key: 'hideImages', label: 'ছবি' },
  { key: 'readingGuide', label: 'পঠন গাইড' },
  { key: 'stopAnimations', label: 'অ্যানিমেশন বন্ধ করুন' },
  { key: 'largeCursor', label: 'বড় কার্সর' },
]
