<script lang="ts">
	import Icon from '@iconify/svelte';
	import { Popover } from '@ark-ui/svelte/popover';
	import { Portal } from '@ark-ui/svelte/portal';

	const points = [
		'Semakin banyak orang menggunakan AI untuk mencari informasi',
		'Sebagian besar pencarian Google kini berakhir tanpa pengguna mengunjungi website.',
		'Bahkan website yang berada di posisi pertama Google dapat kehilangan banyak kunjungan ketika AI Overview muncul.'
	];

	// isi popover sumber; href hanya diisi untuk sumber yang sudah dicek langsung
	const refs = {
		sparktoro: {
			title: 'SparkToro: In 2026, Less than One Third of Google Searches Still Send a Click',
			text: 'Data Amerika Serikat, Januari sampai April 2026 (panel Similarweb): 68,01% pencarian Google berakhir tanpa klik.',
			href: 'https://sparktoro.com/blog/in-2026-less-than-one-third-of-google-searches-still-send-a-click/'
		},
		ahrefs: {
			title: 'Ahrefs: Update: AI Overviews Reduce Clicks by 58%',
			text: 'Data Desember 2025, 300.000 kata kunci: kehadiran AI Overview berkorelasi dengan CTR 58% lebih rendah untuk halaman di peringkat teratas.',
			href: 'https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/'
		},
		// 66,3% dikonfirmasi lewat pemberitaan Kompas atas laporan ini; teks laporan di halaman DataReportal berupa slide
		gwi: {
			title: 'GWI · DataReportal: Digital 2027, Indonesia',
			text: 'Survei GWI kuartal II 2026 pada pengguna AI aktif berusia 16 tahun ke atas: 66,3% memakai AI untuk mencari informasi dalam sebulan terakhir.',
			href: 'https://datareportal.com/reports/digital-2027-indonesia'
		},
		seer: {
			title: 'Seer Interactive: AI Overviews impact on Google CTR, 2026 update',
			text: 'Kueri informasional, Januari 2025 sampai Februari 2026. Per sejuta impresi: sekitar 33.500 klik tanpa AI Overview, 20.743 saat dikutip, dan 9.445 saat AI Overview tampil tetapi tidak dikutip.',
			href: 'https://www.seerinteractive.com/insights/aio-impact-on-google-ctr-2026-update'
		}
	};

	// angka dari catatan Project; sumber utama belum diverifikasi
	const groups = [
		{
			region: 'Data Indonesia',
			stats: [
				{ value: '66,3%', note: 'Persentase orang yang lebih memilih menggunakan ai untuk mencari informasi', source: 'GWI 2026', ref: refs.gwi }
			]
		},
		{
			region: 'Data Amerika Serikat',
			stats: [
				{ value: '68,01%', note: 'Persentase hasil dari pencarian informasi di google yang langsung menemukan jawaban tanpa mengunjungi website', source: 'SparkToro 2026', ref: refs.sparktoro },
				{ value: '≈58%', note: 'Website yang muncul di daftar pertama pencarian google, kehilangan sekitar 58% kunjungan', source: 'Ahrefs 2026', ref: refs.ahrefs }
			]
		}
	];

	// indeks: tanpa AI Overview = 100; dikutip = 100 - 38; tidak dikutip = dikutip / 2,2
	const bars = [
		{ label: 'Tanpa AI Overview.', value: '100', width: 'w-full', color: 'bg-slate-600' },
		{ label: 'AI Overview muncul dan website dikutip sebagai sumber.', value: '62', width: 'w-[62%]', color: 'bg-teal-300' },
		{ label: 'AI Overview muncul, tetapi website tidak dikutip sebagai sumber.', value: '≈28', width: 'w-[28%]', color: 'bg-slate-500' }
	];
</script>

