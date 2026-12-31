<script lang="ts">
    import Icon from '#lib/components/radio/Icon.svelte';
    import OnAirBadge from '#lib/components/radio/OnAirBadge.svelte';
    import { NAV_ITEMS, type ArchiveState } from '#lib/state/archive-state.svelte.ts';

    let { archive }: { archive: ArchiveState } = $props();

    let avatarFailed = $state(false);
</script>

<aside
    class="flex h-full min-h-0 w-60 shrink-0 flex-col border-r border-line bg-sidebar"
>
    <div class="flex items-center gap-2 px-5 pt-4 pb-2" aria-hidden="true">
        <span class="h-3 w-3 rounded-full bg-[#FF5F57]"></span>
        <span class="h-3 w-3 rounded-full bg-[#FEBC2E]"></span>
        <span class="h-3 w-3 rounded-full bg-[#28C840]"></span>
    </div>

    <div class="flex items-center gap-3 px-5 pt-2 pb-4">
        <div
            class="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-line bg-gradient-to-br from-[#4A3A28] to-[#1F1A14]"
        >
            <span
                class="absolute inset-0 flex items-center justify-center text-[12px] font-bold text-[#E6DBC1]"
            >
                MV
            </span>
            {#if !avatarFailed}
                <img
                    src={archive.dj.avatarUrl}
                    alt="{archive.dj.name} avatar"
                    class="absolute inset-0 h-full w-full object-cover"
                    onerror={() => (avatarFailed = true)}
                />
            {/if}
        </div>
        <div class="min-w-0">
            <p
                class="truncate text-[13px] font-bold tracking-wide text-primary uppercase"
            >
                {archive.dj.name}
            </p>
            {#if archive.dj.isOnAir}
                <div class="mt-1"><OnAirBadge compact /></div>
            {/if}
        </div>
    </div>

    <div class="px-4 pb-4">
        <label
            class="flex items-center gap-2 rounded-lg border border-line bg-app px-3 py-2 text-secondary focus-within:border-white/25"
        >
            <Icon name="search" size={15} />
            <span class="sr-only">Search broadcasts</span>
            <input
                type="search"
                placeholder="Search broadcasts..."
                bind:value={archive.searchQuery}
                class="w-full bg-transparent text-[13px] text-primary placeholder:text-muted focus:outline-none"
            />
        </label>
    </div>

    <nav class="flex-1 overflow-y-auto px-3 pb-4 scrollbar-thin-dark">
        <ul class="flex flex-col gap-1">
            {#each NAV_ITEMS as item (item.label)}
                <li>
                    <button
                        type="button"
                        onclick={() =>
                            archive.setActiveNav(item.label, item.target)}
                        class="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] transition-colors {archive.activeNav ===
                        item.label
                            ? 'bg-card-hover font-medium text-primary'
                            : 'text-secondary hover:bg-white/5 hover:text-primary'}"
                    >
                        <Icon name={item.icon} size={17} />
                        <span class="truncate">{item.label}</span>
                    </button>
                </li>
            {/each}
        </ul>
    </nav>

    <div class="border-t border-line px-5 py-4">
        <p
            class="font-mono text-[10px] tracking-[0.16em] text-muted uppercase"
        >
            Brian Phan · {new Date().getFullYear()}
        </p>
    </div>
</aside>
