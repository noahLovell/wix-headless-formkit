import { isValidElement, type ReactNode } from "react";
import { forms } from "@wix/forms";
import { RicosViewer, RichContent, type RicosDocument } from "@wix/ricos";

interface FieldShellProps {
  id?: string;
  label?: ReactNode;
  showLabel?: boolean;
  required?: boolean;
  description?: forms.RichContent;
  error?: string;
  requiredIndicatorProperties?: forms.RequiredIndicatorProperties;
  children: ReactNode;
}

export default function FieldShell({
  id,
  label,
  showLabel = true,
  required = false,
  description,
  error,
  requiredIndicatorProperties,
  children,
}: FieldShellProps) {
  const requiredIndicator = (() => {
    if (!required) {
      return null;
    }

    switch (requiredIndicatorProperties?.requiredIndicator) {
      case "TEXT":
        return "(Required)";

      case "ASTERISK":
        return "*";

      case "NONE":
      default:
        return null;
    }
  })();

  const indicatorBefore =
    requiredIndicatorProperties?.requiredIndicatorPlacement ===
    "BEFORE_FIELD_TITLE";

  const richDescription = description
    ? toRicosDocument(description)
    : undefined;

  return (
    <div>
      {showLabel && label && (
        <label htmlFor={id}>
          {indicatorBefore && requiredIndicator && (
            <>
              <RequiredIndicator indicator={requiredIndicator} />{" "}
            </>
          )}

          {label}

          {!indicatorBefore && requiredIndicator && (
            <>
              {" "}
              <RequiredIndicator indicator={requiredIndicator} />
            </>
          )}
        </label>
      )}

      {children}

      {error && (
        <div id={id ? `${id}-error` : undefined} role="alert">
          {error}
        </div>
      )}

      {richDescription && (
        <div>
          <RicosViewer content={richDescription} />
        </div>
      )}
    </div>
  );
}

export function RichContentViewer({ content }: { content: forms.RichContent }) {
  return <RicosViewer content={toRicosDocument(content)} />;
}

function toRicosDocument(content: forms.RichContent): RicosDocument {
  return RichContent.fromJSON({
    ...content,
    nodes: content.nodes ?? [],
  });
}

function RequiredIndicator({ indicator }: { indicator: string }) {
  if (indicator === "*") {
    return <span aria-hidden="true">*</span>;
  }

  return <span>{indicator}</span>;
}
