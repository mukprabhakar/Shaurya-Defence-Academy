import { Fragment } from "react";

/**
 * Renders an admin-editable headline: one line per array entry, each on its own
 * line, exactly like the hand-written `<br />` layouts it replaces.
 */
export function HeadlineLines({ lines }: { lines: string[] }) {
  return (
    <>
      {lines.map((line, index) => (
        <Fragment key={`${index}-${line}`}>
          {index > 0 ? <br /> : null}
          {line}
        </Fragment>
      ))}
    </>
  );
}
