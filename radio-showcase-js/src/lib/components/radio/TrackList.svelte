<script lang="ts">
    import Icon from '#lib/components/radio/Icon.svelte';
    import type { BroadcastTrack } from '#lib/types/radio.ts';

    type ListedTrack = BroadcastTrack & { sourceIndex?: number };

    let {
        tracks,
        isPlaying,
        onSelect,
        emptyMessage = 'No broadcasts match your search.',
    }: {
        tracks: ListedTrack[];
        isPlaying: boolean;
        onSelect: (trackIndex: number) => void;
        emptyMessage?: string;
    } = $props();

    function resolveSourceIndex(track: ListedTrack, position: number): number {
        return track.sourceIndex ?? position;
    }
</script>

<div class="overflow-hidden rounded-xl border border-line bg-card">
    <div class="overflow-x-auto">
        <table class="w-full min-w-[560px] border-collapse text-left">
            <thead>
                <tr
                    class="border-b border-line text-[12px] font-medium text-secondary"
                >
                    <th class="w-12 px-4 py-3 text-right font-medium">#</th>
                    <th class="px-3 py-3 font-medium">Title</th>
                    <th class="px-3 py-3 font-medium">Broadcast Date</th>
                    <th class="px-3 py-3 font-medium">Station</th>
                    <th class="w-24 px-4 py-3 text-right font-medium">
                        Duration
                    </th>
                </tr>
            </thead>
            <tbody>
                {#if tracks.length === 0}
                    <tr>
                        <td
                            colspan="5"
                            class="px-4 py-8 text-center text-[13px] text-secondary"
                        >
                            {emptyMessage}
                        </td>
                    </tr>
                {:else}
                    {#each tracks as track, position (track.index)}
                        <tr
                            class="group cursor-pointer border-b border-line/60 transition-colors last:border-b-0 {track.isCurrent
                                ? 'bg-row-active'
                                : 'hover:bg-white/5'}"
                            onclick={() =>
                                onSelect(resolveSourceIndex(track, position))}
                        >
                            <td class="relative px-4 py-3 text-right">
                                {#if track.isCurrent}
                                    <span
                                        class="absolute top-0 bottom-0 left-0 w-0.5 bg-amber"
                                    ></span>
                                {/if}
                                <span
                                    class="font-mono text-[12px] {track.isCurrent
                                        ? 'text-amber'
                                        : 'text-muted'}"
                                >
                                    {track.index}
                                </span>
                            </td>
                            <td class="px-3 py-3">
                                <div class="flex items-center gap-2">
                                    {#if track.isCurrent}
                                        <span
                                            class="inline-flex text-amber"
                                            aria-hidden="true"
                                        >
                                            <Icon
                                                name={isPlaying
                                                    ? 'volume'
                                                    : 'play'}
                                                size={14}
                                            />
                                        </span>
                                    {/if}
                                    <button
                                        type="button"
                                        onclick={(event) => {
                                            event.stopPropagation();
                                            onSelect(
                                                resolveSourceIndex(
                                                    track,
                                                    position,
                                                ),
                                            );
                                        }}
                                        class="truncate text-left text-[14px] {track.isCurrent
                                            ? 'font-medium text-primary'
                                            : 'text-[#D4D4D4] group-hover:text-primary'}"
                                    >
                                        {track.title}
                                    </button>
                                </div>
                            </td>
                            <td
                                class="px-3 py-3 font-mono text-[12px] text-secondary"
                            >
                                {track.date}
                            </td>
                            <td class="px-3 py-3 text-[13px] text-secondary">
                                {track.station}
                            </td>
                            <td
                                class="px-4 py-3 text-right font-mono text-[12px] text-secondary tabular-nums"
                            >
                                {track.duration}
                            </td>
                        </tr>
                    {/each}
                {/if}
            </tbody>
        </table>
    </div>
</div>
