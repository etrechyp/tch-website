"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { Typography, Box, IconButton, Button } from "@mui/material";
import { Delete as DeleteIcon } from "@mui/icons-material";
import Mensaje from "../sections/user/content/msg";

export default function AllCategories() {
  const { data: session } = useSession();

  const [categories, setCategories] = useState([]);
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
    fetch(`/api/category?pageNumber=${pageNumber}&pageSize=24`)
      .then((res) => res.json())
      .then((res) => {
        if (res.data) {
          pageNumber === 1
            ? setCategories(res.data)
            : setCategories((prevData) => [...prevData, ...res.data]);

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
    fetch(`/api/category/${id}`, { method: "DELETE" })
      .then((res) => res.json())
      .then((res) => {
        if (res.success) {
          setCategories(categories.filter((category) => category._id !== id));
          setOpen(true);
          setMsg("Delete category success");
          setSeverity("success");
        } else {
          setOpen(true);
          setMsg(res?.message);
          setSeverity("error");
        }
      });
  };

  useEffect(() => {
    if (refresh) {
      setCategories([]);
      getData();
      setRefresh(false);
    } else {
      getData(page);
    }
  }, [page, refresh]);

  if (categories.length === 0) {
    return <div>Loading...</div>;
  }

  return (
    <Box>
      {open ? (
        <Mensaje open={open} msg={msg} severity={severity} setOpen={setOpen} />
      ) : (
        ""
      )}
      <h2>All Categories</h2>
      <ul>
        {categories.map((category) => (
          <Box
            key={category?._id}
            sx={{ display: "flex", alignItems: "center" }}
          >
            <IconButton
              aria-label="Delete"
              size="small"
              onClick={() => handleDelete(category?._id)}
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
              {category?.name}
            </Typography>
          </Box>
        ))}
      </ul>
      <Box display="flex" justifyContent="center">
        {categories.length >= 24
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
