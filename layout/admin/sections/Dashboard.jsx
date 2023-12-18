"use client";

import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Box,
  Button,
  useMediaQuery,
} from "@mui/material";
import Mensaje from "../sections/user/content/msg";
import Spin from "../../shared/spin";
import MenuPosts from "../widgets/menuPosts";

export default function DashboardSection() {
  const isMobile = useMediaQuery("(max-width: 600px)");

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refresh, setRefresh] = useState(false);

  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");
  const [severity, setSeverity] = useState("");

  const loadMore = () => {
    setPage(page + 1);
    setRefresh(true);
  };

  const getData = (pageNumber) => {
    fetch(`/api/product?pageNumber=${pageNumber}&pageSize=24`)
      .then((res) => res.json())
      .then((res) => {
        if (res.data) {
          pageNumber === 1
            ? setData(res.data)
            : setData((prevData) => [...prevData, ...res.data]);

          setLoading(false);
          setHasMore(res.data.length > 0);
        }
      })
      .catch((err) => {
        setOpen(true);
        setMsg(err?.message);
        setSeverity("error");
        setLoading(false);
      });
  };

  useEffect(() => {
    if (refresh) {
      getData(page);
      setRefresh(false);
    } else {
      getData(page);
    }
  }, [page, refresh]);

  return (
    <Box>
      {open ? (
        <Mensaje open={open} msg={msg} severity={severity} setOpen={setOpen} />
      ) : (
        ""
      )}
      <h3>Latest Products</h3>
      {loading ? (
        <Spin />
      ) : (
        <TableContainer>
          <Table
            stickyHeader
            size="small"
            aria-label="SimpleTable"
            sx={{ overflow: "hidden" }}
          >
            <TableHead>
              <TableRow>
                <TableCell>
                  <strong>#</strong>
                </TableCell>
                <TableCell>
                  <strong>Title</strong>
                </TableCell>
                {isMobile ? (
                  ""
                ) : (
                  <TableCell>
                    <strong>Visible</strong>
                  </TableCell>
                )}
                <TableCell>
                  <strong>Options</strong>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.map((item, key) => (
                <TableRow key={key}>
                  <TableCell align="center">{key}</TableCell>
                  <TableCell title={item?.name} width={"100%"}>
                    <Button
                      style={{
                        color: "black",
                        // fontWeight: "bold",
                        whiteSpace: "normal",
                        display: "-webkit-box",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        WebkitBoxOrient: "vertical",
                        WebkitLineClamp: "2",
                      }}
                      href={`/product/${item?._id}`}
                      target="_blank"
                    >
                      {item?.name}
                    </Button>
                  </TableCell>
                  {isMobile ? (
                    ""
                  ) : (
                    <TableCell align="center">
                      {item?.isActive ? "yes" : "no"}
                    </TableCell>
                  )}
                  <TableCell width={3} align="center">
                    <MenuPosts
                      item={item}
                      data={data}
                      setData={setData}
                      setOpen={setOpen}
                      setMsg={setMsg}
                      setSeverity={setSeverity}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
      <Box display="flex" justifyContent="center">
        {hasMore && (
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
        )}
      </Box>
    </Box>
  );
}
