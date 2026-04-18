import { Resend } from 'resend';

const resendApiKey = import.meta.env.RESEND_API_KEY;

if (!resendApiKey) {
                console.warn('Missing RESEND_API_KEY - email notifications will not work');
}

export const resend = resendApiKey ? new Resend(resendApiKey) : null;

export async function sendBookingConfirmation(
                booking: any,
                service: any,
                tenant: any,
                barbershopEmail?: string
) {
                if (!resend) {
                                console.warn('Resend not configured - skipping email');
                                return;
                }

                try {
                                await resend.emails.send({
                                                from: 'Reservas <reservas@tudominio.com>', // Change this to your verified domain
                                                to: booking.customer_email,
                                                cc: barbershopEmail,
                                                subject: `Confirmación de Reserva - ${tenant.business_name}`,
                                                html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #1a1a1a;">¡Reserva Confirmada!</h2>
          <p>Hola ${booking.customer_name},</p>
          <p>Tu reserva ha sido confirmada con los siguientes detalles:</p>
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Servicio:</strong> ${service.name}</p>
            <p><strong>Fecha:</strong> ${booking.booking_date}</p>
            <p><strong>Hora:</strong> ${booking.start_time}</p>
            <p><strong>Barbería:</strong> ${tenant.business_name}</p>
          </div>
          <p>¡Te esperamos!</p>
          <p style="color: #666; font-size: 12px; margin-top: 30px;">
            Si necesitas cancelar o modificar tu reserva, por favor contáctanos.
          </p>
        </div>
      `,
                                });
                } catch (error) {
                                console.error('Error sending email:', error);
                }
}
