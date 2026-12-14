<script lang="ts">
	import { Button3 } from '#lib/components/ui/button/index.ts';
</script>

<section class="container relative not-md:px-0 md:px-6 bg-ink text-white before:absolute before:-bottom-[3.5px] before:z-10 before:left-[calc(1.5rem-2.5px)] before:size-1.5 before:bg-slate-500 not-md:before:hidden after:absolute after:right-[calc(1.5rem-2.5px)] after:-bottom-[3.5px] after:z-10 after:size-1.5 after:bg-slate-500 not-md:after:hidden">
	<div class="flutes flutes-top flutes-color-teal-400 pointer-events-none absolute inset-x-0 top-0 mx-auto h-28 md:w-3/5"
		aria-hidden="true"></div>

	<div class="relative border-dashed not-md:px-4 md:border-x md:px-6 border-white/20 pt-24 pb-14 md:border-t md:py-32 before:absolute before:top-[-3.5px] before:left-[-3.5px] before:size-1.5 before:bg-slate-500 not-md:before:hidden after:absolute after:top-[-3.5px] after:right-[-3.5px] after:size-1.5 after:bg-slate-500 not-md:after:hidden">
		<h2 class="max-w-4xl font-sans-flex text-4xl leading-[1.02] font-medium tracking-tight sm:text-6xl lg:text-7xl">
			Mulai dengan satu percakapan.
		</h2>
		<div class="mt-10">
			<Button3 type="a"
				href="/contact"
				variant="secondary"
				label="Hubungi kami"
			/>
		</div>
	</div>
</section>
