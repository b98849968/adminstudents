
import { Box, Button, Typography, useTheme } from "@mui/material";
import React from "react";
import Row1 from "./Row1";
import Row2 from "./Row2";
import Row3 from "./Row3";
import { Download, DownloadOutlined } from "@mui/icons-material";

export default function Dashboard() {
    const theme = useTheme();
    return (
        <>
            <div>
                <Typography sx={{ color: theme.palette.info.main, fontSize: "25px" }}>Dashboard Chart</Typography>
                <p style={{ color: theme.palette.text.primary }}>the minimum wage in Gemany</p>
            </div>
            <Box sx={{textAlign:"right" , }}>
                <Button sx={{padding:"6px 8px" , textTransform:"capitalize"}} variant="contained" color="primary">
                    <DownloadOutlined />
                    Dawnload Reports
                </Button>
            </Box>
            <Row1 />
            <Row2/>
            <Row3/>
        </>
    )
}