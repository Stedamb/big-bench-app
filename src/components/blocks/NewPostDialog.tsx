import { useEffect, useMemo, useState } from "react";
import { Camera, Loader2 } from "lucide-react";
import { StarRatingInput } from "@/components/blocks/Stars";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ACCEPTED_IMAGE_TYPES, MAX_CONTENT_LENGTH, useGuestbook, validateImages } from "@/hooks/useGuestbook";

interface NewPostDialogProps {
  benchId: number;
  benchName: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const NewPostDialog = ({ benchId, benchName, open, onOpenChange }: NewPostDialogProps) => {
  const { createPost } = useGuestbook(benchId);
  const [content, setContent] = useState("");
  const [rating, setRating] = useState(0);
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState<string | null>(null);

  const previews = useMemo(() => files.map((file) => URL.createObjectURL(file)), [files]);
  useEffect(() => () => previews.forEach((url) => URL.revokeObjectURL(url)), [previews]);

  const handleFiles = (selection: File[]) => {
    const problem = validateImages(selection);
    setError(problem);
    if (!problem) setFiles(selection);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = content.trim();
    if (!text && !rating && files.length === 0) {
      setError("Aggiungi almeno un voto, un testo o una foto.");
      return;
    }
    setError(null);
    createPost.mutate(
      { benchId, content: text, rating: rating || undefined, imageFiles: files },
      {
        onSuccess: () => {
          setContent("");
          setRating(0);
          setFiles([]);
          onOpenChange(false);
        },
      },
    );
  };

  return (
    <Dialog open={open} onOpenChange={(next) => !createPost.isPending && onOpenChange(next)}>
      <DialogContent className="z-2001 max-h-[90svh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl font-normal">Firma il Guestbook</DialogTitle>
          <DialogDescription>{benchName}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="grid gap-5">
          <StarRatingInput value={rating} onChange={setRating} />

          <div className="grid gap-2">
            <Label htmlFor="post-content">Il tuo racconto</Label>
            <Textarea
              id="post-content"
              placeholder="Cosa ti ha lasciato questa vista?"
              value={content}
              maxLength={MAX_CONTENT_LENGTH}
              onChange={(e) => setContent(e.target.value)}
              className="min-h-28"
            />
          </div>

          <div className="grid gap-2">
            <span className="text-sm font-medium">Fotografie</span>
            <label className="grid min-h-24 cursor-pointer place-items-center rounded-lg border border-dashed border-input p-3 text-sm text-muted-foreground transition-colors hover:bg-muted has-focus-visible:ring-2 has-focus-visible:ring-ring">
              <input
                type="file"
                className="sr-only"
                accept={ACCEPTED_IMAGE_TYPES}
                multiple
                onChange={(e) => handleFiles(Array.from(e.target.files ?? []))}
              />
              {previews.length > 0 ? (
                <span className="grid w-full grid-cols-3 gap-2">
                  {previews.map((url, i) => (
                    <img key={url} src={url} alt={files[i].name} className="aspect-square w-full rounded-md object-cover" />
                  ))}
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Camera aria-hidden className="size-5" /> Scegli fino a 6 foto, 5 MB l'una
                </span>
              )}
            </label>
          </div>

          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}

          <Button type="submit" size="lg" disabled={createPost.isPending}>
            {createPost.isPending && <Loader2 aria-hidden className="animate-spin" />}
            {createPost.isPending ? "Pubblico…" : "Pubblica il messaggio"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default NewPostDialog;
