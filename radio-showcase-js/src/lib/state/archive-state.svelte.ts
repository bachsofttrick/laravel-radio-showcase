import {
	MAX_YEAR,
	MIN_YEAR,
	dj,
	getInitialShow,
	getShowForYear,
} from '#lib/data/broadcasts.ts';
import type { BroadcastDj, BroadcastShow } from '#lib/types/radio.ts';

export const NAV_ITEMS = [
	{ label: 'Now Playing', icon: 'note', target: 'now-playing' },
	{ label: 'All Broadcasts', icon: 'tower', target: 'broadcast-log' },
	{ label: 'Stations & Tapes', icon: 'cassette', target: 'now-playing' },
	{ label: 'Tuning by Era (1989–2011)', icon: 'dial', target: 'era-tuner' },
	{ label: 'About / DJ Bio', icon: 'info', target: 'now-playing' },
	{ label: 'Saved Shows', icon: 'bookmark', target: 'broadcast-log' },
] as const;

export type NavLabel = (typeof NAV_ITEMS)[number]['label'];

const INITIAL_SHOW = getInitialShow();

export function formatClock(seconds: number): string {
	const safeSeconds = Math.max(0, Math.floor(seconds));
	const hours = Math.floor(safeSeconds / 3600);
	const minutes = Math.floor((safeSeconds % 3600) / 60);
	const secs = safeSeconds % 60;

	return [hours, minutes, secs]
		.map((part) => String(part).padStart(2, '0'))
		.join(':');
}

export function parseDuration(duration: string): number {
	return duration
		.split(':')
		.map((part) => Number.parseInt(part, 10) || 0)
		.reduce((total, part) => total * 60 + part, 0);
}

const MONTHS: Record<string, { short: string; long: string }> = {
	jan: { short: 'Jan', long: 'January' },
	feb: { short: 'Feb', long: 'February' },
	mar: { short: 'Mar', long: 'March' },
	apr: { short: 'Apr', long: 'April' },
	may: { short: 'May', long: 'May' },
	jun: { short: 'Jun', long: 'June' },
	jul: { short: 'Jul', long: 'July' },
	aug: { short: 'Aug', long: 'August' },
	sep: { short: 'Sep', long: 'September' },
	oct: { short: 'Oct', long: 'October' },
	nov: { short: 'Nov', long: 'November' },
	dec: { short: 'Dec', long: 'December' },
};

function parseDateParts(
	date: string,
): { month: { short: string; long: string }; day: number; year: string } | null {
	const match = /^([A-Za-z]{3,})\s+(\d{1,2}),\s*(\d{4})$/.exec(date.trim());

	if (!match) {
		return null;
	}

	const month = MONTHS[match[1].slice(0, 3).toLowerCase()];

	if (!month) {
		return null;
	}

	return { month, day: Number.parseInt(match[2], 10), year: match[3] };
}

export function formatLongDate(date: string): string {
	const parts = parseDateParts(date);

	if (!parts) {
		return date.toUpperCase();
	}

	return `${parts.month.long} ${parts.day}, ${parts.year}`.toUpperCase();
}

export function formatMonthYear(date: string): string {
	const parts = parseDateParts(date);

	if (!parts) {
		return date;
	}

	return `${parts.month.short} ${parts.year}`;
}

export function getSelectedYear(tunerYear: number): number {
	return Math.min(MAX_YEAR, Math.max(MIN_YEAR, Math.floor(tunerYear)));
}

function getCurrentTrackIndex(show: BroadcastShow): number {
	const foundIndex = show.tracks.findIndex((track) => track.isCurrent);

	return foundIndex === -1 ? 0 : foundIndex;
}

export function getTrackStartSeconds(
	show: BroadcastShow,
	trackIndex: number,
): number {
	const durations = show.tracks.map((track) => parseDuration(track.duration));
	const totalTrackSeconds = durations.reduce((sum, value) => sum + value, 0);
	const before = durations
		.slice(0, trackIndex)
		.reduce((sum, value) => sum + value, 0);

	if (totalTrackSeconds === 0) {
		return 0;
	}

	return Math.round((before / totalTrackSeconds) * show.totalSeconds);
}

export class ArchiveState {
	dj: BroadcastDj = dj;

	tunerYear = $state(INITIAL_SHOW.year);
	isPlaying = $state(false);
	elapsedSeconds = $state(INITIAL_SHOW.elapsedSeconds);
	volume = $state(0.8);
	isMuted = $state(false);
	isFavorite = $state(false);
	isShuffled = $state(false);
	isRepeat = $state(false);
	activeTrackIndex = $state(getCurrentTrackIndex(INITIAL_SHOW));
	searchQuery = $state('');
	activeNav = $state<NavLabel>('Now Playing');
	isQueueOpen = $state(false);

