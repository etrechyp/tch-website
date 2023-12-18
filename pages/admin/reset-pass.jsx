"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { Box, Button, TextField, Stack, Snackbar, Alert } from "@mui/material";
import Mensaje from "/layout/admin/sections/user/content/msg";
import { Send } from "@mui/icons-material";

export default function ResetPassword() {
  const [open, setOpen] = useState(false);
  const [severity, setSeverity] = useState("");
  const [msg, setMsg] = useState("");

  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState("reset");
  const [verifyToken, setVerifyToken] = useState(false);

  const router = useRouter();
  const { query } = router;

  //loading close
  const handleClose = () => {
    setLoading(false);
  };

  //submit new password
  const onNewPass = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    if (data.get("newPass") && data.get("repeatPass")) {
      fetch(`/api/auth/reset?authorized=${query?.authorized}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          newPass: data.get("newPass"),
          repeatPass: data.get("repeatPass"),
        }),
      })
        .then((res) => res.json())
        .then((res) => {
          console.log(res)
          if (res.success) {
            setOpen(true);
            setSeverity("success");
            setMsg(res.message);

            setTimeout(() => {
              router.push("/admin/login");
            }, 1000);
          } else {
            setOpen(true);
            setSeverity("error");
            setMsg(res.message);
          }
        });

      document.getElementsByName("newPass")[0].value = "";
      document.getElementsByName("repeatPass")[0].value = "";
    } else {
      setOpen(true);
      setSeverity("error");
      setMsg("Please enter all required fields");
    }
  };

  //submit check email
  const onSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    if (data.get("reset")) {
      setLoading(true);

      fetch("/api/auth/reset", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: data.get("reset") }),
      })
        .then((res) => res.json())
        .then((res) => {
          console.log(res)
          if (res.success) {
            setOpen(true);
            setSeverity("success");
            setMsg(res.message);

            setLoading(false);
          } else {
            setOpen(true);
            setSeverity("error");
            setMsg(res.message);

            setLoading(false);
          }
        });

      document.getElementsByName("reset")[0].value = "";
    } else {
      setOpen(true);
      setSeverity("error");
      setMsg("Please enter all required fields");
    }
  };

  const loadingMensaje = () => (
    <Stack spacing={2} sx={{ width: "100%" }}>
      <Snackbar
        open={loading}
        onClose={handleClose}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert severity={"info"} onClose={handleClose} sx={{ width: "100%" }}>
          {"Loading..."}
        </Alert>
      </Snackbar>
    </Stack>
  );

  useEffect(() => {
    if (query.authorized) {
      setPage("change");
      (async () => {
        const res = await (
          await fetch(`/api/auth/reset?authorized=${query.authorized}`)
        ).json();
        console.log(res)
        if (res.success) {
          setVerifyToken(true);

          setOpen(true);
          setSeverity("success");
          setMsg(res.message);
        } else {
          setVerifyToken(false);

          setOpen(true);
          setSeverity("error");
          setMsg(res.message);
        }
      })();
    }
  }, [query]);

  if (page === "change") {
    return (
      <>
        {verifyToken ? (
          <Box
            component={"div"}
            className="container"
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
              minHeight: "100vh",
            }}
          >
            {open ? (
              <Mensaje
                open={open}
                msg={msg}
                severity={severity}
                setOpen={setOpen}
              />
            ) : (
              ""
            )}

            <Box
              component={"form"}
              onSubmit={onNewPass}
              noValidate
              sx={{ display: "flex", flexDirection: "column", width: "35%" }}
            >
              <TextField
                required
                autoFocus
                label="New Password"
                type="password"
                name="newPass"
                variant="outlined"
                sx={{ margin: "10px" }}
              />
              <TextField
                required
                label="Repeat Password"
                type="password"
                name="repeatPass"
                variant="outlined"
                sx={{ margin: "10px" }}
              />
              <Button
                type="submit"
                color="success"
                variant="contained"
                endIcon={<Send />}
                sx={{ margin: "10px" }}
              >
                <strong>change password</strong>
              </Button>
            </Box>
          </Box>
        ) : (
          <Box
            component={"div"}
            sx={{
              display: "flex",
              textAlign: "center",
              flexDirection: "column",
            }}
          >
            {open ? (
              <Mensaje
                open={open}
                msg={msg}
                severity={severity}
                setOpen={setOpen}
              />
            ) : (
              ""
            )}

            <Box component={"h5"}>not authorized</Box>
          </Box>
        )}
      </>
    );
  }

  return (
    <Box
      component={"div"}
      className="container"
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        minHeight: "100vh",
      }}
    >
      {loading ? loadingMensaje() : ""}
      {open ? (
        <Mensaje open={open} msg={msg} severity={severity} setOpen={setOpen} />
      ) : (
        ""
      )}

      <Box
        component={"form"}
        onSubmit={onSubmit}
        noValidate
        sx={{ display: "flex", flexDirection: "column", width: "35%" }}
      >
        <TextField
          required
          autoFocus
          label="Email"
          name="reset"
          variant="outlined"
          sx={{ margin: "10px" }}
        />
        <Button
          type="submit"
          color="success"
          variant="contained"
          endIcon={<Send />}
          sx={{ margin: "10px" }}
        >
          <strong>send</strong>
        </Button>
      </Box>
    </Box>
  );
}
