export const CATEGORIES = [
  { value: 'Gaming', label: 'Gaming', icon: '🎮' },
  { value: 'Tech', label: 'Tech', icon: '💻' },
  { value: 'B2B Services', label: 'B2B Services', icon: '💼' },
  { value: 'SaaS', label: 'SaaS', icon: '☁️' },
  { value: 'Consumer Services', label: 'Consumer Services', icon: '👤' },
  { value: 'E-commerce', label: 'E-commerce', icon: '🛒' },
  { value: 'HealthTech', label: 'HealthTech', icon: '🏥' },
  { value: 'EdTech', label: 'EdTech', icon: '📚' },
  { value: 'FinTech', label: 'FinTech', icon: '💰' },
  { value: 'Food & Beverage', label: 'Food & Beverage', icon: '🍔' },
  { value: 'Home Services', label: 'Home Services', icon: '🏠' },
  { value: 'Logistics', label: 'Logistics', icon: '📦' },
  { value: 'Payment Issues', label: 'Payment Issues', icon: '💳' },
  { value: 'Real Estate', label: 'Real Estate', icon: '🏢' },
  { value: 'Transportation', label: 'Transportation', icon: '🚗' },
  { value: 'Travel', label: 'Travel', icon: '✈️' },
  { value: 'Beauty & Personal Care', label: 'Beauty & Personal Care', icon: '💅' },
  { value: 'Other', label: 'Other', icon: '📦' },

  
] as const;

export const CATEGORY_VALUES = CATEGORIES.map(c => c.value) as string[];

export const STATUS_CONFIG = {
  active: { label: 'Open', color: '#B3201C', bg: '#FDE7E6', border: '#F3B4B2' },
  building: { label: 'Being built', color: '#6B5200', bg: '#FFF3C2', border: '#F0D369' },
  solved: { label: 'Solved', color: '#0F6B3A', bg: '#DDF3E6', border: '#9FD8B7' },
  closed: { label: 'Closed', color: '#58638C', bg: '#E8EBF4', border: '#C3C8D9' },
} as const;

export const RATE_LIMITS = {
  submitProblem: { maxRequests: 3, windowMs: 3600000 },
  addComment: { maxRequests: 5, windowMs: 3600000 },
  vote: { maxRequests: 50, windowMs: 3600000 },
};

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'votes', label: 'Most me-toos' },
  { value: 'comments', label: 'Most discussed' },
];
