import { Fragment } from "react";

/** Comma-separated names. Each is isolated so Latin names sit correctly in Arabic text. */
export default function List({ items, comma }: { items: string[]; comma: string }) {
  return items.map((item, i) => (
    <Fragment key={item}>
      {i > 0 && comma}
      <bdi>{item}</bdi>
    </Fragment>
  ));
}
