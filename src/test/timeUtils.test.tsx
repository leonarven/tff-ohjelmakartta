import { describe, it, expect } from 'vitest';
import { minutesOffsetFropmStartDateTime } from '../timeUtils';

describe('timeUtils', () => {

    it('minutesOffsetFropmStartDateTime should return 0 if startTime is exactly startHour', () => {
        expect(minutesOffsetFropmStartDateTime( new Date('2026-01-01T09:00:00'), { startHour: 9 })).toBe(0);
    });

    it('minutesOffsetFropmStartDateTime should return 1 if startTime is 1 minute after startHour', () => {
        expect(minutesOffsetFropmStartDateTime( new Date('2026-01-01T09:01:00'), { startHour: 9 })).toBe(1);
    });

    it('minutesOffsetFropmStartDateTime should return 9 * 60 + 30 = 570 if startTime is 18:30 and startHour is 9 ', () => {
        expect(minutesOffsetFropmStartDateTime( new Date('2026-03-05T18:30:00'), { startHour: 9 })).toBe( 9 * 60 + 30 );
    });
});