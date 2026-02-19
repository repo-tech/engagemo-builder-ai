import React, { useState, useEffect } from "react";
import type { IHighlight } from "react-pdf-highlighter";
import {
  Button,
  TextField,
  Typography,
  List,
  ListItem,
  Box,
  // Customizable Area Start
  // Customizable Area End
} from "@material-ui/core";

interface Props {
  highlights: Array<IHighlight>;
  resetHighlights: () => void;
  DeleteAnnotation: (id: any) => void;
}

const updateHash = (highlight: IHighlight) => {
  document.location.hash = `highlight-${highlight.id}`;
};

export function Sidebar({
  highlights,
  resetHighlights,
  DeleteAnnotation,
}: Props) {
  const [updateClicked, setupdateClicked] = useState(false);
  const [id, setId] = useState(null);
  const [value, setValue] = useState("");
  const [list, setList] = useState(highlights);

  useEffect(() => {
    setList(highlights);
  }, [highlights]);

  function updateComment(id: any) {
    setupdateClicked(true);
    setId(id);
  }
  function saveHandler(id: any) {
    highlights.find((highlight) => {
      if (highlight.id === id) {
        highlight.comment.text = value;
        console.log(highlight.comment.text);
        setupdateClicked(false);
        setValue("");
      }
    });
  }

  function cancelHandler() {
    setupdateClicked(false);
  }

  return (
    <Box className="sidebar" style={{ width: "25vw" }}>
      <Box className="description" style={{ padding: "1rem" }}>
        <Typography variant="h2" style={{ marginBottom: "1rem" }}>
          Highlights
        </Typography>

        <p>
          <small>
            To create area highlight hold ⌥ Option key (Alt), then click and
            drag.
          </small>
        </p>
      </Box>

      <List className="sidebar__highlights">
        {highlights.map((highlight, index) => (
          <Box>
            <ListItem
              key={index}
              className="sidebar__highlight"
              onClick={() => {
                updateHash(highlight);
              }}
            >
              <Box>
                {updateClicked === true && highlight.id === id ? (
                  <Box style={{ backgroundColor: "#fff" }}>
                    <TextField
                      multiline
                      value={value}
                      onChange={(e: any) => setValue(e.target.value)}
                    >
                      {" "}
                    </TextField>
                    <br />
                    <Button onClick={() => saveHandler(highlight.id)}>
                      save
                    </Button>
                    <Button onClick={() => cancelHandler()}>cancel</Button>
                  </Box>
                ) : (
                  <strong>{highlight.comment.text}</strong>
                )}

                {highlight.content.text ? (
                  <blockquote style={{ marginTop: "0.5rem" }}>
                    {`${highlight.content.text.slice(0, 90).trim()}…`}
                  </blockquote>
                ) : null}
                {highlight.content.image ? (
                  <Box
                    className="highlight__image"
                    style={{ marginTop: "0.5rem" }}
                  >
                    <img src={highlight.content.image} alt={"Screenshot"} />
                  </Box>
                ) : null}
              </Box>
              <Box className="highlight__location">
                Page {highlight.position.pageNumber}
              </Box>
            </ListItem>
            <Button onClick={() => updateComment(highlight.id)}>Update</Button>
            <Button onClick={() => DeleteAnnotation(highlight.id)}>
              Delete
            </Button>
          </Box>
        ))}
      </List>

      {highlights.length > 0 ? (
        <Box style={{ padding: "1rem" }}>
          <Button onClick={resetHighlights}>Reset highlights</Button>
        </Box>
      ) : null}
    </Box>
  );
}
