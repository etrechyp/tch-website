"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Typography,
  Box,
  useMediaQuery,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import Mensaje from "./content/msg";
import Create from "./content/create";
import SeeUser from "./content/see";
import EditUser from "./content/edit";

export default function UsersSection() {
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

  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");
  const [severity, setSeverity] = useState("");

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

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
        <Accordion
          expanded={expanded === "panel1"}
          onChange={handleChange("panel1")}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1bh-content"
            id="panel1bh-header"
          >
            <Typography sx={{ width: "33%", flexShrink: 0 }}>
              New User
            </Typography>
            <Typography sx={{ color: "text.secondary" }}>
              you can create new user in this section
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Create
              setOpen={setOpen}
              setMsg={setMsg}
              setSeverity={setSeverity}
            />
          </AccordionDetails>
        </Accordion>
        <Accordion
          expanded={expanded === "panel2"}
          onChange={handleChange("panel2")}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel2bh-content"
            id="panel2bh-header"
          >
            <Typography sx={{ width: "33%", flexShrink: 0 }}>
              Edit User
            </Typography>
            <Typography sx={{ color: "text.secondary" }}>
              you can edit a user in this section
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <EditUser
              setOpen={setOpen}
              setMsg={setMsg}
              setSeverity={setSeverity}
            />
          </AccordionDetails>
        </Accordion>
        <Accordion
          expanded={expanded === "panel4"}
          onChange={handleChange("panel4")}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel4bh-content"
            id="panel4bh-header"
          >
            <Typography sx={{ width: "33%", flexShrink: 0 }}>
              Users Lists
            </Typography>
            <Typography sx={{ color: "text.secondary" }}>
              you can see all users in this section
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <SeeUser
              setOpen={setOpen}
              setMsg={setMsg}
              setSeverity={setSeverity}
            />
          </AccordionDetails>
        </Accordion>
      </Box>
    </Box>
  );
}
