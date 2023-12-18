"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import {
  Button,
  Box,
  TextField,
  Select,
  InputLabel,
  MenuItem,
  FormControl,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import SendIcon from "@mui/icons-material/Send";

export default function EditUser({ setOpen, setMsg, setSeverity }) {
  const { data: session } = useSession();

  const [email, setEmail] = useState(false);
  const [user, setUser] = useState(null);
  const [currentRole, setCurrentRole] = useState("");

  const [someoneChange, setSomeoneChange] = useState(false);

  const handleChangeRole = (e) => {
    setCurrentRole(e.target.value);
    setSomeoneChange(true);
  };

  const Findmail = (e) => {
    e.preventDefault();
    let email = e.currentTarget.edit.value;

    fetch("/api/users?get=one&email=" + email)
      .then((res) => res.json())
      .then((res) => {
        if (res.success) {
          setOpen(true);
          setMsg(res?.message);
          setSeverity("success");
          setEmail(true);
          setUser(res?.user);
          setCurrentRole(res?.user?.role);
        } else {
          setOpen(true);
          setMsg(res?.message);
          setEmail(false);
          setSeverity(res?.code === 500 ? "error" : "warning");
        }
      });
  };

  const SubmitEdit = (event, id) => {
    event.preventDefault();

    if (someoneChange) {
      const formdata = new FormData(event.currentTarget);

      let data = {
        email: formdata.get("email"),
        firstName: formdata.get("firstname"),
        lastName: formdata.get("lastname"),
        password: formdata.get("password"),
        role: formdata.get("selectRole"),
      };

      fetch(`/api/users/${id}`, {
        method: "PUT",
        headers: { "Conetent-Type": "application/json" },
        body: JSON.stringify(data),
      })
        .then((res) => res.json())
        .then((res) => {
          if (res.success) {
            setOpen(true);
            setMsg(res.message);
            setSeverity("success");
            setEmail(false);
            setUser(null);
            setSomeoneChange(false);
            document.getElementById("edit").value = "";
          } else {
            setOpen(true);
            setMsg(res.message);
            setSeverity(res.code === 500 ? "error" : "warning");
            setEmail(false);
            setUser(null);
            setSomeoneChange(false);
            document.getElementById("edit").value = "";
          }
        });
    } else {
      setOpen(true);
      setMsg("No change has occurred");
      setSeverity("info");
    }
  };

  return (
    <Box>
      <Box
        component="form"
        onSubmit={Findmail}
        sx={{
          "& > :not(style)": { m: 1, width: "25ch" },
        }}
        noValidate
        autoComplete="off"
      >
        <TextField
          id="edit"
          name="edit"
          label="User mail"
          variant="standard"
          helperText="Insert the mail for search user to edit"
        />
        <Button
          type="submit"
          variant="contained"
          color="success"
          size="small"
          sx={{ display: "flex", flexDirection: "row" }}
          endIcon={<SearchIcon />}
        >
          search
        </Button>
      </Box>
      {email ? (
        <Box
          component="form"
          onSubmit={(e) => {
            SubmitEdit(e, user?._id);
          }}
          onChange={(e) => setSomeoneChange(true)}
          sx={{
            "& > :not(style)": { m: 1, width: "25ch" },
          }}
          noValidate
        >
          <TextField name="firstname" label="Firstname" variant="standard" />
          <TextField name="lastname" label="Lastname" variant="standard" />
          <TextField
            name="email"
            label="Email"
            variant="standard"
            type="email"
            defaultValue={user?.email}
            required
          />
          <TextField
            name="password"
            label="Password"
            variant="standard"
            type="password"
            required
          />
          <FormControl
            required
            variant="standard"
            disabled={
              session && session["user"].role === "admin" ? false : true
            }
          >
            <InputLabel id="rol-user">Role</InputLabel>
            <Select
              labelId="rol-user"
              name="selectRole"
              value={currentRole}
              label="Role"
              onChange={handleChangeRole}
            >
              <MenuItem value="admin">Admin</MenuItem>
              <MenuItem value="user">User</MenuItem>
            </Select>
          </FormControl>
          <Button
            type="submit"
            variant="contained"
            color="success"
            size="small"
            sx={{ display: "flex", flexDirection: "row" }}
            endIcon={<SendIcon />}
          >
            update
          </Button>
        </Box>
      ) : (
        ""
      )}
    </Box>
  );
}
