"use client";

import { Box } from "@mui/material";

export default function WhiteSpace({ visible }) {
  return (
    <>
      {visible ? (
        <Box sx={{ m: 2, p: 2 }} component={"div"} className="space-between" />
      ) : (
        ""
      )}
    </>
  );
}
