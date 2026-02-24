import DaySection from './DaySection';
import type { FestivalData } from './FestivalData';


function ScheduleView({ festivalData }: { festivalData: FestivalData }) {

	const days = festivalData.days;
	
	return (
		<div className="flex">
			{days.map((day) => (
				<div key={day.date} className="flex-1">
					<DaySection day={day} festivalData={festivalData} />
				</div>
			))}
		</div>
	)
}

export default ScheduleView
