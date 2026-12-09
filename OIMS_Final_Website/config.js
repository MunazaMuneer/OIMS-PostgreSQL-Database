(function () {
  // Optional: If deploying OIMS_Backend as a separate Vercel project,
  // set DEPLOYED_BACKEND_URL to its HTTPS URL (no trailing slash).
  // Leave empty ('') for single-project Vercel deployment (uses '/api').
  const DEPLOYED_BACKEND_URL = '';

  const host = window.location.hostname;
  const isLocalDev =
    (host === '127.0.0.1' || host === 'localhost' || window.location.protocol === 'file:') &&
    window.location.port !== '3000';

  if (DEPLOYED_BACKEND_URL) {
    window.OIMS_API_BASE = DEPLOYED_BACKEND_URL.replace(/\/$/, '');
  } else if (isLocalDev) {
    window.OIMS_API_BASE = 'http://127.0.0.1:8000';
  } else {
    window.OIMS_API_BASE = '/api';
  }
})();
