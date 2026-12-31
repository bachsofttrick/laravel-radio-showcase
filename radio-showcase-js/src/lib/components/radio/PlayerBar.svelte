<script lang="ts">
    import CassetteArt from '#lib/components/radio/CassetteArt.svelte';
    import Icon from '#lib/components/radio/Icon.svelte';
    import RangeSlider from '#lib/components/radio/RangeSlider.svelte';
    import type { ArchiveState } from '#lib/state/archive-state.svelte.ts';

    let { archive }: { archive: ArchiveState } = $props();

    const volumeValue = $derived(archive.isMuted ? 0 : archive.volume * 100);
    const effectiveVolume = $derived(archive.isMuted ? 0 : archive.volume);

    function handleVolumeInput(nextValue: number) {
        archive.setVolume(nextValue / 100);
    }
</script>

<footer
    class="flex h-[84px] shrink-0 items-center gap-4 border-t border-line bg-sidebar px-5"
>
    <div class="flex w-1/4 min-w-0 items-center gap-3">
        <div class="h-12 w-12 shrink-0">
            <CassetteArt
                station={archive.show.station}
                title={archive.show.title}
                date={archive.show.date}
                size="sm"
            />
        </div>
        <div class="min-w-0">
            <p class="truncate text-[13px] font-medium text-primary">
                Orange Media Network
            </p>
            <p class="truncate text-[12px] text-secondary">
                {archive.dj.name}
            </p>
        </div>
        <button
            type="button"
            aria-label={archive.isFavorite
                ? 'Remove from favorites'
                : 'Add to favorites'}
            aria-pressed={archive.isFavorite}
            onclick={archive.toggleFavorite}
            class="ml-1 shrink-0 rounded-full p-1.5 transition-colors hover:bg-white/10 {archive.isFavorite
                ? 'text-onair-text'
                : 'text-secondary'}"
        >
            <Icon
                name={archive.isFavorite ? 'heart-filled' : 'heart'}
                size={18}
            />
        </button>
    </div>

    <div class="flex w-2/4 min-w-0 flex-col items-center gap-1.5">
        <div class="flex items-center gap-4">
            <button
                type="button"
                aria-label="Shuffle"
                aria-pressed={archive.isShuffled}
                onclick={archive.toggleShuffle}
                class="rounded-full p-1 transition-colors hover:text-primary {archive.isShuffled
                    ? 'text-amber'
                    : 'text-secondary'}"
            >
                <Icon name="shuffle" size={17} />
            </button>
            <button
                type="button"
                aria-label="Previous track"
                onclick={() => archive.skipTrack(-1)}
                class="rounded-full p-1 text-secondary transition-colors hover:text-primary"
            >
                <Icon name="skip-back" size={20} />
            </button>
            <button
                type="button"
                aria-label={archive.isPlaying ? 'Pause' : 'Play'}
                onclick={archive.togglePlay}
                class="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-app transition-transform hover:scale-105 active:scale-95"
            >
                <Icon
                    name={archive.isPlaying ? 'pause' : 'play'}
                    size={18}
                />
            </button>
            <button
                type="button"
                aria-label="Next track"
                onclick={() => archive.skipTrack(1)}
                class="rounded-full p-1 text-secondary transition-colors hover:text-primary"
            >
                <Icon name="skip-forward" size={20} />
            </button>
            <button
                type="button"
                aria-label="Repeat"
                aria-pressed={archive.isRepeat}
                onclick={archive.toggleRepeat}
                class="rounded-full p-1 transition-colors hover:text-primary {archive.isRepeat
                    ? 'text-amber'
                    : 'text-secondary'}"
            >
                <Icon name="repeat" size={17} />
            </button>
        </div>

        <div class="flex w-full max-w-xl items-center gap-3">
            <span
                class="w-[68px] text-right font-mono text-[11px] text-secondary tabular-nums"
            >
                {archive.elapsedClock}
            </span>
            <div class="min-w-0 flex-1">
                <RangeSlider
                    value={archive.elapsedSeconds}
                    max={archive.totalSeconds}
                    label="Broadcast progress"
                    onInput={(nextValue: number) => archive.seek(nextValue)}
                />
            </div>
            <span
                class="w-[68px] font-mono text-[11px] text-secondary tabular-nums"
            >
                {archive.totalClock}
            </span>
        </div>
    </div>

    <div class="flex w-1/4 items-center justify-end gap-3">
        <button
            type="button"
            aria-label={archive.isMuted ? 'Unmute' : 'Mute'}
            onclick={archive.toggleMute}
            class="rounded-full p-1 text-secondary transition-colors hover:text-primary"
        >
            <Icon
                name={effectiveVolume === 0 ? 'mute' : 'volume'}
                size={18}
            />
        </button>
        <div class="w-20">
            <RangeSlider
                value={volumeValue}
                max={100}
                label="Volume"
                accent={false}
                onInput={handleVolumeInput}
            />
        </div>
        <button
            type="button"
            aria-label="Cast to device"
            class="hidden rounded-full p-1 text-secondary transition-colors hover:text-primary xl:block"
        >
            <Icon name="airplay" size={18} />
        </button>
        <button
            type="button"
            aria-label="Audio output"
            class="hidden rounded-full p-1 text-secondary transition-colors hover:text-primary xl:block"
        >
            <Icon name="headphones" size={18} />
        </button>
        <button
            type="button"
            aria-label="Queue"
            aria-pressed={archive.isQueueOpen}
            onclick={archive.toggleQueue}
            class="rounded-full p-1 transition-colors hover:text-primary {archive.isQueueOpen
                ? 'text-amber'
                : 'text-secondary'}"
        >
            <Icon name="queue" size={18} />
        </button>
        <button
            type="button"
            aria-label="Fullscreen"
            class="hidden rounded-full p-1 text-secondary transition-colors hover:text-primary xl:block"
        >
            <Icon name="fullscreen" size={18} />
        </button>
    </div>
</footer>
