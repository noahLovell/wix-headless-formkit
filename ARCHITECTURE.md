# wix-headless-formkit Architecture

A lightweight, schema-driven renderer for Wix Forms.

> This is a community project, not an official Wix project.

## Purpose

The problem this project addresses is simple: a Wix Form schema exists, but there is no clean, reusable way to take that schema and render it in a custom frontend without manually rebuilding the form.

This project is designed to bridge that gap.

The renderer operates on a simple idea:

- Wix owns the form structure and field configuration
- the frontend engine reads that schema
- the engine maps Wix fields to UI components
- the app is responsible for what happens after submission

That keeps the form aligned with the source of truth in Wix while letting the app own its own presentation and business logic.

## Core model

The engine is intentionally split into a few small responsibilities:

- Form: orchestrates state, validation, pages, and submission flow
- GridItem: handles layout placement in the form grid
- FieldRenderer: routes a Wix field to the correct field adapter
- Field adapters: render one field family such as text or number
- FieldShell: shared wrapper for labels, descriptions, required indicators, and errors

The main principle is that the form engine should understand the form as a whole, while each field adapter only knows how to render its own field type.

## Data flow

```text
Wix Form Schema
        ↓
Form receives schema
        ↓
FieldRenderer chooses adapter by field.identifier
        ↓
Field adapter renders a controlled input
        ↓
Form tracks values, touched state, and errors
        ↓
Final page submits values via onSubmit
```

## Why the structure matters

This is not a monolithic component that manually repeats all form logic.

Instead, the design keeps the project extensible:

- new field families can be added as field adapters
- validation remains centralized in the form engine
- layout logic stays separate from field behavior
- application code stays focused on submission and integration

This is the essential architecture needed for scalable support of a growing Wix schema surface.

## What is supported today

The current implementation focuses on the engine and the basic field types required to render a usable form from a Wix schema.

### Included today

- schema-driven rendering
- responsive page layout handling
- page-to-page navigation
- default value initialization from the schema
- native validation and error mapping
- controlled values for each field
- text input support
- textarea support
- number input support
- submit / next / back controls

### Intended current scope

This is not a full Wix Forms compatibility layer yet. The current scope is intentionally small and practical:

- establish a working form engine
- prove that a Wix schema can produce a usable frontend form
- cover the essentials needed for real-world basic forms

## How a Wix field is interpreted

The engine reads the schema structure, then chooses rendering logic based on the field identity.

The key pieces are:

- field identifier
- input target value
- input type and nested option metadata
- layout position from the step/page definition

The important rule is that the submission value is mapped to the schema target, not to the raw field id. That keeps values aligned with how Wix expects the form to submit.

## Page and validation model

The form engine owns page state and validation flow:

- it determines the current visible step
- it resolves the active layout for the current breakpoint
- it validates only the current page before moving forward
- it blocks final submission until all required validation passes
- it surfaces field errors in the UI in a consistent way

This results in a simple but useful form lifecycle that matches the underlying Wix flow.

## Submission model

The engine does not hardcode a Wix network call.

Instead, it exposes an `onSubmit` callback with the final values payload. The consumer decides how to send those values to Wix or another backend.

This design choice matters because form rendering and form submission are separate responsibilities.

A typical implementation looks like this:

```tsx
<Form
  form={form}
  onSubmit={async (values) => {
    await fetch("/api/forms/create-submission", {
      method: "POST",
      body: JSON.stringify({ values }),
    });
  }}
/>
```

## Future direction

The project is designed to grow in a modular way.

### Field coverage roadmap

Planned next steps include:

- checkbox fields
- radio groups
- dropdowns and select fields
- date and time inputs
- file uploads
- more advanced schema-driven controls

### Design system roadmap

The project also intends to support design configuration so the same form engine can render with different visual systems.

Planned ideas include:

- theme-driven styling
- configurable spacing and typography
- reusable design tokens
- more flexible UI styling without changing the schema engine itself

## Community status

This project is a community effort to make the Wix Forms schema easier to consume in headless or custom frontends.

It is not an official Wix product and should be treated as a practical open project for people who need a better starting point.

## Recommended mindset for contributors

The best contributions will follow the discipline of the current architecture:

- add field support as a new adapter
- keep the engine generic
- do not hardcode Wix-specific assumptions into UI code
- keep schema interpretation separate from styling and submission logic

That keeps the project easy to extend without turning it into a one-off implementation.

## Summary

This project is a small but important first step toward a reusable, schema-driven Wix Forms renderer.

Today it covers the foundational engine and basic field family support. Tomorrow it can expand into broader field coverage and style customization without losing the central idea: render the form from the schema, rather than recreating it manually.
