import { Box, Stack, Typography } from "@mui/material";
import arrow from "../assets/Component 1.svg";
import { useState } from "react";
export default function WhatWeDo() {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const services = [
    {
      id: "01",
      title: "Strato Solutions",
      desc: "From applications to websites and ERP systems, we design and develop smart solutions that empower your business growth.",
    },
    {
      id: "02",
      title: "Power Solutions",
      desc: "We design and implement smart energy and infrastructure systems that ensure sustainability and reliability for your projects.",
    },
    {
      id: "03",
      title: "Cyber Solutions",
      desc: "We innovate in building secure and efficient network systems that empower data centers and ensure complete information protection.",
    },
    {
      id: "04",
      title: "Smart Solutions",
      desc: "We transform spaces into smart environments that interact with you and respond to your needs.",
    },
    {
      id: "05",
      title: "Graphic Solutions",
      desc: "We excel in designing visual identities and graphic works that make your brand stand out",
    },
  ];
  return (
    <>
      <Box
        sx={{
          maxWidth: "300px",
          width: "100%",
          justifyContent: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
        }}
      >
        <Typography
          sx={{
            color: "white",
            mb: 3,
            opacity: 0.8,
            display: "flex",
            gap: "10px",
            fontSize: "26px",
            fontStyle: "normal",
            fontWeight: "800",
          }}
        >
          What we do <Box component="img" src={arrow}></Box>
        </Typography>
        <Stack spacing={0}>
          {services.map((service, index) => {
            const isHovered = hoveredIndex === index;
            return (
              <Box
                key={service.id}
                onMouseEnter={() => {
                  setHoveredIndex(index);
                }}
                onMouseLeave={() => {
                  setHoveredIndex(null);
                }}
                sx={{
                  color: "white",
                  minWidth: "330px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.95)",
                  borderTop:
                    index === 0
                      ? "1px solid rgba(255, 255, 255, 0.95)"
                      : "none",
                  cursor: "pointer",
                  padding: isHovered ? "10px 0 15px" : "7px 0 15px",
                  //   height: isHovered ? "80px" : "55px",
                  transition: " padding 0.7s cubic-bezier(0.4, 0, 0.2, 1)",
                  overflow: "hidden",
                  willChange: "height, padding",
                  transform: "translateZ(0)",
                  backfaceVisibility: "hidden",
                }}
              >
                {isHovered ? (
                  <Typography
                    sx={{
                      color: "rgba(255, 255, 255, 0.8)",
                      fontSize: "12px",
                      lineHeight: "1.6",
                      textAlign: "left",
                      animation: "fadeIn 0.4s ease-in-out ",
                      "@keyframes fadeIn": {
                        "0%": { opacity: 0 },
                        // "50%": { opacity: 0.5 },
                        "100%": { opacity: 1 },
                      },
                    }}
                  >
                    {service.desc}
                  </Typography>
                ) : (
                  <Typography
                    sx={{
                      color: "white",
                      fontSize: "20px",
                      fontWeight: 400,
                      animation: "fadeout 0.9s ease ",
                      "@keyframes fadeout": {
                        "0%": { opacity: 0 },
                        "100%": { opacity: 1 },
                      },
                    }}
                  >
                    {service.title}
                  </Typography>
                )}
                {hoveredIndex !== index ? (
                  <Typography sx={{ fontSize: "16px", fontWeight: "400" }}>
                    {service.id}
                  </Typography>
                ) : null}
              </Box>
            );
          })}
        </Stack>
      </Box>
    </>
  );
}
