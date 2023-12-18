"use client";

import {
  Box,
  Typography,
  Modal,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  useMediaQuery,
} from "@mui/material";

export default function InfoModal({ open, handleClose, item }) {
  const isMobile = useMediaQuery("(max-width: 600px)");

  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    bgcolor: "white",
    borderRadius: "5px",
    boxShadow: 100,
    width: isMobile ? "100%" : 500,
    m: isMobile ? "" : 0.5,
    p: isMobile ? "" : 2,
  };

  return (
    <Modal open={open} onClose={handleClose} keepMounted sx={{ m: 1, p: 1 }}>
      <Box sx={style}>
        <Typography
          id="Post-Information"
          variant="h5"
          component="h5"
          align="center"
          marginBottom={3}
          marginTop={3}
        >
          Post Information
        </Typography>
        <TableContainer>
          <Table
            stickyHeader
            aria-label="StickyTable"
            sx={{ overflow: "hidden" }}
          >
            <TableBody>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>{item._id}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Title</TableCell>
                <TableCell>{item.name}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Price</TableCell>
                <TableCell>${item.price}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Store</TableCell>
                <TableCell>{item.store_details[0].name}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Category</TableCell>
                <TableCell>{item.category_details[0].name}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Visible</TableCell>
                <TableCell>{item?.isActive ? "yes" : "no"}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Created</TableCell>
                <TableCell>{Date(item.createdAt)}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>By</TableCell>
                <TableCell>{item.createdBy}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Modal>
  );
}
