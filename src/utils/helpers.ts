export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function isAuthenticated(): boolean {
  return !!localStorage.getItem('authToken');
}

// Additional helper functions can be added here
