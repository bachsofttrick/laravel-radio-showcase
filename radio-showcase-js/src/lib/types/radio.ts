export interface BroadcastTrack {
    index: string;
    title: string;
    date: string;
    station: string;
    duration: string;
    isCurrent: boolean;
    url?: string;
}

export interface BackendTrack {
    title: string;
    url: string;
    duration?: string;
    date?: string;
    station?: string;
    isCurrent?: boolean;
}

export interface BroadcastDj {
    name: string;
    isOnAir: boolean;
    avatarUrl: string;
}

export interface BroadcastShow {
    id: string;
    title: string;
    station: string;
    date: string;
    year: number;
    subtitle: string;
    description: string;
    elapsedSeconds: number;
    totalSeconds: number;
    tracks: BroadcastTrack[];
}
