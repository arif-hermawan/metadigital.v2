<script lang="ts">
	import Icon from '@iconify/svelte';
	import LogoSolid from '#lib/components/brand/logo-solid.svelte';

	// placeholder, ganti dengan akun asli
	const socials = [
		{ name: 'Instagram', icon: 'ri:instagram-line', href: '#' },
		{ name: 'LinkedIn', icon: 'ri:linkedin-fill', href: '#' },
		{ name: 'YouTube', icon: 'ri:youtube-fill', href: '#' }
	];
</script>

<footer class="container relative not-md:px-0 md:px-6 bg-ink text-white">
	<div class="relative border-dashed not-md:px-4 md:border-x md:px-6 border-white/20 py-8 md:border-t">
		<div class="grid items-center gap-6 not-md:justify-items-center md:grid-cols-3">
			<a href="/"
				class="flex items-center gap-x-1.5 md:justify-self-start"
				aria-label="Metadigital">
				<LogoSolid class="size-6" />
				<span class="font-sans-flex text-xl"><span class="font-medium">Meta</span>digital</span>
			</a>

			<p class="text-center text-sm text-slate-400">
				© {new Date().getFullYear()} PT Metadigital Core Lab
			</p>

			<ul class="flex items-center gap-4 md:justify-self-end">
				{#each socials as social (social.name)}
					<li>
						<a href={social.href}
							class="text-slate-300 transition hover:text-white"
							aria-label={social.name}>
							<Icon icon={social.icon}
								class="size-5"
							/>
						</a>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</footer>
