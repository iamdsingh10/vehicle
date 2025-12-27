function Table({ data, search, type }) {

  const filtered = data.filter(m =>
    m.Mfr_Name &&
    m.Country &&
    m.VehicleTypes.length > 0 &&
    m.Mfr_Name.toLowerCase().includes(search.toLowerCase()) &&
    (type === "" || m.VehicleTypes[0].Name === type)
  );

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Country</th>
          <th>Type</th>
        </tr>
      </thead>
      <tbody>
        {filtered.map(m => (
          <tr key={m.Mfr_ID}>
            <td>{m.Mfr_Name}</td>
            <td>{m.Country}</td>
            <td>{m.VehicleTypes[0].Name}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default Table;