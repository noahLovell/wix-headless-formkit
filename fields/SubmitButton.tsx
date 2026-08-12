import { forms } from "@wix/forms";

interface SubmitButtonProps {
  field: forms.Field;
  isFirstPage: boolean;
  isLastPage: boolean;
  isSubmitting: boolean;
  onPreviousPage: () => void;
}

export default function SubmitButton({
  field,
  isFirstPage,
  isLastPage,
  isSubmitting,
  onPreviousPage,
}: SubmitButtonProps) {
  const options = field.displayOptions?.pageNavigationOptions;

  if (!options) {
    return null;
  }

  return (
    <div>
      {!isFirstPage && (
        <button type="button" disabled={isSubmitting} onClick={onPreviousPage}>
          {options.previousPageText ?? "Back"}
        </button>
      )}

      <button type="submit" disabled={isSubmitting}>
        {isLastPage
          ? isSubmitting
            ? "Submitting..."
            : (options.submitText ?? "Submit")
          : (options.nextPageText ?? "Next")}
      </button>
    </div>
  );
}
