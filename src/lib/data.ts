export interface Skill {
  id: number;
  name: string;
  state: 'improved' | 'improving';
  scenario: string;
  description: string;
  link: string;
  x: number;
  y: number;
  size: 'large' | 'normal';
}

export interface TechNode {
  name: string;
  category: 'frontend' | 'data' | 'tools';
  x: number;
  y: number;
}

export interface Project {
  id: string;
  title: string;
  problem: string;
  desc: string;
  result: string;
  techs: string;
  image: string;
  demo: string;
  repo: string;
  featured: boolean;
}

export interface ExperienceItem {
  role: string;
  period: string;
  bullets: string[];
  /** Live site of the company/product, shown as a clickable link. */
  url?: string;
  /** Demo del proyecto alojada en este portafolio (p. ej. /demo/index.html). */
  demo?: string;
}

export interface HackathonItem {
  id: string;
  /** Nombre del evento (p. ej. "ETH Lima Hackathon 2026"). */
  event: string;
  /** Fecha y duración (p. ej. "Ago 2026 · 72 h"). */
  date: string;
  project: string;
  desc: string;
  /** Qué hice yo dentro del equipo. */
  role: string;
  /** Tamaño y organización del equipo. */
  team: string;
  bullets: string[];
  techs: string[];
  image?: string;
  /** Demo en vivo (externa o /projects/demos/<id>/index.html). */
  demo?: string;
  /** Código fuente (carpeta en demos/ de este repo). */
  repo?: string;
}

export interface Cert {
  title: string;
  desc: string;
}

export interface DockItem {
  id: string;
  label: string;
}

export const CATEGORY_COLORS: Record<string, string> = {
  frontend: '#38bdf8',
  data: '#f472b6',
  tools: '#f59e0b',
};

export const CATEGORY_COLORS_RGBA: Record<string, string> = {
  frontend: 'rgba(56, 189, 248, ',
  data: 'rgba(244, 114, 182, ',
  tools: 'rgba(245, 158, 11, ',
};

function generateTechNodes(
  items: string,
  category: 'frontend' | 'data' | 'tools',
  centerX: number,
  centerY: number,
  spreadX: number,
  spreadY: number
): TechNode[] {
  const techs = items.split(' | ');
  return techs.map((name, i) => {
    const angle = (i / techs.length) * Math.PI * 2;
    const r = 0.45 + 0.55 * ((i % 3) / 2);
    return {
      name,
      category,
      x: Math.max(3, Math.min(97, centerX + spreadX * r * Math.cos(angle))),
      y: Math.max(5, Math.min(95, centerY + spreadY * r * Math.sin(angle))),
    };
  });
}

