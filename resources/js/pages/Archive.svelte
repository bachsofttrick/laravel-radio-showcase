<script lang="ts">
    import AppHead from '@/components/AppHead.svelte';
    import DesktopShell from '@/components/radio/DesktopShell.svelte';
    import MobileNowPlaying from '@/components/radio/MobileNowPlaying.svelte';
    import { createArchiveState } from '@/lib/archive-state.svelte';
    import { untrack } from 'svelte';
    import type { BackendTrack, BroadcastDj } from '@/types/radio';

    let {
        tracks = [],
        dj,
        defaultTrackIndex,
        currentTrackIndex,
        activeTrackIndex: propActiveTrackIndex,
        defaultTrack,
    }: {
        tracks?: BackendTrack[];
        dj?: BroadcastDj;
        defaultTrackIndex?: number;
        currentTrackIndex?: number;
        activeTrackIndex?: number;
        defaultTrack?: number;
    } = $props();

    const resolvedDefaultTrackIndex = untrack(
        () =>
            defaultTrackIndex ??
            currentTrackIndex ??
            propActiveTrackIndex ??
            defaultTrack,
    );

    // Read the page props once, without tracking them as dependencies.
    // The archive state is initialized from these values and keeps its own state.
    const archive = createArchiveState(
        untrack(() => tracks),
        untrack(() => dj),
        untrack(() => resolvedDefaultTrackIndex),
    );

    let audioEl: HTMLAudioElement | undefined;

    $effect(() => {
        if (!audioEl) {
            return;
        }

        const url = archive.tracks[archive.activeTrackIndex]?.url;
        if (!url) {
            return;
        }

        const resolvedUrl =
            typeof window !== 'undefined'
                ? new URL(url, window.location.origin).href
                : url;

        if (audioEl.src !== resolvedUrl) {
            audioEl.src = url;
            audioEl.load();
            archive.setElapsed(0);
            if (archive.isPlaying) {
                void audioEl.play().catch(() => {});
            }
        }
    });

    $effect(() => {
        if (!audioEl) {
            return;
        }

        const target = archive.pendingSeekSeconds;
        if (target === null) {
            return;
        }

        audioEl.currentTime = target;
        archive.clearPendingSeek();
    });

    $effect(() => {
        if (!audioEl) {
            return;
        }
        audioEl.volume = archive.isMuted ? 0 : archive.volume;
    });

    $effect(() => {
        if (!audioEl) {
            return;
        }
        if (archive.isPlaying) {
            void audioEl.play().catch(() => {});
        } else {
            audioEl.pause();
        }
    });

    function handleEnded() {
        archive.skipTrack(1);
    }

    function handleTimeUpdate() {
        if (!audioEl) {
            return;
        }
        archive.setElapsed(audioEl.currentTime);
    }

    function handleLoadedMetadata() {
        if (!audioEl) {
            return;
        }
        archive.setTrackDuration(
            archive.activeTrackIndex,
            audioEl.duration,
        );
        archive.setElapsed(audioEl.currentTime);
    }
</script>

<AppHead title="Orange Media Network">
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossorigin="anonymous"
    />
    <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=block"
        rel="stylesheet"
    />
</AppHead>

<audio
        bind:this={audioEl}
        onended={handleEnded}
        ontimeupdate={handleTimeUpdate}
        onloadedmetadata={handleLoadedMetadata}
    ></audio>

<DesktopShell {archive} />
<MobileNowPlaying {archive} />