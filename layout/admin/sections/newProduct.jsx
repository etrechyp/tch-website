"use client";

import { useState, useEffect, useRef } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import {
  Box,
  Typography,
  Button,
  InputAdornment,
  TextField,
  MenuItem,
  useMediaQuery,
} from "@mui/material";
import GenericTextEditor from "../widgets/GenericTextEditor";
import FileDragAndDrop from "../widgets/FileDragAndDrop";
import Mensaje from "./user/content/msg";
import genPID from "../../../utils/PidGen";

const defaultStore = "6545509f6b80751188a7116a";
const defaultCategory = "654553878c91e6c2667052da";

export default function ProductSection() {
  const { query } = useRouter();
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

  const [edit, setEdit] = useState(false);
  const [editContent, setEditContent] = useState("");
  const [replace, setReplace] = useState(false);

  const [categories, setCategories] = useState([]);
  const [stores, setStores] = useState([]);
  const [files, setFiles] = useState([]);
  const fileDragAndDropRef = useRef();

  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");
  const [severity, setSeverity] = useState("");

  const [store, setStore] = useState(defaultStore); // default amazon
  const [category, setCategory] = useState(defaultCategory); //default uncategorized
  const [title, setTitle] = useState("");
  const [pid, setPid] = useState("");
  const [description, setDescription] = useState("");
  const [imgURL, setImgURL] = useState("");
  const [price, setPrice] = useState("");
  const [listPrice, setListPrice] = useState("");
  const [aff_link, setAff_link] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [createdBy, setCreatedBy] = useState("");
  const [visibility, setVisibility] = useState("visible");

  const [loading, setLoading] = useState(false);
  const [cleanTextEditor, setCleaner] = useState(false);

  const saveProduct = async () => {
    setLoading(true);
    let formData = new FormData();

    let product = {
      pid: genPID(),
      name: title,
      description: description,
      category: category,
      store: store,
      price: price,
      sitePrice: listPrice,
      aff_link: aff_link,
      promoCode: promoCode,
      createdBy: createdBy,
      isActive: visibility.toLowerCase() === "visible" ? true : false,
    };

    if (product?.name === "" || product?.aff_link === "") {
      setOpen(true);
      setMsg("Please fill all the fields");
      setSeverity("error");
      setLoading(false);
    } else {
      files.forEach((file) => {
        formData.append(`file`, file);
      });

      if (files) {
        let respImg = await (
          await fetch("/api/files", {
            method: "POST",
            body: formData,
          })
        ).json();

        let images = [];
        if (Array.isArray(respImg?.uploadedFiles)) {
          images = respImg.uploadedFiles.map((file) => file.Location);
        }

        product.images = images;
        if (Array.isArray(images) && images.length > 0) {
          fetch("/api/product", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(product),
          })
            .then((res) => res.json())
            .then((res) => {
              console.log("then: ", res);
              if (res?.success) {
                setOpen(true);
                setMsg("Product created success");
                setSeverity("success");
                clearAll();
                setLoading(false);
              } else {
                setOpen(true);
                setMsg("Someone error has ocurred while creating post");
                setSeverity("error");
                setLoading(false);
              }
            })
            .catch((err) => {
              console.log("catch: ", err);
              setOpen(true);
              setMsg(err?.message);
              setSeverity("error");
              setLoading(false);
            });
        } else {
          console.log("image upload error");
          setLoading(false);
        }
      }
    }
  };

  const editProduct = async (e) => {
    setLoading(true);
    let formData = new FormData();

    let product = {
      name: title,
      description: description,
      category: category,
      store: store,
      price: price,
      sitePrice: listPrice,
      aff_link: aff_link,
      promoCode: promoCode,
      createdBy: createdBy,
      isActive: visibility.toLowerCase() === "visible" ? true : false,
    };

    if (replace) {
      files.forEach((file) => {
        formData.append(`file`, file);
      });

      if (files) {
        let respImg = await (
          await fetch("/api/files", {
            method: "POST",
            body: formData,
          })
        ).json();

        let images = [];
        if (Array.isArray(respImg?.uploadedFiles)) {
          images = respImg.uploadedFiles.map((file) => file.Location);
        }

        product.images = images;
      }
    }

    fetch(`/api/product/${query.edit}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    })
      .then((res) => res.json())
      .then((res) => {
        console.log("then: ", res);
        if (res?.success) {
          setOpen(true);
          setMsg("Post update success");
          setSeverity("success");
          setLoading(false);
        } else {
          setOpen(true);
          setMsg("Someone error has ocurred while updating post");
          setSeverity("error");
          setLoading(false);
        }
      })
      .catch((err) => {
        console.log("catch", err);
        setLoading(false);
      });
  };

  const clearAll = () => {
    setPid("");
    setTitle("");
    setDescription("");
    setStore(defaultStore);
    setCategory(defaultCategory);
    setPrice("");
    setListPrice("");
    setAff_link("");
    setPromoCode("");
    setVisibility("visible");
    setCleaner(true);
    setCreatedBy(session?.user?.firstName);
    edit ? null : fileDragAndDropRef.current.clearFiles();
  };

  useEffect(() => {
    if (session && session?.user) {
      setCreatedBy(session?.user?.email);
    }

    if (query.edit) {
      setEdit(true);
      fetch("/api/product/" + query.edit)
        .then((res) => res.json())
        .then((res) => {
          console.log("then", res);
          if (res?.success) {
            const { product } = res;
            product.name ? setTitle(product.name) : "";
            product.description ? setEditContent(product.description) : "";
            product.images[0] ? setImgURL(product.images[0]) : "";
            product.category._id ? setCategory(product.category._id) : "";
            product.store._id ? setStore(product.store._id) : "";
            product.price ? setPrice(product.price) : "";
            product.sitePrice ? setListPrice(product.sitePrice) : "";
            product.aff_link ? setAff_link(product.aff_link) : "";
            product.promoCode ? setPromoCode(product.promoCode) : "";
            product.createdBy ? setCreatedBy(product.createdBy) : "";
            product.isActive
              ? setVisibility("visible")
              : setVisibility("hidden");
          } else {
            setOpen(true);
            setMsg("Invalid product ID");
            setSeverity("error");
          }
        })
        .catch((err) => {
          console.log("catch", err);
        });
    }

    fetch("/api/category")
      .then((res) => res.json())
      .then((res) => {
        setCategories(res.data);
      });

    fetch("/api/stores")
      .then((res) => res.json())
      .then((res) => {
        setStores(res.data);
      });
  }, [query.edit, session, loading]);

  return (
    <Box
      component={"div"}
      className="ProductAlign"
      sx={{
        width: Reduce_85
          ? "85%"
          : Reduce_80
          ? "80%"
          : Reduce_75
          ? "75%"
          : Reduce_70
          ? "70%"
          : "100%",
      }}
    >
      {open ? (
        <Mensaje open={open} msg={msg} severity={severity} setOpen={setOpen} />
      ) : (
        ""
      )}
      <Box>
        <Typography variant="h5" component="h1" gutterBottom>
          Add New Product
        </Typography>
      </Box>
      <Box sx={{ mb: 1, pb: 1 }}>
        <TextField
          id="title"
          label="Title"
          variant="outlined"
          sx={{ width: "100%" }}
          value={title}
          autoFocus
          disabled={loading}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />
      </Box>
      <Box>
        {edit ? (
          imgURL && !replace ? (
            <Box display={"flex"} flexDirection={"row"}>
              <img
                src={imgURL}
                width={200}
                height={200}
                alt={title}
                title={title}
                loading="lazy"
                style={{ objectFit: "contain" }}
              />
              <Button
                onClick={() => {
                  setImgURL("");
                  setReplace(true);
                }}
                sx={{ height: 15, fontWeight: "bold" }}
              >
                replace
              </Button>
            </Box>
          ) : (
            <FileDragAndDrop
              onFilesUpload={setFiles}
              ref={fileDragAndDropRef}
            />
          )
        ) : (
          <FileDragAndDrop onFilesUpload={setFiles} ref={fileDragAndDropRef} />
        )}
      </Box>
      <Box sx={{ mt: 1, mb: 1, pt: 1, pb: 1 }}>
        <GenericTextEditor
          setHtml={setDescription}
          clear={cleanTextEditor}
          setClear={setCleaner}
          content={editContent}
        />
      </Box>
      <Box display={"flex"} justifyContent={"space-between"}>
        <TextField
          id="promoCode"
          label="Promo Code"
          variant="outlined"
          value={promoCode}
          disabled={loading}
          sx={{ width: "50%", pr: 0.5 }}
          onChange={(e) => {
            setPromoCode(e.target.value);
          }}
        />
        <TextField
          id="visibility"
          select
          defaultValue={"visible"}
          label="Visibility"
          disabled={loading}
          variant="outlined"
          value={visibility}
          sx={{ width: "50%", pl: 0.5 }}
          onChange={(e) => setVisibility(e.target.value)}
        >
          <MenuItem value="visible">Visible</MenuItem>
          <MenuItem value="hidden">Hidden</MenuItem>
        </TextField>
      </Box>
      <Box
        display={"flex"}
        justifyContent={"space-between"}
        sx={{ mt: 1, pt: 1 }}
      >
        <TextField
          id="price"
          label="Deal Price"
          fullWidth
          variant="outlined"
          type="number"
          disabled={loading}
          sx={{ width: "50%", pr: 0.5 }}
          InputProps={{
            startAdornment: <InputAdornment position="start">$</InputAdornment>,
          }}
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <TextField
          id="listPrice"
          label="Original Price"
          fullWidth
          variant="outlined"
          type="number"
          disabled={loading}
          sx={{ width: "50%", pl: 0.5 }}
          InputProps={{
            startAdornment: <InputAdornment position="start">$</InputAdornment>,
          }}
          value={listPrice}
          onChange={(e) => setListPrice(e.target.value)}
        />
      </Box>
      <Box
        display={"flex"}
        justifyContent={"space-between"}
        sx={{ mt: 1, pt: 1 }}
      >
        <TextField
          id="store"
          select
          label="Store"
          disabled={loading}
          variant="outlined"
          value={store}
          sx={{ width: "50%", paddingRight: 0.5 }}
          onChange={(e) => setStore(e.target.value)}
        >
          {stores.map((store) => (
            <MenuItem key={store?._id} value={store?._id}>
              {store?.name}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          id="category"
          select
          label="Category"
          disabled={loading}
          variant="outlined"
          value={category}
          sx={{ width: "50%", paddingLeft: 0.5 }}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((category) => (
            <MenuItem key={category._id} value={category?._id}>
              {category?.name}
            </MenuItem>
          ))}
        </TextField>
      </Box>
      <Box sx={{ mt: 1, pt: 1 }}>
        <TextField
          id="aff_link"
          label="Affiliate Link"
          variant="outlined"
          disabled={loading}
          sx={{ width: "100%" }}
          value={aff_link}
          onChange={(e) => {
            setAff_link(e.target.value);
          }}
        />
      </Box>
      <Box sx={{ mt: 1, pt: 1 }}>
        {edit ? (
          <Button
            name="edit"
            variant="contained"
            color="primary"
            onClick={editProduct}
            disabled={loading}
            sx={{ fontWeight: "bold" }}
          >
            Edit
          </Button>
        ) : (
          <Button
            name="save"
            variant="contained"
            color="primary"
            onClick={saveProduct}
            disabled={loading}
            sx={{ fontWeight: "bold" }}
          >
            Save
          </Button>
        )}

        <Button
          name="clear"
          sx={{ ml: 2, fontWeight: "bold" }}
          variant="contained"
          color="secondary"
          onClick={clearAll}
          disabled={loading}
        >
          Clear
        </Button>
      </Box>
    </Box>
  );
}
