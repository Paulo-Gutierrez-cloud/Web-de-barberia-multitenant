import type { APIRoute } from 'astro';

export const GET: APIRoute = async ({ cookies }) => {
                // Clear session cookie
                cookies.delete('barber_id', {
                                path: '/',
                });

                // Redirect to login
                return new Response(null, {
                                status: 302,
                                headers: {
                                                Location: '/admin/login',
                                },
                });
};
