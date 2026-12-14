<script lang="ts">
	import Icon from '@iconify/svelte';
	import { Accordion } from '@ark-ui/svelte/accordion';
	import { Highlight } from '@ark-ui/svelte/highlight';
	import Button2 from '#lib/components/ui/button/button2.svelte';

	const steps = [
		{
			title: 'Riset Kata Kunci',
			text: 'Menemukan kata kunci yang sering digunakan orang ketika mencari sesuatu, lalu memilih yang paling sesuai dengan bisnis Anda.'
		},
		{
			title: 'Optimalisasi Konten',
			text: 'Membuat konten yang relevan dan sesuai dengan apa yang dicari pengguna, agar mereka menemukan jawaban yang dibutuhkan di website bisnis Anda.'
		},
		{
			title: 'SEO Teknis',
			text: 'Mengoptimalkan website agar lebih mudah dipahami dan ditemukan oleh Google, mulai dari struktur halaman, kecepatan, hingga tampilan di perangkat mobile.'
		},
		{
			title: 'Peringkat & Trafik',
			text: 'Meningkatkan posisi di hasil pencarian dan mendatangkan lebih banyak pengunjung, lalu terus dipantau dan diperbaiki agar posisinya bertahan.'
		}
	];

	// contoh kata kunci langkah 1, pick = urutan baris yang dipilih
	const keywords = [
		{ text: 'supplier kemasan makanan Jakarta', level: 'Sedang', pick: 0 },
		{ text: 'harga kemasan food grade', level: 'Tinggi' },
		{ text: 'pabrik kemasan custom', level: 'Rendah', pick: 1 },
		{ text: 'kemasan makanan grosir', level: 'Tinggi' },
		{ text: 'vendor kemasan untuk restoran', level: 'Rendah' }
	];

	// langkah 4: grafik dua garis digambar sebagai SVG, titik dihaluskan jadi kurva
	const sumbuX = [0, 42, 84, 126, 168, 210, 252, 294, 336, 378, 420];
	const titikKlik = [122, 120, 116, 112, 106, 98, 86, 70, 50, 34, 20].map((y, i) => [sumbuX[i], y]);
	const titikPosisi = [126, 124, 118, 108, 96, 80, 66, 52, 40, 30, 24].map((y, i) => [sumbuX[i], y]);

	function mulus(pts: number[][]) {
		let d = `M${pts[0][0]},${pts[0][1]}`;
		for (let i = 0; i < pts.length - 1; i++) {
			const p0 = pts[i - 1] ?? pts[i];
			const p1 = pts[i];
			const p2 = pts[i + 1];
			const p3 = pts[i + 2] ?? p2;
			const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
			const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
			d += ` C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p2[0]},${p2[1]}`;
		}
		return d;
	}

	const garisKlik = mulus(titikKlik);
	const garisPosisi = mulus(titikPosisi);
	const areaKlik = `${garisKlik} L420,130 L0,130 Z`;

	// angka berubah halus dari from ke to, format ditentukan pemanggil
	function hitung(node: HTMLElement, opsi: { from: number; to: number; delay: number; format: (v: number) => string }) {
		node.textContent = opsi.format(opsi.from);
		let frame = 0;
		const timer = setTimeout(() => {
			const start = performance.now();
			const tick = (now: number) => {
				const p = Math.min((now - start) / 1600, 1);
				const e = p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
				node.textContent = opsi.format(opsi.from + (opsi.to - opsi.from) * e);
				if (p < 1) frame = requestAnimationFrame(tick);
			};
			frame = requestAnimationFrame(tick);
		}, opsi.delay);
		return {
			destroy() {
				clearTimeout(timer);
				cancelAnimationFrame(frame);
			}
		};
	}

	// langkah 3: skor awal rendah naik ke hijau, warna mengikuti ambang skor
	const gauges = [
		{ label: 'Performance', from: 38, to: 97 },
		{ label: 'Accessibility', from: 71, to: 96 },
		{ label: 'Best Practices', from: 79, to: 100 },
		{ label: 'SEO', from: 64, to: 100 }
	];
	const keliling = 2 * Math.PI * 29;
	const warna = (v: number) => (v >= 90 ? '#0cce6b' : v >= 50 ? '#ffa400' : '#ff4e42');
	const warnaLatar = (v: number) =>
		v >= 90 ? 'rgb(12 206 107 / 0.14)' : v >= 50 ? 'rgb(255 164 0 / 0.14)' : 'rgb(255 78 66 / 0.14)';

	function gauge(node: HTMLElement, opsi: { from: number; to: number; delay: number }) {
		const arc = node.querySelector<SVGCircleElement>('[data-arc]')!;
		const track = node.querySelector<SVGCircleElement>('[data-track]')!;
		const num = node.querySelector<HTMLElement>('[data-num]')!;
		const paint = (v: number) => {
			arc.style.strokeDashoffset = String(keliling * (1 - v / 100));
			arc.style.stroke = warna(v);
			track.style.stroke = warnaLatar(v);
			num.style.color = warna(v);
			num.textContent = String(Math.round(v));
		};
		paint(opsi.from);
		let frame = 0;
		const timer = setTimeout(() => {
			const start = performance.now();
			const tick = (now: number) => {
				const p = Math.min((now - start) / 1100, 1);
				paint(opsi.from + (opsi.to - opsi.from) * (1 - (1 - p) ** 3));
				if (p < 1) frame = requestAnimationFrame(tick);
			};
			frame = requestAnimationFrame(tick);
		}, opsi.delay);
		return {
			destroy() {
				clearTimeout(timer);
				cancelAnimationFrame(frame);
			}
		};
	}

	// angka skor naik bertahap, mengikuti sorotan yang muncul
	function score(node: HTMLElement) {
		const steps: [number, number][] = [
			[1000, 22],
			[1400, 44],
			[1800, 66],
			[2200, 86]
		];
		let value = 0;
		let frame = 0;
		const timers = steps.map(([delay, to]) =>
			setTimeout(() => {
				const from = value;
				const start = performance.now();
				const tick = (now: number) => {
					const p = Math.min((now - start) / 450, 1);
					value = Math.round(from + (to - from) * p);
					node.textContent = String(value);
					if (p < 1) frame = requestAnimationFrame(tick);
				};
				frame = requestAnimationFrame(tick);
			}, delay)
		);
		return {
			destroy() {
				timers.forEach(clearTimeout);
				cancelAnimationFrame(frame);
			}
		};
	}

	let value = $state(['0']);
	const active = $derived(Number(value[0] ?? 0));
