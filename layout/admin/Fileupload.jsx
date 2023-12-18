'use client'

import { useState } from "react";
import { Input, Button, Box, Typography } from "@mui/material";
import UploadIcon from "@mui/icons-material/Upload";

export default function Fileupload({ file, setFile }) {
    const [fileName, setFileName] = useState("");

    const styles = {
        label: {
            display: "flex",
        },
    };

    const clearFile = () => {
        setFile(null);
        setFileName("");
    };

    const sendFile = async (e) => {
        e.preventDefault();
        const selectedFile = e.target.files[0];
        setFile(selectedFile);
        selectedFile && setFileName(selectedFile.name);
    };

    return (
        <>
            <Box component="form">
                <label style={styles.label}>
                    <Button
                        variant="outlined"
                        component="span"
                        color="info"
                        endIcon={<UploadIcon />}
                    >
                        Upload Image
                    </Button>
                    <Input
                        hidden
                        accept="image/*"
                        type="file"
                        onChange={sendFile}
                        sx={{ display: "none" }}
                    />
                    <Typography variant="body1" sx={{ margin: "7px 10px" }}>
                        {fileName ? (
                            <span>
                                {fileName}{" "}
                                <Button
                                    variant="outlined"
                                    color="error"
                                    onClick={clearFile}
                                >
                                    Clear
                                </Button>
                            </span>
                        ) : "No file selected"}
                    </Typography>
                </label>
            </Box>
            {file && (
                <Typography variant="body1" sx={{ margin: "7px 10px" }}>
                    File loaded: {file.name}
                </Typography>
            )}
        </>
    );
}
