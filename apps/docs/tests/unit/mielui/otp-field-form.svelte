<script lang="ts">
    import OTPField from '@mielui/svelte/components/otp-field/otp-field.svelte';

    let {
        onsubmit,
        pasteTransformer
    }: {
        onsubmit: (code: FormDataEntryValue | null) => void;
        pasteTransformer?: (text: string) => string;
    } = $props();
</script>

<form
    onsubmit={(event) => {
        event.preventDefault();
        onsubmit(new FormData(event.currentTarget).get('code'));
    }}
>
    <OTPField aria-label="Code" name="code" length={4} required {pasteTransformer} />
    <button type="submit">Verify</button>
    <button type="reset">Reset</button>
</form>
