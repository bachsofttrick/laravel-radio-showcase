<script lang="ts">
	import DesktopShell from '#lib/components/radio/DesktopShell.svelte';
	import MobileNowPlaying from '#lib/components/radio/MobileNowPlaying.svelte';
	import { createArchiveState } from '#lib/state/archive-state.svelte.ts';

	const archive = createArchiveState();

	$effect(() => {
		if (!archive.isPlaying) {
			return;
		}

		const interval = window.setInterval(() => archive.tick(), 1000);

		return () => window.clearInterval(interval);
	});
</script>

<svelte:head>
	<title>The Nightfly Sessions · Radio Archive</title>
	<meta
		name="description"
		content="Broadcast archive and analog audio player for The Nightfly Sessions on Metro FM 104.5."
	/>
</svelte:head>

<DesktopShell {archive} />
<MobileNowPlaying {archive} />
