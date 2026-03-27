

import { Paper, Stack, Typography, useTheme } from "@mui/material";
import React from "react";
import CardCombont from "./CardCombont";
import EmailIcon from "@mui/icons-material/Email";
import PointOfSaleIcon from "@mui/icons-material/PointOfSale";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import TrafficIcon from "@mui/icons-material/Traffic";

export default function Row1() {
    const theme = useTheme();
    const data = [
        {
            icon: EmailIcon,
            title: "12,333",
            subTitle: "Email Sent",
            increase: "+14%",
            datas: [
                { value: 14, name: 'Sent', itemStyle: { color: theme.palette.primary.main } },
                { value: 86, name: 'Remaining', itemStyle: { color: theme.palette.text.secondary } },
            ]
        },
        {
            icon: PointOfSaleIcon,
            title: "431,225",
            subTitle: "Sales obtained",
            increase: "+21%",
            datas: [
                { value: 21, name: 'Sales', itemStyle: { color: theme.palette.warning.main } },
                { value: 79, name: 'Remaining', itemStyle: { color: theme.palette.text.secondary } },
            ]
        },
        {
            icon: PersonAddIcon,
            title: "32,441",
            subTitle: "New Clients",
            increase: "+5%",
            datas: [
                { value: 5, name: 'Clients', itemStyle: { color: theme.palette.success.main } },
                { value: 95, name: 'Remaining', itemStyle: { color: theme.palette.text.secondary } },
            ]
        },
        {
            icon: TrafficIcon,
            title: "1,325,134",
            subTitle: "Traffic Received",
            increase: "+43%",
            datas: [
                { value: 43, name: 'Traffic', itemStyle: { color: theme.palette.secondary.main } },
                { value: 57, name: 'Remaining', itemStyle: { color: theme.palette.text.secondary } },
            ]
        }
    ];

    const CardCombonts = data.map((item, index) => {
        const Icon = item.icon;
        return (
            <CardCombont
                key={index}
                icon={<Icon sx={{ fontSize: "23px", color: theme.palette.secondary.main }} />}
                title={item.title}
                subTitle={item.subTitle}
                datas={item.datas}
                increase={item.increase}
            />
        );
    });
    return (
        <Stack spacing={1} direction="row" gap={2} sx={{ padding: "15px 0" }} flexWrap={"wrap"} justifyContent={{ xs: "center", md: "space-between" }}>
            {CardCombonts}
        </Stack>
    )
}