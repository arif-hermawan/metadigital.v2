<script lang="ts">
	let { class: className = '' }: { class?: string } = $props();
</script>

<!-- logo warna asli: dua batang gradasi (teal ke ungu / biru) dan satu titik teal -->
<svg class={className}
	viewBox="0 0 186 134"
	fill="none"
	xmlns="http://www.w3.org/2000/svg">
	<rect x="92.9304"
		y="18.5168"
		width="46.4786"
		height="125.663"
		rx="23.2393"
		transform="rotate(-23.2209 92.9304 18.5168)"
		fill="url(#md-logo-right)"
	/>
	<rect x="30.6663"
		y="18.3254"
		width="46.4786"
		height="125.663"
		rx="23.2393"
		transform="rotate(-23.2209 30.6663 18.3254)"
		fill="url(#md-logo-left)"
	/>
	<rect y="91.7836"
		width="45.3073"
		height="45.3073"
		rx="22.6536"
		transform="rotate(-23.2209 0 91.7836)"
		fill="#64C5B4"
	/>
	<defs>
		<linearGradient id="md-logo-right"
			x1="116.17"
			y1="18.5168"
			x2="116.17"
			y2="144.18"
			gradientUnits="userSpaceOnUse">
			<stop stop-color="#67BBB3" />
			<stop offset="1"
				stop-color="#504D93"
			/>
		</linearGradient>
		<linearGradient id="md-logo-left"
			x1="53.9"
			y1="18.3254"
			x2="53.9"
			y2="143.988"
			gradientUnits="userSpaceOnUse">
			<stop stop-color="#67BBB3" />
			<stop offset="0.520413"
				stop-color="#6AB6B4"
			/>
			<stop offset="0.848958"
				stop-color="#638AA7"
			/>
		</linearGradient>
	</defs>
</svg>
