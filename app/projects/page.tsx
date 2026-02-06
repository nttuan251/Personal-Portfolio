import CurlyArrow from "@/public/icons/CurlyArrowIcon";
import { projects } from "@/app/projects/data";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";

export default function Projects () {
    const sortedProjects = [...projects].sort(
        (a, b) =>
            new Date(b.date).getTime() - new Date(a.date).getTime()
        );
    return (
        <main className="flex flex-col py-10">
            <Reveal id="projectHeader">
            <div className="flex gap-4 mb-10">
                {/* Thẻ này cho dòng Projects that i have done và cái hình mũi tên */}
                <div className="font-sora font-bold text-5xl font-bold mb-10">
                    <p>Projects that</p>
                    <div className="flex gap-4">
                        <p>I have</p>
                        <p className="text-[var(--primary)]">done</p>
                    </div>
                    
                </div>
                
                <CurlyArrow className="w-40"/>
            </div>
            </Reveal>

            <div className="">
                {/* thẻ này để hiển thị các thẻ project nhỏ */}
                
                <div className="flex flex-col gap-20">
                {sortedProjects.map((p) => (
                    <Reveal key={p.id} id={String(p.id)}>
                    <ProjectCard
                    key={p.id}
                    image={p.image}
                    category={p.category}
                    title={p.title}
                    description={p.description}
                    url={p.url}
                    />
                    </Reveal>
                ))}
                </div>
            </div>
        </main>
    );
}