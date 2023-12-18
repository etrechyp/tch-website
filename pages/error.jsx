"use client";

import { Alert, Stack, AlertTitle, Box } from "@mui/material";
import { useRouter } from "next/router";
import Link from "next/link";

export default function Error() {
  const router = useRouter();
  const { query } = router;

  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      height="100vh"
    >
      <Stack>
        <Alert variant="outlined" severity="error">
          <AlertTitle>Error</AlertTitle>
          {query?.error} -{" "}
          <Link href="/admin/login">
            <strong>Go to Home</strong>
          </Link>
        </Alert>
      </Stack>
    </Box>
  );
}
