import type { FC } from "react";
import type { Person } from "../types";

interface RowProps {
  row: Person;
  style?: React.CSSProperties;
}

export const Row: FC<RowProps> = ({ row, style }) => {
  return (
    <div style={style}>
      <div>{row.id}</div>
      <div>{row.name}</div>
      <div>{row.email}</div>
      <div>{row.age}</div>
      <div>{row.city}</div>
    </div>
  );
};
