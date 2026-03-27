import { Box } from "@mui/material";
import React from "react";
import ReactECharts from 'echarts-for-react';
import { Stack, Typography, useTheme } from "@mui/material";
export default function BodyBar() {
    const theme = useTheme();
    // There should not be negative values in rawData
    const rawData = [
        [100, 302, 301, 334, 390, 330, 320],
        [320, 132, 101, 134, 90, 230, 210],
        [220, 182, 191, 234, 290, 330, 310],
        [150, 212, 201, 154, 190, 330, 410],

    ];
    const totalData = [];
    for (let i = 0; i < rawData[0].length; ++i) {
        let sum = 0;
        for (let j = 0; j < rawData.length; ++j) {
            sum += rawData[j][i];
        }
        totalData.push(sum);
    }
    const series = [
        'Mail Ad',
        'Affiliate Ad',
        'Video Ad',
        'Search Engine'
    ].map((name, sid) => {
        return {
            name,
            type: 'bar',
            stack: 'total',
            barWidth: '60%',
            label: {
                show: true,
                color: theme.palette.text.primary,
                formatter: (params) => Math.round(params.value * 1000) / 10 + '%'
            },
            data: rawData[sid].map((d, did) =>
                totalData[did] <= 0 ? 0 : d / totalData[did]
            )
        };
    });
    const option = {
        legend: {
            selectedMode: false,
            textStyle: { color: theme.palette.text.primary }
        },
        yAxis: {
            type: 'value',
            axisLabel: { color: theme.palette.text.primary }
        },
        xAxis: {
            type: 'category',
            data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            axisLabel: { color: theme.palette.text.primary }
        },
        series
    };
    return (
        <Stack sx={{ height: "90vh" }} direction={"column"}>

            <ReactECharts theme={theme.palette.mode} style={{ height: "100%" }} option={option} />
        </Stack>
    )
}