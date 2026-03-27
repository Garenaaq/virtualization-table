import type { FC } from "react";

interface FiltersProps {
  filterValue: string;
  onFilterChange: (value: string) => void;
  handleFilterData: () => void;
  handleCancel: () => void;
}

export const Filters: FC<FiltersProps> = ({
  filterValue,
  onFilterChange,
  handleFilterData,
  handleCancel,
}) => {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    onFilterChange(value ? value : "");
  };

  return (
    <div style={{ display: "flex", flexDirection: "row", gap: 10 }}>
      <input
        type="number"
        placeholder="Age больше указанного"
        value={filterValue}
        onChange={handleInputChange}
      />
      <div
        style={{ display: "flex", gap: 10, justifyContent: "space-between" }}
      >
        <button
          style={{ flex: 1, backgroundColor: "green" }}
          onClick={handleFilterData}
        >
          ✓
        </button>
        <button
          style={{ flex: 1, backgroundColor: "red" }}
          onClick={handleCancel}
        >
          Отмена
        </button>
      </div>
    </div>
  );
};
