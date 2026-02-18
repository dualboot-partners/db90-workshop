export interface FormatDateOptions {
  dateStyle?: "long" | "medium" | "short";
  timeStyle?: "short" | "medium" | "long";
}

const DEFAULT_OPTIONS: Intl.DateTimeFormatOptions = {
  dateStyle: "long",
  timeStyle: "short"
};

/**
 * Formats a date using Intl.DateTimeFormat.
 * @param date - The date to format (Date instance or ISO string)
 * @param options - Optional dateStyle and timeStyle (default: long date, short time)
 * @returns Formatted date string
 */
export function formatDate(
  date: Date | string,
  options?: FormatDateOptions
): string {
  const resolved = typeof date === "string" ? new Date(date) : date;
  const formatOptions: Intl.DateTimeFormatOptions = options
    ? {
        dateStyle: options.dateStyle ?? DEFAULT_OPTIONS.dateStyle,
        timeStyle: options.timeStyle ?? DEFAULT_OPTIONS.timeStyle
      }
    : DEFAULT_OPTIONS;
  return new Intl.DateTimeFormat(undefined, formatOptions).format(resolved);
}
