import {
    MAX_YEAR,
    MIN_YEAR,
    dj,
    getInitialShow,
    getShowForYear,
} from '#lib/data/broadcasts.ts';
import type { BackendTrack, BroadcastDj, BroadcastShow } from '#lib/types/radio.ts';

export const NAV_ITEMS = [
    { label: 'Now Playing', icon: 'note', target: 'home' },
    { label: 'Tuning', icon: 'dial', target: 'era-tuner' },
    { label: 'All Broadcasts', icon: 'tower', target: 'broadcast-log' },
    { label: 'About / DJ Bio', icon: 'info', target: 'now-playing' },
] as const;

export type NavLabel = (typeof NAV_ITEMS)[number]['label'];

export function formatDuration(seconds: number): string {
    if (!Number.isFinite(seconds) || seconds < 0) {
        return '00:00';
    }

    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);

    return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function parseDuration(duration: string): number {
    return duration
        .split(':')
        .map((part) => Number.parseInt(part, 10) || 0)
        .reduce((total, part) => total * 60 + part, 0);
}

export function formatClock(seconds: number): string {
    const safeSeconds = Math.max(0, Math.floor(seconds));
    const hours = Math.floor(safeSeconds / 3600);
    const minutes = Math.floor((safeSeconds % 3600) / 60);
    const secs = safeSeconds % 60;

    return [hours, minutes, secs]
        .map((part) => String(part).padStart(2, '0'))
        .join(':');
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
    dj: BroadcastDj;
    backendTracks = $state<BackendTrack[]>([]);
    durations = $state<Record<number, string>>({});

    tunerYear = $state(getInitialShow().year);
    isPlaying = $state(false);
    elapsedSeconds = $state(0);
    pendingSeekSeconds = $state<number | null>(null);
    volume = $state(0.8);
    isMuted = $state(false);
    isFavorite = $state(false);
    isShuffled = $state(false);
    isRepeat = $state(false);
    activeTrackIndex = $state(0);
    defaultTrackIndex = $state(0);
    searchQuery = $state('');
    activeNav = $state<NavLabel>('Now Playing');
    isQueueOpen = $state(false);

    constructor(
        tracks: BackendTrack[] = [],
        djProfile: BroadcastDj = dj,
        defaultTrackIndex?: number,
    ) {
        this.dj = djProfile;
        this.backendTracks = tracks;

        const backendDefault = tracks.findIndex(
            (track) => track.isCurrent === true,
        );
        this.defaultTrackIndex =
            backendDefault !== -1
                ? backendDefault
                : (defaultTrackIndex ?? 0);
        this.activeTrackIndex = this.defaultTrackIndex;

        tracks.forEach((track, index) => {
            if (track.duration) {
                this.durations[index] = track.duration;

                return;
            }

            this.loadDuration(track.url, index);
        });
    }

    private loadDuration(url: string, index: number) {
        if (typeof window === 'undefined') {
            return;
        }

        const audio = new Audio();
        audio.preload = 'metadata';
        audio.src = url;

        const handleLoaded = () => {
            this.durations[index] = formatDuration(audio.duration);
            cleanup();
        };
        const handleError = () => {
            this.durations[index] = '00:00';
            cleanup();
        };
        const cleanup = () => {
            audio.removeEventListener('loadedmetadata', handleLoaded);
            audio.removeEventListener('error', handleError);
        };

        audio.addEventListener('loadedmetadata', handleLoaded);
        audio.addEventListener('error', handleError);
    }

    selectedYear = $derived(getSelectedYear(this.tunerYear));
    show = $derived(getShowForYear(this.selectedYear));
    tracks = $derived(
        this.backendTracks.length > 0
            ? this.backendTracks.map((track, trackIndex) => ({
                  index: `${String(trackIndex + 1).padStart(2, '0')}.`,
                  title: track.title,
                  date: track.date ?? this.show.date,
                  station:
                      track.station ??
                      this.show.station.replace(/\s+\d.*$/, ''),
                  duration:
                      track.duration ?? this.durations[trackIndex] ?? '00:00',
                  isCurrent: trackIndex === this.activeTrackIndex,
                  sourceIndex: trackIndex,
                  url: track.url,
              }))
            : this.show.tracks.map((track, trackIndex) => ({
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
    currentTrackDate = $derived(
        this.currentTrack?.date ?? this.show.date,
    );
    displaySubtitle = $derived(
        `DJ BPX · Live Mix · ${this.currentTrackDate}`,
    );
    totalSeconds = $derived(
        parseDuration(this.currentTrack?.duration ?? '00:00'),
    );
    elapsedClock = $derived(formatClock(this.elapsedSeconds));
    totalClock = $derived(formatClock(this.totalSeconds));
    progressPercent = $derived(
        this.totalSeconds > 0
            ? Math.min(100, (this.elapsedSeconds / this.totalSeconds) * 100)
            : 0,
    );

    private loadShow(year: number) {
        const nextShow = getShowForYear(year);

        this.elapsedSeconds = 0;
        this.pendingSeekSeconds = null;
        this.activeTrackIndex =
            this.backendTracks.length > 0
                ? this.defaultTrackIndex
                : getCurrentTrackIndex(nextShow);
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
        this.isPlaying = !this.isPlaying;
    };

    seek(seconds: number) {
        const total = this.totalSeconds;
        const clamped =
            total > 0
                ? Math.min(total, Math.max(0, Math.round(seconds)))
                : Math.max(0, Math.round(seconds));

        this.elapsedSeconds = clamped;
        this.pendingSeekSeconds = clamped;
    }

    selectTrack(trackIndex: number) {
        const bounds = this.tracks.length;

        if (bounds === 0) {
            return;
        }

        this.activeTrackIndex = ((trackIndex % bounds) + bounds) % bounds;
        this.elapsedSeconds = 0;
        this.pendingSeekSeconds = null;
        this.isPlaying = true;
    }

    setElapsed(seconds: number) {
        this.elapsedSeconds = Math.max(0, seconds);
    }

    setTrackDuration(trackIndex: number, seconds: number) {
        if (this.backendTracks.length === 0) {
            return;
        }

        this.durations[trackIndex] = formatDuration(seconds);
    }

    clearPendingSeek() {
        this.pendingSeekSeconds = null;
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

export function createArchiveState(
    tracks: BackendTrack[] = [],
    djProfile?: BroadcastDj,
    defaultTrackIndex?: number,
): ArchiveState {
    return new ArchiveState(tracks, djProfile, defaultTrackIndex);
}
