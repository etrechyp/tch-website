"use client";

import {
  Button,
  Box,
  TextField,
  Select,
  InputLabel,
  MenuItem,
  FormControl,
} from "@mui/material";
import { useState } from "react";
import { useSession } from "next-auth/react";

export default function CreateUser({ setOpen, setMsg, setSeverity }) {
  const { data: session } = useSession();
  const [role, setRole] = useState("user");

  const Clean = () => {
    document.getElementById("firstname").value = "";
    document.getElementById("lastname").value = "";
    document.getElementById("email").value = "";
    document.getElementById("password").value = "";
    setRole("user");
  };

  const Submitear = (e) => {
    e.preventDefault();

    let firstName = e.currentTarget.firstname.value;
    let lastName = e.currentTarget.lastname.value;
    let email = e.currentTarget.email.value;
    let password = e.currentTarget.password.value;

    fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstName,
        lastName,
        email,
        password,
        role,
      }),
    })
      .then((res) => res.json())
      .then((res) => {
        if (res.success) {
          setOpen(true);
          setMsg(res.message);
          setSeverity("success");
          Clean();
        } else {
          setOpen(true);
          setMsg(res.message);
          setSeverity(res.code === 500 ? "error" : "warning");
        }
      });
  };

  const handleChange = (e) => {
    setRole(e.target.value);
  };

  return (
    <>
      {session &&
      (session["user"].role === "admin" || session["user"].role === "super") ? (
        <Box
          component="form"
          onSubmit={Submitear}
          sx={{
            "& > :not(style)": { m: 1, width: "25ch" },
          }}
          noValidate
        >
          <TextField
            id="firstname"
            name="firstname"
            label="Firstname"
            variant="standard"
          />
          <TextField
            id="lastname"
            name="lastname"
            label="Lastname"
            variant="standard"
          />
          <TextField
            id="email"
            name="email"
            label="Email"
            variant="standard"
            type="email"
            required
          />
          <TextField
            id="password"
            password="password"
            label="Password"
            variant="standard"
            type="password"
            required
          />
          <FormControl required variant="standard">
            <InputLabel id="rol">Role</InputLabel>
            <Select
              labelId="rol"
              name="role"
              id="demo-simple-select"
              value={role}
              label="Role"
              onChange={handleChange}
            >
              {session && session?.user?.role === "super" ? (
                <MenuItem value="super">Super Admin</MenuItem>
              ) : (
                ""
              )}
              {session &&
              (session?.user?.role === "super" ||
                session?.user?.role === "admin") ? (
                <MenuItem value="admin">Admin</MenuItem>
              ) : (
                ""
              )}
              <MenuItem value="user">User</MenuItem>
            </Select>
          </FormControl>
          <Button
            type="submit"
            variant="contained"
            color="success"
            size="small"
            sx={{ display: "flex", flexDirection: "row" }}
          >
            send
          </Button>
        </Box>
      ) : (
        <Box component={"div"} color={"#FB3232"}>
          <label>
            <strong>You do not have permissions for this section!</strong>
          </label>
        </Box>
      )}
    </>
  );
}
