import { useContext, useState } from "react";
import { TaskContext } from "../../../contexts/TaskContext";
import { TabHeading } from "../settings.styled";
import { Box, Button, IconButton, TextField, Tooltip } from "@mui/material";
import { ArrowDownward, ArrowUpward, Delete, Add } from "@mui/icons-material";

export default function PriorityTab() {
  const { priorityLevels, setPriorityLevels } = useContext(TaskContext);
  const [newLabel, setNewLabel] = useState("");
  const [newValue, setNewValue] = useState("");
  const [newColor, setNewColor] = useState("#1976d2");

  const move = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= priorityLevels.length) return;
    const copy = [...priorityLevels];
    const [item] = copy.splice(index, 1);
    copy.splice(target, 0, item);
    setPriorityLevels(copy);
  };

  const remove = (index: number) => {
    const copy = [...priorityLevels];
    copy.splice(index, 1);
    setPriorityLevels(copy);
  };

  const add = () => {
    if (!newLabel.trim() || !newValue.trim()) return;
    if (priorityLevels.some((p) => p.value === newValue.trim())) return;
    setPriorityLevels([
      ...priorityLevels,
      { label: newLabel.trim(), value: newValue.trim(), color: newColor },
    ]);
    setNewLabel("");
    setNewValue("");
    setNewColor("#1976d2");
  };

  return (
    <Box>
      <TabHeading>Priority Levels</TabHeading>
      <Box
        component="ul"
        sx={{ listStyle: "none", p: 0, m: 0, display: "flex", flexDirection: "column", gap: 1 }}
        aria-label="Current priority levels"
      >
        {priorityLevels.map((p, i) => (
          <Box
            component="li"
            key={p.value}
            role="listitem"
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 2,
              p: 1,
            }}
          >
            <Box
              sx={{
                width: 16,
                height: 16,
                borderRadius: "50%",
                background: p.color,
                flexShrink: 0,
              }}
              aria-label={`${p.label} color`}
            ></Box>
            <Box sx={{ flex: 1 }}>
              <strong>{p.label}</strong>
              <Box component="span" sx={{ ml: 1, color: "text.secondary", fontSize: 12 }}>
                ({p.value})
              </Box>
            </Box>
            <Tooltip title="Move Up">
              <span>
                <IconButton size="small" onClick={() => move(i, -1)} disabled={i === 0}>
                  <ArrowUpward fontSize="inherit" />
                </IconButton>
              </span>
            </Tooltip>
            <Tooltip title="Move Down">
              <span>
                <IconButton
                  size="small"
                  onClick={() => move(i, 1)}
                  disabled={i === priorityLevels.length - 1}
                >
                  <ArrowDownward fontSize="inherit" />
                </IconButton>
              </span>
            </Tooltip>
            <Tooltip title="Delete">
              <IconButton
                size="small"
                onClick={() => remove(i)}
                aria-label={`Delete priority ${p.label}`}
              >
                <Delete fontSize="inherit" />
              </IconButton>
            </Tooltip>
          </Box>
        ))}
      </Box>
      <TabHeading style={{ marginTop: 24 }}>Add New Priority</TabHeading>
      <Box
        sx={{ display: "flex", flexDirection: "column", gap: 1, maxWidth: 380 }}
        aria-label="Add new priority form"
      >
        <TextField
          label="Label"
          size="small"
          value={newLabel}
          onChange={(e) => setNewLabel(e.target.value)}
          inputProps={{ "aria-label": "Priority label" }}
        />
        <TextField
          label="Value (unique id)"
          size="small"
          value={newValue}
          onChange={(e) => setNewValue(e.target.value)}
          inputProps={{ "aria-label": "Priority value" }}
        />
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <TextField
            type="color"
            label="Color"
            value={newColor}
            onChange={(e) => setNewColor(e.target.value)}
            inputProps={{ "aria-label": "Priority color" }}
            size="small"
          />
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={add}
            disabled={!newLabel.trim() || !newValue.trim()}
          >
            Add
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
