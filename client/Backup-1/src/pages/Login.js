// src/pages/Login.jsx
import React, { useState } from "react";
import {
  TextField,
  Button,
  CardContent,
  Typography,
  Box,
  CircularProgress,
} from "@mui/material";
import useSnackbar from "../components/useSnackbar";
import { loginUser } from "../api";
import { useNavigate } from "react-router-dom";
import useAuthStore from "../store/useAuthStore";

const Login = () => {
  const { snackbar, showSnackbar, closeSnackbar } = useSnackbar();
  const navigate = useNavigate();
  const setUser = useAuthStore((s) => s.setUser);
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await loginUser(form);

      if (res.success) {
        showSnackbar("Login successful", "success");
      
        if (res.data) {
          setUser(res?.data?.user);
        }

        // Wait a tiny bit to ensure cookie is set before redirecting
        setTimeout(() => {
          navigate("/dashboard");
        }, 200);
      } else {
        showSnackbar(res.message || "Login failed", "error");
      }
    } catch (err) {
      console.error(err);
      showSnackbar("Login failed", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: "url('/assets/login-bg.jpg')" }}
    >
      <div className="w-full max-w-md p-8 bg-gray-50 rounded-xl shadow-xl">
        <CardContent className="space-y-4">
          <Typography
            variant="h5"
            className="text-center font-semibold text-blue-600"
          >
            Login
          </Typography>

          <form className="space-y-3" onSubmit={handleLogin}>
            <TextField
              label="Email"
              name="email"
              type="text"
              fullWidth
              required
              onChange={handleChange}
              value={form.email}
            />
            <TextField
              label="Password"
              name="password"
              type="password"
              fullWidth
              required
              onChange={handleChange}
              value={form.password}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              className="!bg-orange-500 rounded-full"
              disabled={loading}
            >
              {loading ? <CircularProgress size={24} /> : "Login"}
            </Button>

            <Typography className="text-center text-sm text-gray-500">
              Don't have an account?{" "}
              <span
                className="text-blue-600 cursor-pointer"
                onClick={() => navigate("/register")}
              >
                Register
              </span>
            </Typography>
          </form>
        </CardContent>
      </div>

      {/* Snackbar */}
      {snackbar.open && (
        <Box position="fixed" bottom={16} left="50%" sx={{ transform: "translateX(-50%)" }}>
          <div>{snackbar.message}</div>
        </Box>
      )}
    </div>
  );
};

export default Login;
