<script lang="ts">
    import EraTuner from '@/components/radio/EraTuner.svelte';
    import NowPlayingCard from '@/components/radio/NowPlayingCard.svelte';
    import PlayerBar from '@/components/radio/PlayerBar.svelte';
    import Sidebar from '@/components/radio/Sidebar.svelte';
    import TrackList from '@/components/radio/TrackList.svelte';
    import VuMeter from '@/components/radio/VuMeter.svelte';
    import type { ArchiveState } from '@/lib/archive-state.svelte';
    import { getSelectedYear } from '@/lib/archive-state.svelte';

    let { archive }: { archive: ArchiveState } = $props();

    const tunerCaption = $derived(
        `${archive.show.date.toUpperCase()} · ${archive.show.station.toUpperCase()}`,
    );
    const selectedYear = $derived(getSelectedYear(archive.tunerYear));
</script>

<div
    class="hidden h-screen overflow-hidden bg-app text-primary lg:grid lg:grid-cols-[240px_minmax(0,1fr)]"
>
    <Sidebar {archive} />

    <div class="flex min-h-0 min-w-0 flex-col">
        <main class="min-h-0 flex-1 overflow-y-auto scrollbar-thin-dark">
            <div id="home" class="mx-auto flex max-w-[1180px] flex-col gap-5 px-8 py-6">
                <p class="text-[12px] text-muted">
                    Broadcast Archive
                    <span class="mx-1">›</span>
                    <span class="text-secondary"
                        >{selectedYear} {archive.show.station}</span
                    >
                </p>

                <header class="flex items-start justify-between gap-4">
                    <div class="min-w-0">
                        <h1
                            class="text-[28px] leading-tight font-bold tracking-wide text-primary uppercase"
                        >
                            Orange Media Network
                        </h1>
                        <p class="mt-1 text-[13px] text-secondary">
                            {archive.displaySubtitle}
                        </p>
                    </div>
                    <div class="h-11 w-[72px] shrink-0" aria-hidden="true">
                        <VuMeter
                            class="h-full w-full"
                            channel="mini"
                            isPlaying={archive.isPlaying}
                        />
                    </div>
                </header>

                <section id="era-tuner" aria-label="Analog era tuner">
                    <EraTuner
                        value={archive.tunerYear}
                        caption={tunerCaption}
                        onChange={(year) => archive.setTunerYear(year)}
                    />
                </section>

                <NowPlayingCard {archive} />

                <section
                    id="broadcast-log"
                    class="flex flex-col gap-3"
                    aria-label="Broadcast log"
                >
                    <div class="flex items-center justify-between">
                        <h2
                            class="text-[12px] font-medium tracking-wide text-secondary uppercase"
                        >
                            Broadcast Log
                        </h2>
                        <span class="font-mono text-[11px] text-muted">
                            {archive.filteredTracks.length} segments
                        </span>
                    </div>
                    <TrackList
                        tracks={archive.filteredTracks}
                        isPlaying={archive.isPlaying}
                        onSelect={(trackIndex) =>
                            archive.selectTrack(trackIndex)}
                    />
                </section>
            </div>
        </main>

        <PlayerBar {archive} />
    </div>
</div>
