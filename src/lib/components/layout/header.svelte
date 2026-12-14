<script lang="ts">
	import Icon from '@iconify/svelte';
	import { fade } from 'svelte/transition';
	import { page } from '$app/state';
	import { m } from '#lib/paraglide/messages.js';
	import { nav, type NavItem } from '#lib/content/nav.ts';
	import LogoColor from '#lib/components/brand/logo-color.svelte';
	import { Button2 } from '#lib/components/ui/button/index.ts';

	let open = $state(false); // menu mobile
	let openMenu = $state<string | null>(null); // dropdown desktop (href item yang terbuka)
	let headerHeight = $state(0); // lapisan redup dimulai tepat di bawah header
	let scrollY = $state(0);
	let closeTimer: ReturnType<typeof setTimeout> | undefined;

	const pathname = $derived(page.url.pathname);

	// transparan di puncak halaman; putih saat digulir atau saat menu terbuka
	const solid = $derived(scrollY > 0 || open || openMenu !== null);
	const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

	// panel lebar (mega menu) bila ada banyak kolom atau kartu promo, selain itu kartu kecil
	const isWide = (item: NavItem) => (item.groups?.length ?? 0) > 1 || !!item.promo;

	// anak menu untuk mobile: judul pilar bila ada, selain itu link langsung
	const mobileLinks = (item: NavItem) =>
		item.groups?.flatMap((g) =>
			g.href && g.title ? [{ href: g.href, label: g.title }] : g.links
		) ?? [];

	function show(id: string) {
		clearTimeout(closeTimer);
		openMenu = id;
	}

	function hideSoon() {
		clearTimeout(closeTimer);
		closeTimer = setTimeout(() => (openMenu = null), 150);
	}

	// tutup semua menu saat pindah halaman
	$effect(() => {
		void pathname;
		open = false;
		openMenu = null;
	});
</script>

<svelte:window bind:scrollY
	onkeydown={(e) => {
		if (e.key === 'Escape') {
			open = false;
			openMenu = null;
		}
	}}
/>

