import { useEffect, useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff, Lock } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { isAdminAuthenticated, tryAdminLogin } from "@/lib/adminAuth";

export default function AdminLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? "/admin";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isAdminAuthenticated()) {
      navigate("/admin", { replace: true });
    }
  }, [navigate]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (tryAdminLogin(email, password)) {
        toast.success("Connexion réussie");
        navigate(from.startsWith("/admin") ? from : "/admin", { replace: true });
      } else {
        toast.error("Identifiants invalides");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0b0e14] px-4 py-12">
      <div className="mb-8 flex flex-col items-center text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl border border-white/[0.08] bg-[#12151c] shadow-lg shadow-black/40">
          <Lock className="h-7 w-7 text-[#E4A098]" aria-hidden />
        </div>
        <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          BENNANI <span className="text-[#E4A098]">OPTIC</span> — Admin
        </h1>
        <p className="mt-2 max-w-sm text-sm text-slate-400">
          Tableau de bord optique : clients, commandes et stock.
        </p>
      </div>

      <div className="w-full max-w-[420px] rounded-2xl bg-white p-8 shadow-2xl shadow-black/40">
        <form onSubmit={onSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="admin-email" className="text-slate-700">
              E-mail
            </Label>
            <Input
              id="admin-email"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="bennanioptic@admin.com"
              className="h-11 rounded-lg border-slate-200 bg-white text-slate-900"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="admin-password" className="text-slate-700">
              Mot de passe
            </Label>
            <div className="relative">
              <Input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-11 rounded-lg border-slate-200 bg-white pr-11 text-slate-900"
                required
              />
              <button
                type="button"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>
          <Button
            type="submit"
            disabled={submitting}
            className="h-11 w-full rounded-lg bg-[#E4A098] text-base font-semibold text-[#0b0e14] shadow-[0_0_24px_rgba(228,160,152,0.4)] hover:bg-[#f0c4bd] disabled:opacity-60"
          >
            {submitting ? "Connexion..." : "Se connecter"}
          </Button>
        </form>
      </div>

      <p className="mt-8 text-center text-xs text-slate-500">
        <Link to="/" className="text-slate-500 underline-offset-2 transition-colors hover:text-[#E4A098] hover:underline">
          ← Retour au site
        </Link>
      </p>
    </div>
  );
}
