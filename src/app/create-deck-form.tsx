"use client";

import { useActionState } from "react";
import { createDeckAction, type CreateDeckState } from "./actions";

const initialState: CreateDeckState = {};

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(
    createDeckAction,
    initialState,
  );
  const error = state.errors?.name;

  return (
    <form action={formAction} className="flex flex-col gap-2">
      <label htmlFor="deck-name" className="text-sm font-medium">
        New deck name
      </label>
      <div className="flex gap-2">
        <input
          id="deck-name"
          name="name"
          type="text"
          defaultValue={state.values?.name ?? ""}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "deck-name-error" : undefined}
          className="flex-1 rounded border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded bg-zinc-900 px-4 py-2 text-white disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900"
        >
          {pending ? "Creating…" : "Create deck"}
        </button>
      </div>
      {error && (
        <p id="deck-name-error" role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
      {state.errors?.form && (
        <p role="alert" className="text-sm text-red-600">
          {state.errors.form}
        </p>
      )}
    </form>
  );
}
