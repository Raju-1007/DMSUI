import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import UploadDocument from "./pages/UploadDocument";
import PendingApprovals from "./pages/documents/PendingApprovals";
import ApprovedDocuments from "./pages/documents/ApprovedDocuments";
import RejectedDocuments from "./pages/documents/RejectedDocuments";
import MainLayout from "./layouts/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import useAuthStore from "./store/useAuthStore";
import DocumentsLayout from "./pages/documents/DocumentsLayout ";

function App() {
  const user = useAuthStore((s) => s.user);
  const userRole = user?.role;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            {userRole === "USER" && (
              <Route path="/upload" element={<UploadDocument />} />
            )}
            <Route path="/documents" element={<DocumentsLayout />}>
              <Route path="pending" element={<PendingApprovals />} />
              <Route path="approved" element={<ApprovedDocuments />} />
              <Route path="rejected" element={<RejectedDocuments />} />
              <Route index element={<Navigate to="pending" />} />
            </Route>
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
