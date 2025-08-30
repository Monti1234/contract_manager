"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatCurrency = formatCurrency;
exports.formatDate = formatDate;
exports.formatDateTime = formatDateTime;
exports.formatHours = formatHours;
exports.formatPercentage = formatPercentage;
exports.formatFullName = formatFullName;
exports.formatContractNumber = formatContractNumber;
exports.formatStudentDisplay = formatStudentDisplay;
exports.generateBatchNumber = generateBatchNumber;
exports.parseMonthYear = parseMonthYear;
exports.getCurrentMonthYear = getCurrentMonthYear;
exports.getNextMonthYear = getNextMonthYear;
exports.getPreviousMonthYear = getPreviousMonthYear;
const date_fns_1 = require("date-fns");
function formatCurrency(amount, currency = 'EUR') {
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: currency,
        minimumFractionDigits: 2
    }).format(amount);
}
function formatDate(date, formatString = 'dd/MM/yyyy') {
    const dateObj = typeof date === 'string' ? (0, date_fns_1.parseISO)(date) : date;
    return (0, date_fns_1.format)(dateObj, formatString);
}
function formatDateTime(date) {
    return formatDate(date, 'dd/MM/yyyy HH:mm');
}
function formatHours(hours) {
    const h = Math.floor(hours);
    const m = Math.round((hours - h) * 60);
    return `${h}h${m > 0 ? ` ${m}min` : ''}`;
}
function formatPercentage(value, total) {
    if (total === 0)
        return '0%';
    const percentage = (value / total) * 100;
    return `${percentage.toFixed(1)}%`;
}
function formatFullName(firstName, lastName) {
    return `${firstName} ${lastName}`;
}
function formatContractNumber(id, year) {
    const shortId = id.slice(-6).toUpperCase();
    return `CTR-${year}-${shortId}`;
}
function formatStudentDisplay(student) {
    return `${formatFullName(student.firstName, student.lastName)} (${student.studentId})`;
}
function generateBatchNumber(monthYear, sequence) {
    return `BATCH-${monthYear}-${sequence.toString().padStart(3, '0')}`;
}
function parseMonthYear(monthYear) {
    const [year, month] = monthYear.split('-').map(Number);
    return { year, month };
}
function getCurrentMonthYear() {
    const now = new Date();
    const year = now.getFullYear();
    const month = (now.getMonth() + 1).toString().padStart(2, '0');
    return `${year}-${month}`;
}
function getNextMonthYear(monthYear) {
    const { year, month } = parseMonthYear(monthYear);
    if (month === 12) {
        return `${year + 1}-01`;
    }
    return `${year}-${(month + 1).toString().padStart(2, '0')}`;
}
function getPreviousMonthYear(monthYear) {
    const { year, month } = parseMonthYear(monthYear);
    if (month === 1) {
        return `${year - 1}-12`;
    }
    return `${year}-${(month - 1).toString().padStart(2, '0')}`;
}
//# sourceMappingURL=formatting.js.map