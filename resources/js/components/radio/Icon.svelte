<script lang="ts">
    const PATHS: Record<string, string> = {
        note: '<path d="M9 18V5l10-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="16" cy="16" r="3"/>',
        tower: '<path d="M12 12v9"/><path d="M8 21h8"/><circle cx="12" cy="9" r="2"/><path d="M7.5 5.2a6 6 0 0 0 0 7.6"/><path d="M16.5 5.2a6 6 0 0 1 0 7.6"/><path d="M4.7 3a10 10 0 0 0 0 12"/><path d="M19.3 3a10 10 0 0 1 0 12"/>',
        cassette: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="8" cy="12" r="1.6"/><circle cx="16" cy="12" r="1.6"/><path d="M6 18l1.5-2h9L18 18"/>',
        dial: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
        info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/>',
        bookmark: '<path d="M6 4h12v17l-6-4-6 4z"/>',
        search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
        heart: '<path d="M12 20s-7-4.4-7-9.6A4 4 0 0 1 12 7.6 4 4 0 0 1 19 10.4C19 15.6 12 20 12 20z"/>',
        'heart-filled':
            '<path fill="currentColor" stroke="none" d="M12 20s-7-4.4-7-9.6A4 4 0 0 1 12 7.6 4 4 0 0 1 19 10.4C19 15.6 12 20 12 20z"/>',
        download:
            '<path d="M12 4v11"/><path d="M8 11l4 4 4-4"/><path d="M5 19h14"/>',
        play: '<path fill="currentColor" stroke="none" d="M8 5.5v13l11-6.5z"/>',
        pause:
            '<rect fill="currentColor" stroke="none" x="7" y="5.5" width="3.5" height="13" rx="0.8"/><rect fill="currentColor" stroke="none" x="13.5" y="5.5" width="3.5" height="13" rx="0.8"/>',
        'skip-back':
            '<path fill="currentColor" stroke="none" d="M7 6h2v12H7z"/><path fill="currentColor" stroke="none" d="M18 6v12l-8-6z"/>',
        'skip-forward':
            '<path fill="currentColor" stroke="none" d="M15 6h2v12h-2z"/><path fill="currentColor" stroke="none" d="M6 6v12l8-6z"/>',
        shuffle:
            '<path d="M4 7h3l10 10h3"/><path d="M4 17h3l10-10h3"/><path d="M17 4l3 3-3 3"/><path d="M17 14l3 3-3 3"/>',
        repeat:
            '<path d="M17 3l3 3-3 3"/><path d="M4 12V9a3 3 0 0 1 3-3h13"/><path d="M7 21l-3-3 3-3"/><path d="M20 12v3a3 3 0 0 1-3 3H4"/>',
        volume:
            '<path d="M4 10v4h3l4 4V6L7 10z"/><path d="M15 9.5a4 4 0 0 1 0 5"/><path d="M17.5 7a7.5 7.5 0 0 1 0 10"/>',
        mute: '<path d="M4 10v4h3l4 4V6L7 10z"/><path d="M15 9l5 6"/><path d="M20 9l-5 6"/>',
        airplay:
            '<path d="M5 17H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-1"/><path d="M12 14l5 7H7z"/>',
        headphones:
            '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
        queue: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h10"/><path d="M18 15v6"/><path d="M20 17l-2-2-2 2"/>',
        fullscreen:
            '<path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/>',
        'chevron-down': '<path d="M6 9l6 6 6-6"/>',
        'chevron-up': '<path d="M6 15l6-6 6 6"/>',
        list: '<path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M3.5 6h.01"/><path d="M3.5 12h.01"/><path d="M3.5 18h.01"/>',
    };

    let {
        name,
        size = 18,
        strokeWidth = 1.8,
        class: className = '',
    }: {
        name: string;
        size?: number;
        strokeWidth?: number;
        class?: string;
    } = $props();

    const markup = $derived(PATHS[name] ?? '');
</script>

<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    stroke-width={strokeWidth}
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    class={className}
>
    {@html markup}
</svg>
