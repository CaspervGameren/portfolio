<script lang="ts">
	let { label, name, icon } = $props();
</script>

<button aria-label={label}>{(name, icon)}</button>
