import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store";
import React from "react";

export default function TrucksList() {
  const trucks = useSelector((state: RootState) => state.trucks);
  const [page, setPage] = React.useState(0);

  const rows = trucks.map((t, i) => ({
    id: i,
    ...t,
    states: t.permits?.map((p) => p.state).join(", ") ?? "",
  }));

  const columns: GridColDef<(typeof rows)[0]>[] = [
    { field: "name", headerName: "Name", width: 150 },
    { field: "model", headerName: "Model", width: 100 },
    { field: "year", headerName: "Year", width: 100 },
    { field: "brand", headerName: "Brand", width: 120 },
    { field: "states", headerName: "States", width: 200 },
  ];

  return (
    <DataGrid
      rows={rows}
      columns={columns}
      pagination
      paginationModel={{ pageSize: 20, page }}
      onPaginationModelChange={(p) => setPage(p.page)}
    />
  );
}
