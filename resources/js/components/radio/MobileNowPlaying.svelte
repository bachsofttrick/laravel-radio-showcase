<script lang="ts">
    import CassetteArt from '@/components/radio/CassetteArt.svelte';
    import EraTuner from '@/components/radio/EraTuner.svelte';
    import Icon from '@/components/radio/Icon.svelte';
    import OnAirBadge from '@/components/radio/OnAirBadge.svelte';
    import RangeSlider from '@/components/radio/RangeSlider.svelte';
    import TrackList from '@/components/radio/TrackList.svelte';
    import type { ArchiveState } from '@/lib/archive-state.svelte';

    let { archive }: { archive: ArchiveState } = $props();

    let isCollapsed = $state(false);
    const effectiveVolume = $derived(archive.isMuted ? 0 : archive.volume);

    function handleVolumeInput(nextValue: number) {
        archive.setVolume(nextValue / 100);
    }
</script>

<div
    class="relative flex h-[100dvh] flex-col overflow-hidden bg-app text-primary lg:hidden"
>
    <header class="flex shrink-0 items-center justify-between px-5 pt-4 pb-2">
        <button
            type="button"
            aria-label={isCollapsed ? 'Expand player' : 'Minimize player'}
            aria-pressed={isCollapsed}
            onclick={() => (isCollapsed = !isCollapsed)}
            class="flex h-9 w-9 items-center justify-center rounded-full text-secondary transition-colors hover:bg-white/10 hover:text-primary"
        >
            <span
                class="inline-flex transition-transform {isCollapsed
                    ? 'rotate-180'
                    : ''}"
            >
                <Icon name="chevron-down" size={22} />
            </span>
        </button>
        <div class="text-center leading-tight">
            <p
                class="text-[10px] font-medium tracking-[0.18em] text-muted uppercase"
            >
                Now Playing
            </p>
            <p
                class="text-[13px] font-bold tracking-wide text-primary uppercase"
            >
                Radio Archive
            </p>
        </div>
        <div class="flex justify-end">
            {#if archive.dj.isOnAir}
                <OnAirBadge compact />
            {:else}
                <span class="w-9"></span>
            {/if}
        </div>
    </header>

    <div
        class="flex min-h-0 flex-1 flex-col justify-between overflow-y-auto px-5 pb-2 scrollbar-thin-dark"
    >
        {#if !isCollapsed}
            <div class="flex flex-1 flex-col items-center justify-center py-4">
                <div class="aspect-square w-full max-w-[320px]">
                    <CassetteArt
                        station={archive.show.station}
                        title={archive.show.title}
                        date={archive.show.date}
                        size="lg"
                    />
                </div>
            </div>

            <div class="pt-1 pb-3">
                <EraTuner
                    compact
                    value={archive.tunerYear}
                    onChange={(year) => archive.setTunerYear(year)}
                />
            </div>
        {/if}

        <div class="flex items-start justify-between gap-3 pt-2">
            <div class="min-w-0">
                <h1
                    class="line-clamp-2 text-[16px] leading-snug font-semibold text-primary"
                >
                    {archive.show.title} ({archive.show.date})
                </h1>
                <p class="mt-0.5 truncate text-[13px] text-secondary">
                    DJ Marcus Vance · {archive.show.station}
                </p>
            </div>
            <div class="flex shrink-0 items-center gap-1">
                <button
                    type="button"
                    aria-label={archive.isFavorite
                        ? 'Remove from favorites'
                        : 'Add to favorites'}
                    aria-pressed={archive.isFavorite}
                    onclick={archive.toggleFavorite}
                    class="rounded-full p-2 transition-colors hover:bg-white/10 {archive.isFavorite
                        ? 'text-onair-text'
                        : 'text-secondary'}"
                >
                    <Icon
                        name={archive.isFavorite ? 'heart-filled' : 'heart'}
                        size={20}
                    />
                </button>
                <button
                    type="button"
                    aria-label="Download broadcast"
                    class="rounded-full p-2 text-secondary transition-colors hover:bg-white/10 hover:text-primary"
                >
                    <Icon name="download" size={20} />
                </button>
            </div>
        </div>

        <div class="pt-4">
            <RangeSlider
                value={archive.elapsedSeconds}
                max={archive.show.totalSeconds}
                label="Broadcast progress"
                onInput={(nextValue) => archive.seek(nextValue)}
            />
            <div
                class="mt-1.5 flex justify-between font-mono text-[11px] text-secondary tabular-nums"
            >
                <span>{archive.elapsedClock}</span>
                <span>{archive.totalClock}</span>
            </div>

            <div class="mt-4 flex items-center justify-center gap-6">
                <button
                    type="button"
                    aria-label="Shuffle"
                    aria-pressed={archive.isShuffled}
                    onclick={archive.toggleShuffle}
                    class="rounded-full p-2 transition-colors {archive.isShuffled
                        ? 'text-amber'
                        : 'text-secondary'}"
                >
                    <Icon name="shuffle" size={20} />
                </button>
                <button
                    type="button"
                    aria-label="Previous track"
                    onclick={() => archive.skipTrack(-1)}
                    class="rounded-full p-2 text-primary transition-colors hover:bg-white/10"
                >
                    <Icon name="skip-back" size={26} />
                </button>
                <button
                    type="button"
                    aria-label={archive.isPlaying ? 'Pause' : 'Play'}
                    onclick={archive.togglePlay}
                    class="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-app shadow-lg transition-transform active:scale-95"
                >
                    <Icon
                        name={archive.isPlaying ? 'pause' : 'play'}
                        size={24}
                    />
                </button>
                <button
                    type="button"
                    aria-label="Next track"
                    onclick={() => archive.skipTrack(1)}
                    class="rounded-full p-2 text-primary transition-colors hover:bg-white/10"
                >
                    <Icon name="skip-forward" size={26} />
                </button>
                <button
                    type="button"
                    aria-label="Repeat"
                    aria-pressed={archive.isRepeat}
                    onclick={archive.toggleRepeat}
                    class="rounded-full p-2 transition-colors {archive.isRepeat
                        ? 'text-amber'
                        : 'text-secondary'}"
                >
                    <Icon name="repeat" size={20} />
                </button>
            </div>
        </div>

        <div class="flex items-center gap-3 pt-4">
            <button
                type="button"
                aria-label={archive.isMuted ? 'Unmute' : 'Mute'}
                onclick={archive.toggleMute}
                class="rounded-full p-1.5 text-secondary"
            >
                <Icon name="headphones" size={18} />
            </button>
            <div class="min-w-0 flex-1">
                <RangeSlider
                    value={effectiveVolume * 100}
                    max={100}
                    label="Volume"
                    accent={false}
                    onInput={handleVolumeInput}
                />
            </div>
            <button
                type="button"
                aria-label="Queue"
                aria-pressed={archive.isQueueOpen}
                onclick={archive.toggleQueue}
                class="rounded-full p-1.5 transition-colors {archive.isQueueOpen
                    ? 'text-amber'
                    : 'text-secondary'}"
            >
                <Icon name="list" size={20} />
            </button>
        </div>
    </div>

    <button
        type="button"
        onclick={archive.toggleQueue}
        class="flex shrink-0 items-center justify-center gap-2 border-t border-line bg-sidebar px-5 py-3.5 text-[12px] font-medium tracking-wide text-secondary"
        aria-expanded={archive.isQueueOpen}
    >
        <span class="uppercase">Up Next / Broadcast Log</span>
        <Icon name="chevron-up" size={16} />
    </button>

    {#if archive.isQueueOpen}
        <div
            class="absolute inset-0 z-30 flex flex-col justify-end bg-black/60"
            role="presentation"
            onclick={(event) => {
                if (event.target === event.currentTarget) {
                    archive.toggleQueue();
                }
            }}
        >
            <div
                class="flex max-h-[78dvh] flex-col rounded-t-2xl border-t border-line bg-sidebar"
                role="dialog"
                aria-label="Broadcast log"
            >
                <div class="flex items-center justify-between px-5 pt-4 pb-3">
                    <div>
                        <p
                            class="text-[10px] font-medium tracking-[0.18em] text-muted uppercase"
                        >
                            Up Next
                        </p>
                        <h2 class="text-[15px] font-semibold text-primary">
                            Broadcast Log · {archive.show.date}
                        </h2>
                    </div>
                    <button
                        type="button"
                        aria-label="Close broadcast log"
                        onclick={archive.toggleQueue}
                        class="rounded-full p-2 text-secondary hover:bg-white/10 hover:text-primary"
                    >
                        <Icon name="chevron-down" size={20} />
                    </button>
                </div>
                <div class="overflow-y-auto px-4 pb-5 scrollbar-thin-dark">
                    <TrackList
                        tracks={archive.filteredTracks}
                        isPlaying={archive.isPlaying}
                        onSelect={(trackIndex) => archive.selectTrack(trackIndex)}
                    />
                </div>
            </div>
        </div>
    {/if}
</div>
