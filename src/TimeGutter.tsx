import { useMemo } from "react";
import { GRID_CONFIG } from "./constants";
import { hoursToPx } from "./timeUtils";

function TimeGutter() {
	
	const startHour = GRID_CONFIG.startHour;
	const endHour = GRID_CONFIG.endHour;
	
	const hours = useMemo(() => Array.from({ length: endHour - startHour + 1 }, (_, index) => startHour + index), [ startHour, endHour ]);
	
	const hourSlotHeightPx = useMemo(() => hoursToPx( 1 ), [ hoursToPx ]);

	const heightPx = useMemo(() => hoursToPx( endHour - startHour + 1 ), [ endHour, startHour ]);
	
	return (
		<>
			<div className="day-column-header"></div>

			<div style={{ height: heightPx }} className="text-left">
				{Array.from({ length: endHour - startHour + 1 }, (_, index) => (
					<div key={index} className="time-gutter-item">
						{startHour + index}:00
					</div>
				))}
			</div>
		</>
	)
}

export default TimeGutter
