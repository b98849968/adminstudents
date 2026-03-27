
import React from "react";
import { EmailOutlined } from "@mui/icons-material";
import { Box, Paper, Stack, Typography } from "@mui/material";
import ReactECharts from 'echarts-for-react';
 

export default function CardCombont({ icon, title, subTitle, datas, increase }) {
 
    //*********************  ال chart *********************
    const option = {
        tooltip: {
            trigger: 'item'
        },
        // legend: {
        //     top: '5%',
        //     left: 'center'
        // },
        series: [
            {
                name: 'Access From',
                type: 'pie',
                radius: ['40%', '70%'],
                avoidLabelOverlap: false,
                label: {
                    show: false,
                    position: 'center',

                },
                emphasis: {
                    label: {
                        show: true,
                        fontSize: 10,
                        fontWeight: 'bold',

                    }
                },

                labelLine: {
                    show: false
                },
                data: datas
            }
        ]
    };
    //*********************  ال chart *********************
    return (
        <Paper sx={{ flexGrow: 1, minWidth: "333px", padding: "10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Stack gap={.5} sx={{}}>

                {icon}
                <Typography>
                    {title}
                </Typography>
                <Typography>
                    {subTitle}
                </Typography>
            </Stack>
            <Stack gap={0}>
                <Box height={"90px"} width={"90px"}>
                    <ReactECharts style={{ height: "100%" }} option={option} />
                </Box>
                <Typography sx={{ textAlign: "center" , fontSize:"14px"}}>
                    {increase}
                </Typography>
            </Stack>

        </Paper>
    )
}