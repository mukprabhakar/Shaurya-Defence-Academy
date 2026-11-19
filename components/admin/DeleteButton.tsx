"use client";

import { Trash2 } from "lucide-react";
import { deleteItemAction } from "@/app/admin/actions";

export function DeleteButton({
  collection,
  id,
  label,
}: {
  collection: string;
  id?: string;
  label: string;
}) {
  return (
    <form
      action={deleteItemAction}
      onSubmit={(event) => {
        if (!window.confirm(`Delete ${label}? This cannot be undone.`)) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="collection" value={collection} />
      {id ? <input type="hidden" name="id" value={id} /> : null}
      <button
        type="submit"
        className="inline-flex h-8 items-center gap-1.5 rounded-full border border-red-900/20 px-3 text-[11.5px] font-semibold text-red-900/70 transition hover:border-red-900 hover:bg-red-900 hover:text-white"
      >
        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
        Delete
      </button>
    </form>
  );
}
