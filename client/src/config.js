export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
export const DASHBOARD_API_URL = (import.meta.env.VITE_DASHBOARD_API_URL || 'http://localhost:5001/api/public').replace(/\/+$/, '');
export const DASHBOARD_ASSET_URL = (import.meta.env.VITE_DASHBOARD_ASSET_URL || DASHBOARD_API_URL.replace(/\/api\/public$/, '')).replace(
  /\/+$/,
  ''
);
export const PRODUCT_PLACEHOLDER_IMAGE =
  'https://images.pexels.com/photos/7937304/pexels-photo-7937304.jpeg?auto=compress&cs=tinysrgb&w=1200';
