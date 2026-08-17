import { projects } from '../data/portfolio';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';

export default function Projects() {
  const containerRef = useScrollReveal({ selector: '.reveal' });

  return (
    <section id="projects" className="bg-white dark:bg-surface-dark py-24 sm:py-32">
      <div ref={containerRef} className="section-container">
        <SectionHeading
          kicker="Projects"
          title="Things I've built"
          description="WordPress plugins and add-ons I've led or independently built, used in production by real sites."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
