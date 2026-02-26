import React, { useEffect, useState } from "react";
import {
  TextField,
  MenuItem,
  Button,
  Typography,
  CardContent,
} from "@mui/material";
import AppSnackbar from "../components/AppSnackbar";
import useSnackbar from "../components/useSnackbar";
import {
  getDistricts,
  getMandalsByDistrict,
  getVillagesByMandal,
  registerUser,
} from "../api";
import { useNavigate } from "react-router-dom";

const ROLES = ["ADMIN", "DEO", "USER"];

const INITIAL_FORM_STATE = {
  role: "",
  districtId: "",
  mandalId: "",
  villageId: "",
  schoolName: "",
  firstName: "",
  lastName: "",
  email: "",
  password: "",
};

const Register = () => {
  const { snackbar, showSnackbar, closeSnackbar } = useSnackbar();
  const navigate = useNavigate();

  const [districts, setDistricts] = useState([]);
  const [mandals, setMandals] = useState([]);
  const [villages, setVillages] = useState([]);
  const [form, setForm] = useState(INITIAL_FORM_STATE);

  useEffect(() => {
    getDistricts().then((res) => setDistricts(res?.data || []));
  }, []);

  useEffect(() => {
    if (!form.districtId) {
      setMandals([]);
      setVillages([]);
      setForm((prev) => ({ ...prev, mandalId: "", villageId: "" }));
      return;
    }
    getMandalsByDistrict(form.districtId).then((res) =>
      setMandals(res?.data || [])
    );
  }, [form.districtId]);

  useEffect(() => {
    if (!form.mandalId) {
      setVillages([]);
      setForm((prev) => ({ ...prev, villageId: "" }));
      return;
    }
    getVillagesByMandal(form.mandalId).then((res) =>
      setVillages(res?.data || [])
    );
  }, [form.mandalId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!form.role) {
      showSnackbar("Role is required", "warning");
      return;
    }

    const selectedDistrict = districts.find(
      (d) => d.id === Number(form.districtId)
    );
    const selectedMandal = mandals.find(
      (m) => m.id === Number(form.mandalId)
    );
    const selectedVillage = villages.find(
      (v) => v.id === Number(form.villageId)
    );

    const payload = {
      role: form.role,
      name: `${form.firstName} ${form.lastName}`,
      email: form.email,
      password: form.password,
      districtId: form.districtId || null,
      districtName: selectedDistrict?.name || null,
      mandalId: form.mandalId || null,
      mandalName: selectedMandal?.name || null,
      villageId: form.villageId || null,
      villageName: selectedVillage?.name || null,
      schoolName: form.schoolName || null,
    };

    const res = await registerUser(payload);

    if (res?.success) {
      showSnackbar("Registration successful", "success");
      setForm(INITIAL_FORM_STATE);
      setMandals([]);
      setVillages([]);
      setTimeout(() => {
        navigate("/login");
      }, 500);
    } else {
      showSnackbar(res?.message || "Error", "error");
    }
  };

  return (
    <div className="min-h-screen bg-cover bg-center flex items-center justify-center" style={{ backgroundImage: "url('/assets/login-bg.jpg')" }}>
      <div className="w-full max-w-md bg-white rounded-xl shadow-xl p-6">
        <CardContent>
          <Typography variant="h5" align="center">
            Register
          </Typography>

          <form onSubmit={handleRegister} className="space-y-3 mt-4">
            <TextField
              select
              label="Select Role"
              name="role"
              fullWidth
              value={form.role}
              onChange={handleChange}
              required
            >
              {ROLES.map((r) => (
                <MenuItem key={r} value={r}>
                  {r}
                </MenuItem>
              ))}
            </TextField>

            {(form.role === "DEO" || form.role === "USER") && (
              <TextField
                select
                label="Select District"
                name="districtId"
                fullWidth
                value={form.districtId}
                onChange={handleChange}
                required
              >
                {districts.map((d) => (
                  <MenuItem key={d.id} value={d.id}>
                    {d.name}
                  </MenuItem>
                ))}
              </TextField>
            )}

            {form.role === "USER" && (
              <>
                <TextField
                  select
                  label="Select Mandal"
                  name="mandalId"
                  fullWidth
                  value={form.mandalId}
                  onChange={handleChange}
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
                  name="villageId"
                  fullWidth
                  value={form.villageId}
                  onChange={handleChange}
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
                  name="schoolName"
                  fullWidth
                  required
                  value={form.schoolName}
                  onChange={handleChange}
                />
              </>
            )}

            <TextField
              label="First Name"
              name="firstName"
              fullWidth
              required
              value={form.firstName}
              onChange={handleChange}
            />

            <TextField
              label="Last Name"
              name="lastName"
              fullWidth
              required
              value={form.lastName}
              onChange={handleChange}
            />

            <TextField
              label="Email"
              name="email"
              fullWidth
              required
              value={form.email}
              onChange={handleChange}
            />

            <TextField
              label="Password"
              name="password"
              type="password"
              fullWidth
              required
              value={form.password}
              onChange={handleChange}
            />

            <Button type="submit" fullWidth variant="contained">
              Register
            </Button>

            <Typography align="center">
              Already have an account?{" "}
              <span
                onClick={() => navigate("/login")}
                className="text-blue-600 cursor-pointer"
              >
                Login
              </span>
            </Typography>
          </form>
        </CardContent>
      </div>

      <AppSnackbar {...snackbar} onClose={closeSnackbar} />
    </div>
  );
};

export default Register;
