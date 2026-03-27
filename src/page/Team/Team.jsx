
import React from "react";
import { DataGrid } from '@mui/x-data-grid';
import { rows } from "./data";
import { useTheme } from "@mui/material";
import { Typography, Box } from "@mui/material";
import { Padding } from "@mui/icons-material";
import { blue, purple, green } from '@mui/material/colors';
import {
    AdminPanelSettingsOutlined,
    LockOpenOutlined,
    SecurityOutlined,
} from "@mui/icons-material";

export default function Team() {
    const theme = useTheme();

    const columns = [
        { field: 'id', headerName: 'ID', flex: .2, align: 'center', headerAlign: 'center' },
        { field: 'name', headerName: 'Name', flex: 1, align: 'center', headerAlign: 'center' },
        { field: 'email', headerName: 'Email', flex: 1, align: 'center', headerAlign: 'center' },
        { field: 'age', headerName: 'Age', flex: .3, align: 'center', headerAlign: 'center' },
        { field: 'phone', headerName: 'Phone', flex: 1, align: 'center', headerAlign: 'center' },
        {
            field: 'access',
            headerName: 'Access',
            flex: .5,
            align: 'center',
            headerAlign: 'center',
            renderCell: ({ row: { access } }) => {
                return (
                    <Box sx={{
                        p: 2,
                        borderRadius: 2,
                        background: access === "Admin" ? theme.palette.mode === 'dark' ? blue[700] : blue[400] : access === "Manager" ? theme.palette.mode === 'dark' ? purple[500] : purple[300] : theme.palette.mode === 'dark' ? green[500] : green[400],
                        marginY: "1px",
                        height: "45px",
                        alignItems: "center",
                        display: "flex",
                        justifyContent: "space-evenly"
                    }}>
                        {
                            access === "Admin" ? <AdminPanelSettingsOutlined /> : access === "Manager" ? <SecurityOutlined /> : <LockOpenOutlined />
                        }
                        <Typography sx={{ fontSize: "14px" }} variant="body1">
                            {access}
                        </Typography>
                    </Box>

                );
            }
        }

    ];


    return (
        <div style={{ height: 600, width: '98%' }}>
            <DataGrid rows={rows}
                // @ts-ignore
                columns={columns} />
        </div>
    )
}