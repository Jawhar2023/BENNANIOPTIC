import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { SpectroAdminDashboard } from "@/components/admin/SpectroAdminDashboard";
import { isAdminAuthenticated } from "@/lib/adminAuth";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const authed = isAdminAuthenticated();

  useEffect(() => {
    if (!authed) {
      navigate("/admin/login", { replace: true, state: { from: "/admin" } });
    }
  }, [authed, navigate]);

  if (!authed) return null;
  return <SpectroAdminDashboard />;
}
