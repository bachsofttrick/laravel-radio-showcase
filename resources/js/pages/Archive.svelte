<script lang="ts">
    import AppHead from '@/components/AppHead.svelte';
    import DesktopShell from '@/components/radio/DesktopShell.svelte';
    import MobileNowPlaying from '@/components/radio/MobileNowPlaying.svelte';
    import { createArchiveState } from '@/lib/archive-state.svelte';
    import type { BackendTrack, BroadcastDj } from '@/types/radio';

    let { tracks = [], dj }: { tracks?: BackendTrack[]; dj?: BroadcastDj } =
        $props();

    const archive = createArchiveState(tracks, dj);

    let audioEl: HTMLAudioElement | undefined;

    $effect(() => {
        if (!audioEl) {
            return;
        }

        const url = archive.tracks[archive.activeTrackIndex]?.url;
        if (url && audioEl.src !== url) {
            audioEl.src = url;
            audioEl.load();
            if (archive.isPlaying) {
                void audioEl.play().catch(() => {});
            }
        }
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

    $effect(() => {
        if (!archive.isPlaying) {
            return;
        }

        const timer = window.setInterval(() => {
            archive.tick();
        }, 1000);

        return () => window.clearInterval(timer);
    });
</script>

<AppHead title="The Nightfly Sessions">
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

<audio bind:this={audioEl} onended={handleEnded}></audio>

<DesktopShell {archive} />
<MobileNowPlaying {archive} />