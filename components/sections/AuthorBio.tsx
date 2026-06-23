interface AuthorBioProps {
  name: string;
  avatar: string;
  bio: string;
  className?: string;
}

export function AuthorBio({ name, avatar, bio, className }: AuthorBioProps) {
  return (
    <div className={`flex flex-col gap-4 rounded-[5px] bg-[#f2f8fe] p-6 sm:flex-row sm:items-center sm:gap-0 sm:p-10 ${className ?? ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={avatar} alt={name} className="h-20 w-20 shrink-0 rounded-full object-cover" />
      <div className="self-center sm:ml-[29px]">
        <h4 className="mb-2">{name}</h4>
        <p className="mb-0 text-[15px] text-[#696969]">{bio}</p>
      </div>
    </div>
  );
}
