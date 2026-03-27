import React from "react";
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import { Typography, Box } from "@mui/material";
import { rows, columns } from "./data.jsx";
 
export default function Contacts() {
    return (
        <div style={{ height: 600, width: '98%' }}>
            <DataGrid
                rows={rows}
                // @ts-ignore
                columns={columns}
                showToolbar
                slots={{ toolbar: GridToolbar }}
            />
        </div>
    )
}