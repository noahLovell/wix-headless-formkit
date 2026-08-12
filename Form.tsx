import { useState, type FormEvent } from "react";
import type { FormValues } from "./types";
import getNativeValidationError from "./getNativeValidationError";
import GridItem from "./GridItem";
import FieldRenderer from "./FieldRenderer";

import { forms } from "@wix/forms";
import useBreakpoint from "./useBreakpoint";

const FORM_GRID_COLUMNS = 12;

interface FormKitProps {
  form: forms.Form;
  onSubmit?: (values: FormValues) => void | Promise<void>;
}

function getInitialValues(form: forms.Form): Record<string, unknown> {
  const values: Record<string, unknown> = {};

  for (const field of form.formFields ?? []) {
    const inputOptions = field.inputOptions;
    const target = inputOptions?.target;

    if (!inputOptions || !target) {
      continue;
    }

    let defaultValue: unknown;

    switch (field.identifier) {
      case "TEXT_INPUT":
      case "TEXT_AREA":
      case "CONTACTS_FIRST_NAME":
      case "CONTACTS_LAST_NAME":
      case "CONTACTS_EMAIL":
      case "CONTACTS_ADDRESS":
      case "CONTACTS_COMPANY":
      case "CONTACTS_POSITION":
      case "CONTACTS_TAX_ID":
      case "URL_INPUT":
        defaultValue = inputOptions.stringOptions?.textInputOptions?.default;
        break;

      case "NUMBER_INPUT":
        defaultValue = inputOptions.numberOptions?.numberInputOptions?.default;
        break;
    }

    if (defaultValue !== undefined && defaultValue !== null) {
      values[target] = defaultValue;
    }
  }

  return values;
}

export default function Form({ form, onSubmit }: FormKitProps) {
  const [values, setValues] = useState<Record<string, unknown>>(() =>
    getInitialValues(form),
  );
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const breakpoint = useBreakpoint();

  const visibleSteps = (form.steps ?? []).filter((step) => !step.hidden);

  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const step = visibleSteps[currentStepIndex];

  const isFirstPage = currentStepIndex === 0;
  const isLastPage = currentStepIndex === visibleSteps.length - 1;

  const layout =
    step?.layout?.[breakpoint] ??
    step?.layout?.large ??
    step?.layout?.medium ??
    step?.layout?.small;

  const items = layout?.items ?? [];

  const fields = form.formFields ?? [];
  const fieldsById = new Map(fields.map((field) => [field._id, field]));

  function goToPreviousPage() {
    setCurrentStepIndex((current) => Math.max(0, current - 1));
  }

  function setFieldValue(target: string, value: unknown) {
    setValues((current) => {
      if (value === undefined) {
        const next = { ...current };
        delete next[target];

        return next;
      }

      return {
        ...current,
        [target]: value,
      };
    });
  }

  function setFieldTouched(target: string) {
    setTouched((current) => ({
      ...current,
      [target]: true,
    }));
  }

  function setFieldError(target: string, error?: string) {
    setErrors((current) => {
      if (!error) {
        const next = { ...current };
        delete next[target];

        return next;
      }

      return {
        ...current,
        [target]: error,
      };
    });
  }

  function validateCurrentPage(formElement: HTMLFormElement): boolean {
    const nextTouched: Record<string, boolean> = {};
    const nextErrors: Record<string, string> = {};

    const currentTargets: string[] = [];

    let firstInvalidControl: HTMLElement | null = null;

    for (const item of items) {
      const field = fieldsById.get(item.fieldId ?? "");

      if (!field) {
        continue;
      }

      const target = field.inputOptions?.target;

      if (!target) {
        continue;
      }

      currentTargets.push(target);
      nextTouched[target] = true;

      const control = formElement.elements.namedItem(target);

      if (
        !(control instanceof HTMLInputElement) &&
        !(control instanceof HTMLTextAreaElement)
      ) {
        continue;
      }

      const patternMessage =
        field.inputOptions?.stringOptions?.validation?.validationMessages
          ?.pattern;

      const error = getNativeValidationError(control, patternMessage);

      if (error) {
        nextErrors[target] = error;

        if (!firstInvalidControl) {
          firstInvalidControl = control;
        }
      }
    }

    setTouched((current) => ({
      ...current,
      ...nextTouched,
    }));

    setErrors((current) => {
      const next = { ...current };

      // Remove any old errors belonging to this page.
      for (const target of currentTargets) {
        delete next[target];
      }

      // Add the current validation results.
      return {
        ...next,
        ...nextErrors,
      };
    });

    if (Object.keys(nextErrors).length > 0) {
      firstInvalidControl?.focus();

      return false;
    }

    return true;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const isValid = validateCurrentPage(event.currentTarget);

    if (!isValid) {
      return;
    }

    if (!isLastPage) {
      setCurrentStepIndex((current) => current + 1);
      return;
    }

    if (!onSubmit) {
      return;
    }

    setIsSubmitting(true);

    try {
      await onSubmit(values);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <div>
        Current breakpoint: {breakpoint}
        {" · "}
        Page {currentStepIndex + 1} of {visibleSteps.length}
      </div>

      <form
        noValidate
        onSubmit={handleSubmit}
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${FORM_GRID_COLUMNS}, minmax(0, 1fr))`,
          gap: "16px",
        }}
      >
        {items.map((item) => {
          const field = fieldsById.get(item.fieldId ?? "");

          if (!field) {
            return null;
          }

          const target = field.inputOptions?.target ?? undefined;

          return (
            <GridItem
              key={item.fieldId}
              row={item.row ?? 0}
              column={item.column ?? 0}
              width={item.width ?? 1}
              height={item.height ?? 1}
            >
              <FieldRenderer
                field={field}
                requiredIndicatorProperties={form.requiredIndicatorProperties}
                value={target ? values[target] : undefined}
                touched={target ? (touched[target] ?? false) : false}
                error={target ? errors[target] : undefined}
                onChange={
                  target ? (value) => setFieldValue(target, value) : undefined
                }
                onBlur={target ? () => setFieldTouched(target) : undefined}
                onValidationChange={
                  target ? (error) => setFieldError(target, error) : undefined
                }
                isFirstPage={isFirstPage}
                isLastPage={isLastPage}
                onPreviousPage={goToPreviousPage}
                isSubmitting={isSubmitting}
              />
            </GridItem>
          );
        })}
      </form>

      <h3>Current values</h3>

      <pre>
        {JSON.stringify(
          {
            values,
            touched,
            errors,
          },
          null,
          2,
        )}
      </pre>

      <h3>Form schema</h3>

      <pre
        style={{
          height: "600px",
          overflowY: "scroll",
          border: "var(--border)",
        }}
      >
        {JSON.stringify(form, null, 2)}
      </pre>
    </>
  );
}
