import React, { createContext, useContext, useMemo, useCallback, useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

type TagName = string;
type ScreeningId = string;
type PaidTagSet = Set<string>; // Update to your paid tag logic if needed

type TagState = Record<TagName, Set<ScreeningId>>;

interface TagContextType {
	tagState: TagState;
	addTag: (tag: TagName, screeningId: ScreeningId) => void;
	removeTag: (tag: TagName, screeningId: ScreeningId) => void;
	hasTag: (tag: TagName, screeningId: ScreeningId) => boolean;
	clearAllTags: () => void;
	selectedCount: number;
	paidSelectedCount: number;
	overlaps: Record<TagName, ScreeningId[]>;
}

const TagContext = createContext<TagContextType | undefined>(undefined);

export const TagProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
	const location = useLocation();
	const navigate = useNavigate();

	// Helper to parse tags from URL hash using URLSearchParams
	// Supports format: "#?tag[selected]=a,b,c&tag[interested]=d,e"
	const parseHash = (hash: string): TagState => {
		const result: TagState = {};
		if (!hash) return result;
		
		let cleanedHash = hash.startsWith('#') ? hash.slice(1) : hash;
		if (cleanedHash.startsWith('?')) {
			cleanedHash = cleanedHash.slice(1);
		}
		
		const params = new URLSearchParams(cleanedHash);
		params.forEach((ids, key) => {
			// Extract tag name from "tag[name]" format
			const tagMatch = key.match(/^tag\[([^\]]+)\]$/);
			if (tagMatch) {
				const tagName = tagMatch[1];
				result[tagName] = new Set(ids.split(',').filter(Boolean));
			}
		});
		
		return result;
	};
	const serializeHash = (state: TagState): string => {
		const params = new URLSearchParams();
		
		Object.entries(state).forEach(([key, ids]) => {
			if (ids.size > 0) {
				params.set(`tag[${key}]`, [...ids].join(','));
			}
		});
		
		const serialized = params.toString();
		return serialized ? '#?' + serialized : '#?';
	};
	
	// Initialize tag state from location.hash
	const [tagState, setTagState] = useState<TagState>(() => parseHash(location.hash));
	
	// Sync tagState to URL hash (outbound)
	useEffect(() => {
		const newHash = serializeHash(tagState);
		if (location.hash !== newHash) {
			navigate({ ...location, hash: newHash }, { replace: true });
		}
		// eslint-disable-next-line
	}, [tagState, navigate, location.pathname, location.search]);
	
	// Sync URL hash to tagState (inbound)
	useEffect(() => {
		setTagState(parseHash(location.hash));
		// eslint-disable-next-line
	}, [location.hash]);
	


	// Tag actions
	const addTag = useCallback((tag: TagName, screeningId: ScreeningId) => {
		setTagState(prev => {
			const next = { ...prev };
			next[tag] = new Set(next[tag] || []);
			next[tag].add(screeningId);
			return { ...next };
		});
	}, []);
	
	const removeTag = useCallback((tag: TagName, screeningId: ScreeningId) => {
		setTagState(prev => {
			if (!prev[tag]) return prev;
			const next = { ...prev };
			const ids = new Set(next[tag]);
			ids.delete(screeningId);
			if (ids.size === 0) {
				delete next[tag];
			} else {
				next[tag] = ids;
			}
			return { ...next };
		});
	}, []);
		
	const clearAllTags = useCallback(() => {
		setTagState({});
	}, []);
	
	// Derived values
	const selectedCount = useMemo(
		() => Object.values(tagState).reduce((acc, set) => acc + set.size, 0),
		[tagState]
	);

	const hasTag = useCallback((tag: TagName, screeningId: ScreeningId) => {
		return tagState[tag]?.has(screeningId) || false;
	}, [tagState]);
	
	// Dummy logic for paid tags, replace with your paid-logic
	const paidTagNames: TagName[] = ['paid']; // Or fetch from config
	const paidSelectedCount = useMemo(
		() =>
			paidTagNames.reduce(
			(acc, tag) => acc + (tagState[tag]?.size || 0),
			0
		),
		[tagState, paidTagNames]
	);
	
	// Overlap analysis: screeningIds that exist in more than one tag set
	const overlaps = useMemo(() => {
		const idMap: Record<ScreeningId, TagName[]> = {};
		Object.entries(tagState).forEach(([tag, ids]) => {
			for (const id of ids) {
				if (!idMap[id]) idMap[id] = [];
				idMap[id].push(tag);
			}
		});
		// Map: tagName => list of overlapping screeningIds
		const overlapResult: Record<TagName, ScreeningId[]> = {};
		for (const [id, tags] of Object.entries(idMap)) {
			if (tags.length > 1) {
				tags.forEach(tag => {
					if (!overlapResult[tag]) overlapResult[tag] = [];
					overlapResult[tag].push(id);
				});
			}
		}
		return overlapResult;
	}, [tagState]);
	
	// Context value
	const value: TagContextType = {
		tagState,
		addTag,
		removeTag,
		hasTag,
		clearAllTags,
		selectedCount,
		paidSelectedCount,
		overlaps,
	};
	
	return (
		<TagContext.Provider value={value}>
		{children}
		</TagContext.Provider>
	);
};

// Helper for useContext
export const useTagContext = () => {
	const ctx = useContext(TagContext);
	if (!ctx) throw new Error('useTagContext must be used within a TagProvider.');
	return ctx;
};

export default TagContext;