{#snippet sourceChip(label: string, ref: { title: string; text: string; href: string })}
	<Popover.Root positioning={{ placement: 'top-start' }}>
		<Popover.Trigger class="inline-flex cursor-pointer items-center gap-1.5 bg-white/10 px-2 py-0.5 font-mono text-xs text-slate-300 uppercase transition hover:bg-white/20">
			<Icon icon="material-symbols:error-outline-rounded"
				class="size-3.5 text-amber-600"
			/>
			{label}
		</Popover.Trigger>
		<Portal>
			<Popover.Positioner>
				<Popover.Content class="z-50 w-72 border border-white/20 bg-[#10161d] p-4 text-white shadow-lg">
					<Popover.Title class="text-sm leading-snug font-medium">{ref.title}</Popover.Title>
					<Popover.Description class="mt-2 text-xs leading-relaxed text-slate-300">{ref.text}</Popover.Description>
					{#if ref.href}
						<a href={ref.href}
							target="_blank"
							rel="noopener noreferrer"
							class="mt-3 inline-flex items-center gap-1 text-xs font-medium text-teal-300 hover:underline">
							Buka sumber
							<Icon icon="lucide:arrow-up-right" class="size-4" />
						</a>
					{/if}
				</Popover.Content>
			</Popover.Positioner>
		</Portal>
	</Popover.Root>
{/snippet}

<section class="container relative not-md:px-0 md:px-6 bg-ink text-white">
	<div class="relative bg-linear-to-b from-[#19212c] to-[#0b1016] border-dashed not-md:px-4 md:border-x md:px-6 border-white/20 md:border-t before:absolute before:top-[-3.5px] before:left-[-3.5px] before:size-1.5 before:bg-slate-500 not-md:before:hidden after:absolute after:top-[-3.5px] after:right-[-3.5px] after:size-1.5 after:bg-slate-500 not-md:after:hidden">
		<!-- sel menempel ke garis kiri dan kanan container -->
		<div class="grid -mx-4 md:-mx-6 md:grid-cols-12">
			<div class="border-y border-dashed border-white/20 px-6 py-10 md:col-span-4 md:border-t-0 md:border-r md:border-b-0">
				<!-- sticky dari md: sel tetap penuh agar garis kanan tidak terpotong -->
				<div class="md:sticky md:top-28">
					<span class="font-mono text-xs tracking-wider text-teal-300 uppercase">Data pendukung</span>
					<h3 class="mt-4 font-sans-flex text-3xl leading-tight font-medium sm:text-4xl">
						Cara Orang Menemukan Informasi Berubah
					</h3>
					<ul class="mt-6 flex flex-col gap-3 text-base leading-relaxed text-slate-300">
						{#each points as point}
							<li class="flex gap-2">
								<Icon icon="mynaui:chevron-right-solid"
									class="mt-1 size-[1.25em] shrink-0 text-amber-600"
								/>
								{point}
							</li>
						{/each}
					</ul>
				</div>
			</div>

			<div class="md:col-span-8">
				<!-- angka per wilayah: Indonesia dulu -->
				<div class="grid divide-y divide-dashed divide-white/20 border-b border-dashed border-white/20 md:grid-cols-2 md:divide-x md:divide-y-0">
					{#each groups as group}
						<div class="flex flex-col px-6 py-10">
							<span class="font-mono text-xs tracking-wider text-slate-400 uppercase">{group.region}</span>
							<div class="mt-8 flex flex-1 flex-col justify-end divide-y divide-dashed divide-white/20">
								{#each group.stats as stat}
									<div class="py-8 first:pt-0 last:pb-0">
										<div class="font-sans-flex text-6xl font-medium tracking-tight">
											<span class="mr-1 text-xl text-teal-300">▸</span>{stat.value}
										</div>
										<div class="mt-3 text-sm leading-snug text-slate-300">{stat.note}</div>
										<div class="mt-5">
											{@render sourceChip(stat.source, stat.ref)}
										</div>
									</div>
								{/each}
							</div>
						</div>
					{/each}
				</div>

				<!-- dikutip vs tidak dikutip -->
				<div class="px-6 py-10">
					<div class="font-sans-flex text-xl font-medium">Dampak AI Overview terhadap Kunjungan Website</div>
					<div class="mt-1 text-sm text-slate-400">Perbandingan jumlah klik website ketika AI Overview muncul di hasil pencarian Google (indeks, tanpa AI Overview = 100).</div>
					<div class="mt-8 flex flex-col gap-5">
						{#each bars as bar}
							<div>
								<div class="flex justify-between gap-4 text-sm text-slate-300">
									<span>{bar.label}</span>
									<span class="font-mono text-white">{bar.value}</span>
								</div>
								<div class="mt-2 h-3 w-full bg-white/5">
									<div class="h-full {bar.width} {bar.color}"></div>
								</div>
							</div>
						{/each}
					</div>
					<div class="mt-8">
						{@render sourceChip('Seer Interactive · 2026', refs.seer)}
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
