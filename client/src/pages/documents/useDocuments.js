import { useEffect, useState } from "react";
import { fetchDocuments } from "../../api";
import useAuthStore from "../../store/useAuthStore";

export default function useDocuments(status) {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = useAuthStore((s) => s.user);

  const loadDocuments = async () => {
    setLoading(true);
    try {
      const query = [];

      if (status) query.push(`status=${status}`);

      if (user?.role === "USER") {
        query.push("myOnly=true");
      }

      const url =
        query.length > 0
          ? `/documents?${query.join("&")}`
          : "/documents";

      const res = await fetchDocuments(url);
      if (res?.success) {
        setDocuments(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) loadDocuments();
  }, [status, user?.role]);

  return {
    documents,
    loading,
    reload: loadDocuments,
    setDocuments,
  };
}
