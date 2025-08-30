export declare function formatCurrency(amount: number, currency?: string): string;
export declare function formatDate(date: Date | string, formatString?: string): string;
export declare function formatDateTime(date: Date | string): string;
export declare function formatHours(hours: number): string;
export declare function formatPercentage(value: number, total: number): string;
export declare function formatFullName(firstName: string, lastName: string): string;
export declare function formatContractNumber(id: string, year: string): string;
export declare function formatStudentDisplay(student: {
    firstName: string;
    lastName: string;
    studentId: string;
}): string;
export declare function generateBatchNumber(monthYear: string, sequence: number): string;
export declare function parseMonthYear(monthYear: string): {
    year: number;
    month: number;
};
export declare function getCurrentMonthYear(): string;
export declare function getNextMonthYear(monthYear: string): string;
export declare function getPreviousMonthYear(monthYear: string): string;
//# sourceMappingURL=formatting.d.ts.map