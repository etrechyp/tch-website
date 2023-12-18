"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import {
  Box,
  Button,
  Grid,
  TextField,
  Typography,
  useMediaQuery,
} from "@mui/material";
import AllStores from "../widgets/allStores";
import Mensaje from "./user/content/msg";

export default function StoresSection() {
  const { data: session } = useSession();

  const Reduce_85 = useMediaQuery(
    "(min-width: 1300px) and (max-width: 1499px)"
  );
  const Reduce_80 = useMediaQuery(
    "(min-width: 1500px) and (max-width: 1699px)"
  );
  const Reduce_75 = useMediaQuery(
    "(min-width: 1700px) and (max-width: 1899px)"
  );
  const Reduce_70 = useMediaQuery("(min-width: 1900px)");

  const [stores, setStores] = useState([]);
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");
  const [severity, setSeverity] = useState("");

  const cleanForm = () => {
    document.getElementsByName("storeName")[0].value = "";
    document.getElementsByName("affiliateLink")[0].value = "";
    document.getElementsByName("image")[0].value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    fetch("/api/stores", {
      method: "POST",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({
        name: data.get("storeName"),
        aff_link: data.get("affiliateLink"),
        image: data.get("image"),
      }),
    })
      .then((res) => res.json())
      .then((res) => {
        if (res.success) {
          setStores([...stores, res.data]);
          setOpen(true);
          setMsg("Created store success");
          setSeverity("success");
          cleanForm();
        } else {
          setOpen(true);
          setMsg(res?.message);
          setSeverity("error");
        }
      })
      .catch((err) => {
        setOpen(true);
        setMsg(err.message);
        setSeverity("error");
      });
  };

  return (
    <Box>
      {open ? (
        <Mensaje open={open} msg={msg} severity={severity} setOpen={setOpen} />
      ) : (
        ""
      )}
      <Box component={"div"} sx={{ display: "flex", justifyContent: "center" }}>
        <Grid
          container
          spacing={2}
          sx={{
            width: Reduce_85
              ? "90%"
              : Reduce_80
              ? "80%"
              : Reduce_75
              ? "75%"
              : Reduce_70
              ? "70%"
              : "100%",
          }}
        >
          <Grid item xs={12} md={7}>
            <Typography variant="h4" component="h1" gutterBottom>
              Add New Store
            </Typography>
            <form onSubmit={handleSubmit}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    required
                    id="storeName"
                    name="storeName"
                    label="Store Name"
                    fullWidth
                    autoComplete="given-name"
                    autoFocus
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    required
                    id="affiliateLink"
                    name="affiliateLink"
                    label="Affiliate Link"
                    fullWidth
                    autoComplete="given-name"
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    required
                    id="image"
                    name="image"
                    label="image URL"
                    fullWidth
                    autoComplete="given-name"
                  />
                </Grid>
                <Grid item xs={12}>
                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    fullWidth
                    disabled={
                      session &&
                      (session["user"].role === "admin" ||
                        session["user"].role === "super")
                        ? false
                        : true
                    }
                  >
                    <strong>Add Store</strong>
                  </Button>
                  {session && session["user"].role === "user" ? (
                    <Typography color={"#FB3232"} component="div" gutterBottom>
                      <label>
                        <strong>
                          You do not have permissions for add store!
                        </strong>
                      </label>
                    </Typography>
                  ) : (
                    ""
                  )}
                </Grid>
              </Grid>
            </form>
          </Grid>
          <Grid item xs={12} md={5}>
            <AllStores stores={stores} setStores={setStores} />
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}
