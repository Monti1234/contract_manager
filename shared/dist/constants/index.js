"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NOTIFICATION_TYPES = exports.UPLOAD_DESTINATIONS = exports.RATE_LIMIT_MAX_REQUESTS = exports.RATE_LIMIT_WINDOW = exports.PASSWORD_RESET_TOKEN_EXPIRY = exports.REFRESH_TOKEN_EXPIRY = exports.ACCESS_TOKEN_EXPIRY = exports.MAX_PAGE_SIZE = exports.DEFAULT_PAGE_SIZE = exports.API_VERSION = exports.NOTES_MAX_LENGTH = exports.DESCRIPTION_MAX_LENGTH = exports.NAME_MAX_LENGTH = exports.PASSWORD_MAX_LENGTH = exports.PASSWORD_MIN_LENGTH = exports.EXPORT_FORMATS = exports.PAYMENT_CYCLES = exports.BATCH_NUMBER_PREFIX = exports.AMENDMENT_NUMBER_PREFIX = exports.CONTRACT_NUMBER_PREFIX = exports.MONTH_YEAR_REGEX = exports.ACADEMIC_YEAR_REGEX = exports.MONTH_YEAR_FORMAT = exports.TIME_FORMAT = exports.DATETIME_FORMAT = exports.DATE_FORMAT = exports.ALLOWED_FILE_TYPES = exports.MAX_FILE_SIZE = exports.DEFAULT_ADVANCE_PERCENTAGE = exports.MAX_MONTHLY_HOURS = void 0;
// System constants
exports.MAX_MONTHLY_HOURS = 67;
exports.DEFAULT_ADVANCE_PERCENTAGE = 50;
exports.MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
exports.ALLOWED_FILE_TYPES = [
    'application/pdf',
    'image/jpeg',
    'image/png',
    'image/gif',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
];
// Date formats
exports.DATE_FORMAT = 'dd/MM/yyyy';
exports.DATETIME_FORMAT = 'dd/MM/yyyy HH:mm';
exports.TIME_FORMAT = 'HH:mm';
exports.MONTH_YEAR_FORMAT = 'MM/yyyy';
// Academic year patterns
exports.ACADEMIC_YEAR_REGEX = /^\d{4}-\d{4}$/;
exports.MONTH_YEAR_REGEX = /^\d{4}-\d{2}$/;
// Contract settings
exports.CONTRACT_NUMBER_PREFIX = 'CTR';
exports.AMENDMENT_NUMBER_PREFIX = 'AMD';
exports.BATCH_NUMBER_PREFIX = 'BATCH';
// Payment settings
exports.PAYMENT_CYCLES = ['MONTHLY', 'QUARTERLY'];
exports.EXPORT_FORMATS = ['CSV', 'XML', 'JSON', 'SEPA'];
// Validation rules
exports.PASSWORD_MIN_LENGTH = 8;
exports.PASSWORD_MAX_LENGTH = 128;
exports.NAME_MAX_LENGTH = 100;
exports.DESCRIPTION_MAX_LENGTH = 500;
exports.NOTES_MAX_LENGTH = 1000;
// API settings
exports.API_VERSION = 'v1';
exports.DEFAULT_PAGE_SIZE = 20;
exports.MAX_PAGE_SIZE = 100;
// JWT settings
exports.ACCESS_TOKEN_EXPIRY = '15m';
exports.REFRESH_TOKEN_EXPIRY = '7d';
exports.PASSWORD_RESET_TOKEN_EXPIRY = '1h';
// Rate limiting
exports.RATE_LIMIT_WINDOW = 15 * 60 * 1000; // 15 minutes
exports.RATE_LIMIT_MAX_REQUESTS = 100;
// File upload
exports.UPLOAD_DESTINATIONS = {
    DOCUMENTS: 'documents',
    AVATARS: 'avatars',
    EXPORTS: 'exports'
};
// Notification types
exports.NOTIFICATION_TYPES = {
    CONTRACT_CREATED: 'contract_created',
    CONTRACT_APPROVED: 'contract_approved',
    CONTRACT_REJECTED: 'contract_rejected',
    HOURS_SUBMITTED: 'hours_submitted',
    HOURS_VALIDATED: 'hours_validated',
    HOURS_CERTIFIED: 'hours_certified',
    PAYMENT_PROCESSED: 'payment_processed',
    DOCUMENT_VALIDATED: 'document_validated',
    BUDGET_THRESHOLD: 'budget_threshold'
};
//# sourceMappingURL=index.js.map