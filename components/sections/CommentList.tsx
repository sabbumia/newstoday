import { Icon } from "@/components/ui/Icon";

export interface CommentData {
  id: string;
  avatar: string;
  name: string;
  date: string;
  text: string;
  nested?: boolean;
}

interface CommentListProps {
  comments: CommentData[];
  className?: string;
}

export function CommentList({ comments, className }: CommentListProps) {
  return (
    <div className={className}>
      {comments.map((comment) => (
        <div
          key={comment.id}
          className={`mb-[35px] sm:flex sm:items-center ${comment.nested ? "sm:ml-[60px]" : ""}`}
        >
          <a href="#" className="shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={comment.avatar} alt="comment" className="h-[70px] w-[70px] rounded-full object-cover" />
          </a>
          <div className="ml-0 mt-[10px] sm:ml-[30px] sm:mt-0">
            <h5 className="mb-0 inline-block">
              <a href="#" className="text-[18px] font-bold text-heading">
                {comment.name}
              </a>
            </h5>
            <span className="ml-[14px] text-[13px] text-[#616161]">{comment.date}</span>
            <p className="text-[15px] text-[#696969]">{comment.text}</p>
            <a href="#" className="text-[18px] font-medium text-[#696969] hover:text-main">
              Reply <Icon name="la-arrow-right" />
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
