import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store";
import React from "react";

const columns: GridColDef[] = [
  { field: "name", headerName: "Name", width: 150 },
  { field: "model", headerName: "Model", width: 100 },
  { field: "year", headerName: "Year", width: 100 },
  { field: "brand", headerName: "Brand", width: 120 },
  { field: "color", headerName: "Color", width: 100 },
];

export default function CarsList() {
  const cars = useSelector((state: RootState) => state.cars);
  const [page, setPage] = React.useState(0);
  return (
    <DataGrid
      rows={cars.map((t, i) => ({ id: i, ...t }))}
      columns={columns}
      autoHeight
      pagination
      paginationModel={{ pageSize: 20, page }}
      onPaginationModelChange={(p) => setPage(p.page)}
    />
  );
}
