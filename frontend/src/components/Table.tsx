import { useRef, useState, type FC } from "react";
import type { Person } from "../types";
import { Row } from "./Row";

const TABLE_HEIGHT = 700;
const ROW_HEIGHT = 15;
const VISIBLE_COUNT = Math.ceil(TABLE_HEIGHT / ROW_HEIGHT);

interface TableProps {
  data: Person[];
}

export const Table: FC<TableProps> = ({ data }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollTop, setScrollTop] = useState(0);

  const startIndex = Math.floor(scrollTop / ROW_HEIGHT);
  const endIndex = startIndex + VISIBLE_COUNT + 10;

  const visibleRows = data.slice(startIndex, endIndex);
  const handleScroll = () => {
    if (!containerRef.current) {
      return;
    }

    setScrollTop(containerRef.current.scrollTop);
  };

  return (
    <div
      ref={containerRef}
      style={{
        height: TABLE_HEIGHT,
        overflowY: "auto",
        width: "100%",
        border: "1px solid white",
      }}
      onScroll={handleScroll}
    >
      <div style={{ width: "100%" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "50px 1fr 1fr 50px 1fr",
            position: "sticky",
            top: 0,
            background: "blue",
            zIndex: 1,
          }}
        >
          <div>ID</div>
          <div>Name</div>
          <div>Email</div>
          <div>Age</div>
          <div>City</div>
        </div>

        <div
          style={{
            height: ROW_HEIGHT * data.length,
            position: "relative",
          }}
        >
          {visibleRows.map((row, i) => (
            <Row
              key={row.id}
              row={row}
              style={{
                position: "absolute",
                top: (startIndex + i) * ROW_HEIGHT,
                display: "grid",
                gridTemplateColumns: "50px 1fr 1fr 50px 1fr",
                height: ROW_HEIGHT,
                alignItems: "center",
                width: "100%",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
