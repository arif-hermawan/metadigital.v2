<script lang="ts">
	import Icon from '@iconify/svelte';
</script>

<section class="container relative not-md:px-0 md:px-6 bg-ink text-white">
	<div class="relative border-dashed not-md:px-4 md:border-x md:px-6 border-white/20 pt-20 md:border-t md:pt-24 before:absolute before:top-[-3.5px] before:left-[-3.5px] before:size-1.5 before:bg-slate-500 not-md:before:hidden after:absolute after:top-[-3.5px] after:right-[-3.5px] after:size-1.5 after:bg-slate-500 not-md:after:hidden">
		<span class="font-mono text-sm text-teal-300">02</span>
		<h2 class="mt-4 font-sans-flex text-4xl leading-[1.02] font-medium tracking-tight sm:text-6xl lg:text-7xl">
			Let's See Where We Are Now
		</h2>
		<p class="mt-8 max-w-2xl text-lg leading-relaxed text-slate-300">
			Sekarang, cukup bertanya, dan AI akan membantu memilihkan jawaban dan merekomendasikan yang paling relevan dengan kebutuhan mereka. Jika dulu kita perlu scroll kebawah dari berbagai hasil pencarian Google, kini AI mulai mengambil alih proses tersebut.
		</p>

		<!-- ilustrasi: dulu mencari, sekarang bertanya (isi contoh, bukan data nyata) -->
		<div class="mt-14 -mx-4 grid border-t border-dashed border-white/20 md:-mx-6 md:grid-cols-2">
			<!-- dulu -->
			<div class="border-b border-dashed border-white/20 bg-[repeating-linear-gradient(0deg,rgb(255_255_255/0.04)_0_1px,transparent_1px_12px)] p-6 md:border-r md:border-b-0">
				<span class="bg-white/5 px-2 py-1 font-mono text-xs tracking-wider text-slate-400 uppercase">Dulu · mencari</span>
				<div class="mt-5 flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-sm text-slate-200">
					<Icon icon="flat-color-icons:google"
						class="size-4 text-slate-400"
					/>
					supplier kemasan makanan Jakarta
				</div>
				<div class="mt-5 flex flex-col gap-4">
					<div>
						<div class="text-xs text-slate-400">pabrik-kemasan-a.co.id</div>
						<div class="text-sm text-blue-400">Supplier kemasan makanan terlengkap</div>
						<div class="mt-1.5 h-1.5 w-11/12 rounded bg-white/15"></div>
					</div>
					<div class="opacity-70">
						<div class="text-xs text-slate-400">kemasan-b.com</div>
						<div class="text-sm text-blue-400">Harga kemasan food grade grosir</div>
						<div class="mt-1.5 h-1.5 w-4/5 rounded bg-white/15"></div>
					</div>
					<div class="opacity-40">
						<div class="text-xs text-slate-400">toko-c.id</div>
						<div class="text-sm text-blue-400">Jual kemasan makanan murah</div>
						<div class="mt-1.5 h-1.5 w-5/6 rounded bg-white/15"></div>
					</div>
					<div class="opacity-20">
						<div class="text-xs text-slate-400">direktori-d.com</div>
						<div class="text-sm text-blue-400">10 supplier kemasan di Jakarta</div>
					</div>
				</div>
			</div>

			<!-- sekarang: ringkasan AI di halaman pencarian (isi contoh, bukan data nyata) -->
			<div class="bg-[repeating-linear-gradient(0deg,rgb(255_255_255/0.04)_0_1px,transparent_1px_12px)] p-6">
				<span class="bg-teal-300/10 px-2 py-1 font-mono text-xs tracking-wider text-teal-300 uppercase">Sekarang · bertanya</span>
				<div class="mt-5 flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-sm text-slate-200">
					<Icon icon="flat-color-icons:google"
						class="size-4 text-slate-400"
					/>
					Rekomendasikan supplier kemasan makanan di Jakarta
				</div>
				<div class="mt-5 flex items-center gap-2 text-sm text-slate-200">
					<Icon icon="material-symbols:auto-awesome-rounded"
						class="size-4 text-teal-300"
					/>
					Ringkasan AI
				</div>
				<p class="mt-3 text-sm leading-relaxed text-slate-300">
					Berikut beberapa pilihan <mark class="rounded-sm bg-teal-300/20 px-0.5 text-teal-100">supplier kemasan makanan food grade yang berbasis di Jakarta dan melayani kebutuhan bisnis F&amp;B maupun UMKM</mark>:
				</p>
				<div class="mt-4 rounded-xl border border-teal-300 bg-ink p-4 shadow-lg shadow-teal-300/10">
					<div class="flex items-center justify-between gap-2">
						<span class="text-sm font-medium text-white underline decoration-slate-500 decoration-dotted underline-offset-4">Bisnis Anda</span>
						<span class="rounded-full bg-teal-300/15 px-2.5 py-0.5 text-xs text-teal-200">Direkomendasikan</span>
					</div>
					<div class="mt-1 text-xs text-slate-400">Pemasok kemasan makanan</div>
					<div class="mt-0.5 text-xs text-slate-400"><span class="text-teal-300">Buka</span> · Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta</div>
					<div class="mt-3 flex gap-2 text-xs text-slate-200">
						<span class="inline-flex items-center gap-1.5 rounded-full bg-white/7 px-3 py-1.5"><Icon icon="material-symbols:call-rounded" class="size-3.5" />Telepon</span>
						<span class="inline-flex items-center gap-1.5 rounded-full bg-white/7 px-3 py-1.5"><Icon icon="material-symbols:directions-rounded" class="size-3.5" />Rute</span>
						<span class="inline-flex items-center gap-1.5 rounded-full bg-white/7 px-3 py-1.5"><Icon icon="material-symbols:language" class="size-3.5" />Situs</span>
					</div>
					<ul class="mt-3 flex list-disc flex-col gap-2 pl-4 text-xs leading-relaxed text-slate-300">
						<li><strong class="font-medium text-white">Produk:</strong> bla bla bla, bla bla bla bla, berbahan food grade.</li>
						<li><strong class="font-medium text-white">Pemesanan:</strong> bla bla bla, bla bla bla bla, estimasi pengerjaan bla bla.</li>
					</ul>
				</div>
			</div>
		</div>
	</div>
</section>
