import { ProjectCard } from "@/components/project-card";
import { SectionTitle } from "@/components/section-title";
import { featuredProjects } from "@/config/projects";

export function MainProjects() {
    return (
        <div className="flex flex-col gap-8">
            <SectionTitle title="Projects" />
            <div className="grid grid-cols-2 gap-8 md:grid-cols-3 md:gap-10 lg:gap-16">
                {featuredProjects.map((project) => (
                    <ProjectCard key={project.href} {...project} />
                ))}
            </div>
        </div>
    );
}
