import { forms } from "@wix/forms";
import getNativeValidationError from "../getNativeValidationError";
import FieldShell from "./FieldShell";

interface TextAreaProps {
  field: forms.Field;
  requiredIndicatorProperties?: forms.RequiredIndicatorProperties;

  value: string;
  touched: boolean;
  error?: string;

  onChange: (value: string) => void;
  onBlur: () => void;
  onValidationChange: (error?: string) => void;
}

export default function TextArea({
  field,
  requiredIndicatorProperties,
  value,
  touched,
  error,
  onChange,
  onBlur,
  onValidationChange,
}: TextAreaProps) {
  const inputOptions = field.inputOptions;
  const stringOptions = inputOptions?.stringOptions;
  const options = stringOptions?.textInputOptions;
  const validation = stringOptions?.validation;

  if (!inputOptions || !options) {
    return null;
  }

  const id = field._id ?? inputOptions.target ?? undefined;

  return (
    <FieldShell
      id={id}
      label={options.label ?? undefined}
      showLabel={options.showLabel ?? true}
      required={inputOptions.required ?? false}
      requiredIndicatorProperties={requiredIndicatorProperties}
      description={options.description ?? undefined}
      error={error}
    >
      <textarea
        id={id}
        name={inputOptions.target ?? undefined}
        value={value}
        onChange={(event) => {
          onChange(event.currentTarget.value);

          if (touched) {
            onValidationChange(
              getNativeValidationError(
                event.currentTarget,
                validation?.validationMessages?.pattern,
              ),
            );
          }
        }}
        onBlur={(event) => {
          onBlur();

          onValidationChange(
            getNativeValidationError(
              event.currentTarget,
              validation?.validationMessages?.pattern,
            ),
          );
        }}
        required={inputOptions.required ?? false}
        readOnly={inputOptions.readOnly ?? false}
        minLength={validation?.minLength ?? undefined}
        maxLength={validation?.maxLength ?? undefined}
        aria-invalid={!!error}
        aria-describedby={error && id ? `${id}-error` : undefined}
      />
    </FieldShell>
  );
}
