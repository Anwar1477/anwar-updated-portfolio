import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { personal } from '../data/portfolio';

const links = [
  { href: personal.social.github, label: 'GitHub', Icon: FiGithub },
  { href: personal.social.linkedin, label: 'LinkedIn', Icon: FiLinkedin },
  { href: personal.social.email, label: 'Email', Icon: FiMail },
];

const defaultLinkClassName =
  'flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 transition-all duration-300 hover:text-accent-600 dark:hover:text-accent-400 hover:border-accent-500 hover:-translate-y-0.5';

export default function SocialLinks({
  className = 'gap-4',
  iconClassName = 'h-5 w-5',
  linkClassName = defaultLinkClassName,
  exclude = [],
}) {
  const visibleLinks = links.filter((link) => !exclude.includes(link.label));

  return (
    <div className={`flex items-center ${className}`}>
      {visibleLinks.map(({ href, label, Icon }) => {
        const isExternal = !href.startsWith('mailto:');

        return (
          <a
            key={label}
            href={href}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            aria-label={label}
            className={linkClassName}
          >
            <Icon className={iconClassName} />
          </a>
        );
      })}
    </div>
  );
}
