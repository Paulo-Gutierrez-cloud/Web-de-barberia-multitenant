import { defineMiddleware } from 'astro:middleware';
import { supabase } from './lib/supabase';

export const onRequest = defineMiddleware(async (context, next) => {
                const hostname = context.url.hostname;

                // Skip middleware for API routes (they handle tenant resolution themselves)
                if (context.url.pathname.startsWith('/api/')) {
                                return next();
                }

                let tenant = null;
                let query = supabase
                                .from('tenants')
                                .select('*')
                                .eq('status', 'active');

                // Build query based on hostname
                if (hostname.endsWith('.vercel.app')) {
                                const subdomain = hostname.split('.')[0];
                                query = query.eq('subdomain', subdomain);
                } else if (hostname === 'localhost' || hostname.startsWith('127.0.0.1')) {
                                const tenantSlug = context.url.searchParams.get('tenant') || 'demo';
                                query = query.eq('slug', tenantSlug);
                } else {
                                query = query.eq('custom_domain', hostname);
                }

                const { data } = await query.single();
                tenant = data;

                if (!tenant) {
                                return new Response('Barbershop not found', { status: 404 });
                }

                // Attach tenant to context
                context.locals.tenant = tenant;

                return next();
});
