import { motion } from 'motion/react';
import { ArrowUpRight, FolderGit2, Github, Plus } from 'lucide-react';
import type { ReactNode } from 'react';
import type { Project } from '@/data/projects';
import { GlassCard } from '@/components/GlassCard';
import { useLocale } from '@/i18n/locale';
import { projectsSection } from '@/i18n/ui';
import { fadeUp } from '@/lib/animations';

export function ProjectCard({ project }: { project: Project }) {
  const { t } = useLocale();

  if (project.placeholder) return <PlaceholderCard />;

  return (
    <motion.li variants={fadeUp} className="list-none">
      <GlassCard as="article" className="h-full">
        <div className="flex h-full flex-col p-5 sm:p-6">
          <div className="mb-4 flex items-start justify-between gap-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-hair/[0.07] bg-hair/[0.03] text-ink-muted transition-colors duration-300 group-hover:border-accent/25 group-hover:bg-accent/[0.10] group-hover:text-accent">
              <FolderGit2 size={18} strokeWidth={1.8} aria-hidden />
            </span>

            <div className="flex gap-1.5">
              {project.github && (
                <IconLink
                  href={project.github}
                  label={`${t(projectsSection.repoOf)} ${project.title}`}
                >
                  <Github size={15} aria-hidden />
                </IconLink>
              )}
              {project.link && (
                <IconLink href={project.link} label={`${t(projectsSection.open)} ${project.title}`}>
                  <ArrowUpRight size={15} aria-hidden />
                </IconLink>
              )}
            </div>
          </div>

          <h3 className="text-[16px] font-semibold tracking-tight text-ink">
            {project.title}
          </h3>
          <p className="mt-2 flex-1 text-pretty text-[13.5px] leading-relaxed text-ink-muted">
            {t(project.description)}
          </p>

          {project.technologies.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-hair/[0.06] pt-4">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-hair/[0.07] bg-hair/[0.03] px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>
          )}
        </div>
      </GlassCard>
    </motion.li>
  );
}

function IconLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={label}
      whileHover={{ scale: 1.08, y: -1 }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
      className="grid h-8 w-8 place-items-center rounded-lg border border-hair/[0.07] bg-hair/[0.03] text-ink-muted transition-colors hover:border-accent/30 hover:text-accent"
    >
      {children}
    </motion.a>
  );
}

/** Slot vazio: mantém a estrutura da seção sem afirmar nada sobre projetos. */
function PlaceholderCard() {
  const { t } = useLocale();

  return (
    <motion.li variants={fadeUp} className="list-none">
      <div className="flex h-full min-h-[220px] flex-col items-start justify-center gap-3 rounded-xl border border-dashed border-hair/[0.09] bg-hair/[0.012] p-6 transition-colors duration-300 hover:border-hair/[0.16]">
        <span className="grid h-9 w-9 place-items-center rounded-lg border border-hair/[0.08] bg-hair/[0.02] text-ink-faint">
          <Plus size={16} strokeWidth={1.8} aria-hidden />
        </span>
        <div>
          <p className="font-mono text-[13px] text-ink-muted">{t(projectsSection.placeholderTitle)}</p>
          <p className="mt-1 text-[12.5px] leading-relaxed text-ink-faint">
            {t(projectsSection.placeholderMeta)}
          </p>
        </div>
        <p className="mt-1 font-mono text-[11px] text-ink-faint/70">
          {t(projectsSection.placeholderSlot)}
        </p>
      </div>
    </motion.li>
  );
}
