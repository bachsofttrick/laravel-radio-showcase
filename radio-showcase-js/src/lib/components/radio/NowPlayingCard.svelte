<script lang="ts">
    import CassetteArt from '#lib/components/radio/CassetteArt.svelte';
    import VuMeter from '#lib/components/radio/VuMeter.svelte';
    import type { ArchiveState } from '#lib/state/archive-state.svelte.ts';
    import { getSelectedYear } from '#lib/state/archive-state.svelte.ts';

    let { archive }: { archive: ArchiveState } = $props();

    const activeTrack = $derived(
        Math.min(archive.activeTrackIndex, archive.tracks.length - 1),
    );
    const partLabel = $derived(
        `PART ${String(activeTrack + 1).padStart(2, '0')} / ${String(archive.tracks.length).padStart(2, '0')}`,
    );
    const eraLabel = $derived(String(getSelectedYear(archive.tunerYear)));
</script>

<section
    id="now-playing"
    class="rounded-xl border border-line bg-card p-5"
    aria-label="Now playing"
>
    <div class="flex flex-col gap-5 xl:flex-row xl:items-center">
        <div class="flex min-w-0 flex-1 items-center gap-5">
            <div class="h-24 w-24 shrink-0">
                <CassetteArt
                    station={archive.show.station}
                    title={archive.show.title}
                    date={archive.currentTrackDate}
                    size="md"
                />
            </div>

            <div class="min-w-0 flex-1">
                <div class="flex items-center gap-2">
                    <h2
                        class="truncate text-[22px] leading-tight font-semibold text-primary"
                    >
                        {archive.show.title}
                    </h2>
                    <span
                        class="shrink-0 rounded-md border border-line px-2 py-0.5 font-mono text-[10px] tracking-wider text-secondary"
                    >
                        {eraLabel}
                    </span>
                </div>

                <p
                    class="mt-1.5 font-mono text-[18px] font-medium tracking-tight text-primary tabular-nums"
                >
                    {archive.elapsedClock}
                    <span class="text-muted"> / </span>
                    <span class="text-secondary">{archive.totalClock}</span>
                </p>

                <p class="mt-1 text-[12px] text-secondary">
                    {archive.displaySubtitle}
                </p>
                <p class="mt-2 line-clamp-2 text-[13px] text-secondary/90">
                    {archive.show.description}
                </p>
            </div>
        </div>

        <div
            class="flex shrink-0 items-center gap-3 rounded-lg border border-line bg-[#161616] p-3"
        >
            <div class="flex flex-col items-center gap-1">
                <div class="h-[52px] w-[92px]">
                    <VuMeter
                        class="h-full w-full"
                        channel="L"
                        isPlaying={archive.isPlaying}
                    />
                </div>
                <span
                    class="font-mono text-[9px] tracking-[0.16em] text-muted uppercase"
                >
                    L
                </span>
            </div>
            <div class="flex flex-col items-center gap-1">
                <div class="h-[52px] w-[92px]">
                    <VuMeter
                        class="h-full w-full"
                        channel="R"
                        isPlaying={archive.isPlaying}
                    />
                </div>
                <span
                    class="font-mono text-[9px] tracking-[0.16em] text-muted uppercase"
                >
                    R
                </span>
            </div>
            <div class="hidden pl-1 sm:block">
                <p
                    class="font-mono text-[9px] tracking-[0.16em] text-muted uppercase"
                >
                    {partLabel}
                </p>
                <p class="mt-1 text-[11px] text-secondary">
                    Stereo broadcast
                </p>
            </div>
        </div>
    </div>
</section>
