import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
} from "@mui/material";
import { useState } from "react";

export default function ApproveRejectDialog({
  open,
  onClose,
  onSubmit,
  type, // "approve" | "reject"
}) {
  const [comment, setComment] = useState("");

  const handleSubmit = () => {
    if (!comment.trim()) return alert("Comment is required");
    onSubmit(comment);
    setComment("");
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>
        {type === "approve" ? "Approve Document" : "Reject Document"}
      </DialogTitle>

      <DialogContent>
        <TextField
          fullWidth
          multiline
          rows={4}
          label="Comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          color={type === "approve" ? "success" : "error"}
          variant="contained"
          onClick={handleSubmit}
        >
          Submit
        </Button>
      </DialogActions>
    </Dialog>
  );
}
