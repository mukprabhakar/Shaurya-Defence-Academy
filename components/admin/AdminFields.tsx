import type { Field } from "@/lib/admin/collections";
import { RichArticleEditor } from "@/components/admin/RichArticleEditor";

const inputClass =
  "h-11 w-full rounded-lg border border-ink/15 bg-white px-3.5 text-[13.5px] text-ink outline-none transition-colors placeholder:text-ink/30 focus:border-olive";

const textareaClass =
  "w-full rounded-lg border border-ink/15 bg-white px-3.5 py-3 text-[13.5px] leading-relaxed text-ink outline-none transition-colors placeholder:text-ink/30 focus:border-olive";

const asString = (value: unknown) => (typeof value === "string" ? value : "");

export function AdminField({ field, value }: { field: Field; value: unknown }) {
  const id = `field-${field.name}`;
  const help = field.help ? (
    <p id={`${id}-help`} className="mt-1.5 text-[11.5px] leading-relaxed text-ink/40">
      {field.help}
    </p>
  ) : null;

  if (field.type === "checkbox") {
    return (
      <label
        htmlFor={id}
        className="flex cursor-pointer items-start gap-3 rounded-xl border border-ink/12 bg-paper px-4 py-3.5"
      >
        <input
          id={id}
          name={field.name}
          type="checkbox"
          defaultChecked={Boolean(value)}
          className="mt-0.5 h-4 w-4 accent-olive"
        />
        <span>
          <span className="block text-[13px] font-semibold text-ink">{field.label}</span>
          {field.help ? (
            <span className="mt-0.5 block text-[11.5px] leading-relaxed text-ink/45">
              {field.help}
            </span>
          ) : null}
        </span>
      </label>
    );
  }

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.18em] text-ink/45"
      >
        {field.label}
        {field.required ? <span className="ml-1 text-olive">*</span> : null}
      </label>

      {field.type === "richtext" ? (
        <RichArticleEditor
          id={id}
          name={field.name}
          defaultValue={asString(value)}
          placeholder={field.placeholder}
          describedBy={field.help ? `${id}-help` : undefined}
        />
      ) : field.type === "textarea" ? (
        <textarea
          id={id}
          name={field.name}
          rows={field.name === "message" || field.name === "body" ? 14 : 5}
          defaultValue={asString(value)}
          placeholder={field.placeholder}
          aria-describedby={field.help ? `${id}-help` : undefined}
          className={textareaClass}
        />
      ) : field.type === "json" ? (
        <textarea
          id={id}
          name={field.name}
          rows={8}
          defaultValue={
            typeof value === "string"
              ? value
              : value === undefined || value === null
                ? ""
                : JSON.stringify(value, null, 2)
          }
          placeholder={field.placeholder ?? "[]"}
          spellCheck={false}
          aria-describedby={field.help ? `${id}-help` : undefined}
          className={`${textareaClass} font-mono text-[12px]`}
        />
      ) : field.type === "lines" ? (
        <textarea
          id={id}
          name={field.name}
          rows={5}
          defaultValue={Array.isArray(value) ? value.join("\n") : ""}
          placeholder={field.placeholder}
          aria-describedby={field.help ? `${id}-help` : undefined}
          className={textareaClass}
        />
      ) : field.type === "select" ? (
        <select
          id={id}
          name={field.name}
          defaultValue={asString(value) || field.options?.[0]?.value}
          aria-describedby={field.help ? `${id}-help` : undefined}
          className={inputClass}
        >
          {field.options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          name={field.name}
          type={field.type === "number" ? "number" : "text"}
          defaultValue={
            field.type === "number"
              ? String(typeof value === "number" ? value : Number(value) || 0)
              : asString(value)
          }
          placeholder={field.placeholder}
          aria-describedby={field.help ? `${id}-help` : undefined}
          className={inputClass}
        />
      )}

      {field.type === "image" && asString(value) ? (
        <div className="mt-2 flex items-center gap-3 rounded-lg border border-ink/10 bg-paper p-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asString(value)}
            alt=""
            className="h-12 w-20 border border-ink/10 bg-white object-cover"
          />
          <p className="truncate font-mono text-[10px] text-ink/40">{asString(value)}</p>
        </div>
      ) : null}

      {help}
    </div>
  );
}
