<script lang="ts">
    import DesktopShell from '#lib/components/radio/DesktopShell.svelte';
    import MobileNowPlaying from '#lib/components/radio/MobileNowPlaying.svelte';
    import { createArchiveState } from '#lib/state/archive-state.svelte.ts';
    import { untrack } from 'svelte';
    import type { BackendTrack } from '#lib/types/radio.ts';
    import { dj as djProfile } from '#lib/data/broadcasts.ts';

    const tracks: BackendTrack[] = [
        { title: 'Season 1 - Episode 1', url: 'https://radio-src.lesteuai.com/s1e1.mp3', date: 'Nov 1, 2024', station: 'Orange Media Network, KBVR', isCurrent: true },
        { title: 'Season 1 - Episode 2', url: 'https://radio-src.lesteuai.com/s1e2.mp3', date: 'Nov 8, 2024', station: 'Orange Media Network, KBVR', isCurrent: false },
        { title: 'Season 1 - Episode 3', url: 'https://radio-src.lesteuai.com/s1e3.mp3', date: 'Nov 15, 2024', station: 'Orange Media Network, KBVR', isCurrent: false },
        { title: 'Season 1 - Episode 4', url: 'https://radio-src.lesteuai.com/s1e4.mp3', date: 'Nov 22, 2024', station: 'Orange Media Network, KBVR', isCurrent: false },
        { title: 'Season 1 - Episode 5', url: 'https://radio-src.lesteuai.com/s1e5.mp3', date: 'Nov 29, 2024', station: 'Orange Media Network, KBVR', isCurrent: false },
    ];

    const defaultTrackIndex = 0;

    const archive = createArchiveState(
        untrack(() => tracks),
        untrack(() => djProfile),
        untrack(() => defaultTrackIndex),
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

<svelte:head>
    <title>Orange Media Network</title>
    <meta
        name="description"
        content="Broadcast archive and analog audio player for Orange Media Network on KBVR."
    />
</svelte:head>

<audio
    bind:this={audioEl}
    onended={handleEnded}
    ontimeupdate={handleTimeUpdate}
    onloadedmetadata={handleLoadedMetadata}
></audio>

<DesktopShell {archive} />
<MobileNowPlaying {archive} />
