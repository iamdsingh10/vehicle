import { useEffect, useState } from "react";
import Header from "./components/Header";
import FilterBar from "./components/FilterBar";
import Table from "./components/Table";
import "./App.css";

function App() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");

  useEffect(() => {
    fetch("https://vpic.nhtsa.dot.gov/api/vehicles/getallmanufacturers?format=json")
      .then(res => res.json())
      .then(res => setData(res.Results));
  }, []);

  const vehicleTypes = [...new Set(
    data.flatMap(m => m.VehicleTypes.map(v => v.Name))
  )];

  return (
    <div className="container">
      <Header />

      <FilterBar
        search={search}
        setSearch={setSearch}
        setType={setType}
        vehicleTypes={vehicleTypes}
      />

      <Table
        data={data}
        search={search}
        type={type}
      />
    </div>
  );
}

export default App;