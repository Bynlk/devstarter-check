export type CheckStatus = 'pass' | 'warn' | 'error' | 'info';
export interface Check {
  id: string;
  status: CheckStatus;
  message: string;
  suggestion?: string;
}
export interface Report {
  formatVersion: 1;
  directory: string;
  checks: Check[];
  summary: Record<CheckStatus, number>;
}
export function inspectProject(directory?: string): Promise<Report>;
export function hasFailures(report: Report, options?: { strict?: boolean }): boolean;
export function formatReport(report: Report): string;
export function formatMarkdown(report: Report): string;
