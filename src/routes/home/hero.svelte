<script lang="ts">
	import { Button3 } from '#lib/components/ui/button/index.ts';
</script>

<section class="container relative not-md:px-0 md:px-6 overflow-hidden">
	<div class="pointer-events-none absolute inset-x-0 top-0 mx-auto h-48 bg-[radial-gradient(ellipse_at_top,var(--color-teal-200),transparent_70%)] opacity-70 md:w-3/4"
		aria-hidden="true"></div>

	<div class="relative border-dashed not-md:px-4 md:border-x md:px-6 border-line pt-20 pb-10 md:py-24">
		<div class="flex flex-col items-start text-left mt-10 md:items-center md:text-center">
			<h2 class="font-mono text-sm text-muted">
				Metadigital / <span class="text-amber-600 font-medium">Trusted</span> by 100+ client
			</h2>
			<h3 class="mt-8 md:mt-10 font-sans-flex text-4xl leading-[1.05] font-medium tracking-tight text-balance sm:text-6xl lg:text-7xl">
				Let's Focus on what matters. Solve what matters
			</h3>
			<p class="mt-5 md:mt-8 font-sans-flex text-muted md:text-lg max-w-md text-balance">
				Kami membantu mencari solusi bisnis dan meningkatkan penjualan, awareness, dan trafik.
			</p>
		</div>

		<div class="mt-10 flex w-fit flex-col gap-3 md:w-auto md:flex-row md:items-center md:justify-center">
			<Button3 type="a"
				size="sm"
				href="/contact"
				label="Konsultasi sekarang"
			/>
			<a href="/service"
				class="inline-flex h-12 items-center rounded border-0 bg-white md:border md:border-ink/40 px-5 text-sm font-medium transition hover:bg-ink/5">
				Lihat caranya
			</a>
		</div>
	</div>
</section>
