import { FiCode, FiServer, FiTool, FiCpu } from 'react-icons/fi';
import { FaWordpress } from 'react-icons/fa';
import {
  SiReact,
  SiRedux,
  SiJavascript,
  SiHtml5,
  SiSass,
  SiTailwindcss,
  SiChakraui,
  SiBootstrap,
  SiFormik,
  SiNextdotjs,
  SiTypescript,
  SiPhp,
  SiMysql,
  SiMongodb,
  SiExpress,
  SiWordpress,
  SiGit,
  SiFigma,
  SiJira,
  SiNotion,
  SiClaude,
} from 'react-icons/si';
import {
  TbPlug,
  TbApi,
  TbBrandSlack,
  TbBrandAws,
  TbBrandOpenai,
  TbSparkles,
  TbPointFilled,
} from 'react-icons/tb';
import { skills } from '../data/portfolio';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeading from '../components/SectionHeading';

const categoryIcons = {
  'Front-End': FiCode,
  'Back-End / Languages': FiServer,
  WordPress: FaWordpress,
  Tools: FiTool,
  'AI-Assisted Development': FiCpu,
};

// Brand / concept icon per skill. Anything not listed falls back to a small dot.
const skillIcons = {
  'React.js': SiReact,
  Redux: SiRedux,
  'JavaScript (ES6+)': SiJavascript,
  HTML5: SiHtml5,
  'CSS3 / SASS / SCSS': SiSass,
  'Tailwind CSS': SiTailwindcss,
  'Chakra UI': SiChakraui,
  Bootstrap: SiBootstrap,
  Formik: SiFormik,
  'Next.js': SiNextdotjs,
  TypeScript: SiTypescript,
  PHP: SiPhp,
  MySQL: SiMysql,
  MongoDB: SiMongodb,
  'Express.js': SiExpress,
  'Gutenberg Block Development': SiWordpress,
  'Plugin Architecture': TbPlug,
  'REST API Integration': TbApi,
  'Git / GitHub': SiGit,
  Figma: SiFigma,
  Jira: SiJira,
  Slack: TbBrandSlack,
  Notion: SiNotion,
  Claude: SiClaude,
  'Amazon Q': TbBrandAws,
  Antigravity: TbSparkles,
  ChatGPT: TbBrandOpenai,
};

export default function Skills() {
  const containerRef = useScrollReveal({ selector: '.reveal', stagger: 0.1 });

  return (
    <section id="skills" className="surface-veil py-24 sm:py-32">
      <div ref={containerRef} className="section-container">
        <SectionHeading kicker="Skills" title="What I work with" />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => {
            const Icon = categoryIcons[group.category] ?? FiCode;

            return (
              <div
                key={group.category}
                className={`reveal card card-hover p-6 ${group.wide ? 'sm:col-span-2 lg:col-span-2' : ''}`}
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-accent-500/10 text-accent-600 dark:text-accent-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-800 dark:text-slate-200">
                    {group.category}
                  </h3>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => {
                    const SkillIcon = skillIcons[item] ?? TbPointFilled;

                    return (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/70 px-3 py-1.5 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200"
                      >
                        <SkillIcon
                          className="h-3.5 w-3.5 flex-shrink-0 text-accent-500 dark:text-accent-400"
                          aria-hidden="true"
                        />
                        {item}
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
