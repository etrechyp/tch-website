import React, {
    useState,
    useRef,
    useImperativeHandle,
    forwardRef,
} from "react";
import { v4 as uuidv4 } from "uuid";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import CloseIcon from "@mui/icons-material/Close";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";

function FileDragAndDrop({ onFilesUpload }, ref) {
    const [dragging, setDragging] = useState(false);
    const [files, setFiles] = useState([]);
    const fileInputRef = useRef(null);

    const allowedFormats = ["image/jpeg", "image/png", "image/webp"]; // Formatos permitidos

    const handleDragEnter = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragging(false);
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragging(false);

        const droppedFiles = e.dataTransfer.files;
        const newFiles = Array.from(droppedFiles).filter((file) =>
            allowedFormats.includes(file.type)
        );

        const filesWithUUID = newFiles.map((file) => {
            const renamedFile = new File([file], `${uuidv4()}.png`, {
                type: file.type,
            });
            return renamedFile;
        });

        setFiles((prevFiles) => [...prevFiles, ...filesWithUUID]);

        onFilesUpload([...files, ...filesWithUUID]);
    };

    const handleFileDelete = (index) => {
        setFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
    };

    const handleClickEmptyArea = () => {
        fileInputRef.current.click();
    };

    const handleFileInput = (e) => {
        const newFiles = Array.from(e.target.files).map((file) => {
            const renamedFile = new File([file], `${uuidv4()}.png`, {
                type: file.type,
            });
            return renamedFile;
        });
        setFiles((prevFiles) => [...prevFiles, ...newFiles]);

        onFilesUpload([...files, ...newFiles]);
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const clipboardItems = e.clipboardData.items;
        const imageItems = Array.from(clipboardItems).filter((item) =>
            item.type.startsWith("image")
        );

        const promises = imageItems.map((item) => {
            const blob = item.getAsFile();
            const newFile = new File([blob], `${uuidv4()}.png`);
            return new Promise((resolve) => {
                const reader = new FileReader();
                reader.onload = (event) => {
                    const dataUrl = event.target.result;
                    resolve({ file: newFile, dataUrl });
                };
                reader.readAsDataURL(blob);
            });
        });

        Promise.all(promises).then((results) => {
            const newFiles = results.map((result) => result.file);
            setFiles((prevFiles) => [...prevFiles, ...newFiles]);

            onFilesUpload([...files, ...newFiles]);
        });
    };

    const clearAll = () => {
        setFiles([]);
    };

    useImperativeHandle(ref, () => ({
        clearFiles: clearAll,
    }));

    return (
        <Box
            display="flex"
            backgroundColor="#f7f7f7"
            flexDirection="column"
            justifyContent="center"
            alignItems="center"
            minHeight="150px"
            border={dragging ? "1px dashed #555" : "1px solid #999"}
            borderRadius="4px"
            cursor="pointer"
            padding={1}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onPaste={handlePaste}
        >
            <Grid container spacing={1}>
                {files.map((file, index) => (
                    <Grid item key={index} xs={4} sm={3} lg={2} xl={1}>
                        <Card
                            size="sm"
                            style={{
                                padding: "5px",
                                aspectRatio: "1/1",
                                backgroundColor: "#f7f7f7",
                                border: "1px solid #ccc",
                                borderRadius: "5px",
                            }}
                        >
                            <CardContent
                                onClick={() => handleFileDelete(index)}
                                sx={{
                                    display: "flex",
                                    flexDirection: "row",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    padding: "5px 5px!important",
                                }}
                            >
                                <img
                                    src={URL.createObjectURL(file)}
                                    alt={file.name}
                                    style={{
                                        maxWidth: "100%",
                                        aspectRatio: "1/1",
                                        objectFit: "contain",
                                        display: "flex",
                                        justifyContent: "center",
                                    }}
                                />
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
                <Grid item xs={4} sm={3} lg={2} xl={1}>
                    {files.length > 0 ? (
                        <Card
                            style={{
                                backgroundColor: "#f7f7f7",
                                border: "1px solid #ccc",
                                width: "100%",
                                height: "100%",
                                aspectRatio: "1/1",
                                borderRadius: "5px",
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                                cursor: "pointer",
                            }}
                            onClick={handleClickEmptyArea}
                            disabled={!fileInputRef}
                        >
                            <Typography>
                                <Button
                                    sx={{
                                        width: "200px",
                                        height: "200px",
                                        aspectRatio: "1/1",
                                    }}
                                    onClick={handleClickEmptyArea}
                                    disabled={!fileInputRef}
                                >
                                    <h1>+</h1>
                                </Button>

                                <input
                                    type="file"
                                    id="imgFileDrop"
                                    ref={fileInputRef}
                                    style={{ display: "none" }}
                                    multiple
                                    onChange={handleFileInput}
                                    accept={allowedFormats.join(",")}
                                />
                            </Typography>
                        </Card>
                    ) : null}
                </Grid>
            </Grid>
            {files.length === 0 && (
                <Typography style={{ color: "#999" }}>
                    <span>Drop files here or </span>
                    <Button
                        onClick={handleClickEmptyArea}
                        disabled={!fileInputRef}
                    >
                        Browse
                    </Button>

                    <input
                        type="file"
                        id="imgFileDrop"
                        ref={fileInputRef}
                        style={{ display: "none" }}
                        multiple
                        onChange={handleFileInput}
                        accept={allowedFormats.join(",")}
                    />
                </Typography>
            )}
        </Box>
    );
}

export default forwardRef(FileDragAndDrop);
