// import React, { useEffect, useState } from "react";
import ReactECharts from 'echarts-for-react';
import { Stack, Typography, useTheme} from "@mui/material";
import BodyGeography from "./BodyGeography";


export default function Geography() {
    const theme = useTheme();
    return (
        <Stack sx={{ height: "90vh" }} direction={"column"}>
            <div>
                <Typography sx={{ color: theme.palette.info.main, fontSize: "25px" }}>Geography Chart</Typography>
                <p style={{ color: theme.palette.text.primary }}>USA Population Estimates (2012)</p>
            </div>
           <BodyGeography/>
        </Stack>
    );
}
