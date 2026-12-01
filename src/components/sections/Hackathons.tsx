'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github, Users, UserCheck, Trophy } from 'lucide-react';
import SectionContainer from '@/components/ui/SectionContainer';
import type { HackathonItem } from '@/lib/data';

interface HackathonsProps {
  i18n: Record<string, string>;
  hackathons: HackathonItem[];
}

export default function Hackathons({ i18n, hackathons }: HackathonsProps) {
  return (
    <SectionContainer
      sectionNumber="06"
      title={i18n.HACKATHONS_TITLE}
      id="hackathons"
      bare
      kicker={`// ${i18n.HACKATHONS_SUBTITLE}`}
    >
      <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-3xl mb-10">{i18n.HACKATHONS_INTRO}</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {hackathons.map((h, idx) => (
          <motion.article
            key={h.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="cyber-frame bg-[#05050a]/85 flex flex-col overflow-hidden"
          >
            {h.image && (
              <div className="aspect-[16/7] overflow-hidden border-b border-violet-400/15">
                <img src={h.image} alt={h.project} className="w-full h-full object-cover" loading="lazy" />
              </div>
            )}

            <div className="p-5 sm:p-7 flex flex-col gap-5 flex-1">
              <header>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-widest">
                  <span className="inline-flex items-center gap-1.5 text-violet-300">
                    <Trophy size={12} aria-hidden="true" />
                    {h.event}
                  </span>
                  <span className="text-slate-500">{h.date}</span>
                </div>
                <h3 className="mt-2 font-display text-xl sm:text-2xl text-white font-semibold tracking-tight">{h.project}</h3>
                <p className="mt-2 text-slate-400 text-sm leading-relaxed">{h.desc}</p>
              </header>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="border-l-2 border-violet-400/50 bg-violet-400/5 pl-3 py-2 rounded-r">
                  <dt className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-violet-300 mb-1">
                    <UserCheck size={11} aria-hidden="true" />
                    {i18n.HACK_LABEL_ROLE}
                  </dt>
                  <dd className="text-slate-300 leading-relaxed">{h.role}</dd>
                </div>
                <div className="border-l-2 border-emerald-400/50 bg-emerald-400/5 pl-3 py-2 rounded-r">
                  <dt className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-emerald-300 mb-1">
                    <Users size={11} aria-hidden="true" />
                    {i18n.HACK_LABEL_TEAM}
                  </dt>
                  <dd className="text-slate-300 leading-relaxed">{h.team}</dd>
                </div>
              </dl>

              <div>
                <span className="text-[10px] text-sky-400 font-mono uppercase tracking-widest block mb-2">{i18n.HACK_LABEL_BUILT}</span>
                <ul className="space-y-1.5">
                  {h.bullets.map((b) => (
                    <li key={b} className="grid grid-cols-[auto_1fr] gap-2 text-sm text-slate-300 leading-relaxed">
                      <span className="text-emerald-400 font-mono" aria-hidden="true">✔</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <span className="text-[10px] text-sky-400 font-mono uppercase tracking-widest block mb-2">{i18n.HACK_LABEL_STACK}</span>
                <div className="flex flex-wrap gap-2">
                  {h.techs.map((t) => (
                    <span key={t} className="px-2.5 py-1 text-xs rounded bg-sky-400/5 text-sky-400/80 border border-sky-400/15 font-mono">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {(h.demo || h.repo) && (
                <div className="mt-auto pt-2 flex flex-wrap gap-5">
                  {h.demo && (
                    <a
                      href={h.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="DEMO"
                      className="text-sm text-sky-400 hover:text-sky-300 font-medium no-underline flex items-center gap-1.5 transition-colors"
                    >
                      {i18n.HACK_LABEL_DEMO}
                      <ExternalLink size={14} />
                    </a>
                  )}
                  {h.repo && (
                    <a
                      href={h.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="CODE"
                      className="text-sm text-slate-500 hover:text-slate-300 font-medium no-underline flex items-center gap-1.5 transition-colors"
                    >
                      <Github size={14} />
                      {i18n.HACK_LABEL_CODE}
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </SectionContainer>
  );
}
