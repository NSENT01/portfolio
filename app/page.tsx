'use client';

import Image from "next/image";
import { FiLinkedin, FiMail, FiArrowDown } from 'react-icons/fi'
import headshot from "../public/headshot.png";
import DotGrid from '../components/DotGrid';
import { useState } from "react";

const sections = ["education", "experience", "projects", "connect"];

export default function Home() {

  const [page, setPage] = useState("education");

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
          <a href="https://www.linkedin.com/in/nisent02/" aria-label="LinkedIn">
            <FiLinkedin size={18} />
          </a>

          <a href="mailto:nithin.senthilvel@gmail.com" aria-label="Send me an email">
            <FiMail size={18} />
          </a>

          <a href="/resume.pdf" download aria-label="Download my résumé">
            <FiArrowDown size={18} />
          </a>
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
              
            </div>
          )}
          {page === "experience" && (
            <div>
              
            </div>
          )}
          {page === "projects" && (
            <div>
              
            </div>
          )}
          {page === "connect" && (
            <div>
              
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
