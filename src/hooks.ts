import type { Reroute } from '@sveltejs/kit/hooks';

// "/" disajikan oleh routes/home (alamat di browser tetap "/")
export const reroute: Reroute = ({ url }) => (url.pathname === '/' ? '/home' : undefined);
