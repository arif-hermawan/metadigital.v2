<script lang="ts">
	import type { Snippet } from 'svelte';

	type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
	type Size = 'sm' | 'md' | 'lg';

	let {
		variant = 'primary',
		size = 'md',
		disabled = false,
		type = 'button',
		class: className = '',
		children,
		...rest
	}: {
		variant?: Variant;
		size?: Size;
		disabled?: boolean;
		type?: 'button' | 'submit' | 'reset';
		class?: string;
		children: Snippet;
	} = $props();

	const variants: Record<Variant, string> = {
		primary: 'bg-teal-500',
		secondary: 'bg-slate-900 hover:bg-slate-800 text-slate-100 hover:text-slate-50',
		outline: 'border border-base-300 hover:bg-base-200',
		ghost: 'hover:bg-base-200',
		danger: 'bg-error text-error-content hover:bg-error/90'
	};

	const sizes: Record<Size, string> = {
		sm: 'h-8 px-3 text-xs',
		md: 'h-10 px-4 text-sm',
		lg: 'h-12 px-6 text-base'
	};
</script>

<button
	{...rest}
	{type}
	{disabled}
	class="cursor-pointer inline-flex items-center justify-center gap-2 rounded font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 {variants[variant]} {sizes[size]} {className}"
>
	{@render children()}
</button>