import { forms } from "@wix/forms";

import SubmitButton from "./fields/SubmitButton";
import TextInput from "./fields/TextInput";
import TextArea from "./fields/TextArea";
import NumberInput from "./fields/NumberInput";

interface FieldRendererProps {
  field: forms.Field;
  requiredIndicatorProperties?: forms.RequiredIndicatorProperties;

  value?: unknown;
  touched?: boolean;
  error?: string;

  onChange?: (value: unknown) => void;
  onBlur?: () => void;
  onValidationChange?: (error?: string) => void;

  isFirstPage?: boolean;
  isLastPage?: boolean;
  onPreviousPage?: () => void;
  isSubmitting?: boolean;
}

export default function FieldRenderer({
  field,
  requiredIndicatorProperties,
  value,
  touched = false,
  error,
  onChange,
  onBlur,
  onValidationChange,
  isFirstPage = true,
  isLastPage = true,
  onPreviousPage,
  isSubmitting = false,
}: FieldRendererProps) {
  switch (field.identifier) {
    // TEXT_INPUT component
    case "TEXT_INPUT":
    case "CONTACTS_FIRST_NAME":
    case "CONTACTS_LAST_NAME":
    case "CONTACTS_EMAIL":
    case "CONTACTS_ADDRESS":
    case "CONTACTS_COMPANY":
    case "CONTACTS_POSITION":
    case "CONTACTS_TAX_ID":
    case "URL_INPUT":
      return (
        <TextInput
          field={field}
          requiredIndicatorProperties={requiredIndicatorProperties}
          value={typeof value === "string" ? value : ""}
          touched={touched}
          error={error}
          onChange={(value: string) => onChange?.(value)}
          onBlur={() => onBlur?.()}
          onValidationChange={(error) => onValidationChange?.(error)}
        />
      );

    case "TEXT_AREA":
      return (
        <TextArea
          field={field}
          requiredIndicatorProperties={requiredIndicatorProperties}
          value={typeof value === "string" ? value : ""}
          touched={touched}
          error={error}
          onChange={(value: string) => onChange?.(value)}
          onBlur={() => onBlur?.()}
          onValidationChange={(error) => onValidationChange?.(error)}
        />
      );

    case "NUMBER_INPUT":
      return (
        <NumberInput
          field={field}
          requiredIndicatorProperties={requiredIndicatorProperties}
          value={typeof value === "number" ? value : undefined}
          touched={touched}
          error={error}
          onChange={(value: number | undefined) => onChange?.(value)}
          onBlur={() => onBlur?.()}
          onValidationChange={(error) => onValidationChange?.(error)}
        />
      );

    case "RATING_INPUT":
      return <div>rating input</div>;

    case "CONTACTS_PHONE":
      return <div>phone input</div>;

    case "MULTILINE_ADDRESS":
      return <div>multi-line address</div>;

    case "CONTACTS_BIRTHDATE":
    case "DATE_INPUT":
      return <div>date input</div>;

    case "CONTACTS_SUBSCRIBE":
    case "CHECKBOX":
      return <div>checkbox</div>;

    case "RADIO_GROUP":
      return <div>radio group</div>;

    case "CHECKBOX_GROUP":
      return <div>checkbox group</div>;

    case "IMAGE_CHOICE":
      return <div>image choice</div>;

    case "DROPDOWN":
      return <div>dropdown</div>;

    case "TAGS":
      return <div>tag picker</div>;

    case "DATE_PICKER":
      return <div>date picker</div>;

    case "DATE_TIME_INPUT":
      return <div>date/time input</div>;

    case "TIME_INPUT":
      return <div>time input</div>;

    case "FILE_UPLOAD":
      return <div>file upload</div>;

    case "SIGNATURE":
      return <div>signature</div>;

    case "PRODUCT_LIST":
      return <div>product list</div>;

    case "FIXED_PAYMENT":
      return <div>fixed payment</div>;

    case "PAYMENT_INPUT":
      return <div>payment input</div>;

    case "DONATION":
      return <div>donation</div>;

    case "APPOINTMENT":
      return <div>appointment</div>;

    case "SERVICES_DROPDOWN":
      return <div>service picker</div>;

    case "SERVICES_MULTI_CHOICE":
      return <div>multi-service picker</div>;

    case "RICH_TEXT":
      return <div>rich text</div>;

    case "SUBMIT_BUTTON":
      return (
        <SubmitButton
          field={field}
          isFirstPage={isFirstPage}
          isLastPage={isLastPage}
          isSubmitting={isSubmitting}
          onPreviousPage={() => onPreviousPage?.()}
        />
      );

    default:
      return <div>Field type not supported: {field.identifier}</div>;
  }
}
