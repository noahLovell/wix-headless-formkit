import { forms } from "@wix/forms";
import FieldShell from "./FieldShell";
import getNativeValidationError from "../getNativeValidationError";

interface NumberInputProps {
  field: forms.Field;
  requiredIndicatorProperties?: forms.RequiredIndicatorProperties;

  value?: number;
  touched: boolean;
  error?: string;

  onChange: (value: number | undefined) => void;
  onBlur: () => void;
  onValidationChange: (error?: string) => void;
}

export default function NumberInput({
  field,
  requiredIndicatorProperties,
  value,
  touched,
  error,
  onChange,
  onBlur,
  onValidationChange,
}: NumberInputProps) {
  const inputOptions = field.inputOptions;
  const numberOptions = inputOptions?.numberOptions;
  const options = numberOptions?.numberInputOptions;
  const validation = numberOptions?.validation;

  if (!inputOptions || !options) {
    return null;
  }

  const id = field._id ?? inputOptions.target ?? undefined;

  const step =
    validation?.multipleOf && validation.multipleOf > 0
      ? validation.multipleOf
      : undefined;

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
        type="number"
        value={value ?? ""}
        onChange={(event) => {
          const rawValue = event.currentTarget.value;

          onChange(
            rawValue === "" ? undefined : event.currentTarget.valueAsNumber,
          );

          if (touched) {
            onValidationChange(getNativeValidationError(event.currentTarget));
          }
        }}
        onBlur={(event) => {
          onBlur();

          onValidationChange(getNativeValidationError(event.currentTarget));
        }}
        required={inputOptions.required ?? false}
        readOnly={inputOptions.readOnly ?? false}
        min={validation?.minimum ?? undefined}
        max={validation?.maximum ?? undefined}
        step={step}
        aria-invalid={!!error}
        aria-describedby={error && id ? `${id}-error` : undefined}
      />
    </FieldShell>
  );
}