	selectedYear = $derived(getSelectedYear(this.tunerYear));
	show = $derived(getShowForYear(this.selectedYear));
	shortStation = $derived(this.show.station.replace(/\s+\d.*$/, ''));
	tracks = $derived(
		this.show.tracks.map((track, trackIndex) => ({
			...track,
			isCurrent: trackIndex === this.activeTrackIndex,
			sourceIndex: trackIndex,
		})),
	);
	filteredTracks = $derived.by(() => {
		const query = this.searchQuery.trim().toLowerCase();

		if (query === '') {
			return this.tracks;
		}

		return this.tracks.filter((track) =>
			`${track.title} ${track.station} ${track.date}`
				.toLowerCase()
				.includes(query),
		);
	});
	currentTrack = $derived(
		this.tracks[this.activeTrackIndex] ?? this.tracks[0],
	);
	currentTrackDate = $derived(this.currentTrack?.date ?? this.show.date);
	cassetteDate = $derived(formatMonthYear(this.currentTrackDate));
	displaySubtitle = $derived(this.show.subtitle);
	totalSeconds = $derived(this.show.totalSeconds);
	elapsedClock = $derived(formatClock(this.elapsedSeconds));
	totalClock = $derived(formatClock(this.totalSeconds));
	tunerCaption = $derived(
		`${formatLongDate(this.currentTrackDate)} · ${this.show.station.toUpperCase()}`,
	);

	private loadShow(year: number) {
		const nextShow = getShowForYear(year);

		this.elapsedSeconds = nextShow.elapsedSeconds;
		this.activeTrackIndex = getCurrentTrackIndex(nextShow);
	}

	setTunerYear(nextYear: number) {
		const clamped = Math.min(MAX_YEAR, Math.max(MIN_YEAR, nextYear));
		const previousYear = this.selectedYear;

		this.tunerYear = clamped;

		if (getSelectedYear(clamped) !== previousYear) {
			this.loadShow(getSelectedYear(clamped));
		}
	}

	togglePlay = () => {
		if (this.elapsedSeconds >= this.totalSeconds) {
			this.elapsedSeconds = 0;
		}

		this.isPlaying = !this.isPlaying;
	};

	tick() {
		if (!this.isPlaying) {
			return;
		}

		const next = this.elapsedSeconds + 1;

		if (next >= this.totalSeconds) {
			if (this.isRepeat) {
				this.elapsedSeconds = 0;
			} else {
				this.elapsedSeconds = this.totalSeconds;
				this.isPlaying = false;
			}

			return;
		}

		this.elapsedSeconds = next;
	}

	seek(seconds: number) {
		this.elapsedSeconds = Math.min(
			this.totalSeconds,
			Math.max(0, Math.round(seconds)),
		);
	}

	selectTrack(trackIndex: number) {
		const bounds = this.tracks.length;

		if (bounds === 0) {
			return;
		}

		const nextIndex = ((trackIndex % bounds) + bounds) % bounds;
		this.activeTrackIndex = nextIndex;
		this.elapsedSeconds = getTrackStartSeconds(this.show, nextIndex);
	}

	skipTrack(direction: 1 | -1) {
		this.selectTrack(this.activeTrackIndex + direction);
	}

	setVolume(nextVolume: number) {
		this.volume = Math.min(1, Math.max(0, nextVolume));

		if (this.volume > 0) {
			this.isMuted = false;
		}
	}

	toggleMute = () => {
		this.isMuted = !this.isMuted;
	};

	toggleFavorite = () => {
		this.isFavorite = !this.isFavorite;
	};

	toggleShuffle = () => {
		this.isShuffled = !this.isShuffled;
	};

	toggleRepeat = () => {
		this.isRepeat = !this.isRepeat;
	};

	setActiveNav(label: NavLabel, target: string) {
		this.activeNav = label;

		if (typeof document !== 'undefined') {
			document
				.getElementById(target)
				?.scrollIntoView({ behavior: 'smooth', block: 'start' });
		}
	}

	toggleQueue = () => {
		this.isQueueOpen = !this.isQueueOpen;
	};

	closeQueue = () => {
		this.isQueueOpen = false;
	};
}

export function createArchiveState(): ArchiveState {
	return new ArchiveState();
}
