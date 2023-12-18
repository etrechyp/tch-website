"use client";

import { useRouter } from "next/router";
import { useState } from "react";
import { Button, Box, Grid, Input } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

export default function SearchBar() {
  const router = useRouter();
  const [keyword, setSearch] = useState("");

  const submit = (e) => {
    e.preventDefault();
    router.push(`/search?keyword=${keyword}`);
  };

  return (
    <Box
      sx={{
        width: "80%",
        margin: "auto",
        textAlign: "center",
        mb:5
      }}
    >
      <form onSubmit={submit}>
        <Grid container spacing={2}>
          <Grid item xs={10}>
            <Input
              placeholder="Search"
              fullWidth
              value={keyword}
              onChange={(e) => {
                setSearch(e.currentTarget.value);
              }}
            />
          </Grid>
          <Grid item xs={2}>
            <Button variant="contained" color="primary" fullWidth type="submit">
              <SearchIcon />
            </Button>
          </Grid>
        </Grid>
      </form>
    </Box>
  );
}
