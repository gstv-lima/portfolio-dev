import { motion } from 'motion/react';
import { Info } from 'lucide-react';
import { ProjectCard } from '@/components/ProjectCard';
import { Section } from '@/components/Section';
import { projects } from '@/data/projects';
import { fadeUp, stagger, viewportEarly } from '@/lib/animations';

export function Projects() {
  const hasRealProjects = projects.some((project) => !project.placeholder);

  return (
    <Section
      id="projetos"
      eyebrow="05 / projetos"
      title="Projetos e serviços"
      description="Espaço reservado para projetos pessoais e serviços publicados."
    >
      <motion.ul
        variants={stagger(0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportEarly}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((project, index) => (
          <ProjectCard key={`${project.title}-${index}`} project={project} />
        ))}
      </motion.ul>

      {!hasRealProjects && (
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportEarly}
          className="mt-6 flex items-start gap-2.5 rounded-lg border border-white/[0.06] bg-white/[0.015] px-4 py-3 text-[12.5px] leading-relaxed text-ink-faint"
        >
          <Info size={14} className="mt-0.5 shrink-0" aria-hidden />
          <span>
            Os cards acima são slots vazios. Preencha{' '}
            <code className="rounded bg-white/[0.05] px-1 py-0.5 font-mono text-[11.5px] text-ink-muted">
              src/data/projects.ts
            </code>{' '}
            com projetos reais e remova a flag <code className="font-mono">placeholder</code>.
          </span>
        </motion.p>
      )}
    </Section>
  );
}
