
import { Box } from "@mui/material";
import React from "react";
import BodyPir from "../Pie/BodyPie";
import { Typography , useTheme} from "@mui/material";
import BodyBar from "../Bar/BodyBar";
import BodyGeography from "../Geography/BodyGeography";
export default function Row3() {
    const theme = useTheme();
    return (
        <Box sx={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap" }} gap={1}>
            <Box flexGrow={1} gap={1} sx={{maxWidth:"32.5%" }}>
                <Typography sx={{ color: theme.palette.secondary.main, fontSize: "21px" }}>Campaign</Typography>
                <BodyPir />
            </Box>
            <Box flexGrow={1} gap={1}  sx={{maxWidth:"32.5%" }}>
                 <Typography sx={{ color: theme.palette.secondary.main, fontSize: "21px" }}>Bar Chart</Typography>
                 <BodyBar/>
            </Box>
            <Box flexGrow={1} gap={1} sx={{maxWidth:"32.5%" }}>
                <Typography sx={{ color: theme.palette.secondary.main, fontSize: "21px" }}>Bar Chart</Typography>
                <BodyGeography/>
            </Box>
        </Box>
         
    )
}