export default function getNativeValidationError(
  element: HTMLInputElement | HTMLTextAreaElement,
  patternMessage?: string | null,
): string | undefined {
  if (element.validity.valid) {
    return undefined;
  }

  if (element.validity.patternMismatch && patternMessage) {
    return patternMessage;
  }

  return element.validationMessage || undefined;
}
