<script lang="ts">
	import Icon from '@iconify/svelte';
	import { Button2 } from '#lib/components/ui/button/index.ts';
	import { pillars } from '#lib/content/services.ts';

	// kalimat pilar, urutan sama dengan pillars
	const pillarTexts = [
		'Strategi digital untuk menjangkau pelanggan, membangun brand, dan mendorong pertumbuhan bisnis.',
		'Teknologi dan sistem digital yang dirancang untuk mendukung kebutuhan dan pertumbuhan bisnis.',
		'Mengintegrasikan AI dan automasi untuk menyederhanakan pekerjaan dan membuka kemampuan baru bagi bisnis.'
	];
</script>

<section class="container relative not-md:px-0 md:px-6">
	<div class="relative border-dashed not-md:px-4 md:border-x md:px-6 border-line md:border-t">
		<div class="-mx-4 md:-mx-6">
			<div class="px-6 py-16 md:py-20">
				<span class="font-mono text-sm text-teal-700">03</span>
				<h2 class="mt-4 font-sans-flex text-4xl leading-[1.02] font-medium tracking-tight sm:text-6xl">
					Let's see what we can do
				</h2>
			</div>

			<div class="grid divide-y divide-dashed divide-line border-t border-dashed border-line md:grid-cols-3 md:divide-x md:divide-y-0">
				{#each pillars as pillar, i (pillar.slug)}
					<div class="flex flex-col px-6 py-10">
						<div class="flex items-center justify-between">
							<span class="bg-ink/5 px-2 py-0.5 font-mono text-xs text-muted uppercase">{pillar.focus()}</span>
							<Icon icon={pillar.icon}
								class="size-6 text-teal-700"
							/>
						</div>
						<h4 class="mt-4 font-sans-flex text-2xl font-medium">{pillar.name()}</h4>
						<p class="mt-2 text-sm text-ink/75">{pillarTexts[i]}</p>
						<ul class="mt-5 text-sm">
							{#each pillar.capabilities as capability (capability.slug)}
								<li class="border-t border-dashed border-line py-2">{capability.name}</li>
							{/each}
						</ul>
						<div class="mt-5 -ml-3">
							<Button2 type="a"
								href="/services/{pillar.slug}"
								variant="ghost"
								size="xs"
								iconClass="size-[1.25em] text-teal-600"
								class="justify-self-start">
								Lihat layanan
							</Button2>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>
