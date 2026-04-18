import { useState, useEffect } from 'react';
import './BookingForm.css';

interface Service {
                id: string;
                name: string;
                price: number;
                duration_minutes: number;
}

interface Barber {
                id: string;
                name: string;
}

interface Props {
                services: Service[];
                barbers: Barber[];
}

export default function BookingForm({ services, barbers }: Props) {
                const [formData, setFormData] = useState({
                                serviceId: '',
                                barberId: '',
                                date: '',
                                time: '',
                                customerName: '',
                                customerPhone: '',
                                customerEmail: '',
                });

                const [availableSlots, setAvailableSlots] = useState<string[]>([]);
                const [loading, setLoading] = useState(false);
                const [success, setSuccess] = useState(false);
                const [error, setError] = useState('');

                // Fetch available time slots when service, barber, and date are selected
                const fetchAvailability = async () => {
                                if (!formData.serviceId || !formData.barberId || !formData.date) {
                                                setAvailableSlots([]);
                                                return;
                                }

                                setLoading(true);
                                try {
                                                const response = await fetch(
                                                                `/api/availability?serviceId=${formData.serviceId}&barberId=${formData.barberId}&date=${formData.date}`
                                                );
                                                const data = await response.json();
                                                setAvailableSlots(data.slots || []);
                                } catch (err) {
                                                console.error('Error fetching availability:', err);
                                                setAvailableSlots([]);
                                }
                                setLoading(false);
                };

                useEffect(() => {
                                fetchAvailability();
                }, [formData.serviceId, formData.barberId, formData.date]);

                const handleSubmit = async (e: React.FormEvent) => {
                                e.preventDefault();
                                setLoading(true);
                                setError('');

                                try {
                                                const response = await fetch('/api/bookings', {
                                                                method: 'POST',
                                                                headers: { 'Content-Type': 'application/json' },
                                                                body: JSON.stringify(formData),
                                                });

                                                if (response.ok) {
                                                                setSuccess(true);
                                                                setFormData({
                                                                                serviceId: '',
                                                                                barberId: '',
                                                                                date: '',
                                                                                time: '',
                                                                                customerName: '',
                                                                                customerPhone: '',
                                                                                customerEmail: '',
                                                                });
                                                                setAvailableSlots([]);
                                                } else {
                                                                const errorData = await response.json();
                                                                setError(errorData.error || 'Error al crear la reserva');
                                                }
                                } catch (err) {
                                                setError('Error de conexión. Por favor intenta nuevamente.');
                                }

                                setLoading(false);
                };

                const minDate = new Date().toISOString().split('T')[0];

                return (
                                <div className="booking-form-container">
                                                {success && (
                                                                <div className="success-message">
                                                                                <h3>✅ ¡Reserva Confirmada!</h3>
                                                                                <p>Recibirás un email de confirmación en breve.</p>
                                                                                <button
                                                                                                className="btn btn-secondary"
                                                                                                onClick={() => setSuccess(false)}
                                                                                >
                                                                                                Hacer otra reserva
                                                                                </button>
                                                                </div>
                                                )}

                                                {!success && (
                                                                <form onSubmit={handleSubmit} className="booking-form">
                                                                                <h2>Reserva tu cita</h2>

                                                                                {error && <div className="error-message">{error}</div>}

                                                                                {/* Service Selection */}
                                                                                <div className="form-group">
                                                                                                <label htmlFor="service">Servicio *</label>
                                                                                                <select
                                                                                                                id="service"
                                                                                                                value={formData.serviceId}
                                                                                                                onChange={(e) =>
                                                                                                                                setFormData({ ...formData, serviceId: e.target.value, time: '' })
                                                                                                                }
                                                                                                                required
                                                                                                >
                                                                                                                <option value="">Selecciona un servicio</option>
                                                                                                                {services.map((service) => (
                                                                                                                                <option key={service.id} value={service.id}>
                                                                                                                                                {service.name} - ${service.price.toLocaleString('es-CL')} ({service.duration_minutes} min)
                                                                                                                                </option>
                                                                                                                ))}
                                                                                                </select>
                                                                                </div>

                                                                                {/* Barber Selection */}
                                                                                <div className="form-group">
                                                                                                <label htmlFor="barber">Barbero *</label>
                                                                                                <select
                                                                                                                id="barber"
                                                                                                                value={formData.barberId}
                                                                                                                onChange={(e) =>
                                                                                                                                setFormData({ ...formData, barberId: e.target.value, time: '' })
                                                                                                                }
                                                                                                                required
                                                                                                >
                                                                                                                <option value="">Selecciona un barbero</option>
                                                                                                                {barbers.map((barber) => (
                                                                                                                                <option key={barber.id} value={barber.id}>
                                                                                                                                                {barber.name}
                                                                                                                                </option>
                                                                                                                ))}
                                                                                                </select>
                                                                                </div>

                                                                                {/* Date Selection */}
                                                                                <div className="form-group">
                                                                                                <label htmlFor="date">Fecha *</label>
                                                                                                <input
                                                                                                                type="date"
                                                                                                                id="date"
                                                                                                                value={formData.date}
                                                                                                                min={minDate}
                                                                                                                onChange={(e) =>
                                                                                                                                setFormData({ ...formData, date: e.target.value, time: '' })
                                                                                                                }
                                                                                                                required
                                                                                                />
                                                                                </div>

                                                                                {/* Time Slot Selection */}
                                                                                {formData.serviceId && formData.barberId && formData.date && (
                                                                                                <div className="form-group">
                                                                                                                <label htmlFor="time">Hora disponible *</label>
                                                                                                                {loading ? (
                                                                                                                                <p className="loading-text">Cargando horarios...</p>
                                                                                                                ) : availableSlots.length > 0 ? (
                                                                                                                                <select
                                                                                                                                                id="time"
                                                                                                                                                value={formData.time}
                                                                                                                                                onChange={(e) =>
                                                                                                                                                                setFormData({ ...formData, time: e.target.value })
                                                                                                                                                }
                                                                                                                                                required
                                                                                                                                >
                                                                                                                                                <option value="">Selecciona una hora</option>
                                                                                                                                                {availableSlots.map((slot) => (
                                                                                                                                                                <option key={slot} value={slot}>
                                                                                                                                                                                {slot}
                                                                                                                                                                </option>
                                                                                                                                                ))}
                                                                                                                                </select>
                                                                                                                ) : (
                                                                                                                                <p className="no-slots-text">
                                                                                                                                                No hay horarios disponibles para esta fecha.
                                                                                                                                </p>
                                                                                                                )}
                                                                                                </div>
                                                                                )}

                                                                                {/* Customer Info */}
                                                                                <div className="form-group">
                                                                                                <label htmlFor="name">Tu nombre *</label>
                                                                                                <input
                                                                                                                type="text"
                                                                                                                id="name"
                                                                                                                placeholder="Juan Pérez"
                                                                                                                value={formData.customerName}
                                                                                                                onChange={(e) =>
                                                                                                                                setFormData({ ...formData, customerName: e.target.value })
                                                                                                                }
                                                                                                                required
                                                                                                />
                                                                                </div>

                                                                                <div className="form-group">
                                                                                                <label htmlFor="phone">Teléfono *</label>
                                                                                                <input
                                                                                                                type="tel"
                                                                                                                id="phone"
                                                                                                                placeholder="+56 9 1234 5678"
                                                                                                                value={formData.customerPhone}
                                                                                                                onChange={(e) =>
                                                                                                                                setFormData({ ...formData, customerPhone: e.target.value })
                                                                                                                }
                                                                                                                required
                                                                                                />
                                                                                </div>

                                                                                <div className="form-group">
                                                                                                <label htmlFor="email">Email (opcional)</label>
                                                                                                <input
                                                                                                                type="email"
                                                                                                                id="email"
                                                                                                                placeholder="tu@email.com"
                                                                                                                value={formData.customerEmail}
                                                                                                                onChange={(e) =>
                                                                                                                                setFormData({ ...formData, customerEmail: e.target.value })
                                                                                                                }
                                                                                                />
                                                                                </div>

                                                                                <button
                                                                                                type="submit"
                                                                                                className="btn btn-secondary btn-block"
                                                                                                disabled={loading || !formData.time}
                                                                                >
                                                                                                {loading ? 'Procesando...' : 'Confirmar Reserva'}
                                                                                </button>
                                                                </form>
                                                )}
                                </div>
                );
}
