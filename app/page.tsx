import Image from "next/image";
import { FiLinkedin, FiMail, FiArrowDown } from 'react-icons/fi'
import headshot from "../public/headshot.png";

export default function Home() {
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-6 py-16">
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
      <div className="mt-12 flex flex-row gap-4 px-4 py-1 bg-neutral-100 rounded-xl shadow-md">
        <p className="text-md hover:text-white hover:bg-blue-400 hover:cursor-pointer px-4 py-1 rounded-xl">Education</p>
        <p className="text-md hover:text-white hover:bg-blue-400 hover:cursor-pointer px-4 py-1 rounded-xl">Experience</p>
        <p className="text-md hover:text-white hover:bg-blue-400 hover:cursor-pointer px-4 py-1 rounded-xl">Projects</p>
        <p className="text-md hover:text-white hover:bg-blue-400 hover:cursor-pointer px-4 py-1 rounded-xl">Connect</p>
      </div>
    </main>
  );
}
