
<script lang="ts">
	import Icon from '@iconify/svelte';
	import type { Snippet } from 'svelte';

	type Props = {
		iconLeft?: string;
		iconClass?: string;
		variant?: 'bg' | 'ghost';
		size?: 'xs' | 'sm' | 'md' | 'lg';
		type?: 'a' | 'button';
		action?: 'submit' | 'reset' | 'button';
		href?: string;
		disabled?: boolean;
		class?: string;
		children: Snippet;
		onclick?: (event: MouseEvent) => void;
	};

	let {
		iconLeft = 'mynaui:chevron-right-solid',
		iconClass = 'size-[1.25em]',
		variant = 'bg',
		size = 'md',
		type = 'button',
		action = 'button',
		href,
		disabled = false,
		class: className = '',
		children,
		onclick
	}: Props = $props();

	const variants = {
		bg: 'bg-ink text-neutral-200',
		ghost: 'text-ink'
	};

	const sizes = {
        xs: 'h-9 px-3 text-sm',
		sm: 'h-10 px-5 text-sm',
		md: 'h-12 px-6 text-base',
		lg: 'h-14 px-7 text-lg'
	};

	function handleClick(event: MouseEvent) {
		if (disabled) {
			event.preventDefault();
			return;
		}

		onclick?.(event);
	}
</script>

<svelte:element
	this={type === 'a' ? 'a' : 'button'}
	role={type === 'a' ? 'link' : 'button'}
	href={type === 'a' && !disabled ? href : undefined}
	type={type === 'button' ? action : undefined}
	class={`group relative inline-flex items-center justify-center overflow-hidden rounded-md font-medium not-disabled:cursor-pointer ${variants[variant]} ${sizes[size]} ${className}`}
	disabled={type === 'button' ? disabled : undefined}
	aria-disabled={type === 'a' ? disabled : undefined}
	tabindex={type === 'a' && disabled ? -1 : undefined}
	onclick={handleClick}
>
	<div class="relative inline-flex items-center">
		<!-- icon kiri: diam di tempat, memudar cepat saat hover, muncul lagi belakangan saat selesai -->
		<div
			class="absolute left-0 scale-100 opacity-100 transition duration-100 delay-150 group-hover:scale-75 group-hover:opacity-0 group-hover:delay-0"
			aria-hidden="true"
		>
			<Icon icon={iconLeft} class={iconClass} />
		</div>

		<!-- teks bergeser ke kiri; icon kanan ikut bergeser dan muncul setelah teks hampir sampai -->
		<div class="relative inline-flex items-center transition-transform duration-300 ease-out group-hover:-translate-x-6">
			<span class="pl-6">
				{@render children()}
			</span>

			<div
				class="absolute right-0 translate-x-6 scale-75 opacity-0 transition duration-100 group-hover:scale-100 group-hover:opacity-100 group-hover:delay-150"
				aria-hidden="true"
			>
				<Icon icon="mynaui:chevron-right-solid" class={iconClass} />
			</div>
		</div>
	</div>
</svelte:element>
