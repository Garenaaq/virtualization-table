import { useEffect, useRef, useState } from "react";
import "./App.css";
import { Table } from "./components/Table";
import type { Person } from "./types";
import { Filters } from "./components/Filters";
import { Progress } from "./components/Progress";

const sleep = () => new Promise((resolved) => setTimeout(resolved, 0));

function App() {
  const [data, setData] = useState<Person[]>();
  const [loading, setLoading] = useState(false);

  const [filterValue, setFilterValue] = useState<string>("");
  const [filteredData, setFilteredData] = useState<Person[]>();

  const [progress, setProgress] = useState(0);

  const cancelRef = useRef(false);

  const handleCancel = () => {
    cancelRef.current = true;
  };

  const handleFilterData = async () => {
    if (!data) {
      return;
    }

    let counter = 0;
    const sizeChunk = 50;

    const resultFilteredData: Person[] = [];

    while (counter < data.length) {
      if (cancelRef.current) {
        console.log("Фильтрация отменена");
        cancelRef.current = false;
        setProgress(0);
        return;
      }

      const dataChunk = data.slice(counter, counter + sizeChunk);
      counter += sizeChunk;

      resultFilteredData.push(
        ...dataChunk.filter((person) => person.age >= Number(filterValue)),
      );

      const progressPercent = (counter / 2_000_000) * 100;

      setProgress(Math.ceil(progressPercent));

      await sleep();
    }

    setFilteredData([...resultFilteredData]);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch("/api/jsonFile");
        if (!response.ok) {
          throw new Error(`Ошибка! status: ${response.status}`);
        }
        const jsonData = await response.json();

        setData(jsonData);
      } catch (error) {
        console.error("Ошибка загрузки файла: ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div>Загрузка json файла...</div>;
  }

  if (!data) {
    return <div>Файл пустой</div>;
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 20,
        alignItems: "flex-start",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
        }}
      >
        <Filters
          filterValue={filterValue}
          onFilterChange={setFilterValue}
          handleFilterData={handleFilterData}
          handleCancel={handleCancel}
        />
        <Progress progressValue={progress} />
      </div>
      <Table data={filteredData || data} />
    </div>
  );
}

export default App;
