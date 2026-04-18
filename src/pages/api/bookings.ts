import type { APIRoute } from 'astro';
import { supabase } from '../../lib/supabase';
import { sendBookingConfirmation } from '../../lib/email';
import { timeToMinutes, minutesToTime } from '../../lib/utils';

export const POST: APIRoute = async ({ request }) => {
                try {
                                const body = await request.json();
                                const { serviceId, barberId, date, time, customerName, customerPhone, customerEmail, notes } = body;

                                // Validate required fields
                                if (!serviceId || !barberId || !date || !time || !customerName || !customerPhone) {
                                                return new Response(
                                                                JSON.stringify({ error: 'Missing required fields' }),
                                                                { status: 400, headers: { 'Content-Type': 'application/json' } }
                                                );
                                }

                                // Get service details
                                const { data: service, error: serviceError } = await supabase
                                                .from('services')
                                                .select('name, duration_minutes, tenant_id')
                                                .eq('id', serviceId)
                                                .single();

                                if (serviceError || !service) {
                                                return new Response(
                                                                JSON.stringify({ error: 'Service not found' }),
                                                                { status: 404, headers: { 'Content-Type': 'application/json' } }
                                                );
                                }

                                // Calculate end time
                                const startMinutes = timeToMinutes(time);
                                const endMinutes = startMinutes + service.duration_minutes;
                                const endTime = minutesToTime(endMinutes);

                                // Create booking (database will prevent conflicts via EXCLUDE constraint)
                                const { data: booking, error: bookingError } = await supabase
                                                .from('bookings')
                                                .insert({
                                                                tenant_id: service.tenant_id,
                                                                service_id: serviceId,
                                                                barber_id: barberId,
                                                                booking_date: date,
                                                                start_time: time,
                                                                end_time: endTime,
                                                                customer_name: customerName,
                                                                customer_phone: customerPhone,
                                                                customer_email: customerEmail || null,
                                                                notes: notes || null,
                                                                status: 'confirmed',
                                                })
                                                .select()
                                                .single();

                                if (bookingError) {
                                                console.error('Booking error:', bookingError);

                                                // Check if it's a conflict error
                                                if (bookingError.code === '23P01' || bookingError.message.includes('no_overlap')) {
                                                                return new Response(
                                                                                JSON.stringify({ error: 'Este horario ya no está disponible. Por favor selecciona otro.' }),
                                                                                { status: 409, headers: { 'Content-Type': 'application/json' } }
                                                                );
                                                }

                                                return new Response(
                                                                JSON.stringify({ error: 'Error al crear la reserva' }),
                                                                { status: 500, headers: { 'Content-Type': 'application/json' } }
                                                );
                                }

                                // Get tenant info for email
                                const { data: tenant } = await supabase
                                                .from('tenants')
                                                .select('business_name')
                                                .eq('id', service.tenant_id)
                                                .single();

                                // Get barbershop email
                                const { data: settings } = await supabase
                                                .from('barbershop_settings')
                                                .select('email')
                                                .eq('tenant_id', service.tenant_id)
                                                .single();

                                // Send confirmation email if customer provided email
                                if (customerEmail && tenant) {
                                                await sendBookingConfirmation(
                                                                booking,
                                                                service,
                                                                tenant,
                                                                settings?.email
                                                );
                                }

                                return new Response(
                                                JSON.stringify({ success: true, booking }),
                                                {
                                                                status: 201,
                                                                headers: { 'Content-Type': 'application/json' },
                                                }
                                );
                } catch (error) {
                                console.error('Error creating booking:', error);
                                return new Response(
                                                JSON.stringify({ error: 'Internal server error' }),
                                                { status: 500, headers: { 'Content-Type': 'application/json' } }
                                );
                }
};
