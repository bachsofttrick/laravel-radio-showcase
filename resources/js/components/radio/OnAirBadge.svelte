<script lang="ts">
    let { compact = false }: { compact?: boolean } = $props();
</script>

<span
    class="inline-flex items-center gap-1.5 rounded-full bg-onair-bg font-semibold tracking-wider text-onair-text uppercase {compact
        ? 'px-2 py-0.5 text-[10px]'
        : 'px-2.5 py-1 text-[11px]'}"
>
    <span
        class="h-1.5 w-1.5 rounded-full bg-onair-text motion-safe:animate-pulse"
    ></span>
    ON AIR
</span>