</script>

<!-- placeholder ilustrasi: dipakai di panel desktop dan di dalam item akordeon (mobile) -->
{#snippet visual(i: number)}
	<div class="relative min-h-80 rounded-xl bg-white p-5 shadow-sm">
		<div class="flex items-center gap-1.5">
			<span class="size-2.5 rounded-full bg-red-400"></span>
			<span class="size-2.5 rounded-full bg-amber-400"></span>
			<span class="size-2.5 rounded-full bg-green-400"></span>
			{#if i === 1}
				<span class="ml-3 flex min-w-0 flex-1 items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-[11px] text-muted">
					<Icon icon="mynaui:lock"
						class="size-3 shrink-0"
					/>
					<span class="truncate">bisnis.com/supplier-kemasan-makanan-jakarta</span>
				</span>
			{:else}
				<span class="ml-3 font-mono text-xs text-muted">{steps[i].title}</span>
			{/if}
		</div>

		{#if i === 0}
			<!-- langkah 1: pencarian, kata kunci terkait, dua dipilih -->
			<div class="mt-5 flex items-center gap-3">
				<div class="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-line px-4 py-2 text-sm">
					<Icon icon="flat-color-icons:google"
						class="size-4 shrink-0"
					/>
					<span class="min-w-0 flex-1 truncate">supplier kemasan makanan</span>
					<Icon icon="mynaui:microphone"
						class="size-4 shrink-0 text-muted"
					/>
				</div>
			</div>

			<div class="mt-3 flex gap-4 border-b border-line text-xs text-muted">
				<span class="border-b-2 border-teal-600 pb-2 text-ink">Semua</span>
				<span class="pb-2">Berita</span>
				<span class="pb-2">Gambar</span>
				<span class="pb-2">Maps</span>
			</div>

			<div class="mt-4 grid grid-cols-[1fr_5rem] px-2 text-xs text-muted">
				<span>Kata kunci terkait</span>
				<span>Persaingan</span>
			</div>
			<div class="mt-1.5">
				{#each keywords as kw, n}
					<div class={['grid grid-cols-[1fr_5rem] items-center rounded-md border-b border-dashed border-line px-2 py-2 text-sm motion-reduce:animate-none', kw.pick === undefined ? 'animate-[rk-rise_420ms_cubic-bezier(0.22,1,0.36,1)_both]' : 'animate-[rk-rise_420ms_cubic-bezier(0.22,1,0.36,1)_both,rk-pick_350ms_ease-out_both] bg-teal-600/10']}
						style:animation-delay={kw.pick === undefined ? `${n * 70 + 300}ms` : `${n * 70 + 300}ms, ${1000 + kw.pick * 250}ms`}>
						<span class="flex items-center gap-2">
							{#if kw.pick === undefined}
								<span class="size-4 shrink-0"></span>
							{:else}
								<Icon icon="mynaui:check"
									class="size-4 shrink-0 animate-[rk-pop_300ms_ease-out_both] text-teal-600 motion-reduce:animate-none"
									style="animation-delay: {1000 + kw.pick * 250}ms;"
								/>
							{/if}
							{kw.text}
						</span>
						<span class="text-xs text-muted">{kw.level}</span>
					</div>
				{/each}
			</div>

			<p class="mt-4 animate-[rk-rise_420ms_cubic-bezier(0.22,1,0.36,1)_both] px-1 text-xs text-muted motion-reduce:animate-none"
				style="animation-delay: 1700ms;">
				2 kata kunci dipilih untuk bisnis Anda
			</p>
		{:else if i === 1}
			<!-- langkah 2: teks dengan kata kunci disorot, lalu skor -->
			<div class="rk-text mt-5">
				<h3 class="animate-[rk-rise_420ms_cubic-bezier(0.22,1,0.36,1)_both] font-sans-flex text-2xl leading-tight font-medium tracking-tight motion-reduce:animate-none"
					style="animation-delay: 250ms;">
					<Highlight class="rk-mark"
						text="Supplier Kemasan Makanan Jakarta"
						query="Supplier Kemasan Makanan Jakarta"
					/>
				</h3>
				<p class="mt-3 animate-[rk-rise_420ms_cubic-bezier(0.22,1,0.36,1)_both] text-sm leading-[1.8] text-muted motion-reduce:animate-none"
					style="animation-delay: 350ms;">
					<Highlight class="rk-mark"
						text="Kami menyediakan kemasan food grade untuk restoran dan pabrik makanan. Pesan pabrik kemasan custom sesuai kebutuhan, dengan minimal order yang fleksibel dan pengiriman ke seluruh Jakarta."
						query={['kemasan food grade', 'pabrik kemasan custom', 'minimal order']}
						ignoreCase
					/>
				</p>
			</div>

			<div class="mt-5 flex animate-[rk-rise_420ms_cubic-bezier(0.22,1,0.36,1)_both] items-center gap-5 border-t border-dashed border-line pt-4 motion-reduce:animate-none"
				style="animation-delay: 500ms;">
				<div class="relative size-19 shrink-0">
					<svg class="-rotate-90"
						width="76"
						height="76"
						viewBox="0 0 76 76"
						aria-hidden="true">
						<circle class="stroke-slate-200"
							cx="38"
							cy="38"
							r="28"
							fill="none"
							stroke-width="6"
						/>
						<circle class="animate-[rk-ring_1600ms_ease-out_1s_both] stroke-orange-500 motion-reduce:animate-none"
							cx="38"
							cy="38"
							r="28"
							fill="none"
							stroke-width="6"
							stroke-linecap="round"
							stroke-dasharray="176"
							stroke-dashoffset="25"
						/>
					</svg>
					<span class="absolute inset-0 flex items-center justify-center text-[22px] font-medium"
						use:score>0</span>
				</div>
				<div class="space-y-2 text-sm">
					{#each ['Jawaban yang dicari pembeli', 'Harga dan minimal order', 'Contoh produk dan portofolio'] as item, n}
						<div class="flex animate-[rk-pop_350ms_ease-out_both] items-center gap-2 motion-reduce:animate-none"
							style:animation-delay="{2500 + n * 300}ms">
							<Icon icon="mynaui:check"
								class="size-4 shrink-0 text-teal-600"
							/>
							{item}
						</div>
					{/each}
				</div>
			</div>
		{:else if i === 2}
			<!-- langkah 3: empat gauge skor, naik dari rendah ke hijau -->
			<div class="mt-6 grid grid-cols-4 gap-2">
				{#each gauges as g, n}
					<div class="flex animate-[rk-rise_420ms_cubic-bezier(0.22,1,0.36,1)_both] flex-col items-center gap-2.5 motion-reduce:animate-none"
						style:animation-delay="{250 + n * 80}ms"
						use:gauge={{ from: g.from, to: g.to, delay: 1000 + n * 220 }}>
						<div class="relative size-18">
							<svg class="-rotate-90"
								width="72"
								height="72"
								viewBox="0 0 72 72"
								aria-hidden="true">
								<circle data-track
									cx="36"
									cy="36"
									r="29"
									fill="none"
									stroke-width="5"
								/>
								<circle data-arc
									cx="36"
									cy="36"
									r="29"
									fill="none"
									stroke-width="5"
									stroke-linecap="round"
									stroke-dasharray={keliling}
									stroke-dashoffset={keliling * (1 - g.from / 100)}
								/>
							</svg>
							<span class="absolute inset-0 flex items-center justify-center text-[22px] font-medium"
								data-num>{g.from}</span>
						</div>
						<span class="text-center text-xs">{g.label}</span>
					</div>
				{/each}
			</div>

			<!-- legenda skor -->
			<div class="mt-5 flex animate-[rk-rise_420ms_cubic-bezier(0.22,1,0.36,1)_both] justify-center gap-4 border-t border-dashed border-line pt-4 text-[11px] text-muted motion-reduce:animate-none"
				style="animation-delay: 700ms;">
				<span class="flex items-center gap-1.5">
					<i class="size-0 border-x-[5px] border-b-[9px] border-x-transparent border-b-[#ff4e42]"></i>0–49
				</span>
				<span class="flex items-center gap-1.5">
					<i class="size-2.25 bg-[#ffa400]"></i>50–89
				</span>
				<span class="flex items-center gap-1.5">
					<i class="size-2.25 rounded-full bg-[#0cce6b]"></i>90–100
				</span>
			</div>
		{:else}
			<!-- langkah 4: laporan performa pencarian, klik naik dan posisi membaik -->
			<span class="mt-5 inline-flex animate-[rk-rise_420ms_cubic-bezier(0.22,1,0.36,1)_both] items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs text-muted motion-reduce:animate-none"
				style="animation-delay: 250ms;">
				Query: <b class="font-medium text-ink">supplier kemasan makanan Jakarta</b>
			</span>

			<div class="mt-3.5 grid grid-cols-2 gap-2.5">
				<div class="animate-[rk-rise_420ms_cubic-bezier(0.22,1,0.36,1)_both] rounded-[10px] bg-[#1a73e8] px-3.5 py-3 text-white motion-reduce:animate-none"
					style="animation-delay: 350ms;">
					<small class="block text-xs opacity-90">Total clicks</small>
					<strong class="mt-1 block text-[26px] font-medium tracking-tight"
						use:hitung={{ from: 0, to: 1240, delay: 900, format: (v) => (v >= 1000 ? `${(v / 1000).toFixed(2)}K` : String(Math.round(v))) }}>0</strong>
				</div>
				<div class="animate-[rk-rise_420ms_cubic-bezier(0.22,1,0.36,1)_both] rounded-[10px] bg-[#e8710a] px-3.5 py-3 text-white motion-reduce:animate-none"
					style="animation-delay: 430ms;">
					<small class="block text-xs opacity-90">Average position</small>
					<strong class="mt-1 block text-[26px] font-medium tracking-tight"
						use:hitung={{ from: 8.4, to: 1.3, delay: 900, format: (v) => v.toFixed(1) }}>8.4</strong>
				</div>
			</div>

			<div class="mt-3.5">
				<svg class="block h-auto w-full"
					viewBox="0 0 420 150"
					aria-hidden="true">
					<g class="stroke-slate-200"
						stroke-width="0.5">
						<line x1="0" y1="10" x2="420" y2="10" />
						<line x1="0" y1="50" x2="420" y2="50" />
						<line x1="0" y1="90" x2="420" y2="90" />
						<line x1="0" y1="130" x2="420" y2="130" />
					</g>
					<path class="animate-[rk-fade_800ms_ease-out_1.6s_both] motion-reduce:animate-none"
						d={areaKlik}
						fill="rgb(26 115 232 / 0.1)"
					/>
					<path class="animate-[rk-draw_1600ms_cubic-bezier(0.4,0,0.2,1)_0.9s_both] motion-reduce:animate-none"
						d={garisKlik}
						pathLength="1"
						fill="none"
						stroke="#1a73e8"
						stroke-width="2.2"
						stroke-linecap="round"
						stroke-dasharray="1"
					/>
					<path class="animate-[rk-draw_1600ms_cubic-bezier(0.4,0,0.2,1)_0.9s_both] motion-reduce:animate-none"
						d={garisPosisi}
						pathLength="1"
						fill="none"
						stroke="#e8710a"
						stroke-width="2.2"
						stroke-linecap="round"
						stroke-dasharray="1"
					/>
				</svg>
				<div class="mt-1 flex animate-[rk-fade_500ms_ease-out_0.8s_both] justify-between px-1 text-[10px] text-muted motion-reduce:animate-none">
					<span>Jan</span>
					<span>Feb</span>
					<span>Mar</span>
					<span>Apr</span>
					<span>Mei</span>
					<span>Jun</span>
				</div>
			</div>
		{/if}

	</div>
{/snippet}

<section class="container relative not-md:px-0 md:px-6">
	<div class="relative border-dashed not-md:px-4 md:border-x md:px-6 border-line md:border-t">
		<div class="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-2">
			<!-- kiri: title, text, list, akordeon, cta -->
			<div class="flex min-w-0 flex-col pt-12 pb-10 md:py-25 md:pb-5 lg:pr-8">
				<!-- title -->
				<div class="flex flex-col gap-6">
					<span class="font-mono text-sm font-medium tracking-wider text-ink/40 uppercase">01</span>
					<h2 class="font-sans-flex text-4xl leading-[1.05] font-medium tracking-[-0.01em] sm:text-6xl">
						Let's Go Back to the SEO Era
					</h2>
					<p class="mt-5 max-w-2xl text-lg leading-relaxed text-ink/80">
						Dulu, pemasaran digital dimulai dengan satu tujuan: muncul di halaman pertama Google lewat SEO (Search Engine Optimization). Semakin mudah ditemukan, semakin besar peluang untuk dikunjungi.
					</p>
				</div>

				<Accordion.Root class="mt-10 flex flex-col"
					bind:value>
					{#each steps as step, i}
						<Accordion.Item class="border-b border-dashed border-line transition-colors hover:bg-muted/10 lg:-mr-8 lg:-ml-6 lg:pl-8 not-md:-mx-4 not-md:px-4"
							value={String(i)}>
							<Accordion.ItemTrigger class={['group relative block w-full cursor-pointer text-left', i === 0 ? 'pt-8 pb-6' : 'py-6']}>
								<!-- icon muncul saat hover atau aktif, teks bergeser ke kanan memberi ruang -->
								<Icon icon="mynaui:play-solid"
									class={`pointer-events-none absolute left-0 size-[0.45em] scale-75 font-sans-flex text-2xl text-teal-600 opacity-0 transition duration-75 group-hover:scale-100 group-hover:opacity-100 group-data-[state=open]:scale-100 group-data-[state=open]:opacity-100 sm:text-[32px] ${i === 0 ? 'top-[calc(2rem+0.65em)]' : 'top-[calc(1.5rem+0.65em)]'}`}
									style="translate: 0 -50%;"
								/>
								<span class="mr-[0.8em] block font-sans-flex text-2xl leading-[1.3] text-ink/40 transition duration-150 ease-out group-hover:translate-x-[0.8em] group-hover:text-ink/60 group-data-[state=open]:translate-x-[0.8em] group-data-[state=open]:text-ink! sm:text-[32px]">
									{step.title}
								</span>
							</Accordion.ItemTrigger>
							<Accordion.ItemContent>
								<p class="text-base leading-normal text-ink lg:pb-6">{step.text}</p>
								<div class="pt-6 pb-8 lg:hidden">
									<!-- kartu berukuran tetap, bagian yang terpotong di layar kecil memudar -->
									<div class="relative overflow-hidden rounded-2xl border border-line bg-slate-100 p-4 max-sm:[mask-image:linear-gradient(to_right,#000_85%,transparent)] sm:p-8">
										<div class="flutes flutes-bottom flutes-color-teal-300 pointer-events-none absolute inset-x-0 bottom-0 h-32"
											aria-hidden="true"></div>
										<div class="relative min-w-104">
											{@render visual(i)}
										</div>
									</div>
								</div>
							</Accordion.ItemContent>
						</Accordion.Item>
					{/each}
				</Accordion.Root>

				<div class="mt-5 -ml-5 not-md:-ml-5.5">
					<Button2 type="a"
						href="/"
						variant="ghost"
						size="md"
						iconClass="size-[1.25em] text-teal-600"
						class="justify-self-start">
						Baca selengkapnya
					</Button2>
				</div>
			</div>

			<!-- kanan: komponen animasi, flutes memenuhi kolom -->
			<div class="relative hidden overflow-clip bg-white p-8 lg:-mr-6 lg:block lg:border-l lg:border-dashed lg:border-line">
				<div class="flutes flutes-bottom flutes-color-teal-300 pointer-events-none absolute inset-0"
					aria-hidden="true"></div>
				<div class="relative lg:sticky lg:top-[calc(50vh-250px)]">
					<!-- kartu dipasang ulang tiap tab berganti, lalu masuk dengan fade dan scale -->
					{#key active}
						<div class="animate-[rk-card_500ms_cubic-bezier(0,0,0.2,1)_both] motion-reduce:animate-none">
							{@render visual(active)}
						</div>
					{/key}
				</div>
			</div>
		</div>
	</div>
</section>
