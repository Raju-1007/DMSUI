import { useEffect, useState } from "react";
import DocumentsTable from "../../components/documents/DocumentsTable";
import { getPendingDocuments, approveDocument, rejectDocument } from "../../api";
import ApproveRejectDialog from "../../components/ApproveRejectDialog";
import useAuthStore from "../../store/useAuthStore";

export default function PendingApprovals() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [action, setAction] = useState(null);

  const user = useAuthStore((s) => s.user);
  const canApproveReject = ["ADMIN", "DEO"].includes(user?.role);

  const columns = [
    { key: "title", label: "Title" },
    { key: "originalname", label: "File Name" },
    { key: "size", label: "Size" },
    { key: "status", label: "Status" },
    { key: "uploadedAt", label: "Uploaded At" },
  ];

  useEffect(() => {
    (async () => {
      setLoading(true);
      const res = await getPendingDocuments();
      if (res.success) setDocuments(res.data);
      setLoading(false);
    })();
  }, []);

  const handleApprove = async (comment) => {
    await approveDocument(action.id, comment);
    setDocuments(prev => prev.filter(d => d._id !== action.id));
    setAction(null);
  };

  const handleReject = async (comment) => {
    await rejectDocument(action.id, comment);
    setDocuments(prev => prev.filter(d => d._id !== action.id));
    setAction(null);
  };

  return (
    <>
      <DocumentsTable
        documents={documents}
        loading={loading}
        columns={columns}
        showApprove={canApproveReject}
        showReject={canApproveReject}
        onApprove={(id) => setAction({ id, type: "approve" })}
        onReject={(id) => setAction({ id, type: "reject" })}
      />

      {action && canApproveReject && (
        <ApproveRejectDialog
          open
          type={action.type}
          onClose={() => setAction(null)}
          onSubmit={action.type === "approve" ? handleApprove : handleReject}
        />
      )}
    </>
  );
}
