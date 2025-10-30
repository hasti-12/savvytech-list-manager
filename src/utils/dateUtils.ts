/**
 * Formats a date to a readable string format
 * @param input - The date to format (Date | string | number | undefined)
 * @returns Formatted date string
 */
export const formatDate = (input: Date | string | number | undefined): string => {
  const date = input instanceof Date ? input : input ? new Date(input) : undefined;
  if (!date || isNaN(date.getTime())) {
    return '-';
  }
  try {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  } catch (error) {
    console.error('Error formatting date:', error);
    return '-';
  }
};

/**
 * Formats a date to relative time (e.g., "2 hours ago")
 * @param input - The date to format (Date | string | number | undefined)
 * @returns Relative time string
 */
export const formatRelativeTime = (input: Date | string | number | undefined): string => {
  const date = input instanceof Date ? input : input ? new Date(input) : undefined;
  if (!date || isNaN(date.getTime())) {
    return '-';
  }
  try {
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 0) {
      return 'In the future';
    }

    if (diffInSeconds < 60) {
      return 'Just now';
    }

    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) {
      return `${diffInMinutes} minute${diffInMinutes > 1 ? 's' : ''} ago`;
    }

    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) {
      return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
    }

    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) {
      return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
    }

    const diffInWeeks = Math.floor(diffInDays / 7);
    if (diffInWeeks < 4) {
      return `${diffInWeeks} week${diffInWeeks > 1 ? 's' : ''} ago`;
    }

    const diffInMonths = Math.floor(diffInDays / 30);
    if (diffInMonths < 12) {
      return `${diffInMonths} month${diffInMonths > 1 ? 's' : ''} ago`;
    }

    const diffInYears = Math.floor(diffInDays / 365);
    return `${diffInYears} year${diffInYears > 1 ? 's' : ''} ago`;
  } catch (error) {
    console.error('Error formatting relative time:', error);
    return '-';
  }
};

/**
 * Generates a unique ID using timestamp and random string
 * @returns Unique ID string
 */
export const generateId = (): string => {
  try {
    const timestamp = Date.now().toString(36);
    const randomString = Math.random().toString(36).substring(2, 11);
    return `${timestamp}-${randomString}`;
  } catch (error) {
    console.error('Error generating ID:', error);
    return `id-${Math.random().toString(36).substring(2, 15)}`;
  }
};
