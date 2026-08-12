import type { CSSProperties, ReactNode } from "react";

interface GridItemProps {
  row: number;
  column: number;
  width: number;
  height: number;
  children?: ReactNode;
}

export default function GridItem({
  row,
  column,
  width,
  height,
  children,
}: GridItemProps) {
  return (
    <div
      style={{
        gridColumn: `${column + 1} / span ${width}`,
        gridRow: `${row + 1} / span ${height}`,
        background: "#d9d9d9",
        borderRadius: "4px",
      }}
    >
      {children}
    </div>
  );
}
