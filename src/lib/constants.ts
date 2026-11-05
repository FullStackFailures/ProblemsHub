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
  active: {
    label: 'ACTIVE',
    color: '#EF4444',
    bg: 'rgba(239, 68, 68, 0.1)',
    border: 'rgba(239, 68, 68, 0.3)',
    dot: '🔴',
  },
  building: {
    label: 'BEING BUILT',
    color: '#F59E0B',
    bg: 'rgba(245, 158, 11, 0.1)',
    border: 'rgba(245, 158, 11, 0.3)',
    dot: '🟡',
  },
  solved: {
    label: 'SOLVED',
    color: '#10B981',
    bg: 'rgba(16, 185, 129, 0.1)',
    border: 'rgba(16, 185, 129, 0.3)',
    dot: '🟢',
  },
  closed: {
    label: 'CLOSED',
    color: '#6B7280',
    bg: 'rgba(107, 114, 128, 0.1)',
    border: 'rgba(107, 114, 128, 0.3)',
    dot: '⚫',
  },
} as const;

export const RATE_LIMITS = {
  submitProblem: { maxRequests: 3, windowMs: 3600000 },
  addComment: { maxRequests: 5, windowMs: 3600000 },
  vote: { maxRequests: 50, windowMs: 3600000 },
};

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Most Recent' },
  { value: 'votes', label: 'Most Voted' },
  { value: 'comments', label: 'Most Discussed' },
];
