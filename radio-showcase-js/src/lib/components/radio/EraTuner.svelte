<script lang="ts">
	import { MAX_YEAR, MIN_YEAR } from '#lib/data/broadcasts.ts';

	const PAD_PX = 16;

	let {
		value,
		caption,
		compact = false,
		onChange,
	}: {
		value: number;
		caption?: string;
		compact?: boolean;
		onChange: (nextYear: number) => void;
	} = $props();

	let trackElement = $state<HTMLDivElement | null>(null);
	let isDragging = $state(false);

	const desktopMajorYears = [
		1989, 1992, 1995, 1998, 2001, 2005, 2008, 2011,
	];
	const desktopTicks = $derived.by(() => {
		const ticks: { year: number; major: boolean; label?: string }[] = [];

		for (let year = MIN_YEAR; year <= MAX_YEAR; year += 1) {
			for (let quarter = 0; quarter < 4; quarter += 1) {
				const tickYear = year + quarter / 4;

				if (tickYear > MAX_YEAR) {
					break;
				}

				const isMajor =
					quarter === 0 && desktopMajorYears.includes(year);
				ticks.push({
					year: tickYear,
					major: isMajor,
					label: isMajor ? String(year) : undefined,
				});
			}
		}

		return ticks;
	});

	const desktopRange = MAX_YEAR - MIN_YEAR;
	const needlePercent = $derived(
		Math.min(
			100,
			Math.max(0, ((value - MIN_YEAR) / desktopRange) * 100),
		),
	);

	const compactTicks = $derived.by(() => {
		const ticks: { year: number; major: boolean }[] = [];

		for (let year = 1992; year <= 2008; year += 1) {
			ticks.push({ year, major: true });
			if (year < 2008) {
				ticks.push({ year: year + 0.5, major: false });
			}
		}

		return ticks;
	});
	const compactRange = 2008 - 1992;
	const compactNeedlePercent = $derived(
		Math.min(100, Math.max(0, ((value - 1992) / compactRange) * 100)),
	);

	function getRange(): { min: number; max: number } {
		return compact ? { min: 1992, max: 2008 } : { min: MIN_YEAR, max: MAX_YEAR };
	}

	function yearFromPointer(event: PointerEvent): number | null {
		if (!trackElement) {
			return null;
		}

		const bounds = trackElement.getBoundingClientRect();
		const usableWidth = bounds.width - PAD_PX * 2;

		if (usableWidth <= 0) {
			return null;
		}

		const ratio = Math.min(
			1,
			Math.max(
				0,
				(event.clientX - bounds.left - PAD_PX) / usableWidth,
			),
		);
		const { min, max } = getRange();
		const rawYear = min + ratio * (max - min);

		return Math.min(max, Math.max(min, Math.round(rawYear * 10) / 10));
	}

	function handlePointerDown(event: PointerEvent) {
		isDragging = true;
		(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
		const nextYear = yearFromPointer(event);

		if (nextYear !== null) {
			onChange(nextYear);
		}
	}

	function handlePointerMove(event: PointerEvent) {
		if (!isDragging) {
			return;
		}

		const nextYear = yearFromPointer(event);

		if (nextYear !== null) {
			onChange(nextYear);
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
		const { min, max } = getRange();
		let nextYear: number | null = null;

		if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
			nextYear = Math.max(min, Math.floor(value) - 1);
		}

		if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
			nextYear = Math.min(max, Math.floor(value) + 1);
		}

		if (event.key === 'Home') {
			nextYear = min;
		}

		if (event.key === 'End') {
			nextYear = max;
		}

		if (nextYear !== null) {
			event.preventDefault();
			onChange(nextYear);
		}
	}
</script>

