
import { Box } from "@mui/material";
import React from "react";

import ReactECharts from 'echarts-for-react';
import { Stack, Typography, useTheme } from "@mui/material";
import { Padding } from "@mui/icons-material";
export default function BodeLine() {
    const theme = useTheme();
    const option = {
        title: {
            text: 'Stacked Line'
        },
        tooltip: {
            trigger: 'axis'
        },
        legend: {
            top: 40, // إضافة مسافة من الأعلى
            data: ['Email', 'Union Ads', 'Video Ads', 'Direct', 'Search Engine'],
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
        },
        toolbox: {
            feature: {
                saveAsImage: {}
            }
        },
        xAxis: {
            type: 'category',
            boundaryGap: false,
            data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            // axisLabel: {
            //     margin: 30
            // }
        },
        yAxis: {
            type: 'value',

        },
        series: [
            {
                name: 'Email',
                type: 'line',
                stack: 'Total',
                data: [120, 132, 101, 134, 90, 230, 210]
            },
            {
                name: 'Union Ads',
                type: 'line',
                stack: 'Total',
                data: [220, 182, 591, 234, 290, 330, 310]
            },
            {
                name: 'Video Ads',
                type: 'line',
                stack: 'Total',
                data: [150, 232, 201, 154, 190, 330, 410]
            },
            {
                name: 'Direct',
                type: 'line',
                stack: 'Total',
                data: [320, 332, 301, 334, 390, 330, 320]
            },
            {
                name: 'Search Engine',
                type: 'line',
                stack: 'Total',
                data: [820, 932, 901, 934, 1290, 1330, 1320]
            }
        ]
    };
    return (
        <Box sx={{width:"100%"}}>
            <Stack sx={{ height: "90vh", }} direction={"column"}>
                <ReactECharts theme={theme.palette.mode} style={{ height: "90%" }} option={option} />
                
            </Stack>
        </Box>
    )
}