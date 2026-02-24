import { useCallback, type RefObject } from 'react';
import { useClickOutside } from '../hooks/useClickOutside';

interface TagMenuProps {
	/** Array of all available tag names */
	tags: readonly string[];
	/** Function to check if a tag is selected */
	hasTag: (tagName: string) => boolean;
	/** Callback when a tag is toggled */
	onTagToggle: (tagName: string) => void;
	/** Callback when menu should close */
	onClose: () => void;
	/** Optional ref to trigger button to exclude from click-outside detection */
	triggerRef?: RefObject<HTMLElement | null>;
}

export default function TagMenu({
	tags,
	hasTag,
	onTagToggle,
	onClose,
	triggerRef,
}: TagMenuProps) {
	const handleClickOutside = useCallback(() => {
		onClose();
	}, [onClose]);

	const excludeRefs = triggerRef ? [triggerRef] : undefined;
	const menuRef = useClickOutside<HTMLDivElement>(handleClickOutside, excludeRefs);

	const handleTagChange = useCallback(
		(tagName: string) => {
			onTagToggle(tagName);
		},
		[onTagToggle]
	);

	return (
		<div className="tag-menu" ref={menuRef}>
			{tags.map((tagName) => (
				<label key={tagName}>
					<input
						type="checkbox"
						checked={hasTag(tagName)}
						onChange={() => handleTagChange(tagName)}
					/>
					{tagName}
				</label>
			))}
		</div>
	);
}
