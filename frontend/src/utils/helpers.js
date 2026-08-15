const API_BASE = import.meta.env.VITE_API_URL || '';

export const getApiErrorMessage = (error, fallback = 'Something went wrong. Please try again.') => {
  // Axios HTTP error with response
  const resp = error?.response;
  if (resp) {
    const data = resp.data || {};
    // Prefer explicit message
    if (data.message) return data.message;
    // Some APIs return an `error` field
    if (data.error) return data.error;
    // Validation errors array
    if (Array.isArray(data.errors) && data.errors.length > 0) {
      return data.errors.map((e) => e.msg || e.message || String(e)).join('; ');
    }
    // Status-specific fallbacks
    if (resp.status === 401) return 'Invalid email or password.';
    if (resp.status === 400) return data || 'Invalid request.';
    return fallback;
  }

  // Non-Axios error (thrown Error)
  if (error?.message) return error.message;

  return fallback;
};

export default API_BASE;
