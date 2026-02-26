import { useEffect, useState } from "react";
import DocumentsTable from "../../components/documents/DocumentsTable";
import { getRejectedDocuments } from "../../api";
import useAuthStore from "../../store/useAuthStore";
import { useNavigate } from "react-router-dom";

export default function RejectedDocuments() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const user = useAuthStore((s) => s.user);
  const canReupload = user?.role === "USER";

  const columns = [
    { key: "title", label: "Title" },
    { key: "originalname", label: "File Name" },
    { key: "size", label: "Size" },
    { key: "status", label: "Status" },
    { key: "uploadedAt", label: "Uploaded At" },
    { key: "rejectionReason", label: "Rejection Reason" },
    { key: "rejectedAt", label: "Rejected At" },
  ];

  useEffect(() => {
    (async () => {
      setLoading(true);
      const res = await getRejectedDocuments();
      if (res.success) setDocuments(res.data);
      setLoading(false);
    })();
  }, []);

  const handleReupload = (doc) => {
    navigate(`/upload?docId=${doc._id}`);
  };

  return (
    <DocumentsTable
      documents={documents}
      loading={loading}
      columns={columns}
      showReupload={canReupload}
      onReupload={handleReupload}
    />
  );
}
