import React from "react";
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
// import { Typography, Box } from "@mui/material";
import { rows, columns } from "./data.js";
 
export default function Invoices(){
    return(
     <div style={{ height: 600, width: '98%' }}>
       
                 <DataGrid
                 checkboxSelection
                     rows={rows}
                     // @ts-ignore
                     columns={columns}
                     showToolbar
                     slots={{ toolbar: GridToolbar }}
                 />
             </div>
    )
}