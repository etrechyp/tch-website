"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/router";

import { IconButton, Menu, MenuItem, Box, ButtonBase } from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import VisibilityIcon from "@mui/icons-material/Visibility";

import EditIcon from "@mui/icons-material/Edit";
import EditOffIcon from "@mui/icons-material/EditOff";

import DeleteIcon from "@mui/icons-material/Delete";
import InfoIcon from "@mui/icons-material/Info";
import InfoModal from "./infoModal";

export default function MenuPosts({
  item,
  data,
  setData,
  setOpen,
  setMsg,
  setSeverity,
}) {
  const router = useRouter();
  const { data: session } = useSession();
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const [openModal, setOpenModal] = useState(false);
  const handleOpenModal = () => setOpenModal(true);
  const handleCloseModal = () => setOpenModal(false);

  const handleClose = () => {
    setAnchorEl(null);
  };

  const viewMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleInfo = () => {
    handleClose();
    handleOpenModal();
  };

  const handleDelete = (id, img) => {
    fetch(`/api/product/${id}?imgURL=${img}`, { method: "DELETE" })
      .then((res) => res.json())
      .then((res) => {
        if (res.success) {
          setData(data.filter((i) => i._id !== id));
          setOpen(true);
          setMsg(res?.message);
          setSeverity("success");
        } else {
          setOpen(true);
          setMsg("Someone error has ocurred while deleting post");
          setSeverity("error");
        }
      });
    handleClose();
  };

  return (
    <Box>
      <InfoModal item={item} open={openModal} handleClose={handleCloseModal} />
      <IconButton
        aria-label="options"
        id="options-posts"
        aria-controls={open ? "options-posts" : undefined}
        aria-expanded={open ? "true" : undefined}
        aria-haspopup="true"
        onClick={viewMenu}
      >
        <MoreVertIcon />
      </IconButton>
      <Menu
        id="option-post"
        MenuListProps={{
          "aria-labelledby": "option-post",
        }}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
      >
        <MenuItem>
          <ButtonBase
            sx={{ color: "gray" }}
            title="Information"
            onClick={handleInfo}
          >
            <InfoIcon />
          </ButtonBase>
        </MenuItem>
        <MenuItem>
          <ButtonBase
            sx={{ color: "#229954" }}
            title="View"
            href={`/product/${item._id}`}
            target="_blank"
          >
            <VisibilityIcon />
          </ButtonBase>
        </MenuItem>
        <MenuItem>
          <ButtonBase
            sx={{ color: "#5DADE2" }}
            title="Edit"
            onClick={(e) => {
              router.push(`/admin?view=Product&edit=${item._id}`, undefined, {
                shallow: true,
              });
            }}
          >
            <EditIcon />
          </ButtonBase>
        </MenuItem>
        <MenuItem
          disabled={session && session["user"].role === "user" ? true : false}
        >
          {session && session["user"].role === "user" ? (
            <ButtonBase sx={{ color: "gray" }} title="Delete Disable">
              <DeleteIcon />
            </ButtonBase>
          ) : (
            <ButtonBase
              sx={{ color: "#E74C3C" }}
              title="Delete"
              onClick={() => handleDelete(item._id, item.images[0])}
            >
              <DeleteIcon />
            </ButtonBase>
          )}
        </MenuItem>
      </Menu>
    </Box>
  );
}
