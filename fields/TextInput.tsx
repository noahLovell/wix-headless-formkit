import { forms } from "@wix/forms";
import type { HTMLInputTypeAttribute } from "react";
import getNativeValidationError from "../getNativeValidationError";
import FieldShell from "./FieldShell";

interface TextInputProps {
  field: forms.Field;
  requiredIndicatorProperties?: forms.RequiredIndicatorProperties;

  value: string;
  touched: boolean;
  error?: string;

  onChange: (value: string) => void;
  onBlur: () => void;
  onValidationChange: (error?: string) => void;
}

const INPUT_TYPES: Partial<Record<string, HTMLInputTypeAttribute>> = {
  CONTACTS_EMAIL: "email",
  URL_INPUT: "url",
};

export default function TextInput({
  field,
  requiredIndicatorProperties,
  value,
  touched,
  error,
  onChange,
  onBlur,
  onValidationChange,
}: TextInputProps) {
  const inputOptions = field.inputOptions;
  const stringOptions = inputOptions?.stringOptions;
  const options = stringOptions?.textInputOptions;
  const validation = stringOptions?.validation;

  if (!inputOptions || !options) {
    return null;
  }

  const id = field._id ?? inputOptions.target ?? undefined;

  const inputType = INPUT_TYPES[field.identifier ?? ""] ?? "text";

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
      <input
        id={id}
        name={inputOptions.target ?? undefined}
        type={inputType}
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
        pattern={validation?.pattern ?? undefined}
        aria-invalid={!!error}
        aria-describedby={error && id ? `${id}-error` : undefined}
      />
    </FieldShell>
  );
}
