"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { Typography, Box, IconButton, Button } from "@mui/material";
import { Delete as DeleteIcon } from "@mui/icons-material";
import Mensaje from "../sections/user/content/msg";

export default function AllStores() {
  const { data: session } = useSession();
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refresh, setRefresh] = useState(false);

  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");
  const [severity, setSeverity] = useState("");

  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const loadMore = () => {
    setPage(page + 1);
    setRefresh(true);
  };

  const getData = (pageNumber) => {
    fetch(`/api/stores?pageNumber=${pageNumber}&pageSize=24`)
      .then((res) => res.json())
      .then((res) => {
        if (res.data) {
          pageNumber === 1
            ? setStores(res.data)
            : setStores((prevData) => [...prevData, ...res.data]);

          setLoading(false);
          setHasMore(res.data.length > 0);
        }
      })
      .catch((err) => {
        setLoading(false);
        setOpen(true);
        setMsg(err.message);
        setSeverity("error");
      });
  };

  const handleDelete = (id) => {
    fetch(`/api/stores/${id}`, { method: "DELETE" })
      .then((res) => res.json())
      .then((res) => {
        if (res.success) {
          setStores(stores.filter((store) => store._id !== id));
          setOpen(true);
          setMsg("Delete store success");
          setSeverity("success");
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

  useEffect(() => {
    if (refresh) {
      setStores([]);
      getData();
      setRefresh(false);
    } else {
      getData(page);
    }
  }, [page, refresh]);

  if (stores.length === 0 || stores === undefined) {
    return <div>Loading...</div>;
  }

  return (
    <Box>
      {open ? (
        <Mensaje open={open} msg={msg} severity={severity} setOpen={setOpen} />
      ) : (
        ""
      )}
      <h2>All Stores</h2>
      <ul>
        {stores.map((store) => (
          <Box key={store?._id} sx={{ display: "flex", alignItems: "center" }}>
            <IconButton
              aria-label="Delete"
              size="small"
              onClick={() => handleDelete(store?._id)}
              sx={{
                display:
                  session &&
                  (session["user"].role === "admin" ||
                    session["user"].role === "super")
                    ? ""
                    : "none",
              }}
            >
              <DeleteIcon />
            </IconButton>
            <Typography margin={1} variant="body1" component="div">
              {store?.name}
            </Typography>
          </Box>
        ))}
      </ul>
      <Box display="flex" justifyContent="center">
        {stores.length >= 24
          ? hasMore && (
              <Button
                onClick={loadMore}
                disabled={loading}
                sx={{
                  width: { xs: "75%", sm: "auto" },
                  alignSelf: "center",
                  margin: "15px",
                  fontWeight: "bold",
                }}
              >
                Load More
              </Button>
            )
          : ""}
      </Box>
    </Box>
  );
}
