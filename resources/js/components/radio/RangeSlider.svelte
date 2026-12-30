<script lang="ts">
    let {
        value,
        max,
        label,
        onInput,
        accent = true,
        class: className = '',
    }: {
        value: number;
        max: number;
        label: string;
        onInput: (nextValue: number) => void;
        accent?: boolean;
        class?: string;
    } = $props();

    let trackElement = $state<HTMLDivElement | null>(null);
    let isDragging = $state(false);

    const ratio = $derived(max > 0 ? Math.min(1, Math.max(0, value / max)) : 0);
    const percent = $derived(ratio * 100);

    function valueFromPointer(event: PointerEvent): number | null {
        if (!trackElement) {
            return null;
        }

        const bounds = trackElement.getBoundingClientRect();

        if (bounds.width === 0) {
            return null;
        }

        const nextRatio = Math.min(
            1,
            Math.max(0, (event.clientX - bounds.left) / bounds.width),
        );

        return nextRatio * max;
    }

    function handlePointerDown(event: PointerEvent) {
        isDragging = true;
        (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
        const nextValue = valueFromPointer(event);

        if (nextValue !== null) {
            onInput(nextValue);
        }
    }

    function handlePointerMove(event: PointerEvent) {
        if (!isDragging) {
            return;
        }

        const nextValue = valueFromPointer(event);

        if (nextValue !== null) {
            onInput(nextValue);
        }
    }

    function handlePointerUp(event: PointerEvent) {
        isDragging = false;

        if (
            event.currentTarget instanceof HTMLElement &&
            event.currentTarget.hasPointerCapture(event.pointerId)
        ) {
            event.currentTarget.releasePointerCapture(event.pointerId);
        }
    }

    function handleKeyDown(event: KeyboardEvent) {
        const step = max > 20 ? Math.max(1, max / 100) : max / 20;

        if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
            event.preventDefault();
            onInput(Math.max(0, value - step));
        }

        if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
            event.preventDefault();
            onInput(Math.min(max, value + step));
        }

        if (event.key === 'Home') {
            event.preventDefault();
            onInput(0);
        }

        if (event.key === 'End') {
            event.preventDefault();
            onInput(max);
        }
    }
</script>

<div
    bind:this={trackElement}
    role="slider"
    tabindex="0"
    aria-label={label}
    aria-valuemin={0}
    aria-valuemax={max}
    aria-valuenow={Math.round(value)}
    class="group relative flex h-5 cursor-pointer touch-none items-center outline-none focus-visible:ring-2 focus-visible:ring-white/40 {className}"
    onpointerdown={handlePointerDown}
    onpointermove={handlePointerMove}
    onpointerup={handlePointerUp}
    onpointercancel={handlePointerUp}
    onkeydown={handleKeyDown}
>
    <div class="h-1 w-full overflow-hidden rounded-full bg-white/15">
        <div
            class="h-full rounded-full transition-[width] duration-100 {accent
                ? 'bg-amber'
                : 'bg-primary'}"
            style="width: {percent}%"
        ></div>
    </div>
    <span
        class="pointer-events-none absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-md transition-opacity {isDragging
            ? 'opacity-100'
            : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'}"
        style="left: {percent}%"
    ></span>
</div>
