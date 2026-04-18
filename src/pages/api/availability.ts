import type { APIRoute } from 'astro';
import { supabase } from '../../lib/supabase';
import { generateTimeSlots } from '../../lib/utils';

export const GET: APIRoute = async ({ request, url }) => {
                const serviceId = url.searchParams.get('serviceId');
                const barberId = url.searchParams.get('barberId');
                const date = url.searchParams.get('date');

                if (!serviceId || !barberId || !date) {
                                return new Response(
                                                JSON.stringify({ error: 'Missing required parameters' }),
                                                {
                                                                status: 400,
                                                                headers: { 'Content-Type': 'application/json' },
                                                }
                                );
                }

                try {
                                // Parallel queries for better performance
                                const [serviceResult, settingsResult, bookingsResult] = await Promise.all([
                                                // Get service duration
                                                supabase
                                                                .from('services')
                                                                .select('duration_minutes, tenant_id')
                                                                .eq('id', serviceId)
                                                                .single(),
                                                // Get business hours - we'll filter by tenant after getting service
                                                supabase
                                                                .from('barbershop_settings')
                                                                .select('business_hours, tenant_id'), // Select tenant_id to filter later
                                                // Get existing bookings - we'll filter by tenant after getting service
                                                supabase
                                                                .from('bookings')
                                                                .select('start_time, end_time, tenant_id') // Select tenant_id to filter later
                                                                .eq('barber_id', barberId)
                                                                .eq('booking_date', date)
                                                                .neq('status', 'cancelled')
                                ]);

                                const { data: service, error: serviceError } = serviceResult;
                                if (serviceError || !service) {
                                                return new Response(
                                                                JSON.stringify({ error: 'Service not found' }),
                                                                { status: 404, headers: { 'Content-Type': 'application/json' } }
                                                );
                                }

                                // Filter settings and bookings by tenant_id
                                const settings = settingsResult.data?.find(s => s.tenant_id === service.tenant_id);
                                const bookings = (bookingsResult.data || []).filter(
                                                (b: any) => b.tenant_id === service.tenant_id
                                );

                                const dayOfWeek = new Date(date).toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
                                const hours = settings?.business_hours?.[dayOfWeek];

                                if (!hours || hours.closed) {
                                                return new Response(
                                                                JSON.stringify({ slots: [] }),
                                                                { headers: { 'Content-Type': 'application/json' } }
                                                );
                                }

                                // Generate available slots
                                const slots = generateTimeSlots(
                                                hours.open,
                                                hours.close,
                                                service.duration_minutes,
                                                bookings || []
                                );

                                return new Response(
                                                JSON.stringify({ slots }),
                                                { headers: { 'Content-Type': 'application/json' } }
                                );
                } catch (error) {
                                console.error('Error fetching availability:', error);
                                return new Response(
                                                JSON.stringify({ error: 'Internal server error' }),
                                                { status: 500, headers: { 'Content-Type': 'application/json' } }
                                );
                }
};
