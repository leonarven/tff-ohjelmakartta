import { useMemo } from 'react';
import ScreeningBox from './ScreeningBox';
import type { Screening, Venue } from './types';
import { minutesToPx, topPxFropmStartDateTime } from './timeUtils';

function VenueColumn({ venue, screenings }: { venue?: Venue, screenings: Screening[] }) {
	return (
		<>
			<div className="day-column-header text-center">
				{venue?.name}
			</div>
			<div className="screening-column">
				{screenings.map((screening) => {
					const { durationMinutes, startDateTime } = screening;

					const heightPx = useMemo(() => minutesToPx(durationMinutes), [durationMinutes]);
					const topPx = useMemo(() => topPxFropmStartDateTime(startDateTime), [startDateTime]);

					return (
						<ScreeningBox key={screening.id} screening={screening} style={{
							position: 'absolute',
							top: `${topPx}px`,
							minHeight: `${heightPx}px`,
							left: '2px',
							right: '2px',
							overflow: 'hidden'
						}} />
					);
				})}
			</div>
		</>
	);
}

export default VenueColumn;
