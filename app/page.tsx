import ArrowIcon from "@/public/icons/ArrowIcon";
import { projects } from "@/app/projects/data";
import ProjectCard from "@/components/ProjectCard";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export default function Home() {
  const latestProject = [...projects].sort(
      (a, b) =>
        new Date(b.date).getTime() - new Date(a.date).getTime()
    )[0];
  return (
    <main className="flex flex-col py-10">
      {/* INTRO */}
      <Reveal id="home_intro">
      <div className="">
        <div className="w-[90%] ">
          <p className="font-bold text-5xl text-left bg-gradient-to-r from-[color:var(--primary)] to-[color:var(--accent)] bg-clip-text text-transparent leading-snug">
            Hi I'm Thanh Tuan, a special human with some ability to love learning and working on teamwork.
          </p>
          
        </div>
        
      </div>

      {/* Avatar + Text */}
      <div className="flex items-center py-10 gap-10">
        <div className="w-50 rounded-full bg-gradient-to-r from-[color:var(--primary)] to-[color:var(--accent)] p-[3px] ">
          <img src="/avatar.png" alt="avatar" className="w-full h-full rounded-full object-cover"/>
        </div>
        <div className="flex flex-col">
          <p className="text-2xl italic w-[80%]">
            “Success is not final, failure is not fatal: It is the courage to continue that counts.”
          </p>
          <p className="flex justify-center bold">
            — Winston Churchill
          </p>
        </div>
      </div>
      </Reveal>

      <Reveal id="home_bio">
      {/* Bio */}
      <div className="py-10">
        <p className="font-sora font-bold text-3xl mb-10">
          My Journey
        </p>
        <Timeline />
      </div>
      </Reveal>

      <Reveal id="home_latest_project">
      {/* Latest Project */}
      <div className="py-10">
        <p className="font-sora font-bold text-3xl mb-6">
          Latest Project
        </p>
        <div className="flex mb-4">
          {/* thẻ này để hiển thị các thẻ project nhỏ */}
          <ProjectCard
            key={latestProject.id}
            image={latestProject.image}
            category={latestProject.category}
            title={latestProject.title}
            description={latestProject.description}
            url={latestProject.url}
          />

          <Link href="/projects" scroll={false} className="flex items-center transition duration-150 hover:opacity-80 active:scale-95">
            <div className="flex flex-col items-center">
                <p className="mb-2 text-sm">
                  SEE MORE PROJECTS
                </p>
                <ArrowIcon className="w-6 h-6"/>
            </div>
          </Link>


          
        </div>
      </div>
      </Reveal>

      <Reveal id="home_know_more">
      {/* Know more */}
      <div className="flex flex-col justify-center items-center gap-10 py-10">
        <div className="w-[70%]">
          <p className="font-semibold text-5xl text-center bg-gradient-to-r from-[color:var(--primary)] to-[color:var(--accent)] bg-clip-text text-transparent leading-snug">
            Wanna know more about me? Try My CV
          </p>
        </div>
        
        <Link href="/mycv" scroll={false} className="px-6 py-2 rounded-full bg-gradient-to-r from-[color:var(--primary)] to-[color:var(--accent)] text-[var(--background)] font-semiboldtransition-all duration-300 hover:scale-110 hover:shadow-xl active:scale-95">
          My CV
        </Link>
      </div>
      </Reveal>
    </main>
  );
}


const timelineData = [
  {
    year: "2006",
    title: "The year I was born",
    desc: "",
  },
  {
    year: "2021",
    title: "Started High School at Luong The Vinh High School for The Gifted",
    desc: "Major in Theoretical Physics.",
  },
  {
    year: "2024",
    title: "Started University at University of Science, VNU-HCM",
    desc: "Bachelor's in Artificial Intelligence.",
  }
];

function Timeline() {
  return (
    <div className="flex flex-col items-left">
      <div className="space-y-10">

        {timelineData.map((item, i) => (
          <div key={i} className="flex gap-8">

            {/* Year */}
            <div className="w-20 text-right font-sora text-xl text-[color:var(--secondary)]">
              {item.year}
            </div>

            {/* Line + Dot */}
            <div className="flex flex-col items-center">
              <div className="w-3 h-3 rounded-full bg-[color:var(--secondary)]" />

              {i !== timelineData.length - 1 && (
                <div className="w-[2px] flex-1 bg-gray-600" />
              )}
            </div>

            {/* Content */}
            <div className="pb-6 max-w-xl">
              <h3 className="text-lg font-semibold">
                {item.title}
              </h3>

              <p className="text-gray-400 text-sm">
                {item.desc}
              </p>
            </div>

          </div>
        ))}

      </div>

    </div>
  );
}
