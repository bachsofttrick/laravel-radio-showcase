<script lang="ts">
    const VIEW_WIDTH = 120;
    const VIEW_HEIGHT = 70;
    const PIVOT_X = 60;
    const PIVOT_Y = 64;
    const NEEDLE_LENGTH = 50;
    const MIN_ANGLE = -48;
    const MAX_ANGLE = 34;

    let {
        isPlaying = false,
        channel = 'L',
        class: className = '',
    }: {
        isPlaying?: boolean;
        channel?: string;
        class?: string;
    } = $props();

    let needleAngle = $state(-45);

    function dbToAngle(db: number): number {
        const ratio = (db + 20) / 23;

        return MIN_ANGLE + Math.min(1, Math.max(0, ratio)) * (MAX_ANGLE - MIN_ANGLE);
    }

    function polar(radius: number, angle: number) {
        const radians = ((angle - 90) * Math.PI) / 180;

        return {
            x: PIVOT_X + radius * Math.cos(radians),
            y: PIVOT_Y + radius * Math.sin(radians),
        };
    }

    const scaleTicks = $derived(
        [-20, -10, -7, -5, -3, -1, 0, 3].map((db) => {
            const angle = dbToAngle(db);
            const outer = polar(46, angle);
            const inner = polar(db === 0 || db === 3 || db === -20 ? 34 : 38, angle);

            return { db, angle, outer, inner };
        }),
    );

    const zeroAngle = dbToAngle(0);
    const maxAngle = dbToAngle(3);
    const redZoneStart = polar(44, zeroAngle);
    const redZoneEnd = polar(44, maxAngle);

    $effect(() => {
        if (!isPlaying) {
            needleAngle = -45;

            return;
        }

        let frame = 0;
        const phaseOffset = channel === 'L' ? 0 : 1.7;
        let currentAngle = -20;
        let lastTime = performance.now();

        const step = (now: number) => {
            const delta = Math.min(0.05, (now - lastTime) / 1000);
            lastTime = now;
            const time = now / 1000;
            const wave =
                Math.sin(time * 4.2 + phaseOffset) * 0.55 +
                Math.sin(time * 7.9 + phaseOffset * 2.3) * 0.25 +
                Math.sin(time * 1.3 + phaseOffset) * 0.2;
            const targetAngle = -6 + wave * 24;
            const stiffness = 90;
            const damping = 14;

            currentAngle += (targetAngle - currentAngle) * Math.min(1, delta * stiffness);
            needleAngle = currentAngle;
            frame = requestAnimationFrame(step);
        };

        frame = requestAnimationFrame(step);

        return () => cancelAnimationFrame(frame);
    });
</script>

<div
    class="relative overflow-hidden rounded-md border border-black/60 bg-[#0c0c0c] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_2px_6px_rgba(0,0,0,0.5)] {className}"
>
    <svg
        viewBox="0 0 {VIEW_WIDTH} {VIEW_HEIGHT}"
        class="block h-full w-full rounded-[3px]"
        role="img"
        aria-label="Analog VU meter channel {channel}"
    >
        <defs>
            <radialGradient id="vu-backlight-{channel}" cx="50%" cy="78%" r="75%">
                <stop offset="0%" stop-color="#FFF6DF" />
                <stop offset="55%" stop-color="#EDE4D0" />
                <stop offset="100%" stop-color="#B9AB8A" />
            </radialGradient>
        </defs>

        <rect
            x="0"
            y="0"
            width={VIEW_WIDTH}
            height={VIEW_HEIGHT}
            fill="url(#vu-backlight-{channel})"
        />

        <path
            d="M {redZoneStart.x} {redZoneStart.y} A 44 44 0 0 1 {redZoneEnd.x} {redZoneEnd.y}"
            fill="none"
            stroke="#C0392B"
            stroke-width="2.5"
        />

        {#each scaleTicks as tick (tick.db)}
            <line
                x1={tick.inner.x}
                y1={tick.inner.y}
                x2={tick.outer.x}
                y2={tick.outer.y}
                stroke={tick.db > 0 ? '#C0392B' : '#2B2620'}
                stroke-width={tick.db === 0 ? 1.6 : 1.1}
            />
            <text
                x={polar(27, tick.angle).x}
                y={polar(27, tick.angle).y}
                text-anchor="middle"
                dominant-baseline="middle"
                font-size="6.5"
                font-family="Georgia, 'Times New Roman', serif"
                fill={tick.db > 0 ? '#C0392B' : '#2B2620'}
            >
                {tick.db > 0 ? `+${tick.db}` : tick.db}
            </text>
        {/each}

        <text
            x={PIVOT_X}
            y="38"
            text-anchor="middle"
            font-size="11"
            font-style="italic"
            font-weight="700"
            font-family="Georgia, 'Times New Roman', serif"
            fill="#2B2620"
            opacity="0.85"
        >
            VU
        </text>

        <g
            style="transform: rotate({needleAngle}deg); transform-origin: {PIVOT_X}px {PIVOT_Y}px; transition: transform 60ms linear;"
        >
            <line
                x1={PIVOT_X}
                y1={PIVOT_Y}
                x2={PIVOT_X}
                y2={PIVOT_Y - NEEDLE_LENGTH}
                stroke="#1C1915"
                stroke-width="1.4"
                stroke-linecap="round"
            />
        </g>

        <circle cx={PIVOT_X} cy={PIVOT_Y} r="4" fill="#1C1915" />
        <circle cx={PIVOT_X} cy={PIVOT_Y} r="1.4" fill="#6B6355" />
    </svg>
</div>
