import React from "react";
import {
  Box,
  // Customizable Area Start
  // Customizable Area End
} from "@material-ui/core";

import "./style/Spinner.css";

export function Spinner() {
  return (
    <Box
      style={{
        display: "flex",
        alignItems: "center",
        height: "100vh",
      }}
    >
      <Box className="sk-fading-circle">
        <Box className="sk-circle1 sk-circle" />
        <Box className="sk-circle2 sk-circle" />
        <Box className="sk-circle3 sk-circle" />
        <Box className="sk-circle4 sk-circle" />
        <Box className="sk-circle5 sk-circle" />
        <Box className="sk-circle6 sk-circle" />
        <Box className="sk-circle7 sk-circle" />
        <Box className="sk-circle8 sk-circle" />
        <Box className="sk-circle9 sk-circle" />
        <Box className="sk-circle10 sk-circle" />
        <Box className="sk-circle11 sk-circle" />
        <Box className="sk-circle12 sk-circle" />
      </Box>
    </Box>
  );
}
