import type {
	BroadcastDj,
	BroadcastShow,
	BroadcastTrack,
} from '#lib/types/radio.ts';

export const MIN_YEAR = 1989;
export const MAX_YEAR = 2011;
export const SEED_YEAR = 1997;

export const dj: BroadcastDj = {
	name: 'DJ BPX',
	isOnAir: true,
	avatarUrl: '/portrait.svg',
};

const STATION = 'Metro FM 104.5';
const SHORT_STATION = 'Metro FM';

const SHOW_TITLES = [
	'The Nightfly Sessions',
	'Midnight Static',
	'After Hours Club Mix',
	'Neon Reel Transmissions',
	'The Analog Hour',
];

const MONTHS = [
	'Jan',
	'Feb',
	'Mar',
	'Apr',
	'May',
	'Jun',
	'Jul',
	'Aug',
	'Sep',
	'Oct',
	'Nov',
	'Dec',
];

const DESCRIPTIONS = [
	'Early-morning static, vinyl deep cuts, and listener dedications carried across the AM and FM bands.',
	'Late-night analog broadcast featuring rare new wave imports, live Brooklyn listener call-ins, and uninterrupted reel-to-reel club transitions.',
	'After-hours club records, cassette-only edits, and warm tape hiss recorded straight from the studio board.',
	'Retro-futuristic synth selections, station IDs, and callers tuning in from payphones across the city.',
	'Warm broadcast reels, forgotten B-sides, and a live mix console running through the whole midnight block.',
];

const SEGMENT_THEMES = [
	{ genre: 'New Wave', artists: 'The Clash, New Order' },
	{ genre: 'Synth-Pop', artists: 'Depeche Mode, Pet Shop Boys' },
	{ genre: 'House & Club', artists: 'Frankie Knuckles, Larry Heard' },
	{ genre: 'Post-Punk', artists: 'Joy Division, Talking Heads' },
	{ genre: 'Ambient', artists: 'Brian Eno, Tangerine Dream' },
];

const CALLERS = [
	'Sarah from Brooklyn',
	'Danny from Queens',
	'Monica from Jersey',
	'Theo from the Bronx',
	'Lena from Staten Island',
];

const SEED_TRACKS: BroadcastTrack[] = [
	{
		index: '01.',
		title: 'Station ID & Intro · DJ BPX',
		date: 'Oct 14, 1997',
		station: 'Metro FM',
		duration: '02:15',
		isCurrent: false,
	},
	{
		index: '02.',
		title: 'New Wave Set: The Clash, New Order',
		date: 'Oct 14, 1997',
		station: 'Metro FM',
		duration: '24:30',
		isCurrent: false,
	},
	{
		index: '03.',
		title: 'The Nightfly Live Mix (Current Segment)',
		date: 'Oct 14, 1997',
		station: 'Metro FM',
		duration: '32:45',
		isCurrent: true,
	},
	{
		index: '04.',
		title: 'Caller Request: Sarah from Brooklyn',
		date: 'Oct 14, 1997',
		station: 'Metro FM',
		duration: '05:10',
		isCurrent: false,
	},
	{
		index: '05.',
		title: 'Synth-Pop & Club Beat Transition',
		date: 'Oct 14, 1997',
		station: 'Metro FM',
		duration: '18:20',
		isCurrent: false,
	},
];

function buildTracks(
	showTitle: string,
	date: string,
	seed: number,
): BroadcastTrack[] {
	const segment = SEGMENT_THEMES[seed % SEGMENT_THEMES.length];
	const nextSegment = SEGMENT_THEMES[(seed + 2) % SEGMENT_THEMES.length];
	const caller = CALLERS[seed % CALLERS.length];
	const currentIndex = 1 + (seed % 3);
	const specs: [string, string][] = [
		['02:15', 'Station ID & Intro · DJ BPX'],
		['24:30', `${segment.genre} Set: ${segment.artists}`],
		['32:45', `${showTitle} Live Mix (Current Segment)`],
		['05:10', `Caller Request: ${caller}`],
		['18:20', `${nextSegment.genre} & Club Beat Transition`],
	];

	return specs.map(([duration, title], trackIndex) => ({
		index: `${String(trackIndex + 1).padStart(2, '0')}.`,
		title,
		date,
		station: SHORT_STATION,
		duration,
		isCurrent: trackIndex === currentIndex,
	}));
}

function getSeedShow(): BroadcastShow {
	return {
		id: 'show-1997-10-14',
		title: 'The Nightfly Sessions',
		station: STATION,
		date: 'Oct 14, 1997',
		year: 1997.8,
		subtitle: 'DJ BPX · Live Mix & Call-ins · Oct 14, 1997',
		description:
			'Late-night analog broadcast featuring rare new wave imports, live Brooklyn listener call-ins, and uninterrupted reel-to-reel club transitions.',
		elapsedSeconds: 5080,
		totalSeconds: 9000,
		tracks: SEED_TRACKS.map((track) => ({ ...track })),
	};
}

export function getShowForYear(year: number): BroadcastShow {
	if (year === SEED_YEAR) {
		return getSeedShow();
	}

	const seed = Math.abs(year - MIN_YEAR);
	const station = STATION;
	const title = SHOW_TITLES[seed % SHOW_TITLES.length];
	const month = MONTHS[seed % MONTHS.length];
	const day = String(3 + ((seed * 7) % 25)).padStart(2, '0');
	const date = `${month} ${day}, ${year}`;
	const totalSeconds = 5400 + ((seed * 180) % 3600);
	const elapsedSeconds = Math.round(
		totalSeconds * (0.35 + (seed % 5) * 0.07),
	);

	return {
		id: `show-${year}`,
		title,
		station,
		date,
		year: year + 0.8,
		subtitle: `DJ BPX · Live Mix · ${date}`,
		description: DESCRIPTIONS[seed % DESCRIPTIONS.length],
		elapsedSeconds,
		totalSeconds,
		tracks: buildTracks(title, date, seed),
	};
}

export function getInitialShow(): BroadcastShow {
	return getShowForYear(SEED_YEAR);
}
