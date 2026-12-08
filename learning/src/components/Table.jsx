import { useState } from "react";
import "./table.css";

export default function Table({ theaders, tdata }) {
  const [searchTerm, setSearchTerm] = useState("");

  const [sortConfig, setSortConfig] = useState({
    key: "",
    direction: "",
  });

  function handleSearch(e) {
    setSearchTerm(e.target.value);
  }

  const filterResult = tdata?.filter((item) => {
    return (
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.totalMarks.toString().includes(searchTerm)
    );
  });

  function onHeaderClick(headerKey) {
    console.log("-------", headerKey);

    let direction = "asc";

    if (sortConfig.key === headerKey && sortConfig.direction === "asc") {
      direction = "desc";
    }

    setSortConfig({
      key: headerKey,
      direction: direction,
    });
  }


  const sortedData = [...(filterResult || [])].sort((a, b) => {
    const valueA = a[sortConfig.key];
    const valueB = b[sortConfig.key];

    if (valueA < valueB) {
      return sortConfig.direction === "asc" ? -1 : 1;
    }

    if (valueA > valueB) {
      return sortConfig.direction === "asc" ? 1 : -1;
    }

    return 0;
  });




  return (
    <div className="center">
      <div className="search-container">
        <input
          type="text"
          className="search-input"
          name="searchValue"
          value={searchTerm}
          onChange={handleSearch}
        />
      </div>
      <table className="table">
        <thead>
          <tr>
            {theaders?.map((item, index) => {
              return (
                <th key={index} onClick={() => onHeaderClick(item.key)}>
                  {" "}
                  {item.label}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {sortedData?.map((item) => {
            return (
              <tr key={item.id}>
                {theaders?.map((th) => {
                  return <td key={th.key}>{item[th.key]}</td>;
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
