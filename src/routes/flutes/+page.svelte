<script lang="ts">
	import MainLayout from '#lib/components/layout/main.svelte';

	// ---- salin class ----
	let copied = $state('');

	async function copy(text: string, key: string) {
		try {
			await navigator.clipboard.writeText(text);
			copied = key;
			setTimeout(() => {
				if (copied === key) copied = '';
			}, 1200);
		} catch {
			copied = '';
		}
	}

	// ---- generator ----
	// kelas sumbu harus tertulis utuh di source agar Tailwind menghasilkannya
	const axisClass = {
		bottom: 'flutes-bottom',
		top: 'flutes-top',
		center: 'flutes-center',
		full: 'flutes-full'
	};

	let axis = $state<keyof typeof axisClass>('bottom');
	let ribs = $state(24);
	let color = $state('#0d9488');
	let depth = $state(0.3);

	// class hasil generator (nilai bawaan tidak ditulis)
	const generated = $derived(
		[
			'flutes',
			axis !== 'bottom' ? axisClass[axis] : '',
			ribs !== 24 ? `flutes-ribs-${ribs}` : '',
			color !== '#0d9488' ? `flutes-color-[${color}]` : '',
			depth !== 0.3 ? `[--flutes-depth:${depth}]` : ''
		]
			.filter(Boolean)
			.join(' ')
	);
</script>

{#snippet variant(no: string, name: string)}
	{@const full = name ? `flutes ${name}` : 'flutes'}
	<div class="relative aspect-4/3 overflow-hidden bg-surface">
		<div class="flutes {name} pointer-events-none absolute inset-0"
			aria-hidden="true"></div>
		<span class="absolute top-3 left-3 font-mono text-[10px] font-medium tracking-widest text-ink/40">
			{no}
		</span>
		<div class="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-3">
			<code class="truncate rounded bg-white/90 px-2 py-1 font-mono text-[11px] text-ink">
				{full}
			</code>
			<button type="button"
				class="shrink-0 rounded bg-ink px-2 py-1 font-mono text-[11px] text-white"
				onclick={() => copy(full, no)}>
				{copied === no ? 'disalin' : 'salin'}
			</button>
		</div>
	</div>
{/snippet}

<MainLayout>
	<section class="border-t border-ink/10 py-16">
		<div class="container">
			<p class="mb-6 font-mono text-xs font-medium tracking-widest text-ink/50 uppercase">
				varian
			</p>

			<div class="grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-3">
				{@render variant('1', '')}
				{@render variant('2', 'flutes-ribs-12')}
				{@render variant('3', 'flutes-ribs-48')}
				{@render variant('4', 'flutes-color-indigo-600')}
				{@render variant('5', 'flutes-top')}
				{@render variant('6', 'flutes-center')}
				{@render variant('7', 'flutes-full')}
				{@render variant('8', 'flutes-full flutes-color-indigo-600')}
				{@render variant('9', 'flutes-top flutes-ribs-12')}
			</div>
		</div>
	</section>

	<section class="border-t border-ink/10 py-16">
		<div class="container">
			<p class="mb-6 font-mono text-xs font-medium tracking-widest text-ink/50 uppercase">
				generator
			</p>

			<div class="grid gap-px border border-line bg-line md:grid-cols-3">
				<div class="relative aspect-4/3 overflow-hidden bg-surface md:col-span-2 md:aspect-auto md:min-h-80">
					<div class="flutes {axisClass[axis]} pointer-events-none absolute inset-0"
						style="--flutes-ribs: {ribs}; --flutes-color: {color}; --flutes-depth: {depth};"
						aria-hidden="true"></div>
				</div>

				<div class="space-y-5 bg-surface p-6">
					<label for="axis" class="block font-mono text-xs text-ink/60">
						sumbu
						<select id="axis"
							bind:value={axis}
							class="mt-1 block w-full border border-line bg-white px-2 py-1.5 text-sm text-ink">
							<option value="bottom">bottom (bawaan)</option>
							<option value="top">top</option>
							<option value="center">center</option>
							<option value="full">full</option>
						</select>
					</label>

					<label for="ribs" class="block font-mono text-xs text-ink/60">
						alur: {ribs}
						<input id="ribs"
							type="range"
							min="8"
							max="96"
							bind:value={ribs}
							class="mt-1 block w-full accent-teal-600"
						/>
					</label>

					<label for="depth" class="block font-mono text-xs text-ink/60">
						kedalaman lipatan: {depth}
						<input id="depth"
							type="range"
							min="0.1"
							max="0.6"
							step="0.05"
							bind:value={depth}
							class="mt-1 block w-full accent-teal-600"
						/>
					</label>

					<label for="color" class="block font-mono text-xs text-ink/60">
						warna: {color}
						<input id="color"
							type="color"
							bind:value={color}
							class="mt-1 block h-9 w-full border border-line bg-white"
						/>
					</label>

					<div class="flex items-center gap-2 pt-2">
						<code class="min-w-0 flex-1 truncate rounded border border-line bg-white px-2 py-1.5 font-mono text-xs text-ink">
							{generated}
						</code>
						<button type="button"
							class="shrink-0 rounded bg-ink px-3 py-1.5 font-mono text-xs text-white"
							onclick={() => copy(generated, 'generator')}>
							{copied === 'generator' ? 'disalin' : 'salin'}
						</button>
					</div>
				</div>
			</div>
		</div>
	</section>
</MainLayout>