{#if compact}
	<div class="w-full select-none">
		<div
			bind:this={trackElement}
			role="slider"
			tabindex="0"
			aria-label="Era tuner"
			aria-orientation="horizontal"
			aria-valuemin={1992}
			aria-valuemax={2008}
			aria-valuenow={Math.floor(value)}
			aria-valuetext={`${Math.floor(value)}`}
			class="relative mx-1 h-12 cursor-ew-resize touch-none outline-none focus-visible:ring-2 focus-visible:ring-white/30"
			onpointerdown={handlePointerDown}
			onpointermove={handlePointerMove}
			onpointerup={handlePointerUp}
			onpointercancel={handlePointerUp}
			onkeydown={handleKeyDown}
		>
			<div
				class="absolute inset-x-4 bottom-0 h-8 border-b border-t border-line bg-[#0d0d0d]"
			></div>
			<div class="absolute inset-x-4 top-1 bottom-0 flex items-stretch">
				{#each compactTicks as tick (tick.year)}
					<div class="flex flex-1 flex-col items-center justify-end">
						<span
							class="w-px {tick.major
								? 'h-5 bg-white/40'
								: 'h-2.5 bg-white/30'}"
						></span>
					</div>
				{/each}
			</div>
			<div
				class="pointer-events-none absolute top-0 bottom-0 w-0.5 -translate-x-1/2 bg-amber shadow-[0_0_12px_var(--color-amber-glow)]"
				style="left: calc(1rem + (100% - 2rem) * {compactNeedlePercent / 100})"
			>
				<span
					class="absolute -top-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rotate-45 rounded-[1px] bg-amber"
				></span>
			</div>
			<div
				class="pointer-events-none absolute inset-x-4 bottom-1/2 h-3 font-mono text-[10px] text-muted"
			>
				{#each [1992, 1995, 1998, 2001, 2005, 2008] as year (year)}
					<span
						class="absolute bottom-0 -translate-x-1/2 leading-none"
						style="left: {((year - 1992) / compactRange) * 100}%"
					>
						{`'${String(year).slice(2)}`}
					</span>
				{/each}
			</div>
		</div>
	</div>
{:else}
	<div class="select-none">
		<div
			bind:this={trackElement}
			role="slider"
			tabindex="0"
			aria-label="Era tuner"
			aria-orientation="horizontal"
			aria-valuemin={MIN_YEAR}
			aria-valuemax={MAX_YEAR}
			aria-valuenow={Math.floor(value)}
			aria-valuetext={`${Math.floor(value)}`}
			class="relative h-[88px] cursor-ew-resize touch-none overflow-hidden rounded-xl border border-line bg-[#0f0f0f] px-5 pb-7 shadow-[inset_0_2px_10px_rgba(0,0,0,0.7)] outline-none focus-visible:ring-2 focus-visible:ring-white/30"
			onpointerdown={handlePointerDown}
			onpointermove={handlePointerMove}
			onpointerup={handlePointerUp}
			onpointercancel={handlePointerUp}
			onkeydown={handleKeyDown}
		>
			<div
				class="absolute inset-x-0 bottom-0 h-[34px] border-t border-white/5 bg-linear-to-b from-black/50 to-black/10"
			></div>
			<div class="absolute inset-x-4 top-4 bottom-7">
				{#each desktopTicks as tick (tick.year)}
					<span
						class="absolute top-0 w-px {tick.major
							? 'h-full bg-white/30'
							: 'h-4 bg-white/20'}"
						style="left: {((tick.year - MIN_YEAR) / desktopRange) * 100}%"
					></span>
				{/each}
			</div>
			<div class="absolute inset-x-4 bottom-2 h-4">
				{#each desktopTicks as tick (tick.year)}
					{#if tick.label}
						<span
							class="absolute bottom-0 -translate-x-1/2 font-mono text-[11px] leading-none whitespace-nowrap text-secondary"
							style="left: {((tick.year - MIN_YEAR) / desktopRange) * 100}%"
						>
							{tick.label}
						</span>
					{/if}
				{/each}
			</div>
			<div
				class="pointer-events-none absolute top-2 bottom-6 w-0.5 -translate-x-1/2 bg-amber shadow-[0_0_12px_var(--color-amber-glow)]"
				style="left: calc(1rem + (100% - 2rem) * {needlePercent / 100})"
			>
				<span
					class="absolute -top-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 rounded-[2px] bg-amber shadow-[0_0_10px_var(--color-amber-glow)]"
				></span>
				<span
					class="absolute -bottom-0.5 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 rounded-[2px] bg-amber"
				></span>
			</div>
		</div>
		{#if caption}
			<p
				class="mt-3 text-center font-mono text-[12px] tracking-[0.18em] text-secondary uppercase"
			>
				{caption}
			</p>
		{/if}
	</div>
{/if}
