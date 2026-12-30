<script lang="ts">
    import AppHead from '@/components/AppHead.svelte';
    import DesktopShell from '@/components/radio/DesktopShell.svelte';
    import MobileNowPlaying from '@/components/radio/MobileNowPlaying.svelte';
    import { createArchiveState } from '@/lib/archive-state.svelte';

    const archive = createArchiveState();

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

<DesktopShell {archive} />
<MobileNowPlaying {archive} />
