# wix-headless-formkit

A community-driven, early-access project for rendering Wix Forms schemas in a Wix Headless environment.

> This is not an official Wix project. It is a raw, experimental community effort intended to make Wix Forms easier to work with in custom frontend setups.
>
> Status: early access / pre-0.x / actively being developed

## Why this exists

The core problem is simple:

Wix Forms are defined as a schema, but there is no straightforward, reusable way to take that schema and render it in a custom headless frontend without rebuilding the form logic and UI manually.

This project exists to help with that gap in Wix Headless setups, especially where the frontend is managed separately from the Wix form definition.

The intent is narrow and practical:

- keep the form structure defined in Wix
- render it in a custom frontend environment
- preserve validation, defaults, and layout-driven behavior from the Wix schema
- reduce the need to manually recreate each field by hand

This is specifically aimed at Wix Headless use cases, whether the site is Wix-managed or self-managed.

## The value

The goal is not to replace the Wix form experience or recreate the Wix editor experience.

The goal is to make the Wix Form schema more usable as a source of truth inside a custom headless frontend.

In practical terms, this means:

- form logic can follow the schema instead of being hardcoded in the UI
- basic form rendering can happen without manual duplication
- the renderer can be extended over time as more Wix field types are supported
- frontend code stays flexible while still staying aligned with the Wix form definition

This project is intended for the headless layer of a Wix implementation, not as a general statement about all possible use cases.

## What is covered today

This project is intentionally focused on the foundation first.

Today the engine includes:

- schema-driven form rendering
- grid layout placement
- multi-page form flow
- default value handling from the Wix schema
- native validation and error mapping
- a submission callback pattern for app-level handling
- text input support
- contact-style text fields
- textarea support
- number input support
- next / back / submit button flow

This is the basic engine and the core field coverage needed to make a practical headless form layer work at the start.

## What is still raw and unfinished

This is not a polished, production-grade compatibility layer yet.

It is a working early foundation, and the goal is to publish it early so the project direction is visible and the work can evolve in public.

Some of the gaps today include:

- additional Wix field families
- checkbox and radio support
- dropdown and selector support
- date/time fields
- richer design and styling options
- more complete compatibility with the wider Wix Forms field catalog

That is intentional. This project is being published while it is still in active development because sharing the work early makes it easier to iterate, test, and improve.

## Headless-first positioning

This project is initially intended for use in Wix Headless environments.

That includes:

- Wix-managed headless setups
- self-managed headless setups
- custom frontend implementations that need to work from a Wix Form schema

It is not being positioned as a broad “all frontend” solution in the abstract. The intention is narrower and more realistic: help the headless side of Wix work better with form rendering.

## How it works in practice

The engine takes a Wix Form schema and renders it through a small set of reusable pieces:

- the form engine owns state, validation, and paging
- the grid handles layout placement
- the field renderer chooses the correct field adapter
- the field adapter renders the actual input UI
- the consumer app handles the final submission behavior

This keeps the schema as the source of truth while allowing the application to define the final behavior and presentation around it.

## Example usage

```tsx
import type { forms } from "@wix/forms";
import Form from "./src/components/formkit/Form";

type Props = {
  form: forms.Form;
};

export default function ExampleForm({ form }: Props) {
  return (
    <Form
      form={form}
      onSubmit={async (values) => {
        console.log("Submitted values:", values);
      }}
    />
  );
}
```

In a real app, you would usually:

1. fetch the form schema from Wix
2. pass it into the engine
3. handle submission in your app however you need

## What is being worked on next

### Broader field coverage

The next milestone is extending support beyond the core fields to cover more of the Wix Forms ecosystem:

- checkbox fields
- radio groups
- dropdowns
- date/time inputs
- file upload scenarios
- more advanced field families

### Design and styling support

The other major area of work is making the renderer easier to fit into real product design systems:

- configurable styling
- design-token-friendly output
- better visual flexibility
- reduced hardcoded assumptions in the base renderer

## Why publish this early?

Because the problem is real, and the useful part of this work is the direction and the foundation.

This project is being shared early for a few reasons:

- to make the idea accessible to others working on similar problems
- to invite feedback and contribution
- to make the foundation visible before the feature surface grows
- to start from a raw but practical base rather than waiting for a perfect 1.0 release

This is intentionally a pre-0.x project: early, open, incomplete, and evolving.

## Community note

This project is a community contribution and is not an official Wix-supported product.

It is intended to support Wix Headless implementations by giving people a practical starting point for rendering Wix Forms in a custom frontend.

## Contributing

The best contributions right now are in areas like:

- new field adapters
- validation improvements
- layout support
- design customization
- real-world examples using Wix schema-driven forms in headless environments

This project is meant to be a practical starting point for a real problem, not a finished system.

---

If you want a deeper look at the internal structure and the form engine itself, see the architecture guide in this folder.
