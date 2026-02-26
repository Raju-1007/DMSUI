import { useEffect, useState } from "react";
import DocumentsTable from "../../components/documents/DocumentsTable";
import { getApprovedDocuments } from "../../api";
import useAuthStore from "../../store/useAuthStore";

export default function ApprovedDocuments() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = useAuthStore((s) => s.user);

  const columns = [
    { key: "title", label: "Title" },
    { key: "originalname", label: "File Name" },
    { key: "size", label: "Size" },
    { key: "status", label: "Status" },
    { key: "uploadedAt", label: "Uploaded At" },
    { key: "approvedAt", label: "Approved At" },
    { key: "approvalReason", label: "Approval Reason" },
  ];

  useEffect(() => {
    (async () => {
      const res = await getApprovedDocuments();
      if (res.success) setDocuments(res.data);
      setLoading(false);
    })();
  }, []);

  return <DocumentsTable documents={documents} loading={loading} columns={columns} />;
}
