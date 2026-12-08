import { Fragment } from "react";

/** Tech tags as "A · B · C", wrapping only between tags, never inside "E-commerce". */
export default function Stack({ tags, className = "" }: { tags: string[]; className?: string }) {
  return (
    <span className={`stack ${className}`}>
      {tags.map((tag, i) => (
        <Fragment key={tag}>
          {i > 0 && " · "}
          <span className="whitespace-nowrap">{tag}</span>
        </Fragment>
      ))}
    </span>
  );
}
