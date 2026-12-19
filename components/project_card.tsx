import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";

type ProjectCardProps = {
  title: string;
  description: string;
  imageSrc: string;
  additionalImageSrcs?: readonly string[];
  iconSrc: string;
  projectLink: string;
  showVisitButton?: boolean;
  previewType?: "website" | "phone";
};

export default function ProjectCard({ title, description, imageSrc, additionalImageSrcs = [], iconSrc, projectLink, showVisitButton = true, previewType = "website" }: ProjectCardProps) {
  const isPhonePreview = previewType === "phone";
  const phoneScreenshots = [imageSrc, ...additionalImageSrcs];
  const desktopColumns = isPhonePreview && phoneScreenshots.length > 2
    ? "sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
    : "sm:grid-cols-2";

  return (
    <article className={`mb-6 grid h-[30rem] grid-rows-[minmax(0,1fr)_11rem] gap-6 rounded-md bg-slate-50 p-5 shadow-sm transition-shadow hover:shadow-md sm:h-80 sm:grid-rows-1 sm:p-6 ${desktopColumns}`}>
      <div className="flex min-h-0 min-w-0 flex-col">
        <div className="relative size-16 shrink-0 rounded-xl bg-white shadow-md">
          <Image src={iconSrc} alt="" fill sizes="48px" className="object-contain p-2" />
        </div>
        <div className="mt-4 min-h-0 flex-1 overflow-y-auto wrap-break-word">
          <h2 className="text-xl font-semibold">{title}</h2>
          <p className="mt-2 text-base text-neutral-600">{description}</p>
        </div>
        {showVisitButton && (
          <a
            href={projectLink}
            aria-label={`Visit ${title} site`}
            className="mt-4 inline-flex shrink-0 items-center gap-2 self-start rounded-md border border-blue-400 bg-transparent px-3 py-2 text-sm font-medium text-blue-400 transition-colors hover:bg-blue-400 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
          >
            Visit Site
            <FiArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        )}
      </div>
      <div className={`relative -mr-5 -mb-5 min-h-0 min-w-0 overflow-hidden rounded-tl-lg rounded-br-md shadow-[-6px_-6px_16px_#0f172a14] sm:-mr-6 sm:-mb-6 ${isPhonePreview ? "bg-slate-100" : ""}`}>
        {isPhonePreview ? (
          <div className="flex h-full justify-center gap-3 p-2">
            {phoneScreenshots.map((src, index) => (
              <div key={src} className="relative min-w-0 w-full max-w-[84px] sm:max-w-[130px]">
                <Image
                  src={src}
                  alt={`${title} app screenshot${phoneScreenshots.length > 1 ? ` ${index + 1}` : ""}`}
                  fill
                  sizes="(min-width: 640px) 130px, 84px"
                  className="object-contain object-top"
                />
              </div>
            ))}
          </div>
        ) : (
          <Image
            src={imageSrc}
            alt={`${title} homepage preview`}
            fill
            sizes="(min-width: 768px) 435px, (min-width: 640px) 56vw, 125vw"
            className="origin-top-left scale-125 object-cover object-top-left"
          />
        )}
      </div>
    </article>
  );
}
