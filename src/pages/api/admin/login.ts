import type { APIRoute } from 'astro';
import { supabase } from '../../../lib/supabase';

export const POST: APIRoute = async ({ request, cookies }) => {
                try {
                                const formData = await request.formData();
                                const username = formData.get('username')?.toString();
                                const password = formData.get('password')?.toString();

                                if (!username || !password) {
                                                return new Response(null, {
                                                                status: 302,
                                                                headers: {
                                                                                Location: '/admin/login?error=invalid',
                                                                },
                                                });
                                }

                                // Query barber by username
                                const { data: barber, error } = await supabase
                                                .from('barbers')
                                                .select('id, name, password_hash, tenant_id')
                                                .eq('username', username.toLowerCase())
                                                .single();

                                // Validate credentials
                                // NOTE: In production, use proper password hashing (bcrypt, argon2)
                                // For MVP, we're using simple string comparison
                                if (error || !barber || barber.password_hash !== password) {
                                                return new Response(null, {
                                                                status: 302,
                                                                headers: {
                                                                                Location: '/admin/login?error=invalid',
                                                                },
                                                });
                                }

                                // Set session cookie (simple implementation for MVP)
                                cookies.set('barber_id', barber.id, {
                                                path: '/',
                                                httpOnly: true,
                                                secure: false, // Set to true in production with HTTPS
                                                maxAge: 60 * 60 * 24 * 7, // 7 days
                                });

                                // Redirect to dashboard
                                return new Response(null, {
                                                status: 302,
                                                headers: {
                                                                Location: `/admin/dashboard`,
                                                },
                                });
                } catch (error) {
                                console.error('Login error:', error);
                                return new Response(null, {
                                                status: 302,
                                                headers: {
                                                                Location: '/admin/login?error=invalid',
                                                },
                                });
                }
};
