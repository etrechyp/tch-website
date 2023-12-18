"use client";

import { useEffect } from "react";
import { useQuill } from "react-quilljs";
import "quill/dist/quill.snow.css";

const formats = [
  "header",
  "size",
  "bold",
  "italic",
  "underline",
  "strike",
  "blockquote",
  "align",
  "color",
  "background",
  "list",
  "ordered",
  "bullet",
  "indent",
  "link",
  "image",
  "video",
  "clean",
];

const modules = {
  toolbar: [
    [{ header: [1, 2, 3, 4, 5, 6, false] }],
    [{ size: ["small", false, "large", "huge"] }],
    ["bold", "italic", "underline", "strike", "blockquote"],
    [{ align: [] }],
    [{ color: [] }, { background: [] }],
    [{ list: "ordered" }, { list: "bullet" }],
    [{ indent: "-1" }, { indent: "+1" }],
    ["link", "image", "video"],
    ["clean"],
  ],
  imageResize: true,
  imageDrop: true,
  magicUrl: true,
  clipboard: {
    matchVisual: false,
  },
};

const theme = "snow";
const placeholder = "Write here...";

export default function GenericTextEditor({
  setHtml,
  clear,
  setClear,
  content,
}) {
  const { quill, quillRef, Quill } = useQuill({
    theme,
    modules,
    formats,
    placeholder,
  });

  if (Quill && !quill) {
    const ImageResize = require("quill-image-resize").default;
    const ImageDrop = require("quill-image-drop-module").ImageDrop;
    const MagicUrl = require("quill-magic-url").default;
    Quill.register("modules/imageResize", ImageResize);
    Quill.register("modules/imageDrop", ImageDrop);
    Quill.register("modules/magicUrl", MagicUrl);
  }

  useEffect(() => {
    if (quill) {
      if (clear) {
        quill.clipboard.dangerouslyPasteHTML("");
        setClear(false);
      } else {
        if (content) {
          quill.clipboard.dangerouslyPasteHTML(content);
        }
        quill.on("text-change", (delta, oldDelta, source) => {
          //console.log("Text change!");
          // console.log(quill.getText()); // Get text only
          // console.log(quill.getContents()); // Get delta contents
          // console.log(quillRef.current.firstChild.innerHTML); // Get innerHTML using quillRef
          // console.log(quill.root.innerHTML); // Get innerHTML using quill
          setHtml(quillRef.current.firstChild.innerHTML);
        });
      }
    }
  }, [clear, content, quill, quillRef, setClear, setHtml]);

  return (
    <div id="text-editor">
      <div ref={quillRef} />
    </div>
  );
}
