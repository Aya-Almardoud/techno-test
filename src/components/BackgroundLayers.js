import { Box } from "@mui/material";
import { motion } from "framer-motion";
import layer1 from "../assets/Desktop 3.png";
import layer2 from "../assets/Desktop2.png";
import layer3 from "../assets/Desktop1.png";

import "swiper/css";
import "swiper/css/effect-fade";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";

export default function BackgroundLayers() {
  return (
    <>
      <Box
        sx={{
          position: "fixed",
          inset: 0,

          zIndex: -5,
          overflow: "hidden",
          //   backgroundColor: "#00050a",
          //   backgroundColor: "#001B3D",
          backgroundColor: "black",
        }}
      >
        <motion.div
          animate={{
            y: ["8%", "-8%", "8%"],
            x: ["-5%", "5%", "-5%"],
            opacity: [0.4, 0.7, 0.4],
            scale: [1.1, 1.2, 1.1],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          style={{
            ...layerStyle,
            backgroundImage: `url(${layer1})`,
            zIndex: 1,
          }}
        />

        <motion.div
          animate={{
            y: ["-12%", "12%", "-12%"],
            x: ["5%", "-5%", "5%"],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          style={{
            ...layerStyle,
            backgroundImage: `url(${layer2})`,
            zIndex: 2,
          }}
        />

        <motion.div
          animate={{
            y: ["5%", "-5%", "5%"],
            x: ["-3%", "3%", "-3%"],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          style={{
            ...layerStyle,
            backgroundImage: `url(${layer3})`,
            zIndex: 3,
            filter: "blur(20px) contrast(1.2)",
          }}
        />
      </Box>
    </>
  );
}
const layerStyle = {
  position: "absolute",
  width: "160%",
  height: "160%",
  top: "-30%",
  left: "-30%",
  backgroundSize: "cover",
  backgroundPosition: "center",
  mixBlendMode: "screen",
  pointerEvents: "none",
  willChange: "transform",
};
