import { useCallback, useMemo, useRef, useState } from 'react';
import type { Screening } from './types';
import { useTagContext } from './context/TagContext';
import { TAG_NAMES } from './constants';
import TagMenu from './components/TagMenu';

export default function ScreeningBox({ screening, style }: { screening: Screening, style?: React.CSSProperties }) {
	const { hasTag, addTag, removeTag } = useTagContext();
	const [showTagMenu, setShowTagMenu] = useState(false);
	const menuButtonRef = useRef<HTMLButtonElement>(null);

	const toggleTag = useCallback(
		(tagName: string) => {
			if (hasTag(tagName, screening.id)) {
				removeTag(tagName, screening.id);
			} else {
				addTag(tagName, screening.id);
			}
		},
		[screening.id, hasTag, addTag, removeTag]
	);

	const handleBoxClick = useCallback(
		(e: React.MouseEvent) => {
			if (
				e.target instanceof Element &&
				(e.target.closest('.tag-menu-btn') ||
					e.target.closest('.tag-chip') ||
					e.target.closest('.tag-menu'))
			) {
				return;
			}
			toggleTag('selected');
		},
		[toggleTag]
	);

	const handleTagMenuClick = useCallback((e: React.MouseEvent) => {
		e.stopPropagation();
		setShowTagMenu((prev) => !prev);
	}, []);

	const handleTagChipClick = useCallback(
		(tagName: string, e: React.MouseEvent) => {
			e.stopPropagation();
			toggleTag(tagName);
		},
		[toggleTag]
	);

	const boxClasses = useMemo(() => {
		const classes = ['screening-box', `series-${screening.seriesId}`];

		if (screening.isFree) {
			classes.push('free-screening');
		}

		if (hasTag('selected', screening.id)) {
			classes.push('selected');
		}

		TAG_NAMES.forEach((tagName) => {
			if (tagName !== 'selected' && hasTag(tagName, screening.id)) {
				classes.push(`tag-${tagName}`);
			}
		});

		return classes.join(' ');
	}, [ screening.seriesId, screening.isFree, hasTag, screening.id ]);

	const formatTime = useCallback((date: Date) => {
		return date.toLocaleTimeString('fi-FI', {
			hour: '2-digit',
			minute: '2-digit',
			hour12: false,
		});
	}, []);

	const hasTagForMenu = useCallback(
		(tagName: string) => hasTag(tagName, screening.id),
		[hasTag, screening.id]
	);

	return (
		<div className={ boxClasses + ( showTagMenu ? ' tag-menu-open' : '' ) + " z-10 hover:z-100" } onClick={handleBoxClick} style={style}>
			<div className="screening-title">
				{screening.title}
				{screening.url && (
					<small>
						<a
							href={screening.url}
							onClick={(e) => e.stopPropagation()}
							target="_blank"
							rel="noreferrer"
							className="screening-url-link ml-2"
						>
							Linkki
						</a>
					</small>
				)}
			</div>
			<div className="screening-time">
				{formatTime(screening.startDateTime)} -{' '}
				{formatTime(screening.endDateTime)} ({screening.durationMinutes} min)
			</div>
			<div className="screening-code">
				{screening.code || screening.id}
			</div>

			<div className="screening-tag-chips">
				{TAG_NAMES.map(
					(tagName) =>
						hasTag(tagName, screening.id) && (
							<span
								key={tagName}
								className={`tag-chip tag-chip-${tagName}`}
								onClick={(e) => handleTagChipClick(tagName, e)}
							>
								{tagName}
							</span>
						)
				)}
			</div>

			<button
				ref={menuButtonRef}
				className="tag-menu-btn"
				type="button"
				title="Tagit"
				onClick={handleTagMenuClick}
			>
				⋯
			</button>

			{showTagMenu && (
				<TagMenu
					tags={TAG_NAMES}
					hasTag={hasTagForMenu}
					onTagToggle={toggleTag}
					onClose={() => setShowTagMenu(false)}
					triggerRef={menuButtonRef}
				/>
			)}
		</div>
	);
}