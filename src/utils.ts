import { GRID_CONFIG } from "./constants";

export function minutesToPx( minutes: number, { pxPerMinute } = GRID_CONFIG ): number {
	return minutes * pxPerMinute;
}

export function hoursToPx( hours: number ): number {
	return minutesToPx( hours * 60 );
}	




export function topPxFropmStartDateTime( startDateTime: Date, { startHour } = GRID_CONFIG ): number {

    const hoursOffset = startDateTime.getHours() - startHour;
    const minutesOffset = startDateTime.getMinutes();

    return minutesToPx( hoursOffset * 60 + minutesOffset );
}