export function getPortfolioData(i18n: Record<string, string>) {
  const techNodes: TechNode[] = [
    ...generateTechNodes(i18n.SKILLS_FRONTEND_ITEMS, 'frontend', 15, 20, 10, 13),
    ...generateTechNodes(i18n.SKILLS_DATA_ITEMS, 'data', 82, 20, 10, 13),
    ...generateTechNodes(i18n.SKILLS_TOOLS_ITEMS, 'tools', 50, 88, 28, 5),
  ];

  const skills: Skill[] = [
    { id: 1, name: i18n.SKILL_1_NAME, state: 'improved', scenario: i18n.SKILL_1_SCENARIO, description: i18n.SKILL_1_DESC, link: '#experience', x: 20, y: 42, size: 'large' },
    { id: 2, name: i18n.SKILL_2_NAME, state: 'improved', scenario: i18n.SKILL_2_SCENARIO, description: i18n.SKILL_2_DESC, link: '#education', x: 78, y: 40, size: 'normal' },
    { id: 3, name: i18n.SKILL_3_NAME, state: 'improving', scenario: i18n.SKILL_3_SCENARIO, description: i18n.SKILL_3_DESC, link: 'https://www.linkedin.com/in/ivan-daniel-manrique-roa-978a29187', x: 50, y: 70, size: 'normal' },
    { id: 4, name: i18n.SKILL_4_NAME, state: 'improved', scenario: i18n.SKILL_4_SCENARIO, description: i18n.SKILL_4_DESC, link: '#about', x: 12, y: 65, size: 'normal' },
    { id: 5, name: i18n.SKILL_5_NAME, state: 'improved', scenario: i18n.SKILL_5_SCENARIO, description: i18n.SKILL_5_DESC, link: '#projects', x: 72, y: 55, size: 'large' },
    { id: 6, name: i18n.SKILL_6_NAME, state: 'improving', scenario: i18n.SKILL_6_SCENARIO, description: i18n.SKILL_6_DESC, link: 'https://www.linkedin.com/in/ivan-daniel-manrique-roa-978a29187', x: 90, y: 68, size: 'normal' },
    { id: 7, name: i18n.SKILL_7_NAME, state: 'improved', scenario: i18n.SKILL_7_SCENARIO, description: i18n.SKILL_7_DESC, link: '#experience', x: 48, y: 38, size: 'large' },
    { id: 8, name: i18n.SKILL_8_NAME, state: 'improved', scenario: i18n.SKILL_8_SCENARIO, description: i18n.SKILL_8_DESC, link: '#experience', x: 38, y: 58, size: 'normal' },
  ];

  const projects: Project[] = [
    {
      id: 'commercial-bi',
      title: i18n.PROJ_COMMERCIAL_BI_TITLE,
      problem: i18n.PROJ_COMMERCIAL_BI_PROBLEM,
      desc: i18n.PROJ_COMMERCIAL_BI_DESC,
      result: i18n.PROJ_COMMERCIAL_BI_RESULT,
      techs: i18n.PROJ_COMMERCIAL_BI_TECHS,
      image: i18n.PROJ_COMMERCIAL_BI_IMAGE,
      demo: i18n.PROJ_COMMERCIAL_BI_DEMO,
      repo: i18n.PROJ_COMMERCIAL_BI_REPO,
      featured: false,
    },
    {
      id: 'cx-metrics',
      title: i18n.PROJ_CX_METRICS_TITLE,
      problem: i18n.PROJ_CX_METRICS_PROBLEM,
      desc: i18n.PROJ_CX_METRICS_DESC,
      result: i18n.PROJ_CX_METRICS_RESULT,
      techs: i18n.PROJ_CX_METRICS_TECHS,
      image: i18n.PROJ_CX_METRICS_IMAGE,
      demo: i18n.PROJ_CX_METRICS_DEMO,
      repo: i18n.PROJ_CX_METRICS_REPO,
      featured: false,
    },
    {
      id: 'ollas-comunes',
      title: 'Ollas Comunes',
      problem: 'Las ollas comunes enfrentan desafíos en: registro y seguimiento de beneficiarios, control de inventario de insumos, planificación de menús y recetas, trazabilidad de entregas de comida, coordinación entre organizaciones y distritos.',
      desc: 'SIGO-OLLAS es un Sistema de Gestión de Ollas Comunes diseñado para digitalizar y optimizar la administración de sopas comunitarias en Perú. El sistema permite gestionar organizaciones, ollas comunes, beneficiarios, inventarios, recetas, menús, entregas de comida y generar recomendaciones inteligentes para mejorar la operación diaria. Arquitectura Multi-Tenant (SaaS) con aislamiento de datos garantizado por Row Level Security (RLS). Cada organización gestiona sus propias ollas comunes, beneficiarios y recursos.',
      result: 'Plataforma centralizada que facilita toda la gestión de la operación diaria de ollas comunes, mejorando la eficiencia y coordinación entre organizaciones.',
      techs: 'React | Next.js | TypeScript | Tailwind CSS | shadcn/ui | Sonner | PostgreSQL',
      image: '/projects/ollas-comunes.png',
      demo: '/projects/demos/ollas-demo/index.html',
      repo: '#',
      featured: false,
    },
    {
      id: 'gestionalo',
      title: 'Gestionalo CMS',
      problem: 'Empresa de arquitectura legal e inspección técnica necesitaba un CMS moderno para gestionar contenido web, agendar citas y publicar artículos sin conocimientos técnicos.',
      desc: 'Gestionalo es un CMS construido con Laravel 11 y Livewire 3 que permite la gestión dinámica de contenido: servicios, proyectos, blog con categorías y sistema de citas nativo. Incluye un asistente de IA integrado (Gemini API) para resumir artículos mediante texto a voz y generación automática de resúmenes ejecutivos. La arquitectura incluye cifrado en reposo, auditoría WORM, rate limiting y políticas por modelo.',
      result: 'Plataforma completa de gestión de contenido con IA integrada, sistema de citas nativo y panel administrativo en tiempo real.',
      techs: 'Laravel 11 | Livewire 3 | Alpine.js | Tailwind CSS | PostgreSQL | PHP 8.2 | Docker | Gemini AI',
      image: '/projects/gestionalo.png',
      demo: '/projects/demos/gestionalo-demo/demo.html',
      repo: '#',
      featured: false,
    },
    {
      id: 'app-pasos',
      title: i18n.PROJ_APP_PASOS_TITLE,
      problem: i18n.PROJ_APP_PASOS_PROBLEM,
      desc: i18n.PROJ_APP_PASOS_DESC,
      result: i18n.PROJ_APP_PASOS_RESULT,
      techs: i18n.PROJ_APP_PASOS_TECHS,
      image: i18n.PROJ_APP_PASOS_IMAGE,
      demo: i18n.PROJ_APP_PASOS_DEMO,
      repo: i18n.PROJ_APP_PASOS_REPO,
      featured: false,
    },
  ];

  const experience: ExperienceItem[] = [
    {
      role: i18n.EXP_GREENLINE_ROLE,
      period: i18n.EXP_GREENLINE_PERIOD,
      url: 'https://glperu.com/',
      bullets: [i18n.EXP_GREENLINE_1, i18n.EXP_GREENLINE_2, i18n.EXP_GREENLINE_3, i18n.EXP_GREENLINE_4, i18n.EXP_GREENLINE_5],
    },
    {
      role: i18n.EXP_RIPNEL_ROLE,
      period: i18n.EXP_RIPNEL_PERIOD,
      demo: '/demo/index.html',
      bullets: [i18n.EXP_RIPNEL_1, i18n.EXP_RIPNEL_2, i18n.EXP_RIPNEL_3],
    },
    {
      role: i18n.EXP_TP_ROLE,
      period: i18n.EXP_TP_PERIOD,
      bullets: [i18n.EXP_TP_1, i18n.EXP_TP_2, i18n.EXP_TP_3],
    },
    {
      role: i18n.EXP_YVETTE_ROLE,
      period: i18n.EXP_YVETTE_PERIOD,
      demo: '/projects/demos/cosmetologia-yvette/index.html',
      bullets: [i18n.EXP_YVETTE_1, i18n.EXP_YVETTE_2, i18n.EXP_YVETTE_3],
    },
  ];

  const REPO_TREE = 'https://github.com/idmr023/ivan-manrique-portafolio/tree/main';

  const hackathons: HackathonItem[] = [
    {
      id: 'ayni',
      event: i18n.HACK_AYNI_EVENT,
      date: i18n.HACK_AYNI_DATE,
      project: i18n.HACK_AYNI_PROJECT,
      desc: i18n.HACK_AYNI_DESC,
      role: i18n.HACK_AYNI_ROLE,
      team: i18n.HACK_AYNI_TEAM,
      bullets: i18n.HACK_AYNI_BULLETS.split(' | '),
      techs: i18n.HACK_AYNI_TECHS.split(' | '),
      demo: '/projects/demos/ayni/index.html',
      repo: `${REPO_TREE}/hackathons/ayni`,
    },
    {
      id: 'licitabien',
      event: i18n.HACK_LICITABIEN_EVENT,
      date: i18n.HACK_LICITABIEN_DATE,
      project: i18n.HACK_LICITABIEN_PROJECT,
      desc: i18n.HACK_LICITABIEN_DESC,
      role: i18n.HACK_LICITABIEN_ROLE,
      team: i18n.HACK_LICITABIEN_TEAM,
      bullets: i18n.HACK_LICITABIEN_BULLETS.split(' | '),
      techs: i18n.HACK_LICITABIEN_TECHS.split(' | '),
      image: i18n.PROJ_LICITABIEN_IMAGE,
      demo: i18n.PROJ_LICITABIEN_DEMO,
      repo: `${REPO_TREE}/hackathons/licitabien`,
    },
  ];

  const certs: Cert[] = [
    { title: i18n.CERT_IBM_TITLE, desc: i18n.CERT_IBM_DESC },
    { title: i18n.CERT_GOOGLE_TITLE, desc: i18n.CERT_GOOGLE_DESC },
    { title: i18n.CERT_ORACLE_TITLE, desc: i18n.CERT_ORACLE_DESC },
    { title: i18n.CERT_SCRUM_TITLE, desc: i18n.CERT_SCRUM_DESC },
  ];

  const dockItems: DockItem[] = [
    { id: 'hero', label: i18n.NAV_HOME },
    { id: 'about', label: i18n.NAV_ABOUT },
    { id: 'education', label: i18n.NAV_EDUCATION },
    { id: 'experience', label: i18n.NAV_EXPERIENCE },
    { id: 'projects', label: i18n.PROJECTS_TITLE },
    { id: 'hackathons', label: i18n.NAV_HACKATHONS },
    { id: 'skills', label: i18n.NAV_SKILLS_MAP },
    { id: 'contact', label: i18n.NAV_CONTACT },
  ];

  return { techNodes, skills, projects, experience, hackathons, certs, dockItems };
}
