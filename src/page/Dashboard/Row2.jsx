
import React from "react";
import BodeLine from "../Line/BodeLine";
import { Box, Stack, Typography, useTheme, Paper } from "@mui/material";
import { DownloadOutlined } from "@mui/icons-material";
import { Transactions } from "./data";

export default function Row2() {
    const theme = useTheme();
    return (
        <Box sx={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap" }} gap={1}>
            <Box gap={2} flexGrow={2} width={"65%"}>
                <Typography sx={{ color: theme.palette.secondary.main, fontSize: "21px" }}>Line Chart</Typography>
                <BodeLine />
            </Box>
            <Box flexGrow={1} gap={1}>
                <Typography sx={{ color: theme.palette.secondary.main, fontSize: "21px" }}>Bar Chart</Typography>
                <Box
                    sx={{
                        overflow: "auto",
                        borderRadius: "4px",
                        minWidth: "280px",
                        maxHeight: 560,
                        flexGrow: 1,
                        "&::-webkit-scrollbar": {
                            width: "0.5em",
                        },
                        "&::-webkit-scrollbar-track": {
                            backgroundColor: "transparent",
                        },
                        "&::-webkit-scrollbar-thumb": {
                            backgroundColor: theme.palette.divider,
                            borderRadius: "8px",
                            "&:hover": {
                                backgroundColor: theme.palette.text.secondary,
                            },
                        },
                    }}
                    style={{ width: "100%" }}
                >


                    {Transactions.map((item) => {
                        return (
                            <Paper
                                sx={{
                                    mt: 0.4,
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                }}
                            >
                                <Box p={1.2}>
                                    <Typography variant="body1">{item.txId}</Typography>
                                    <Typography variant="body2">{item.user} </Typography>
                                </Box>
                                <Typography variant="body1">{item.date} </Typography>

                                <Typography
                                    borderRadius={1.4}
                                    p={1}
                                    bgcolor={theme.palette.error.main}
                                    color={theme.palette.getContrastText(theme.palette.error.main)}
                                    variant="body2"
                                >
                                    ${item.cost}
                                </Typography>
                            </Paper>
                        );
                    })}
                </Box>
            </Box>
        </Box>
    )
}