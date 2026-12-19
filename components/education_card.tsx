import Image from "next/image";

type EducationCardProps = {
  school: string;
  degree: string;
  dates: string;
  iconSrc: string;
};

export default function EducationCard({ school, degree, dates, iconSrc }: EducationCardProps) {
  return (
    <article className="mb-6 rounded-md bg-slate-50 p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6">
      <div className="flex items-start gap-4">
        <div className="relative size-16 shrink-0 rounded-xl bg-white shadow-md">
          <Image src={iconSrc} alt="" fill sizes="64px" className="object-contain p-2" />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="text-xl font-semibold">{school}</h2>
          <p className="mt-2 text-base text-neutral-600">{degree}</p>
          <p className="mt-2 text-sm text-neutral-500">{dates}</p>
        </div>
      </div>
    </article>
  );
}
