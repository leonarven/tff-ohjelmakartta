import { useEffect, useRef, type RefObject } from 'react';

/**
 * Custom hook to detect clicks outside of a referenced element
 * @param handler - Callback function to execute when click outside is detected
 * @param excludeRefs - Optional array of refs to exclude from click-outside detection (e.g., trigger button)
 * @returns A ref object to attach to the element that should be watched
 */
export function useClickOutside<T extends HTMLElement = HTMLElement>(
	handler: () => void,
	excludeRefs?: Array<RefObject<HTMLElement | null>>
): RefObject<T | null> {
	const ref = useRef<T>(null);

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent | TouchEvent) => {
			const target = event.target as Node;

			// Check if click is inside the main element
			if (ref.current && ref.current.contains(target)) {
				return;
			}

			// Check if click is inside any excluded elements
			if (excludeRefs) {
				for (const excludeRef of excludeRefs) {
					if (excludeRef.current?.contains(target)) {
						return;
					}
				}
			}

			// Click is outside, call handler
			handler();
		};

		// Add event listeners
		document.addEventListener('mousedown', handleClickOutside);
		document.addEventListener('touchstart', handleClickOutside);

		// Cleanup
		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
			document.removeEventListener('touchstart', handleClickOutside);
		};
	}, [handler, excludeRefs]);

	return ref;
}
