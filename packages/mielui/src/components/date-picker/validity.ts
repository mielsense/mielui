import type { Attachment } from 'svelte/attachments';

/**
 * Replaces the browser validation message of a date input while ui-sdk marks it invalid. The
 * message is cleared when the input turns valid, the message changes, or the input unmounts.
 */
export function invalidMessage(
    message: string | undefined,
    invalid: boolean
): Attachment<HTMLInputElement> {
    return (node) => {
        if (!message || !invalid) {
            return;
        }

        node.setCustomValidity(message);

        return () => {
            if (node.validationMessage === message) {
                node.setCustomValidity('');
            }
        };
    };
}
