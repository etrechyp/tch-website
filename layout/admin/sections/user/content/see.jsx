"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import {
  Button,
  Table,
  TableBody,
  TableRow,
  TableHead,
  TableContainer,
  TableCell,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import CachedIcon from "@mui/icons-material/Cached";

export default function SeeUser({ setOpen, setMsg, setSeverity }) {
  const { data: session } = useSession();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refresh, setRefresh] = useState(false);

  const [page, setPage] = useState(1);

  const loadMore = () => {
    setPage(page + 1);
    setRefresh(true);
  };

  const getData = (pageNumber) => {
    fetch(`/api/users?get=all&pageNumber=${pageNumber}&pageSize=24`)
      .then((res) => res.json())
      .then((res) => {
        if (res.data) {
          pageNumber === 1
            ? setUsers(res.data)
            : setUsers((prevData) => [...prevData, ...res.data]);

          setLoading(false);
        }
      })
      .catch((err) => {
        setLoading(false);
        setOpen(true);
        setMsg(err.message);
        setSeverity("error");
      });
  };

  const Delete = (id) => {
    fetch(`/api/users/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then((res) => {
        if (res.success) {
          setUsers(users.filter((item) => item._id !== id));
          setOpen(true);
          setMsg(res?.message);
          setSeverity("success");
        } else {
          setOpen(true);
          setMsg(res?.message);
          setSeverity(
            res.code === 500 ? "error" : res.code === 404 ? "info" : "warning"
          );
        }
      });
  };

  useEffect(() => {
    if (refresh) {
      setUsers([]);
      getData(1);
      setRefresh(false);
    } else {
      getData(page);
      setRefresh(false);
    }
  }, [page, refresh]);

  if (users.length === 0 && !loading) {
    return <div>not users</div>;
  }

  return (
    <TableContainer>
      <Table
        stickyHeader
        size="small"
        aria-label="StickyTable"
        sx={{ overflow: "hidden" }}
      >
        <TableHead>
          <TableRow>
            <TableCell padding="none">
              <Button title="Refresh" onClick={loadMore} disabled={loading}>
                <CachedIcon fontSize="small" />
              </Button>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>
              <strong>Name</strong>
            </TableCell>
            <TableCell>
              <strong>Email</strong>
            </TableCell>
            {session && session["user"].role === "admin" ? (
              <>
                <TableCell>
                  <strong>Role</strong>
                </TableCell>
                <TableCell>
                  <strong>Delete</strong>
                </TableCell>
              </>
            ) : (
              ""
            )}
          </TableRow>
        </TableHead>
        <TableBody>
          {users.map((row, i) => (
            <TableRow key={row?._id}>
              <TableCell>{row?.firstName}</TableCell>
              <TableCell>{row?.email}</TableCell>
              {session &&
              (session["user"].role === "admin" ||
                session["user"].role === "super") ? (
                <>
                  <TableCell>{row?.role}</TableCell>
                  <TableCell>
                    {row?.role === "super" ? (
                      ""
                    ) : (
                      <Button
                        title="Delete"
                        size="small"
                        onClick={() => {
                          Delete(row?._id);
                        }}
                      >
                        <DeleteIcon fontSize="small" />
                      </Button>
                    )}
                  </TableCell>
                </>
              ) : (
                ""
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
