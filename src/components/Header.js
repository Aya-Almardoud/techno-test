import { Box, Button, Grid, Stack, Typography } from "@mui/material";
import Container from "@mui/material/Container";
import logo from "../assets/Group.svg";
import logo2 from "../assets/Group-1.svg";
import "@mawtech/glass-ui/styles.css";
import "../App.css";
import { useState } from "react";
import LanguageIcon from "@mui/icons-material/Language";
export default function Header() {
  const [activeLink, setAtiveLink] = useState("Home");
  const navLinks = ["Home", "Solutions", "Projetcs", "Contact", "About Us"];
  return (
    <>
      <Container
        maxWidth={false}
        disableGutters
        style={{
          width: "100%",
          backgroundColor: "transparent",
          padding: "42px 60px",
          color: "white",
          textAlign: "center",
        }}
      >
        <Grid container alignItems="center" justifyContent="space-between">
          <Grid
            item
            size={2}
            style={{
              display: "flex",
              justifyContent: "flex-start",
            }}
          >
            <Box style={{ display: "flex", alignItems: "center" }}>
              <Box
                component="img"
                src={logo2}
                style={{ marginRight: "-45px" }}
              ></Box>
              <Box component="img" src={logo}></Box>
            </Box>
          </Grid>
          <Grid item size="auto">
            <Box className="glass-card">
              {navLinks.map((link) => {
                const isActive = activeLink === link;
                return (
                  <button
                    key={link}
                    onClick={() => {
                      setAtiveLink(link);
                    }}
                    style={{
                      ...btnStyle,
                      border: isActive
                        ? "1px solid rgba(255, 255, 255, 0.15)"
                        : "1px solid transparent",
                      backgroundColor: isActive
                        ? "rgba(255, 255, 255, 0.08)"
                        : "transparent",
                      backdropFilter: isActive ? "blur(16px)" : "none",
                      boxShadow: isActive
                        ? " 0 4px 24px rgba(0, 0, 0, 0.2),inset 0 1.5px 0 rgba(255, 255, 255, 0.4),inset 0 -1px 0 rgba(255, 255, 255, 0.05)"
                        : "none",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "20px",
                        fontStyle: "normal",
                        lineHeight: "34px",
                      }}
                    >
                      {link}
                    </Typography>
                  </button>
                );
              })}
            </Box>
          </Grid>
          <Grid
            item
            size={2}
            style={{
              display: "flex",
              justifyContent: "flex-end",
            }}
          >
            <Box className="glass-card" style={{ padding: "0 8px" }}>
              <button
                style={{
                  ...btnStyle,
                  padding: "0 10px",
                  gap: "5px",
                  backgroundColor: "rgba(255, 255, 255, 0.12)",
                }}
              >
                <LanguageIcon sx={{ fontSize: "18px" }}></LanguageIcon>
                <Typography sx={{ fontSize: "16px", fontWeight: "500" }}>
                  English
                </Typography>
              </button>
              <button
                style={{
                  ...btnStyle,
                  height: "40px",
                  backgroundColor: "transparent",
                  border: "none",
                  boxShadow: "none",
                  padding: "0 12px 0 3px",
                  backdropFilter: "none",
                }}
              >
                <Typography
                  sx={{ fontSize: "16px", opacity: 0.7, fontWeight: "bold" }}
                >
                  AR
                </Typography>
              </button>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </>
  );
}
const btnStyle = {
  margin: 0,
  borderRadius: "400px",
  display: "flex",
  padding: "0 23.7px",
  alignItems: "center",
  justifyContent: "center",
  height: "60px",
  color: "white",
  cursor: "pointer",
  border: "1px solid rgba(255, 255, 255, 0.15)",
  backgroundColor: "rgba(255, 255, 255, 0.08)",
  backdropFilter: "blur(16px)",

  transition: "all 0.3s ease-in-out",
  boxShadow: `
    0 4px 24px rgba(0, 0, 0, 0.2),             
    inset 0 1.5px 0 rgba(255, 255, 255, 0.4),  
    inset 0 -1px 0 rgba(255, 255, 255, 0.05)   
  `,
};
