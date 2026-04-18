export function timeToMinutes(timeStr: string): number {
                const [hour, min] = timeStr.split(':').map(Number);
                return hour * 60 + min;
}

export function minutesToTime(minutes: number): string {
                const hour = Math.floor(minutes / 60);
                const min = minutes % 60;
                return `${hour.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}`;
}

export function generateTimeSlots(
                openTime: string,
                closeTime: string,
                durationMinutes: number,
                existingBookings: Array<{ start_time: string; end_time: string }>,
                intervalMinutes: number = 15
): string[] {
                const slots: string[] = [];
                const openMinutes = timeToMinutes(openTime);
                const closeMinutes = timeToMinutes(closeTime);

                let currentTime = openMinutes;

                while (currentTime + durationMinutes <= closeMinutes) {
                                const timeStr = minutesToTime(currentTime);

                                // Check if slot overlaps with existing booking
                                const overlaps = existingBookings.some((booking) => {
                                                const bookingStart = timeToMinutes(booking.start_time);
                                                const bookingEnd = timeToMinutes(booking.end_time);
                                                return currentTime < bookingEnd && currentTime + durationMinutes > bookingStart;
                                });

                                // Only add available slots (not booked)
                                if (!overlaps) {
                                                slots.push(timeStr);
                                }

                                currentTime += intervalMinutes;
                }

                return slots;
}

export function formatDate(date: Date | string): string {
                const d = typeof date === 'string' ? new Date(date) : date;
                return d.toLocaleDateString('es-CL', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                });
}

export function formatTime(time: string): string {
                return time.substring(0, 5); // HH:MM
}
