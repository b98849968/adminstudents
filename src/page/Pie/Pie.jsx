import React from "react";
import ReactECharts from 'echarts-for-react';
import { Stack, Typography, useTheme } from "@mui/material";
import BodyPir from "./BodyPie";
export default function Pie(){
     const theme = useTheme();
    return(
        <Stack sx={{height:"90vh", }} direction={"column"}>
          <div>
          <Typography  sx={{ fontSize:"25px"}}>Pie Chart</Typography>
          <p style={{color: theme.palette.text.primary}}>the minimum wage in Gemany</p>
          </div>
        <BodyPir/>
        </Stack>
    )
}