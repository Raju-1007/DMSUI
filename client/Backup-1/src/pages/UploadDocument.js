import React, { useEffect, useState, useRef } from "react";
import {
  TextField,
  MenuItem,
  Button,
  Card,
  CardContent,
  Typography,
  Box,
  IconButton,
  CircularProgress,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { useLocation, useNavigate } from "react-router-dom";

import AppSnackbar from "../components/AppSnackbar";
import useSnackbar from "../components/useSnackbar";
import {
  getDistricts,
  getMandalsByDistrict,
  getVillagesByMandal,
  uploadDocument,
} from "../api";

const UploadDocument = () => {
  const { snackbar, showSnackbar, closeSnackbar } = useSnackbar();
  const location = useLocation();
  const navigate = useNavigate();

  const [districts, setDistricts] = useState([]);
  const [mandals, setMandals] = useState([]);
  const [villages, setVillages] = useState([]);

  const [form, setForm] = useState({
    title: "",
    districtId: "",
    mandalId: "",
    villageId: "",
    schoolName: "",
    principalName: "",
  });

  const [file, setFile] = useState(null);
  const [fileKey, setFileKey] = useState(Date.now());
  const [dragOver, setDragOver] = useState(false);

  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const fileInputRef = useRef(null);

  const reuploadDoc = location.state || null;

  /* ---------------- LOAD DATA ---------------- */
  useEffect(() => {
    loadDistricts();
  }, []);

  useEffect(() => {
    if (reuploadDoc) {
      // Prefill form
      setForm({
        title: reuploadDoc.title,
        districtId: "",
        mandalId: "",
        villageId: "",
        schoolName: reuploadDoc.schoolName,
        principalName: reuploadDoc.principalName,
      });
      // You can set districtId, mandalId, villageId if you have IDs in reuploadDoc
    }
  }, [reuploadDoc]);

  const loadDistricts = async () => {
    const res = await getDistricts();
    setDistricts(res.success ? res.data : []);
  };

  useEffect(() => {
    if (form.districtId) loadMandals();
  }, [form.districtId]);

  const loadMandals = async () => {
    const res = await getMandalsByDistrict(form.districtId);
    setMandals(res.success ? res.data : []);
    setVillages([]);
    setForm((p) => ({
      ...p,
      mandalId: "",
      villageId: "",
    }));
  };

  useEffect(() => {
    if (form.mandalId) loadVillages();
  }, [form.mandalId]);

  const loadVillages = async () => {
    const res = await getVillagesByMandal(form.mandalId);
    setVillages(res.success ? res.data : []);
    setForm((p) => ({ ...p, villageId: "" }));
  };

  /* ---------------- FILE HANDLING ---------------- */
  const handleFileSelect = (selectedFile) => {
    if (selectedFile) setFile(selectedFile);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    handleFileSelect(e.dataTransfer.files?.[0]);
  };

  const removeFile = () => {
    setFile(null);
    setFileKey(Date.now());
    setProgress(0);
  };

  /* ---------------- SUBMIT ---------------- */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.title ||
      !form.districtId ||
      !form.mandalId ||
      !form.villageId ||
      !form.schoolName ||
      !form.principalName ||
      !file
    ) {
      showSnackbar("All fields are mandatory", "warning");
      return;
    }

    const district = districts.find((d) => d.id === +form.districtId);
    const mandal = mandals.find((m) => m.id === +form.mandalId);
    const village = villages.find((v) => v.id === +form.villageId);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("title", form.title);
    formData.append("districtName", district?.name);
    formData.append("mandalName", mandal?.name);
    formData.append("villageName", village?.name);
    formData.append("schoolName", form.schoolName);
    formData.append("principalName", form.principalName);

    if (reuploadDoc) {
      formData.append("documentId", reuploadDoc._id); // tell backend this is a reupload
    }

    try {
      setUploading(true);
      setProgress(0);

      const res = await uploadDocument(formData, (event) => {
        const percent = Math.round((event.loaded * 100) / event.total);
        setProgress(percent);
      });

      if (res.success) {
        showSnackbar(
          reuploadDoc ? "Document reuploaded successfully" : "Document uploaded successfully",
          "success"
        );
        setForm({
          title: "",
          districtId: "",
          mandalId: "",
          villageId: "",
          schoolName: "",
          principalName: "",
        });
        setFile(null);
        setFileKey(Date.now());
        setProgress(0);

        navigate("/documents/rejected"); // go back to Rejected documents if reupload
        window.dispatchEvent(new Event("dms:uploaded"));
      } else {
        showSnackbar(res.message, "error");
      }
    } finally {
      setUploading(false);
    }
  };

  /* ---------------- UI ---------------- */
  return (
    <div className="flex justify-center mt-8">
      <Card className="w-full max-w-lg shadow-xl rounded-xl">
        <CardContent className="space-y-3">
          <Typography
            variant="h5"
            className="text-center font-semibold text-blue-600"
          >
            {reuploadDoc ? "Reupload Document" : "Upload Document"}
          </Typography>

          <form className="space-y-3" onSubmit={handleSubmit}>
            <TextField
              label="Document Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              fullWidth
              required
            />

            <TextField
              select
              label="Select District"
              value={form.districtId}
              onChange={(e) => setForm({ ...form, districtId: e.target.value })}
              fullWidth
              required
            >
              {districts.map((d) => (
                <MenuItem key={d.id} value={d.id}>
                  {d.name}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              select
              label="Select Mandal"
              value={form.mandalId}
              onChange={(e) => setForm({ ...form, mandalId: e.target.value })}
              fullWidth
              required
              disabled={!form.districtId}
            >
              {mandals.map((m) => (
                <MenuItem key={m.id} value={m.id}>
                  {m.name}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              select
              label="Select Village"
              value={form.villageId}
              onChange={(e) => setForm({ ...form, villageId: e.target.value })}
              fullWidth
              required
              disabled={!form.mandalId}
            >
              {villages.map((v) => (
                <MenuItem key={v.id} value={v.id}>
                  {v.name}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              label="School Name"
              value={form.schoolName}
              onChange={(e) => setForm({ ...form, schoolName: e.target.value })}
              fullWidth
              required
            />

            <TextField
              label="Principal Name"
              value={form.principalName}
              onChange={(e) => setForm({ ...form, principalName: e.target.value })}
              fullWidth
              required
            />

            {/* FILE INPUT */}
            <input
              key={fileKey}
              ref={fileInputRef}
              type="file"
              hidden
              onChange={(e) => handleFileSelect(e.target.files?.[0])}
            />

            {/* DROP ZONE */}
            <Box
              onClick={() => fileInputRef.current.click()}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              sx={{
                border: "2px dashed",
                borderColor: dragOver ? "primary.main" : "grey.400",
                borderRadius: 2,
                p: 3,
                textAlign: "center",
                cursor: "pointer",
                opacity: uploading ? 0.6 : 1,
              }}
            >
              {uploading ? (
                <>
                  <CircularProgress variant="determinate" value={progress} />
                  <Typography variant="caption">{progress}%</Typography>
                </>
              ) : (
                <>
                  <CloudUploadIcon color="primary" fontSize="large" />
                  <Typography>Drag & drop or click to choose file</Typography>
                </>
              )}
            </Box>

            {file && !uploading && (
              <Box className="flex justify-between items-center bg-gray-100 p-2 rounded">
                <Typography variant="body2">📄 {file.name}</Typography>
                <IconButton size="small" onClick={removeFile}>
                  <CloseIcon fontSize="small" />
                </IconButton>
              </Box>
            )}

            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={uploading}
              className="!bg-orange-500 rounded-full"
            >
              {uploading ? (reuploadDoc ? "Reuploading..." : "Uploading...") : reuploadDoc ? "Reupload" : "Upload"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <AppSnackbar {...snackbar} onClose={closeSnackbar} />
    </div>
  );
};

export default UploadDocument;
