"use client";

import { Box, Button, Typography } from "@mui/material";

export default function Custom404() {
  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      height="60vh"
    >
      <Typography variant="h1" fontSize="42px">
        Page Not Found
      </Typography>

      <Button
        variant="contained"
        size="large"
        style={{ marginTop: "30px" }}
        href="/"
      >
        Go to Home
      </Button>
    </Box>
  );
}
