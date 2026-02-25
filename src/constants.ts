export const GRID_CONFIG = {
	startHour: 9,
	endHour: 24,
	pxPerMinute: 1,
	columnWidth: 180,
	headerHeight: 60,
	timeGutterWidth: 50,
} as const;

export const MAX_PAID_SELECTIONS = 10;
export const TRANSITION_BUFFER_MINUTES = 15;
export const MIN_BREAK_MINUTES = 60;

export const TAG_NAMES = [
	'selected',
	'interested', 'notinterested',

	'seura-vikunja',
	'seura-manuli'
] as const;