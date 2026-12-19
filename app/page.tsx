'use client';

import Image from "next/image";
import { FiLinkedin, FiMail, FiFileText } from 'react-icons/fi'
import headshot from "../public/headshot.png";
import DotGrid from '../components/DotGrid';
import { useState } from "react";
import ProjectCard from "../components/project_card";
import EducationCard from "../components/education_card";

const sections = ["experience", "projects", "education", "connect"];

const profileLinks = [
  { href: "https://www.linkedin.com/in/nisent02/", label: "LinkedIn", tooltip: "linkedin", title: "LinkedIn", detail: "nisent02", icon: FiLinkedin },
  { href: "mailto:nithin.senthilvel@gmail.com", label: "Send me an email", tooltip: "send me an email", title: "Email", detail: "nithin.senthilvel@gmail.com", icon: FiMail },
  {
    href: "mailto:nithin.senthilvel@gmail.com?subject=Resume%20Request&body=Hi%20Nithin%2C%0D%0A%0D%0AI%27d%20like%20to%20request%20a%20copy%20of%20your%20resume.%0D%0A%0D%0AThanks!",
    label: "Request my resume",
    tooltip: "request my resume",
    title: "Resume",
    detail: "Request a copy",
    icon: FiFileText,
  },
];

export default function Home() {

  const [page, setPage] = useState("experience");

  return (
    <div className="relative isolate">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <DotGrid dotSize={3} gap={21} baseColor="#51a2ff" activeColor="#2563eb" opacity={0.45} />
      </div>
      <main className="relative z-10 mx-auto min-h-screen max-w-3xl px-6 py-16">
        <div className="my-8 size-[80px] overflow-hidden rounded-2xl border-3 border-white shadow-lg">
          <Image
            src={headshot}
            alt="Profile Image"
            width={80}
            height={80}
            className="size-full scale-150 object-cover"
          />
        </div>
        <h1 className="text-3xl font-medium tracking-tight">
          Hey, I&apos;m Nithin Senthilvel
        </h1>
        <p className="mt-6 text-2xl text-neutral-600">
          I&apos;m a student/software engineer with experience and interest in backend systems, AI infra, and product.
        </p>
        <div className="mt-4 flex flex-row gap-4">
          {profileLinks.map(({ href, label, tooltip, icon: Icon }) => (
            <a key={href} href={href} aria-label={label} className="group relative">
              <Icon size={18} aria-hidden="true" />
              <span
                aria-hidden="true"
                className="pointer-events-none invisible absolute top-full left-1/2 z-20 mt-2 -translate-x-1/2 rounded-md bg-slate-800 px-2 py-1 text-xs whitespace-nowrap text-white shadow-sm group-hover:visible group-focus-visible:visible"
              >
                {tooltip}
              </span>
          </a>
          ))}
        </div>
        <div className="mt-12 grid grid-cols-2 gap-2 rounded-xl bg-neutral-100 p-2 shadow-md sm:flex sm:gap-4">
          {sections.map((section) => (
            <button
              key={section}
              type="button"
              aria-pressed={page === section}
              onClick={() => setPage(section)}
              className="cursor-pointer rounded-lg px-2 py-1 text-base text-neutral-700 capitalize hover:bg-neutral-200 hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 aria-pressed:bg-blue-400 aria-pressed:text-white sm:px-4"
            >
              {section}
          </button>
          ))}
        </div>
        <div className="mt-8">
          {page === "education" && (
            <div>
              <EducationCard
                school="Boston University"
                degree="Bachelor of Arts in Computer Science"
                dates="August 2024 – May 2028"
                iconSrc="/bu.jpg"
              />
            </div>
          )}
          {page === "experience" && (
            <div>
              <ProjectCard title="Google" description="Incoming Software Engineering Intern for Summer 2027 on the YouTube Infra team." imageSrc="/googlei.png" iconSrc="/google.jpg" projectLink="https://www.youtube.com/" showVisitButton={false} />
              <ProjectCard title="Amazon" description="Incoming Software Development Engineer Intern for Winter 2027 on the Prime Video team." imageSrc="/amazoni.png" iconSrc="/amazon.png" projectLink="https://www.primevideo.com/" showVisitButton={false} />
              <ProjectCard title="SharkNinja" description="Worked on a backend overhaul and migration, alongside internal tooling for industrial designer teams." imageSrc="/sni.jpeg" iconSrc="/sn.png" projectLink="https://www.sharkninja.com/" />
              <ProjectCard title="Boston University" description="Worked on an education product for interactive video lessons and in-person assessments, current used by professors and hundreds of students." imageSrc="/bui.png" iconSrc="/bu.jpg" projectLink="https://checkd.cloud/splash" />
            </div>
          )}
          {page === "projects" && (
            <div>
              <ProjectCard title="Sipy" description="A social media platform for sharing and discovering cafes in your local area, similar to Beli" imageSrc="/sipyi.png" additionalImageSrcs={["/sipyi2.png", "/sipyi3.png"]} iconSrc="/sipy.png" projectLink="https://www.sipy.com/" previewType="phone" />
              <ProjectCard title="Clothify" description="A personal wardrobe management app where you can randomize outfits and see how new pieces fit into your existing wardrobe." imageSrc="/clothifyi.png" iconSrc="/clothify.png" projectLink="https://github.com/NSENT01/Clothify" />
            </div>
          )}
          {page === "connect" && (
            <ul aria-label="Connect links" className="space-y-1">
              {profileLinks.map(({ href, label, title, detail, icon: Icon }) => (
                <li key={href}>
                  <a
                    href={href}
                    aria-label={label}
                    className="group inline-flex min-h-11 max-w-full items-center gap-3 rounded-md px-2 py-2.5 text-neutral-800 transition-colors hover:bg-blue-100/70 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                  >
                    <Icon size={18} aria-hidden="true" className="shrink-0" />
                    <span className="flex min-w-0 flex-wrap items-baseline gap-x-4 gap-y-0.5">
                      <span className="text-base font-semibold">{title}</span>
                      <span className="wrap-break-word text-sm font-normal text-neutral-500 group-hover:text-blue-600">{detail}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
    </div>
  );
}
