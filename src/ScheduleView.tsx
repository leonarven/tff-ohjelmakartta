import { GRID_CONFIG } from './constants';
import DaySection from './DaySection';
import type { FestivalData } from './FestivalData';


function ScheduleView({ festivalData }: { festivalData: FestivalData }) {

	const days = festivalData.days;

	const cssVariables = {
		'--tff-px-per-minute': `${ GRID_CONFIG.pxPerMinute }px`,
		'--tff-time-gutter-height': 'calc(var(--tff-px-per-minute) * 60)'
	} as React.CSSProperties;
	
	return (
		<div className="flex" style={cssVariables}>
			{days.map((day) => (
				<div key={day.date} className="flex-1">
					<DaySection day={day} festivalData={festivalData} />
				</div>
			))}
		</div>
	)
}

export default ScheduleView
