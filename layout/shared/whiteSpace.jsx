"use client";

import { Box } from "@mui/material";

export default function WhiteSpace({ visible }) {
  return (
    <>
      {visible ? (
        <Box sx={{ m: 1, p: 1 }} component={"div"} className="space-between" />
      ) : (
        ""
      )}
    </>
  );
}
