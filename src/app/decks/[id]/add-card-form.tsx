"use client";

import { useActionState } from "react";
import { createCardAction, type CreateCardState } from "./actions";

const initialState: CreateCardState = {};

const inputClass =
  "rounded border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900";

type FieldProps = {
  name: "front" | "back";
  label: string;
  defaultValue: string;
  error?: string;
};

function Field({ name, label, defaultValue, error }: FieldProps) {
  const id = `card-${name}`;
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type="text"
        defaultValue={defaultValue}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={inputClass}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(
    createCardAction.bind(null, deckId),
    initialState,
  );

  return (
    <form action={formAction} className="flex flex-col gap-3">
      <h2 className="text-xl font-semibold">Add a card</h2>
      <Field
        name="front"
        label="Front (question)"
        defaultValue={state.values?.front ?? ""}
        error={state.errors?.front}
      />
      <Field
        name="back"
        label="Back (answer)"
        defaultValue={state.values?.back ?? ""}
        error={state.errors?.back}
      />
      <button
        type="submit"
        disabled={pending}
        className="self-start rounded bg-zinc-900 px-4 py-2 text-white disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900"
      >
        {pending ? "Adding…" : "Add card"}
      </button>
      {state.errors?.form && (
        <p role="alert" className="text-sm text-red-600">
          {state.errors.form}
        </p>
      )}
    </form>
  );
}
