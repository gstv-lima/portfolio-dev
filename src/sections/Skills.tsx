import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { Section } from '@/components/Section';
import { SkillCard } from '@/components/SkillCard';
import { categoryLabels, skills, type SkillCategory } from '@/data/skills';
import { stagger, viewportEarly } from '@/lib/animations';
import { cn } from '@/lib/utils';

type Filter = SkillCategory | 'all';

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'Todas' },
  ...(Object.keys(categoryLabels) as SkillCategory[]).map((id) => ({
    id,
    label: categoryLabels[id],
  })),
];

export function Skills() {
  const [filter, setFilter] = useState<Filter>('all');

  const visible = useMemo(
    () => (filter === 'all' ? skills : skills.filter((skill) => skill.category === filter)),
    [filter],
  );

  return (
    <Section
      id="stack"
      eyebrow="02 / stack"
      title="Tecnologias que uso no dia a dia"
      description="Passe o mouse ou navegue por teclado em cada tecnologia para ver onde ela aparece no meu trabalho."
    >
      {/* Filtros */}
      <div
        role="group"
        aria-label="Filtrar tecnologias por categoria"
        className="mb-8 flex flex-wrap gap-2"
      >
        {filters.map((item) => {
          const isActive = filter === item.id;
          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              aria-pressed={isActive}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 420, damping: 26 }}
              className={cn(
                'relative rounded-lg border px-3 py-1.5 text-[12.5px] font-medium transition-colors duration-300',
                isActive
                  ? 'border-accent/30 text-accent-soft'
                  : 'border-white/[0.07] text-ink-muted hover:border-white/[0.15] hover:text-ink',
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="skill-filter"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-lg bg-accent/[0.10]"
                />
              )}
              {item.label}
            </motion.button>
          );
        })}
      </div>

      <motion.ul
        key={filter}
        variants={stagger(0.045)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportEarly}
        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
      >
        {visible.map((skill) => (
          <SkillCard key={skill.name} skill={skill} />
        ))}
      </motion.ul>
    </Section>
  );
}
