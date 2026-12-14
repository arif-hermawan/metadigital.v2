<script lang="ts">

	const terms = [
		{ name: 'SEO', tag: 'Lama', text: 'Agar website bisnis ditemukan di hasil pencarian.', hot: false },
		{ name: 'AEO', tag: 'Baru', text: 'Agar konten bisnis digunakan AI sebagai jawaban.', hot: true },
		{ name: 'GEO', tag: 'Baru', text: 'Agar bisnis direkomendasikan AI berdasarkan relevansi.', hot: true }
	];
</script>

<section class="container relative not-md:px-0 md:px-6 bg-ink text-white before:absolute before:-bottom-[3.5px] before:z-10 before:left-[calc(1.5rem-2.5px)] before:size-1.5 before:bg-slate-500 not-md:before:hidden after:absolute after:right-[calc(1.5rem-2.5px)] after:-bottom-[3.5px] after:z-10 after:size-1.5 after:bg-slate-500 not-md:after:hidden">
	<div class="relative border-dashed not-md:px-4 md:border-x md:px-6 border-white/20 md:border-t before:absolute before:top-[-3.5px] before:left-[-3.5px] before:size-1.5 before:bg-slate-500 not-md:before:hidden after:absolute after:top-[-3.5px] after:right-[-3.5px] after:size-1.5 after:bg-slate-500 not-md:after:hidden">
		<div class="-mx-4 md:-mx-6">
			<div class="border-dashed border-white/20 p-6 not-md:border-t py-16">
				<span class="font-mono text-xs tracking-wider text-teal-300 uppercase">
					Kesimpulan
				</span>
				<blockquote class="relative mt-4 font-sans-flex text-2xl leading-tight tracking-tight sm:text-3xl lg:text-4xl">
					<span class="absolute top-0 left-0 text-8xl leading-none text-white sm:text-9xl"
						aria-hidden="true">&ldquo;</span>
					<p class="indent-20 sm:indent-32">
						<span class="text-slate-500">
							Dulu: "Bagaimana agar website di daftar pertama"
						</span> <br> Sekarang: "Bagaimana agar AI menyebutan bisnis anda"
					</p>
				</blockquote>
				<h3 class="mt-10 font-sans-flex text-2xl font-medium sm:text-3xl">
					& Kunci nya ada 3
				</h3>
			</div>

			<div class="grid divide-y divide-dashed divide-white/20 border-t border-dashed border-white/20 md:grid-cols-3 md:divide-x md:divide-y-0">
				{#each terms as term}
					<div class="flex min-h-56 flex-col justify-between p-6">
						<span class="font-mono text-xs tracking-wider uppercase {term.hot ? 'text-teal-300' : 'text-slate-500'}">
							{term.tag}
						</span>
						<div class="py-10">
							<div class="font-sans-flex text-6xl font-medium tracking-tight {term.hot ? 'text-teal-300' : 'text-slate-300'}">
								{term.name}
							</div>
							<p class="mt-3 text-sm leading-snug text-slate-400">
								{term.text}
							</p>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>
