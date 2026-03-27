import type { FC } from "react";

interface ProgressProps {
  progressValue: number;
}

export const Progress: FC<ProgressProps> = ({ progressValue }) => {
  return (
    <div style={{ display: "flex", gap: 15, alignItems: "center" }}>
      <label htmlFor="filterProgress">Filter progress:</label>

      <progress id="filterProgress" max="100" value={progressValue} />
    </div>
  );
};
