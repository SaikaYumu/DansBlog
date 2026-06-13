export const API_BASE = import.meta.env.DEV ? 'http://localhost:8787' : (import.meta.env.PUBLIC_API_BASE ?? '');
export const HAS_API = API_BASE.length > 0;
export const TOKEN_KEY = 'blog_token';
