import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Stars } from "@/components/blocks/Stars";

interface ReviewItemProps {
  author: string;
  avatarUrl?: string | null;
  when: string | null;
  rating: number | null;
  content: string | null;
}

/** One entry on a bench page, shared by guestbook messages and Google reviews. */
const ReviewItem = ({ author, avatarUrl, when, rating, content }: ReviewItemProps) => (
  <article className="flex gap-3 py-5">
    <Avatar className="size-10 shrink-0">
      <AvatarImage src={avatarUrl ?? undefined} alt="" referrerPolicy="no-referrer" />
      <AvatarFallback className="bg-secondary text-sm font-medium text-secondary-foreground">
        {author.slice(0, 2).toUpperCase()}
      </AvatarFallback>
    </Avatar>
    <div className="min-w-0 flex-1">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <h3 className="font-sans text-base font-medium tracking-normal">{author}</h3>
        {rating != null && <Stars value={rating} />}
      </div>
      {when && <p className="text-sm text-muted-foreground">{when}</p>}
      {content && (
        <p className="mt-2 max-w-[68ch] whitespace-pre-line leading-relaxed text-pretty wrap-anywhere">{content}</p>
      )}
    </div>
  </article>
);

export default ReviewItem;
