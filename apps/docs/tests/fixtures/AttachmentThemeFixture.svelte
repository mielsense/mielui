<script lang="ts">
    import { shimmer } from '@mielui/svelte/attachments/shimmer';
</script>

<div data-testid="attachment-theme" style="--motion-duration-panel: 180ms">
    <span {@attach shimmer}>Preparing report</span>
</div>
