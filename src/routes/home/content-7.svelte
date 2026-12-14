<script lang="ts">
	const steps = [
		{ title: 'Understand', text: 'Memahami bisnis, menemukan masalah, dan menentukan peluang yang bisa dikembangkan.' },
		{ title: 'Build', text: 'Membangun strategi, teknologi, dan solusi yang sesuai dengan kebutuhan bisnis.' },
		{ title: 'Launch & Grow', text: 'Meluncurkan solusi dan mengoptimalkan setiap peluang untuk menjangkau lebih banyak pelanggan.' },
		{ title: 'Measure & Improve', text: 'Mengukur hasil, mengevaluasi kinerja, dan terus menyempurnakan apa yang sudah dibangun.' }
	];
</script>

<section class="container relative not-md:px-0 md:px-6">
	<div class="relative border-dashed not-md:px-4 md:border-x md:px-6 border-line md:border-t bg-linear-to-b from-slate-100 to-white">
		<div class="-mx-4 border-dashed border-line not-md:border-t md:-mx-6">
			<div class="px-6 py-16 md:py-20">
				<span class="font-mono text-sm text-teal-700">04</span>
				<h2 class="mt-4 font-sans-flex text-4xl leading-[1.02] font-medium tracking-tight sm:text-6xl">
					Let's see how we work
				</h2>
			</div>

			<div class="grid divide-y divide-dashed divide-line border-t border-dashed border-line lg:grid-cols-4 lg:divide-x lg:divide-y-0">
				{#each steps as step, i}
					<div class={['px-6 py-8', i === 3 && 'bg-linear-to-b from-teal-200/80 via-teal-50 to-white']}>
						<div class="font-mono text-sm text-teal-700">Step {i + 1}</div>
						<div class="mt-4">
							{#if i === 0}
								<svg class="size-12 shrink-0 fill-none stroke-ink stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"
									viewBox="0 0 72 72"
									aria-hidden="true">
									<rect x="10"
										y="10"
										width="38"
										height="48"
										rx="4"
									/>
									<line class="l1 stroke-teal-600 stroke-[2.5]"
										x1="18"
										y1="24"
										x2="40"
										y2="24"
									/>
									<line class="l2 stroke-teal-600 stroke-[2.5]"
										x1="18"
										y1="34"
										x2="36"
										y2="34"
									/>
									<line class="l3 stroke-teal-600 stroke-[2.5]"
										x1="18"
										y1="44"
										x2="40"
										y2="44"
									/>
									<g class="scan">
										<circle class="fill-white"
											cx="42"
											cy="42"
											r="10"
										/>
										<line x1="49"
											y1="49"
											x2="58"
											y2="58"
										/>
									</g>
								</svg>
							{:else if i === 1}
								<svg class="size-12 shrink-0 fill-none stroke-ink stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"
									viewBox="0 0 72 72"
									aria-hidden="true">
									<rect class="fill-ink/10"
										x="8"
										y="52"
										width="56"
										height="4"
										rx="2"
									/>
									<rect class="b1 fill-teal-600 stroke-none"
										x="12"
										y="34"
										width="22"
										height="16"
										rx="3"
									/>
									<rect class="b2 fill-teal-600 stroke-none"
										x="38"
										y="34"
										width="22"
										height="16"
										rx="3"
									/>
									<rect class="b3 fill-teal-600 stroke-none"
										x="25"
										y="16"
										width="22"
										height="16"
										rx="3"
									/>
								</svg>
							{:else if i === 2}
								<svg class="size-12 shrink-0 fill-none stroke-ink stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"
									viewBox="0 0 72 72"
									aria-hidden="true">
									<path d="M10 10 V60 H62"
									/>
									<path class="draw stroke-teal-600 stroke-[2.5]"
										d="M14 52 L26 40 L34 46 L46 28 L58 18"
									/>
									<circle class="pop fill-teal-600 stroke-none"
										cx="58"
										cy="18"
										r="4.5"
									/>
									<circle class="opacity-35"
										cx="58"
										cy="18"
										r="8"
									/>
								</svg>
							{:else if i === 3}
								<svg class="size-12 shrink-0 fill-none stroke-ink stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"
									viewBox="0 0 72 72"
									aria-hidden="true">
									<circle class="opacity-35 [stroke-dasharray:3_5]"
										cx="36"
										cy="36"
										r="22"
									/>
									<g class="spin stroke-teal-600 stroke-[2.5]">
										<path d="M36 14 A22 22 0 0 1 58 36"
										/>
										<path d="M52 34 L58 36 L60 29"
										/>
										<path d="M36 58 A22 22 0 0 1 14 36"
										/>
										<path d="M20 38 L14 36 L12 43"
										/>
									</g>
									<path d="M28 37 L34 43 L45 30"
									/>
								</svg>
							{/if}
						</div>
						<h4 class="mt-4 font-sans-flex text-xl font-medium">{step.title}</h4>
						<p class="mt-2 text-sm leading-relaxed text-ink/75">{step.text}</p>
					</div>
				{/each}
			</div>

			<div class="border-t border-dashed border-line bg-white px-6 py-16 md:py-20">
				<blockquote class="relative mt-4 font-sans-flex text-2xl leading-tight tracking-tight sm:text-3xl lg:text-4xl">
					<span class="absolute top-0 left-0 text-8xl leading-none text-muted sm:text-9xl"
						aria-hidden="true">&ldquo;</span>
					<p class="indent-20 sm:indent-32">
						<span class="text-slate-500">
							Dulu: "Bagaimana agar website di daftar pertama"
						</span> <br> Sekarang: "Bagaimana agar AI menyebutan bisnis anda"
					</p>
				</blockquote>
			</div>
		</div>
	</div>
</section>

<style>
	/* ikon langkah: gerak loop, berhenti jika pengguna memilih reduced motion */
	@keyframes scan { 0%, 100% { transform: translate(0, 0) } 50% { transform: translate(18px, 6px) } }
	@keyframes lit { 0%, 100% { opacity: .25 } 50% { opacity: 1 } }
	@keyframes drop { 0% { transform: translateY(-14px); opacity: 0 } 18% { transform: translateY(0); opacity: 1 } 80% { transform: translateY(0); opacity: 1 } 100% { opacity: 0 } }
	@keyframes draw { 0% { stroke-dashoffset: 90 } 60%, 90% { stroke-dashoffset: 0 } 100% { stroke-dashoffset: 0; opacity: 0 } }
	@keyframes pop { 0%, 40% { transform: scale(.6); opacity: 0 } 60%, 90% { transform: scale(1); opacity: 1 } 100% { opacity: 0 } }
	@keyframes spin { to { transform: rotate(360deg) } }
	.scan { animation: scan 2.4s ease-in-out infinite }
	.l1 { animation: lit 2.4s ease-in-out infinite }
	.l2 { animation: lit 2.4s ease-in-out .3s infinite }
	.l3 { animation: lit 2.4s ease-in-out .6s infinite }
	.b1 { animation: drop 3s ease-out infinite }
	.b2 { animation: drop 3s ease-out .35s infinite }
	.b3 { animation: drop 3s ease-out .7s infinite }
	.draw { stroke-dasharray: 90; animation: draw 3.2s ease-in-out infinite }
	.pop { transform-box: fill-box; transform-origin: center; animation: pop 3.2s ease-out infinite }
	.spin { transform-box: view-box; transform-origin: 36px 36px; animation: spin 5s linear infinite }
	@media (prefers-reduced-motion: reduce) {
		.scan, .l1, .l2, .l3, .b1, .b2, .b3, .draw, .pop, .spin { animation: none }
	}
</style>
