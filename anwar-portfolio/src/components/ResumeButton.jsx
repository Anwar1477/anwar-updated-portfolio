import { FiDownload } from 'react-icons/fi';
import { personal } from '../data/portfolio';

export default function ResumeButton({ className = 'btn-secondary', iconClassName = 'h-4 w-4', label = 'Resume' }) {
  return (
    <a href={personal.resumeUrl} download={personal.resumeFileName} className={className}>
      <FiDownload className={iconClassName} aria-hidden="true" />
      {label}
    </a>
  );
}
