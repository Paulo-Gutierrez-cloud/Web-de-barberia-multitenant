import { describe, it, expect } from 'vitest';
import { generateTimeSlots, timeToMinutes, minutesToTime } from '../../lib/utils';

describe('timeToMinutes', () => {
                it('should convert time string to minutes correctly', () => {
                                expect(timeToMinutes('00:00')).toBe(0);
                                expect(timeToMinutes('01:00')).toBe(60);
                                expect(timeToMinutes('09:30')).toBe(570);
                                expect(timeToMinutes('23:59')).toBe(1439);
                });

                it('should handle edge cases', () => {
                                expect(timeToMinutes('00:01')).toBe(1);
                                expect(timeToMinutes('12:00')).toBe(720);
                });
});

describe('minutesToTime', () => {
                it('should convert minutes to time string correctly', () => {
                                expect(minutesToTime(0)).toBe('00:00');
                                expect(minutesToTime(60)).toBe('01:00');
                                expect(minutesToTime(570)).toBe('09:30');
                                expect(minutesToTime(1439)).toBe('23:59');
                });

                it('should pad single digits with zero', () => {
                                expect(minutesToTime(1)).toBe('00:01');
                                expect(minutesToTime(65)).toBe('01:05');
                });
});

describe('generateTimeSlots', () => {
                it('should generate correct number of slots for business hours', () => {
                                const slots = generateTimeSlots('09:00', '19:00', 30, []);
                                // 10 hours * 2 slots per hour = 20 slots
                                expect(slots).toHaveLength(20);
                });

                it('should generate slots at correct intervals', () => {
                                const slots = generateTimeSlots('09:00', '10:00', 30, []);
                                expect(slots).toEqual(['09:00', '09:30']);
                });

                it('should exclude booked time slots', () => {
                                const bookings = [
                                                { start_time: '10:00', end_time: '10:30' }
                                ];
                                const slots = generateTimeSlots('09:00', '12:00', 30, bookings);

                                expect(slots).not.toContain('10:00');
                                expect(slots).toContain('09:00');
                                expect(slots).toContain('09:30');
                                expect(slots).toContain('10:30');
                                expect(slots).toContain('11:00');
                                expect(slots).toContain('11:30');
                });

                it('should exclude slots that overlap with bookings', () => {
                                const bookings = [
                                                { start_time: '10:00', end_time: '11:00' }
                                ];
                                const slots = generateTimeSlots('09:00', '12:00', 30, bookings);

                                // 10:00 and 10:30 should be excluded (overlap with 10:00-11:00 booking)
                                expect(slots).not.toContain('10:00');
                                expect(slots).not.toContain('10:30');
                                expect(slots).toContain('11:00');
                                expect(slots).toContain('11:30');
                });

                it('should handle multiple bookings', () => {
                                const bookings = [
                                                { start_time: '09:00', end_time: '09:30' },
                                                { start_time: '11:00', end_time: '11:30' }
                                ];
                                const slots = generateTimeSlots('09:00', '12:00', 30, bookings);

                                expect(slots).not.toContain('09:00');
                                expect(slots).not.toContain('11:00');
                                expect(slots).toContain('09:30');
                                expect(slots).toContain('10:00');
                                expect(slots).toContain('10:30');
                                expect(slots).toContain('11:30');
                });

                it('should handle edge case with no available slots', () => {
                                const bookings = [
                                                { start_time: '09:00', end_time: '10:00' }
                                ];
                                const slots = generateTimeSlots('09:00', '10:00', 60, bookings);

                                expect(slots).toHaveLength(0);
                });

                it('should handle custom interval minutes', () => {
                                const slots = generateTimeSlots('09:00', '10:00', 30, [], 15);
                                // With 15-minute intervals: 09:00, 09:15, 09:30, 09:45
                                // But slots are 30 minutes long, so only 09:00 and 09:30 fit
                                expect(slots.length).toBeGreaterThan(0);
                });

                it('should not generate slots that extend past closing time', () => {
                                const slots = generateTimeSlots('09:00', '09:45', 60, []);
                                // 60-minute slot starting at 09:00 would end at 10:00, which is past 09:45
                                expect(slots).toHaveLength(0);
                });
});
