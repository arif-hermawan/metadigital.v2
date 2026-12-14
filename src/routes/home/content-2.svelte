<script lang="ts">
	import Icon from '@iconify/svelte';
	import { getLocale } from '#lib/paraglide/runtime.js';

	const locale = getLocale();

	const quotes = [
		{
			name: 'Walter Landor',
			logo: '',
			photo: 'https://api.dicebear.com/9.x/initials/svg?seed=Walter%20Landor',
			role: { en: 'Founder', id: 'Pendiri' },
			text: { en: 'Products are made in the factory, but brands are created in the mind.', id: 'Produk dibuat di pabrik, tetapi brand diciptakan di benak orang.' }
		},
		{
			name: 'Jeff Bezos',
			logo: '',
			photo: 'https://api.dicebear.com/9.x/initials/svg?seed=Jeff%20Bezos',
			role: { en: 'Founder', id: 'Pendiri' },
			text: { en: 'A brand for a company is like a reputation for a person.', id: 'Brand bagi perusahaan ibarat reputasi bagi seseorang.' }
		},
		{
			name: 'Peter Drucker',
			logo: '',
			photo: 'https://api.dicebear.com/9.x/initials/svg?seed=Peter%20Drucker',
			role: { en: 'Author, Management: Tasks, Responsibilities, Practices', id: 'Penulis, Management: Tasks, Responsibilities, Practices' },
			text: { en: 'The aim of marketing is to make selling superfluous.', id: 'Tujuan pemasaran adalah membuat penjualan tidak lagi diperlukan.' }
		}
	];

	let active = $state(0);
	const quote = $derived(quotes[active]);
</script>

<section class="container relative not-md:px-0 md:px-6">
	<div class="relative border-dashed not-md:px-4 md:border-x md:px-6 border-line pt-10 pb-20 md:border-t md:py-25">
		<figure class="flex flex-col gap-10 rounded-3xl bg-linear-to-br from-white via-[#f0f1f3] to-[#dfe3e8] p-8 md:p-12 lg:h-104 lg:flex-row lg:gap-16 lg:p-16">
			<!-- kiri: logo brand di atas, penutur di bawah -->
			<div class="flex flex-col justify-between gap-10 max-lg:order-2 lg:w-64">
				<div>
					{#if quote.logo}
						<img src={quote.logo}
							alt=""
							class="h-10 w-auto"
						/>
					{/if}
				</div>
				{#key active}
					<div class="animate-[rk-card_500ms_cubic-bezier(0,0,0.2,1)_both]">
						{#if quote.photo}
							<img src={quote.photo}
								alt={quote.name}
								class="mb-5 size-16 rounded-full object-cover"
							/>
						{/if}
						<p class="font-sans-flex text-2xl">{quote.name}</p>
						<p class="mt-2 font-mono text-sm tracking-wide text-slate-500 uppercase">{quote.role[locale]}</p>
					</div>
				{/key}
			</div>

			<!-- kanan: kutipan di atas, garis dan tombol di bawah -->
			<div class="flex flex-1 flex-col justify-between gap-10 max-lg:order-1">
				{#key active}
					<blockquote class="relative animate-[rk-card_500ms_cubic-bezier(0,0,0.2,1)_both] font-sans-flex text-2xl leading-tight sm:text-3xl lg:text-4xl">
						<span class="absolute top-0 left-0 text-8xl leading-none text-slate-300 sm:text-9xl"
							aria-hidden="true">&ldquo;</span>
						<p class="indent-20 sm:indent-32">{quote.text[locale]}</p>
					</blockquote>
				{/key}

				<div class="flex justify-end gap-3 border-t border-slate-300 pt-8">
					<button type="button"
						class="inline-flex size-12 cursor-pointer items-center justify-center rounded-full border-2 border-slate-300 bg-white disabled:cursor-default disabled:border-transparent disabled:bg-transparent disabled:text-slate-400"
						aria-label="Kutipan sebelumnya"
						disabled={active === 0}
						onclick={() => active--}>
						<Icon icon="material-symbols:arrow-back-rounded"
							class="size-6"
						/>
					</button>
					<button type="button"
						class="inline-flex size-12 cursor-pointer items-center justify-center rounded-full border-2 border-slate-300 bg-white disabled:cursor-default disabled:border-transparent disabled:bg-transparent disabled:text-slate-400"
						aria-label="Kutipan berikutnya"
						disabled={active === quotes.length - 1}
						onclick={() => active++}>
						<Icon icon="material-symbols:arrow-forward-rounded"
							class="size-6"
						/>
					</button>
				</div>
			</div>
		</figure>
	</div>
</section>
