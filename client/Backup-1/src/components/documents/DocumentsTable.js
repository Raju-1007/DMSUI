import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  CircularProgress,
  Chip,
  Button,
  Tooltip,
} from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import DeleteIcon from "@mui/icons-material/Delete";
import { downloadDocument } from "../../api";

export default function DocumentsTable({
  documents = [],
  loading,
  columns = [], // array of objects { key, label }
  showApprove = false,
  showReject = false,
  showDelete = false,
  showReupload = false,
  onApprove,
  onReject,
  onDelete,
  onReupload,
}) {
  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={5}>
        <CircularProgress />
      </Box>
    );
  }

  const formatSize = (bytes) =>
    bytes < 1024
      ? `${bytes} B`
      : bytes < 1024 * 1024
      ? `${(bytes / 1024).toFixed(2)} KB`
      : `${(bytes / (1024 * 1024)).toFixed(2)} MB`;

  const showActions =
    showApprove || showReject || showDelete || showReupload;

  return (
    <Paper sx={{ borderRadius: 3, overflowX: "auto" }}>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              {columns.map((col) => (
                <TableCell key={col.key}>{col.label}</TableCell>
              ))}
              {showActions && <TableCell align="center">Actions</TableCell>}
            </TableRow>
          </TableHead>

          <TableBody>
            {documents.map((doc) => (
              <TableRow key={doc._id} hover>
                {columns.map((col) => {
                  switch (col.key) {
                    case "size":
                      return <TableCell key={col.key}>{formatSize(doc.size)}</TableCell>;
                    case "status":
                      return (
                        <TableCell key={col.key}>
                          <Chip
                            label={doc.status}
                            size="small"
                            color={
                              doc.status === "APPROVED"
                                ? "success"
                                : doc.status === "REJECTED"
                                ? "error"
                                : "warning"
                            }
                          />
                        </TableCell>
                      );
                    case "uploadedAt":
                    case "approvedAt":
                    case "rejectedAt":
                      return (
                        <TableCell key={col.key}>
                          {doc[col.key]
                            ? new Date(doc[col.key]).toLocaleString()
                            : "-"}
                        </TableCell>
                      );
                    default:
                      return <TableCell key={col.key}>{doc[col.key] || "-"}</TableCell>;
                  }
                })}

                {showActions && (
                  <TableCell align="center">
                    <IconButton onClick={() => downloadDocument(doc._id)}>
                      <DownloadIcon />
                    </IconButton>

                    {showApprove && (
                      <IconButton color="success" onClick={() => onApprove(doc._id)}>
                        <CheckIcon />
                      </IconButton>
                    )}

                    {showReject && (
                      <IconButton color="error" onClick={() => onReject(doc._id)}>
                        <CloseIcon />
                      </IconButton>
                    )}

                    {showDelete && (
                      <IconButton color="error" onClick={() => onDelete(doc._id)}>
                        <DeleteIcon />
                      </IconButton>
                    )}

                    {showReupload && (
                      <Button size="small" variant="contained" onClick={() => onReupload(doc)}>
                        Reupload
                      </Button>
                    )}
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}
