import { GRID_CONFIG } from "./constants";

export function minutesToPx( minutes: number, { pxPerMinute } = GRID_CONFIG ): number {
	return minutes * pxPerMinute;
}

export function hoursToPx( hours: number ): number {
	return minutesToPx( hours * 60 );
}	

/**
 * Converting dateTime (Date object) to amount of minutes from startHour
 * @param startDateTime - Date object
 * @param startHour - Start hour
 * @returns Amount of minutes from startHour
 */
export function minutesOffsetFropmStartDateTime( startDateTime: Date, { startHour }: { startHour: number } = GRID_CONFIG ): number {

    const hoursOffset = startDateTime.getHours() - startHour;
    const minutesOffset = startDateTime.getMinutes();

    return hoursOffset * 60 + minutesOffset;
}

export function topPxFropmStartDateTime( startDateTime: Date, { startHour }: { startHour: number } = GRID_CONFIG ): number {
    return minutesToPx( minutesOffsetFropmStartDateTime( startDateTime, { startHour } ));
}