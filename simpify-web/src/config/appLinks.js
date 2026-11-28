const rawAppUrl = import.meta.env.VITE_APP_URL || 'https://app.simpify.cr';

export const APP_BASE_URL = rawAppUrl.replace(/\/+$/, '');
export const APP_REGISTER_URL = `${APP_BASE_URL}/registro`;
export const APP_LOGIN_URL = `${APP_BASE_URL}/login`;
