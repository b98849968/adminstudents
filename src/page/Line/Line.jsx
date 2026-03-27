import React from "react";

import ReactECharts from 'echarts-for-react';
import { Stack, Typography, useTheme } from "@mui/material";
import { Padding } from "@mui/icons-material";
import BodeLine from "./BodeLine";
export default function Line() {
      const theme = useTheme();
    return (
        <Stack sx={{ height: "90vh", }} direction={"column"}>
            <div>
                <Typography sx={{ color: theme.palette.info.main, fontSize: "25px" }}>Line Chart</Typography>
                <p style={{ color: theme.palette.text.primary }}>the minimum wage in Gemany</p>
                <BodeLine/>
            </div>
        </Stack>
    )
}