export type FormValues = Record<string, unknown>;

// import type { CSSProperties } from "react";
// import type { submissions } from "@wix/forms";

export type Breakpoint = "large" | "medium" | "small";

// export function getOptionColumnCount(value?: string) {
//   if (value === "TWO") return 2;
//   if (value === "THREE") return 3;
//   return 1;
// }

// export type FormValues = NonNullable<submissions.FormSubmission["submissions"]>;
// export type FormValue = string | number | boolean | null | Record<string, unknown> | FormValue[];
// export type FormStateValues = Record<string, FormValue>;

// export type ResponsiveValue<T> = Partial<Record<Breakpoint, T>>;

// export function getResponsiveValue<T extends object>(
//   values: ResponsiveValue<T> | undefined,
//   breakpoint: Breakpoint,
// ) {
//   if (!values) return undefined;

//   return {
//     ...values.large,
//     ...(breakpoint !== "large" ? values.medium : undefined),
//     ...(breakpoint === "small" ? values.small : undefined),
//   } as T;
// }

// type VisualStyle = Pick<
//   CSSProperties,
//   | "background"
//   | "backgroundColor"
//   | "backgroundImage"
//   | "backgroundPosition"
//   | "backgroundRepeat"
//   | "backgroundSize"
//   | "border"
//   | "borderBlock"
//   | "borderBlockEnd"
//   | "borderBlockStart"
//   | "borderBottom"
//   | "borderColor"
//   | "borderInline"
//   | "borderInlineEnd"
//   | "borderInlineStart"
//   | "borderLeft"
//   | "borderRadius"
//   | "borderRight"
//   | "borderStyle"
//   | "borderTop"
//   | "borderWidth"
//   | "boxShadow"
//   | "color"
//   | "opacity"
//   | "outline"
//   | "outlineColor"
//   | "outlineOffset"
//   | "outlineStyle"
//   | "outlineWidth"
// >;

// type TypographyStyle = Pick<
//   CSSProperties,
//   | "color"
//   | "fontFamily"
//   | "fontSize"
//   | "fontStyle"
//   | "fontWeight"
//   | "letterSpacing"
//   | "lineHeight"
//   | "textAlign"
//   | "textDecoration"
//   | "textTransform"
//   | "whiteSpace"
//   | "wordBreak"
//   | "overflowWrap"
// >;

// type PaddingStyle = Pick<
//   CSSProperties,
//   | "padding"
//   | "paddingBlock"
//   | "paddingBlockEnd"
//   | "paddingBlockStart"
//   | "paddingBottom"
//   | "paddingInline"
//   | "paddingInlineEnd"
//   | "paddingInlineStart"
//   | "paddingLeft"
//   | "paddingRight"
//   | "paddingTop"
// >;

// type FormContainerStyle = VisualStyle & PaddingStyle;
// type InputContainerStyle = VisualStyle & PaddingStyle;
// type LabelStyle = TypographyStyle & Pick<CSSProperties, "gap">;
// type InputStyle =
//   & VisualStyle
//   & TypographyStyle
//   & PaddingStyle
//   & Pick<CSSProperties, "cursor">;
// type DisplayStyle = TypographyStyle;
// type ButtonStyle =
//   & VisualStyle
//   & TypographyStyle
//   & PaddingStyle
//   & Pick<CSSProperties, "cursor">;

// export type ResponsiveStyles<T extends CSSProperties = CSSProperties> =
//   ResponsiveValue<T>;

// export interface InputStateStyle {
//   container?: ResponsiveStyles<InputContainerStyle>;
//   label?: ResponsiveStyles<LabelStyle>;
//   field?: ResponsiveStyles<InputStyle>;
// }

// export interface InputStateStyles {
//   base?: InputStateStyle;
//   hover?: InputStateStyle;
//   focus?: InputStateStyle;
//   error?: InputStateStyle;
//   disabled?: InputStateStyle;
//   readOnly?: InputStateStyle;
// }

// export interface ButtonStateStyles {
//   base?: ResponsiveStyles<ButtonStyle>;
//   hover?: ResponsiveStyles<ButtonStyle>;
//   focus?: ResponsiveStyles<ButtonStyle>;
//   active?: ResponsiveStyles<ButtonStyle>;
//   disabled?: ResponsiveStyles<ButtonStyle>;
// }

// export interface FormStyles {
//   container?: ResponsiveStyles<FormContainerStyle>;
//   inputs?: {
//     states?: InputStateStyles;
//   };
//   displays?: {
//     h1?: ResponsiveStyles<DisplayStyle>;
//     h2?: ResponsiveStyles<DisplayStyle>;
//     h3?: ResponsiveStyles<DisplayStyle>;
//     h4?: ResponsiveStyles<DisplayStyle>;
//     h5?: ResponsiveStyles<DisplayStyle>;
//     h6?: ResponsiveStyles<DisplayStyle>;
//     p?: ResponsiveStyles<DisplayStyle>;
//   };
//   pages?: {
//     buttons?: {
//       back?: ButtonStateStyles;
//       next?: ButtonStateStyles;
//       submit?: ButtonStateStyles;
//     };
//   };
// }

// export interface LayoutDesign {
//   gap?: ResponsiveValue<string>;
//   padding?: ResponsiveValue<string>;
// }
