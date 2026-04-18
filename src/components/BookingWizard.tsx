import { useState, useEffect } from 'react';
import './BookingWizard.css';

interface Service {
                id: string;
                name: string;
                price: number;
                duration_minutes: number;
}

interface Barber {
                id: string;
                name: string;
                photo_url?: string;
}

interface Props {
                services: Service[];
                barbers: Barber[];
}

interface FormData {
                serviceId: string;
                barberId: string;
                date: string;
                time: string;
                customerName: string;
                customerPhone: string;
                customerEmail: string;
                notes: string;
}

export default function BookingWizard({ services, barbers }: Props) {
                const [currentStep, setCurrentStep] = useState(1);
                const [formData, setFormData] = useState<FormData>({
                                serviceId: '',
                                barberId: '',
                                date: '',
                                time: '',
                                customerName: '',
                                customerPhone: '',
                                customerEmail: '',
                                notes: '',
                });

                const [availableSlots, setAvailableSlots] = useState<{
                                morning: string[];
                                afternoon: string[];
                }>({
                                morning: [],
                                afternoon: [],
                });

                const [loading, setLoading] = useState(false);
                const [success, setSuccess] = useState(false);
                const [error, setError] = useState('');

                const selectedService = services.find(s => s.id === formData.serviceId);
                const selectedBarber = barbers.find(b => b.id === formData.barberId);

                // Fetch available slots when service, barber, and date are selected
                useEffect(() => {
                                const fetchAvailability = async () => {
                                                if (!formData.serviceId || !formData.barberId || !formData.date) {
                                                                setAvailableSlots({ morning: [], afternoon: [] });
                                                                return;
                                                }

                                                setLoading(true);
                                                try {
                                                                const response = await fetch(
                                                                                `/api/availability?serviceId=${formData.serviceId}&barberId=${formData.barberId}&date=${formData.date}`
                                                                );
                                                                const data = await response.json();

                                                                // Group slots by time of day
                                                                // MAÑANA: 9:00 - 13:00
                                                                // TARDE: 14:00 onwards
                                                                const slots = data.slots || [];
                                                                const grouped = {
                                                                                morning: slots.filter((s: string) => {
                                                                                                const hour = parseInt(s.split(':')[0]);
                                                                                                return hour >= 9 && hour < 13;
                                                                                }),
                                                                                afternoon: slots.filter((s: string) => {
                                                                                                const hour = parseInt(s.split(':')[0]);
                                                                                                return hour >= 14;
                                                                                }),
                                                                };
                                                                setAvailableSlots(grouped);
                                                } catch (err) {
                                                                console.error('Error fetching availability:', err);
                                                                setAvailableSlots({ morning: [], afternoon: [] });
                                                }
                                                setLoading(false);
                                };

                                fetchAvailability();
                }, [formData.serviceId, formData.barberId, formData.date]);

                const handleSubmit = async () => {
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
                                                                                notes: '',
                                                                });
                                                                setCurrentStep(1);
                                                } else {
                                                                const errorData = await response.json();
                                                                setError(errorData.error || 'Error al crear la reserva');
                                                }
                                } catch (err) {
                                                setError('Error de conexión. Por favor intenta nuevamente.');
                                }

                                setLoading(false);
                };

                const canProceedToStep2 = formData.serviceId && formData.barberId && formData.date && formData.time;
                const canProceedToStep3 = canProceedToStep2;
                const canSubmit = canProceedToStep3 && formData.customerName && formData.customerPhone;

                const minDate = new Date().toISOString().split('T')[0];

                if (success) {
                                return (
                                                <div className="booking-success">
                                                                <div className="success-icon">✅</div>
                                                                <h2>¡Reserva Confirmada!</h2>
                                                                <p>Recibirás un email de confirmación en breve.</p>
                                                                <button
                                                                                className="btn btn-secondary"
                                                                                onClick={() => setSuccess(false)}
                                                                >
                                                                                Hacer otra reserva
                                                                </button>
                                                </div>
                                );
                }

                return (
                                <div className="booking-wizard">
                                                {/* Steps Header */}
                                                <div className="steps-header">
                                                                <div className={`step ${currentStep >= 1 ? 'active' : ''} ${currentStep > 1 ? 'completed' : ''}`}>
                                                                                <div className="step-number">{currentStep > 1 ? '✓' : '1'}</div>
                                                                                <div className="step-info">
                                                                                                <div className="step-label">Fecha y hora</div>
                                                                                </div>
                                                                </div>
                                                                <div className="step-divider"></div>
                                                                <div className={`step ${currentStep >= 2 ? 'active' : ''} ${currentStep > 2 ? 'completed' : ''}`}>
                                                                                <div className="step-number">{currentStep > 2 ? '✓' : '2'}</div>
                                                                                <div className="step-info">
                                                                                                <div className="step-label">Confirmar</div>
                                                                                </div>
                                                                </div>
                                                                <div className="step-divider"></div>
                                                                <div className={`step ${currentStep >= 3 ? 'active' : ''}`}>
                                                                                <div className="step-number">3</div>
                                                                                <div className="step-info">
                                                                                                <div className="step-label">Datos de contacto</div>
                                                                                </div>
                                                                </div>
                                                </div>

                                                {error && <div className="error-message">{error}</div>}

                                                <div className="wizard-content">
                                                                {/* Main Content Area */}
                                                                <div className="wizard-main">
                                                                                {/* Step 1: Date and Time */}
                                                                                {currentStep === 1 && (
                                                                                                <div className="step-content">
                                                                                                                <h2>Selecciona fecha y hora de tu servicio</h2>

                                                                                                                {/* Service Selection */}
                                                                                                                <div className="form-group">
                                                                                                                                <label>Servicio *</label>
                                                                                                                                <select
                                                                                                                                                value={formData.serviceId}
                                                                                                                                                onChange={(e) => setFormData({ ...formData, serviceId: e.target.value, time: '' })}
                                                                                                                                                className="form-select"
                                                                                                                                >
                                                                                                                                                <option value="">Selecciona un servicio</option>
                                                                                                                                                {services.map((service) => (
                                                                                                                                                                <option key={service.id} value={service.id}>
                                                                                                                                                                                {service.name} - ${service.price.toLocaleString('es-CL')} ({service.duration_minutes} min)
                                                                                                                                                                </option>
                                                                                                                                                ))}
                                                                                                                                </select>
                                                                                                                </div>

                                                                                                                {/* Barber Selection - MOVED TO STEP 1 */}
                                                                                                                <div className="form-group">
                                                                                                                                <label>Barbero *</label>
                                                                                                                                <select
                                                                                                                                                value={formData.barberId}
                                                                                                                                                onChange={(e) => setFormData({ ...formData, barberId: e.target.value, time: '' })}
                                                                                                                                                className="form-select"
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
                                                                                                                                <label>Fecha *</label>
                                                                                                                                <input
                                                                                                                                                type="date"
                                                                                                                                                value={formData.date}
                                                                                                                                                min={minDate}
                                                                                                                                                onChange={(e) => setFormData({ ...formData, date: e.target.value, time: '' })}
                                                                                                                                                className="form-input"
                                                                                                                                />
                                                                                                                </div>

                                                                                                                {/* Time Slots */}
                                                                                                                {formData.serviceId && formData.barberId && formData.date && (
                                                                                                                                <div className="time-slots-section">
                                                                                                                                                <label>Hora disponible *</label>
                                                                                                                                                {loading ? (
                                                                                                                                                                <p className="loading-text">Cargando horarios...</p>
                                                                                                                                                ) : (
                                                                                                                                                                <>
                                                                                                                                                                                {availableSlots.morning.length > 0 && (
                                                                                                                                                                                                <div className="time-group">
                                                                                                                                                                                                                <h4>Mañana</h4>
                                                                                                                                                                                                                <div className="time-buttons">
                                                                                                                                                                                                                                {availableSlots.morning.map((slot) => (
                                                                                                                                                                                                                                                <button
                                                                                                                                                                                                                                                                key={slot}
                                                                                                                                                                                                                                                                type="button"
                                                                                                                                                                                                                                                                className={`time-btn ${formData.time === slot ? 'selected' : ''}`}
                                                                                                                                                                                                                                                                onClick={() => setFormData({ ...formData, time: slot })}
                                                                                                                                                                                                                                                >
                                                                                                                                                                                                                                                                {slot}
                                                                                                                                                                                                                                                </button>
                                                                                                                                                                                                                                ))}
                                                                                                                                                                                                                </div>
                                                                                                                                                                                                </div>
                                                                                                                                                                                )}

                                                                                                                                                                                {availableSlots.afternoon.length > 0 && (
                                                                                                                                                                                                <div className="time-group">
                                                                                                                                                                                                                <h4>Tarde</h4>
                                                                                                                                                                                                                <div className="time-buttons">
                                                                                                                                                                                                                                {availableSlots.afternoon.map((slot) => (
                                                                                                                                                                                                                                                <button
                                                                                                                                                                                                                                                                key={slot}
                                                                                                                                                                                                                                                                type="button"
                                                                                                                                                                                                                                                                className={`time-btn ${formData.time === slot ? 'selected' : ''}`}
                                                                                                                                                                                                                                                                onClick={() => setFormData({ ...formData, time: slot })}
                                                                                                                                                                                                                                                >
                                                                                                                                                                                                                                                                {slot}
                                                                                                                                                                                                                                                </button>
                                                                                                                                                                                                                                ))}
                                                                                                                                                                                                                </div>
                                                                                                                                                                                                </div>
                                                                                                                                                                                )}

                                                                                                                                                                                {availableSlots.morning.length === 0 &&
                                                                                                                                                                                                availableSlots.afternoon.length === 0 && (
                                                                                                                                                                                                                <p className="no-slots-text">No hay horarios disponibles para esta fecha.</p>
                                                                                                                                                                                                )}
                                                                                                                                                                </>
                                                                                                                                                )}
                                                                                                                                </div>
                                                                                                                )}
                                                                                                </div>
                                                                                )}

                                                                                {/* Step 2: Confirmation */}
                                                                                {currentStep === 2 && (
                                                                                                <div className="step-content">
                                                                                                                <h2>Confirma tu reserva</h2>
                                                                                                                <div className="confirmation-summary">
                                                                                                                                <div className="confirmation-item">
                                                                                                                                                <strong>Servicio:</strong> {selectedService?.name}
                                                                                                                                </div>
                                                                                                                                <div className="confirmation-item">
                                                                                                                                                <strong>Barbero:</strong> {selectedBarber?.name}
                                                                                                                                </div>
                                                                                                                                <div className="confirmation-item">
                                                                                                                                                <strong>Fecha:</strong> {formData.date && new Date(formData.date + 'T00:00:00').toLocaleDateString('es-CL', {
                                                                                                                                                                weekday: 'long',
                                                                                                                                                                year: 'numeric',
                                                                                                                                                                month: 'long',
                                                                                                                                                                day: 'numeric'
                                                                                                                                                })}
                                                                                                                                </div>
                                                                                                                                <div className="confirmation-item">
                                                                                                                                                <strong>Hora:</strong> {formData.time}
                                                                                                                                </div>
                                                                                                                                <div className="confirmation-item">
                                                                                                                                                <strong>Duración:</strong> {selectedService?.duration_minutes} minutos
                                                                                                                                </div>
                                                                                                                                <div className="confirmation-item price-item">
                                                                                                                                                <strong>Precio:</strong> ${selectedService?.price.toLocaleString('es-CL')}
                                                                                                                                </div>
                                                                                                                </div>
                                                                                                                <p className="confirmation-note">
                                                                                                                                Revisa los detalles de tu reserva antes de continuar
                                                                                                                </p>
                                                                                                </div>
                                                                                )}

                                                                                {/* Step 3: Contact Info */}
                                                                                {currentStep === 3 && (
                                                                                                <div className="step-content">
                                                                                                                <h2>Datos de contacto</h2>

                                                                                                                <div className="form-group">
                                                                                                                                <label>Nombre completo *</label>
                                                                                                                                <input
                                                                                                                                                type="text"
                                                                                                                                                value={formData.customerName}
                                                                                                                                                onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                                                                                                                                                placeholder="Juan Pérez"
                                                                                                                                                className="form-input"
                                                                                                                                />
                                                                                                                </div>

                                                                                                                <div className="form-group">
                                                                                                                                <label>Teléfono *</label>
                                                                                                                                <input
                                                                                                                                                type="tel"
                                                                                                                                                value={formData.customerPhone}
                                                                                                                                                onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
                                                                                                                                                placeholder="+56 9 1234 5678"
                                                                                                                                                className="form-input"
                                                                                                                                />
                                                                                                                </div>

                                                                                                                <div className="form-group">
                                                                                                                                <label>Email (opcional)</label>
                                                                                                                                <input
                                                                                                                                                type="email"
                                                                                                                                                value={formData.customerEmail}
                                                                                                                                                onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
                                                                                                                                                placeholder="tu@email.com"
                                                                                                                                                className="form-input"
                                                                                                                                />
                                                                                                                </div>

                                                                                                                <div className="form-group">
                                                                                                                                <label>Observaciones</label>
                                                                                                                                <textarea
                                                                                                                                                value={formData.notes}
                                                                                                                                                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                                                                                                                                placeholder="¿Alguna preferencia o comentario para tu cita?"
                                                                                                                                                rows={4}
                                                                                                                                                className="form-textarea"
                                                                                                                                />
                                                                                                                </div>
                                                                                                </div>
                                                                                )}
                                                                </div>

                                                                {/* Sidebar Summary */}
                                                                <div className="wizard-sidebar">
                                                                                <h3>Información de tus servicios</h3>
                                                                                {selectedService ? (
                                                                                                <div className="service-summary">
                                                                                                                <div className="summary-item">
                                                                                                                                <div className="summary-label">Servicio</div>
                                                                                                                                <div className="summary-value">{selectedService.name}</div>
                                                                                                                </div>
                                                                                                                <div className="summary-item">
                                                                                                                                <div className="summary-label">Precio</div>
                                                                                                                                <div className="summary-value price">${selectedService.price.toLocaleString('es-CL')}</div>
                                                                                                                </div>
                                                                                                                {formData.date && (
                                                                                                                                <div className="summary-item">
                                                                                                                                                <div className="summary-label">Fecha</div>
                                                                                                                                                <div className="summary-value">
                                                                                                                                                                {new Date(formData.date + 'T00:00:00').toLocaleDateString('es-CL', {
                                                                                                                                                                                weekday: 'long',
                                                                                                                                                                                year: 'numeric',
                                                                                                                                                                                month: 'long',
                                                                                                                                                                                day: 'numeric'
                                                                                                                                                                })}
                                                                                                                                                </div>
                                                                                                                                </div>
                                                                                                                )}
                                                                                                                {formData.time && (
                                                                                                                                <div className="summary-item">
                                                                                                                                                <div className="summary-label">Hora</div>
                                                                                                                                                <div className="summary-value">{formData.time}</div>
                                                                                                                                </div>
                                                                                                                )}
                                                                                                                <div className="summary-item">
                                                                                                                                <div className="summary-label">Duración</div>
                                                                                                                                <div className="summary-value">{selectedService.duration_minutes} min</div>
                                                                                                                </div>
                                                                                                                {selectedBarber && (
                                                                                                                                <div className="summary-item">
                                                                                                                                                <div className="summary-label">Barbero</div>
                                                                                                                                                <div className="summary-value">{selectedBarber.name}</div>
                                                                                                                                </div>
                                                                                                                )}
                                                                                                </div>
                                                                                ) : (
                                                                                                <p className="summary-empty">Selecciona un servicio para ver el resumen</p>
                                                                                )}
                                                                </div>
                                                </div>

                                                {/* Navigation Buttons */}
                                                <div className="wizard-navigation">
                                                                {currentStep > 1 && (
                                                                                <button
                                                                                                type="button"
                                                                                                className="btn btn-outline"
                                                                                                onClick={() => setCurrentStep(currentStep - 1)}
                                                                                >
                                                                                                ← Anterior
                                                                                </button>
                                                                )}
                                                                <div className="nav-spacer"></div>
                                                                {currentStep < 3 && (
                                                                                <button
                                                                                                type="button"
                                                                                                className="btn btn-primary"
                                                                                                onClick={() => setCurrentStep(currentStep + 1)}
                                                                                                disabled={currentStep === 1 ? !canProceedToStep2 : !canProceedToStep3}
                                                                                >
                                                                                                Siguiente →
                                                                                </button>
                                                                )}
                                                                {currentStep === 3 && (
                                                                                <button
                                                                                                type="button"
                                                                                                className="btn btn-secondary"
                                                                                                onClick={handleSubmit}
                                                                                                disabled={!canSubmit || loading}
                                                                                >
                                                                                                {loading ? 'Procesando...' : 'Confirmar Reserva'}
                                                                                </button>
                                                                )}
                                                </div>
                                </div>
                );
}
