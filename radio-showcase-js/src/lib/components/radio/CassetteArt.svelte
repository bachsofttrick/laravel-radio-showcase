<script lang="ts">
    let {
        station,
        title,
        date,
        size = 'md',
    }: {
        station: string;
        title: string;
        date: string;
        size?: 'sm' | 'md' | 'lg';
    } = $props();

    const isSmall = $derived(size === 'sm');
    const isLarge = $derived(size === 'lg');

    const labelPadding = $derived(isSmall ? 'px-1 py-0.5' : 'px-2 py-1.5');
    const stationTextSize = $derived(
        isSmall ? 'text-[10px]' : isLarge ? 'text-[18px]' : 'text-[8px]',
    );
    const subtitleTextSize = $derived(isLarge ? 'text-[11px]' : 'text-[7px]');
    const windowPadding = $derived(isSmall ? 'px-1 py-1' : 'px-3 py-2');
    const stripeHeight = $derived(isSmall ? 'h-[12%]' : 'h-[18%]');
    const lowerStripeHeight = $derived(isSmall ? 'h-[5%]' : 'h-[7%]');
    const leftReelWidth = $derived(
        isSmall ? 'w-[28%]' : isLarge ? 'w-[26%]' : 'w-[24%]',
    );
    const rightReelWidth = $derived(isLarge ? 'w-[26%]' : 'w-[24%]');
    const captionTextSize = $derived(
        isLarge ? 'text-[10px]' : 'text-[6.5px]',
    );
</script>

<div
    class="relative aspect-square w-full overflow-hidden rounded-md border border-black/50 bg-[#E6DBC1] shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_6px_16px_rgba(0,0,0,0.45)]"
>
    <div class="absolute inset-[5%] flex flex-col justify-between">
        <div
            class="rounded-[3px] border border-black/15 bg-[#F2EAD8] text-center {labelPadding}"
        >
            <p
                class="truncate font-bold tracking-tight text-[#2B2118] uppercase {stationTextSize}"
            >
                {station}
            </p>
            {#if !isSmall}
                <p
                    class="truncate font-medium text-[#6B5A45] uppercase {subtitleTextSize}"
                >
                    {title} · {date}
                </p>
            {/if}
        </div>

        <div
            class="relative mx-auto flex w-full items-center justify-between rounded-[3px] bg-[#3B2A1E]/90 {windowPadding}"
        >
            <div
                class="absolute inset-x-0 top-1/2 -translate-y-1/2 bg-[#A8532A] {stripeHeight}"
            ></div>
            <div
                class="absolute inset-x-0 top-1/2 -translate-y-1/2 bg-[#7A4A22] {lowerStripeHeight}"
                style="transform: translateY(70%)"
            ></div>
            <div
                class="relative z-10 flex aspect-square items-center justify-center rounded-full bg-[#15110D] ring-2 ring-[#D9CDB4]/60 {leftReelWidth}"
            >
                <div class="relative h-[62%] w-[62%] rounded-full border border-white/20">
                    {#if !isSmall}
                        <span
                            class="absolute top-1/2 left-1/2 h-[42%] w-[42%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D9CDB4]/80"
                        ></span>
                        <span
                            class="absolute top-[15%] left-1/2 h-[18%] w-[18%] -translate-x-1/2 rotate-45 bg-[#D9CDB4]/80"
                        ></span>
                        <span
                            class="absolute bottom-[15%] left-1/2 h-[18%] w-[18%] -translate-x-1/2 rotate-45 bg-[#D9CDB4]/80"
                        ></span>
                    {/if}
                </div>
            </div>
            {#if !isSmall}
                <div
                    class="relative z-10 flex aspect-square items-center justify-center rounded-full bg-[#15110D] ring-2 ring-[#D9CDB4]/60 {rightReelWidth}"
                >
                    <div
                        class="relative h-[62%] w-[62%] rounded-full border border-white/20"
                    >
                        <span
                            class="absolute top-1/2 left-1/2 h-[42%] w-[42%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D9CDB4]/80"
                        ></span>
                        <span
                            class="absolute top-[15%] left-1/2 h-[18%] w-[18%] -translate-x-1/2 rotate-45 bg-[#D9CDB4]/80"
                        ></span>
                        <span
                            class="absolute bottom-[15%] left-1/2 h-[18%] w-[18%] -translate-x-1/2 rotate-45 bg-[#D9CDB4]/80"
                        ></span>
                    </div>
                </div>
            {/if}
        </div>

        {#if !isSmall}
            <p
                class="truncate text-center font-mono tracking-widest text-[#6B5A45] uppercase {captionTextSize}"
            >
                {title}
            </p>
        {/if}
    </div>
</div>
