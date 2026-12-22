import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageLoader } from "@/components/layout/AppShell";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { z } from "zod";
import { Camera, Loader2, LogOut } from "lucide-react";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const profileSchema = z.object({
  display_name: z.string().trim().min(1, "Nome richiesto").max(100),
  username: z
    .string()
    .trim()
    .max(40)
    .regex(/^[a-z0-9_]*$/i, "Solo lettere, numeri e underscore")
    .optional()
    .or(z.literal("")),
  bio: z.string().trim().max(500).optional().or(z.literal("")),
  avatar_url: z.string().trim().url("URL non valido").max(500).optional().or(z.literal("")),
});

const Settings = () => {
  useDocumentTitle("Impostazioni");
  const navigate = useNavigate();
  const { user, loading: authLoading, signOut } = useAuth();

  const [displayName, setDisplayName] = useState("");
  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!user) return; // ProtectedRoute handles the redirect
    let cancelled = false;
    (async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("display_name, username, bio, avatar_url")
        .eq("id", user.id)
        .maybeSingle();
      if (cancelled) return;
      // Saving over a profile that never loaded would blank it.
      setLoadFailed(!!error);
      if (error) toast.error("Profilo non caricato. Ricarica la pagina per modificarlo.");
      if (data) {
        setDisplayName(data.display_name ?? "");
        setUsername(data.username ?? "");
        setBio(data.bio ?? "");
        setAvatarUrl(data.avatar_url ?? user?.user_metadata?.avatar_url ?? user?.user_metadata?.picture ?? "");
      }
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [user]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const parsed = profileSchema.safeParse({
      display_name: displayName,
      username,
      bio,
      avatar_url: avatarUrl,
    });
    if (!parsed.success) {
      return toast.error(parsed.error.issues[0].message);
    }
    setSaving(true);
    const { error } = await supabase
      .from("profiles")
      .upsert({
        id: user.id,
        display_name: parsed.data.display_name,
        username: parsed.data.username || null,
        bio: parsed.data.bio || null,
        avatar_url: parsed.data.avatar_url || null,
      });
    setSaving(false);
    if (error) {
      if (error.code === "23505") toast.error("Username già in uso");
      else toast.error(error.message);
      return;
    }
    toast.success("Profilo aggiornato");
  };

  const handleSignOut = async () => {
    await signOut();
    toast.success("Disconnesso");
    navigate("/", { replace: true });
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    if (file.size > 2 * 1024 * 1024) {
      toast.error("L'immagine deve essere inferiore a 2MB");
      return;
    }

    setUploading(true);
    try {
      const fileExt = file.name.split(".").pop();
      const filePath = `avatars/${user.id}/avatar.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from("bench-photos")
        .upload(filePath, file, { upsert: true });

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from("bench-photos")
        .getPublicUrl(filePath);

      // The path is stable, so a version query is what defeats the CDN cache.
      setAvatarUrl(`${publicUrl}?v=${Date.now()}`);
      toast.success("Avatar caricato. Salva il profilo per confermare.");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Errore durante il caricamento";
      toast.error(message);
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  if (authLoading || loading) {
    return <PageLoader />;
  }

  const initials = (displayName || user?.email || "?").slice(0, 2).toUpperCase();

  return (
    <div className="flex-1 flex flex-col">

      <main className="container max-w-2xl px-5 sm:px-8 py-10 sm:py-14">
        <div className="mb-8">
          <h1 className="text-4xl sm:text-5xl">Impostazioni</h1>
        </div>

        <form onSubmit={handleSave} className="bg-card border border-border rounded-xl p-6 space-y-6">
          {/* Avatar with hover upload */}
          <div className="flex items-center gap-4">
            <div className="relative group">
              <Avatar className="w-16 h-16 ring-2 ring-border">
                <AvatarImage src={avatarUrl || user?.user_metadata?.avatar_url || user?.user_metadata?.picture || undefined} alt={displayName} />
                <AvatarFallback className="bg-primary text-primary-foreground font-medium">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                aria-label="Carica foto profilo"
                className="absolute inset-0 flex items-center justify-center rounded-full bg-black/50 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100 transition-opacity"
              >
                {uploading ? (
                  <Loader2 className="w-5 h-5 animate-spin text-white" />
                ) : (
                  <Camera className="w-5 h-5 text-white" />
                )}
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={handleAvatarUpload}
              />
            </div>
            <div>
              <p className="font-medium text-lg">{displayName || "Utente"}</p>
              <p className="text-sm text-muted-foreground">{user?.email}</p>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="display_name">
              Nome
            </Label>
            <Input
              id="display_name"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Il tuo nome"
              maxLength={100}
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="username">
              Username
            </Label>
            <Input
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="username"
              maxLength={40}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="bio">
              Bio
            </Label>
            <Textarea
              id="bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Raccontaci qualcosa di te..."
              maxLength={500}
              rows={4}
            />
          </div>

          <div className="flex gap-3 pt-2">
            <Button type="submit" disabled={saving || uploading || loadFailed} className="flex-1 gap-2 h-11">
              {saving && <Loader2 aria-hidden className="animate-spin" />}
              Salva modifiche
            </Button>
          </div>
        </form>

        <div className="mt-6 bg-card border border-border rounded-xl p-6">
          <h2 className="text-2xl mb-3">
            Account
          </h2>
          <Button
            variant="outline"
            onClick={handleSignOut}
            className="w-full gap-2 h-11"
          >
            <LogOut className="w-4 h-4" />
            Esci
          </Button>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Settings;
