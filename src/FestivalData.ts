import type { DayColumn, FestivalDataJSON, Screening, Series, Venue } from "./types";


export interface IFestivalData {
    days: DayColumn[];
    series: Series[];
    venues: Venue[];
    screenings: Screening[];
  }

export class FestivalData implements IFestivalData {

    days: DayColumn[];
    series: Series[];
    venues: Venue[];
    screenings: Screening[];

    constructor(data: FestivalDataJSON) {

		this.days = [ ...data.days.map(( day: FestivalDataJSON['days'][number]) => ({
			date: day.date,
			label: day.label,
			dayOfWeek: day.weekday,
		} as DayColumn)) ];

		this.venues = [ ...data.venues.map(( venue: FestivalDataJSON['venues'][number], index: number) => ({
			id: venue.venue_id,
			name: venue.name,
			order: index,
		} as Venue)) ];

		this.screenings = [ ...data.screenings.map(( screening: FestivalDataJSON['screenings'][number]) => {
			let { screening_id, series_id, /* program_number, */ title, datetime_start, datetime_end, duration_minutes, venue_id, is_free, ticket_code, url } = screening;


			const startDateTime = new Date(datetime_start);
			const endDateTime = new Date(datetime_end);

			const dateStr = startDateTime.toISOString().split('T')[0];

			/** @example "2025-03-09T18:00:00Z" -> "18:00" */
			const startTimeStr = startDateTime.toISOString().split('T')[1].substring(0, 5);
			const endTimeStr   = endDateTime.toISOString().split('T')[1].substring(0, 5);
			
			return {
				id: screening_id,
				title: title,
				seriesId: series_id,
				venueId: venue_id,
				startDateTime,
				endDateTime,
				dateStr,
				startTimeStr,
				endTimeStr,
				durationMinutes: duration_minutes,
				isFree: is_free,
				ticketCode: ticket_code,
				url: url,
			} as Screening;
		}) ];

		this.series = [ ...data.screenings.reduce(( series: Series[], screening: FestivalDataJSON['screenings'][number]) => {
			if (!series.some((s: Series) => s.id === screening.series_id)) {
				series.push({
					id: screening.series_id,
					name: screening.series_id,
					color: '#000000',
				});
			}
			return series;
		}, [] as Series[]) ];

    }

    getScreeningsByDay( date: DayColumn | string ): Screening[] {
        if (typeof date !== 'string') {
            date = date.date;
        }

        return this.screenings.filter(( screening: Screening) => date === screening.dateStr);
    }
}