<!-- latar redup + blur hanya untuk konten di bawah header (di luar header supaya blur-nya mengenai halaman) -->
{#if openMenu || open}
	<div class={[
			'fixed inset-x-0 bottom-0 z-40 bg-ink/10 backdrop-blur-xs',
			open ? 'pointer-events-auto' : 'pointer-events-none'
		]}
		transition:fade={{ duration: 100 }}
		onclick={() => (open = false)}
		style:top="{headerHeight}px"
		aria-hidden="true"></div>
{/if}

<!-- tinggi bar tetap 4rem (+1px garis); margin negatif menarik konten (hero) naik ke bawah header -->
<header class={[
		'sticky top-0 z-50 -mb-16.25 border-b transition-colors duration-200',
		solid ? 'border-line bg-white/85 backdrop-blur-md' : 'border-transparent bg-transparent'
	]}
	bind:offsetHeight={headerHeight}>
	<div class="flex h-16 items-center justify-between px-10 py-3 not-md:px-3 md:grid md:grid-cols-[1fr_auto_1fr]">
		<!-- brand -->
		<a href="/"
			class="flex items-center gap-x-1.5 justify-self-start"
			aria-label="Metadigital">
			<LogoColor class="size-6" />
			<h1 class="font-sans-flex text-xl">
				<span class="font-medium">Meta</span>digital
			</h1>
		</a>

		<!-- menu desktop -->
		<nav class="hidden items-center gap-x-1 md:flex"
			aria-label="Main">
			{#each nav as item (item.href)}
				{@const wide = isWide(item)}
				<div role="presentation"
					onmouseenter={() => item.groups && show(item.href)}
					onmouseleave={hideSoon}
					onfocusin={() => item.groups && show(item.href)}
					onfocusout={(e) => {
						if (!e.currentTarget.contains(e.relatedTarget as Node | null)) hideSoon();
					}}>
					<a href={item.href}
						aria-current={isActive(item.href) ? 'page' : undefined}
						data-open={openMenu === item.href ? '' : undefined}
						class="inline-flex font-medium items-center gap-x-0.5 rounded px-3 py-2 text-sm text-ink transition-colors hover:text-ink aria-[current=page]:text-ink data-open:bg-ink/5 data-open:text-ink">
						{item.label()}
						{#if item.groups}
							<Icon icon="material-symbols:keyboard-arrow-down-rounded"
								class={['size-4 transition-transform', openMenu === item.href && 'rotate-180']}
							/>
						{/if}
					</a>

					{#if item.groups && openMenu === item.href}
						<div class="absolute inset-x-0 top-[calc(100%+1px)] border-b border-line bg-white shadow-[0_16px_40px_rgba(9,13,18,0.12)]"
							transition:fade={{ duration: 100 }}>
							<div class={['px-10 py-8', wide && 'flex gap-8']}>
								{#if wide}
									<div class="grid flex-1 gap-x-8"
										style:grid-template-columns={`repeat(${item.groups.length}, minmax(0, 1fr))`}>
										{#each item.groups as group (group.href)}
											<div>
												<div class="pb-3">
													<a href={group.href ?? item.href}
														class="flex items-center gap-x-2 text-base text-ink underline-offset-4 hover:underline">
														{#if group.icon}
															<Icon icon={group.icon}
																class="size-5"
															/>
														{/if}
														{group.title?.()}
													</a>
													{#if group.hint}
														<p class={['mt-0.5 text-xs text-muted', group.icon && 'pl-7']}>{group.hint()}</p>
													{/if}
												</div>

												<ul class="flex flex-col gap-y-0.5 border-t border-line pt-3">
													{#each group.links as link (link.href)}
														<li>
															<a href={link.href}
																class="-mx-2 block rounded-md px-2 py-1.5 text-sm text-ink hover:bg-ink/5">
																{link.label()}
															</a>
														</li>
													{/each}
												</ul>
											</div>
										{/each}
									</div>

									{#if item.promo}
										<aside class="flex w-72 shrink-0 flex-col justify-between rounded-lg bg-surface p-6">
											<div>
												<p class="text-lg leading-snug text-ink">{item.promo.title()}</p>
												<p class="mt-2 text-sm text-muted">{item.promo.text()}</p>
											</div>
											<a href={item.promo.href}
												class="mt-6 inline-flex items-center gap-x-1 text-sm font-medium text-ink">
												{item.promo.cta()}
												<Icon icon="material-symbols:arrow-forward-rounded"
													class="size-4"
												/>
											</a>
										</aside>
									{/if}
								{:else}
									<ul class="-mx-3 grid max-w-4xl grid-cols-[repeat(auto-fill,minmax(16rem,1fr))] gap-x-8 gap-y-1">
										{#each item.groups.flatMap((g) => g.links) as link (link.href)}
											<li>
												<a href={link.href}
													class="block rounded-md px-3 py-2 hover:bg-ink/5">
													<span class="block text-sm text-ink">{link.label()}</span>
													{#if link.hint}
														<span class="block text-xs text-muted">{link.hint()}</span>
													{/if}
												</a>
											</li>
										{/each}
									</ul>
								{/if}
							</div>
						</div>
					{/if}
				</div>
			{/each}
		</nav>

		<div class="flex items-center justify-end gap-x-2">
			<!-- cta desktop -->
			<div class="hidden md:block">
				<Button2 type="a"
					href="/contact"
					size="xs"
					iconLeft="material-symbols:call"
					class="bg-ink">
					{m.contact_us()}
				</Button2>
			</div>

			<!-- toggle menu mobile -->
			<button type="button"
				class="inline-flex size-10 cursor-pointer items-center justify-center md:hidden"
				aria-expanded={open}
				aria-controls="mobile-menu"
				aria-label={open ? m.close() : m.menu()}
				onclick={() => (open = !open)}>
				<Icon icon={open ? 'material-symbols:close-rounded' : 'material-symbols:menu-rounded'}
					class="size-6"
				/>
			</button>
		</div>
	</div>

	<!-- menu mobile -->
	{#if open}
		<div class="absolute inset-x-0 top-[calc(100%+1px)] overflow-y-auto border-b border-line bg-white shadow-[0_16px_40px_rgba(9,13,18,0.12)] md:hidden"
			id="mobile-menu"
			style:max-height="calc(100dvh - {headerHeight}px)">
			<nav class="flex flex-col px-3 py-2"
				aria-label="Main">
				{#each nav as item (item.href)}
					{@const children = mobileLinks(item)}
					<div class="border-b border-line py-3">
						<a href={item.href}
							aria-current={isActive(item.href) ? 'page' : undefined}
							class="text-base text-muted aria-[current=page]:text-ink">
							{item.label()}
						</a>

						{#if children.length}
							<ul class="mt-2 flex flex-col gap-y-2 border-l border-line pl-3">
								{#each children as child (child.href)}
									<li>
										<a href={child.href}
											class="text-sm text-muted">
											{child.label()}
										</a>
									</li>
								{/each}
							</ul>
						{/if}
					</div>
				{/each}

				<div class="py-4">
					<Button2 type="a"
						href="/contact"
						size="sm"
						iconLeft="material-symbols:call"
						class="w-full bg-ink">
						{m.contact_us()}
					</Button2>
				</div>
			</nav>
		</div>
	{/if}
</header>
