import Image from "next/image";

type EbookCardProps = {
  image: string;
  title: string;
  priority?: boolean;
  className?: string;
};

export function EbookCard({
  image,
  title,
  priority = false,
  className = "",
}: EbookCardProps) {
  return (
    <figure
      className={`group m-0 flex flex-col items-center ${className}`}
    >
      <div className="relative w-[148px] transition-transform duration-300 ease-out group-hover:-translate-y-1.5 sm:w-[168px] lg:w-[190px]">
        <Image
          src={image}
          alt={`${title} — free ebook cover`}
          width={484}
          height={659}
          priority={priority}
          className="h-auto w-full object-contain drop-shadow-[0_14px_24px_rgba(15,30,54,0.18)]"
          sizes="(max-width: 640px) 148px, 190px"
        />
      </div>
    </figure>
  );
}
