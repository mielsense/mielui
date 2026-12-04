<script lang="ts">
    import { Separator, type SeparatorProps } from '../../components/separator';
    import { readToolbarContext } from './context';

    let { element = $bindable(null), orientation, ...rest }: SeparatorProps = $props();
    const toolbar = readToolbarContext();
</script>

<Separator
    {...rest}
    bind:element
    orientation={orientation ?? (toolbar.orientation === 'horizontal' ? 'vertical' : 'horizontal')}
/>
