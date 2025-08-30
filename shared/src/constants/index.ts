// System constants
export const MAX_MONTHLY_HOURS = 67;
export const DEFAULT_ADVANCE_PERCENTAGE = 50;
export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
export const ALLOWED_FILE_TYPES = [
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/gif',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
];

// Date formats
export const DATE_FORMAT = 'dd/MM/yyyy';
export const DATETIME_FORMAT = 'dd/MM/yyyy HH:mm';
export const TIME_FORMAT = 'HH:mm';
export const MONTH_YEAR_FORMAT = 'MM/yyyy';

// Academic year patterns
export const ACADEMIC_YEAR_REGEX = /^\d{4}-\d{4}$/;
export const MONTH_YEAR_REGEX = /^\d{4}-\d{2}$/;

// Contract settings
export const CONTRACT_NUMBER_PREFIX = 'CTR';
export const AMENDMENT_NUMBER_PREFIX = 'AMD';
export const BATCH_NUMBER_PREFIX = 'BATCH';

// Payment settings
export const PAYMENT_CYCLES = ['MONTHLY', 'QUARTERLY'] as const;
export const EXPORT_FORMATS = ['CSV', 'XML', 'JSON', 'SEPA'] as const;

// Validation rules
export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 128;
export const NAME_MAX_LENGTH = 100;
export const DESCRIPTION_MAX_LENGTH = 500;
export const NOTES_MAX_LENGTH = 1000;

// API settings
export const API_VERSION = 'v1';
export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;

// JWT settings
export const ACCESS_TOKEN_EXPIRY = '15m';
export const REFRESH_TOKEN_EXPIRY = '7d';
export const PASSWORD_RESET_TOKEN_EXPIRY = '1h';

// Rate limiting
export const RATE_LIMIT_WINDOW = 15 * 60 * 1000; // 15 minutes
export const RATE_LIMIT_MAX_REQUESTS = 100;

// File upload
export const UPLOAD_DESTINATIONS = {
  DOCUMENTS: 'documents',
  AVATARS: 'avatars',
  EXPORTS: 'exports'
} as const;

// Notification types
export const NOTIFICATION_TYPES = {
  CONTRACT_CREATED: 'contract_created',
  CONTRACT_APPROVED: 'contract_approved',
  CONTRACT_REJECTED: 'contract_rejected',
  HOURS_SUBMITTED: 'hours_submitted',
  HOURS_VALIDATED: 'hours_validated',
  HOURS_CERTIFIED: 'hours_certified',
  PAYMENT_PROCESSED: 'payment_processed',
  DOCUMENT_VALIDATED: 'document_validated',
  BUDGET_THRESHOLD: 'budget_threshold'
} as const;