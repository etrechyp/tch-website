"use client";

import { Box, CircularProgress } from "@mui/material";

export default function Spin() {
  const styles = {
    progress: {
      color: "#ff0000",
    },
  };

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 1,
        height: "100vh",
      }}
    >
      <CircularProgress style={styles.progress} />
    </Box>
  );
}
