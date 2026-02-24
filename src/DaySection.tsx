import { GRID_CONFIG } from './constants';
import DayHeader from './DayHeader';
import type { FestivalData } from './FestivalData';
import TimeGutter from './TimeGutter';
import type { DayColumn, Screening, Venue } from './types';
import VenueColumn from './VenueColumn';


function DaySection({ day, festivalData }: { day: DayColumn, festivalData: FestivalData }) {
		
	const venues: { [venue_id: string]: Venue } = festivalData.venues.reduce((acc, venue) => {
		acc[venue.id] = venue;
		return acc;
	}, {} as { [venue_id: string]: Venue });

	const screenings = festivalData.getScreeningsByDay(day);

	const screeningsByVenues: { [venue_id: string]: Screening[] } = screenings.reduce((acc, screening) => {
		acc[screening.venueId] = [...(acc[screening.venueId] || []), screening];
		return acc;
	}, {} as { [venue_id: string]: Screening[] });
	
	return (
		<div className="flex flex-col">
			<div className="day-section-header flex-1">
				<DayHeader day={day} />
			</div>
			
			<div className="day-section-body flex relative">
				<div className="time-gutter absolute left-0 w-full">
					<TimeGutter />
				</div>
				
				{Object.entries(screeningsByVenues).map(([venue_id, screenings]) => (
					<div key={venue_id} className="flex-1 venue-column">
						<VenueColumn venue={venues[venue_id]} screenings={screenings} />
					</div>
				))}
			</div>
		</div>
	)
}

export default DaySection
