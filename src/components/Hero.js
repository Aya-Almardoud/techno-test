import { Box, Typography } from "@mui/material";
import heroImg from "../assets/Group 1910.png";
import WhatWeDo from "./WhatWeDo";
export default function Hero() {
  return (
    <>
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          padding: "40px 120px 80px 120px",
          width: "100%",
          height: "710px",
          display: "flex",
          flexDirection: "column",
          gap: "60px",
          alignItems: "flex-start",
        }}
      >
        {/* Hero Title */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            justifyContent: "center",
            mb: -1,
          }}
        >
          <Typography
            sx={{
              color: " rgba(255, 255, 255, 0.95)",
              fontSize: "100px",
              fonStyle: "normal",
              fontWeight: "400",
              marginTop: "-20px",
            }}
          >
            Techno Solutions<sup>®</sup>
          </Typography>
          <Typography
            className="hero"
            sx={{
              fontSize: "64px",
              fontStyle: "normal",
              fontWeight: "400",
              marginTop: "-20px",
            }}
          >
            We Do IT
          </Typography>
        </Box>
        {/* Hero Title */}

        {/* what we do */}
        <WhatWeDo />
        {/* what we do */}

        {/* hero image */}
        <Box
          component="img"
          src={heroImg}
          sx={{
            position: "absolute",
            right: "40px",
            top: "4%",
            zIndex: -1,
            pointerEvents: "none",
          }}
        ></Box>
        {/* hero image */}
      </Box>
    </>
  );
}
