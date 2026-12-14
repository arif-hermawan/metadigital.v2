<script lang="ts">
	import Icon from '@iconify/svelte';

	type Props = {
		icon?: string;
		variant?: 'primary' | 'secondary';
		size?: 'xs' | 'sm' | 'md' | 'lg';
		type?: 'a' | 'button';
		action?: 'submit' | 'reset' | 'button';
		href?: string;
		disabled?: boolean;
		class?: string;
		label: string;
		onclick?: (event: MouseEvent) => void;
	};

	let {
		icon = 'lucide:chevron-right',
		variant = 'primary',
		size = 'md',
		type = 'button',
		action = 'button',
		href,
		disabled = false,
		class: className = '',
		label,
		onclick
	}: Props = $props();

	// Saat hover, kotak aksen melebar sampai menutupi seluruh tombol (tanpa sisa bingkai).
	// Huruf primary berganti dari terang ke gelap satu per satu (kiri ke kanan); secondary sudah gelap.
	const variants = {
		primary: { root: 'bg-neutral-950', letter: 'text-white group-hover:text-neutral-950' },
		secondary: { root: 'bg-neutral-200', letter: 'text-neutral-950' }
	};

	// jeda antar huruf (ms)
	const stagger = 18;
	const letters = $derived([...label]);

	// tinggi tombol = lebar kotak aksen + 8px (inset 4px atas/bawah)
	const sizes = {
		xs: { root: 'h-11 pl-4 pr-16 text-xs', accent: 'w-9' },
		sm: { root: 'h-12 pl-5 pr-18 text-sm', accent: 'w-10' },
		md: { root: 'h-14 pl-6 pr-20 text-base', accent: 'w-12' },
		lg: { root: 'h-16 pl-7 pr-22 text-lg', accent: 'w-14' }
	};

	function handleClick(event: MouseEvent) {
		if (disabled) {
			event.preventDefault();
			return;
		}

		onclick?.(event);
	}
</script>

<svelte:element this={type === 'a' ? 'a' : 'button'}
	role={type === 'a' ? 'link' : 'button'}
	href={type === 'a' && !disabled ? href : undefined}
	type={type === 'button' ? action : undefined}
	class={`group relative inline-flex items-center justify-center rounded-lg font-medium not-disabled:cursor-pointer ${variants[variant].root} ${sizes[size].root} ${className}`}
	disabled={type === 'button' ? disabled : undefined}
	aria-disabled={type === 'a' ? disabled : undefined}
	tabindex={type === 'a' && disabled ? -1 : undefined}
	onclick={handleClick}>
	<span class="sr-only">{label}</span>

	<span class="relative z-10 whitespace-pre"
		aria-hidden="true">
		{#each letters as letter, i}
			<span class={`transition-colors duration-75 group-hover:duration-200 group-hover:delay-(--d) ${variants[variant].letter}`}
				style:--d={`${i * stagger}ms`}>{letter}</span>
		{/each}
	</span>

	<!-- kotak aksen: melebar menutupi tombol saat hover -->
	<span class={`absolute inset-y-1 right-1 rounded-md bg-teal-500 transition-[top,right,bottom,width,border-radius] duration-300 ease-[cubic-bezier(.76,0,.24,1)] group-hover:duration-[540ms] group-hover:inset-y-0 group-hover:right-0 group-hover:w-full group-hover:rounded-lg ${sizes[size].accent}`}
		aria-hidden="true"></span>

	<!-- panah: tetap di tempat, tidak ikut melebar -->
	<span class={`absolute inset-y-1 right-1 z-10 grid place-items-center text-neutral-950 ${sizes[size].accent}`}
		aria-hidden="true">
		<Icon {icon}
			class="size-[1.4em] transition-[width,height] duration-300 group-hover:size-[1.2em]"
		/>
	</span>
</svelte:element>
