import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faNpm } from '@fortawesome/free-brands-svg-icons';
import { faFolderOpen } from '@fortawesome/free-solid-svg-icons';
import type { ProjectListing } from '../../data/portfolio-content';

import './styles/project.css';

const actionIcons = {
  GitHub: faGithub,
  npm: faNpm,
};

const Project = ({ title, description, actions }: ProjectListing) => {
  return (
    <div className="project">
      <div className="project-container">
        <div className="project-logo">
          <FontAwesomeIcon icon={faFolderOpen} aria-hidden="true" />
        </div>
        <div className="project-title">{title}</div>
        <div className="project-description">{description}</div>
        <div className="project-actions">
          {actions.map((action) => (
            <a
              key={action.label}
              className="project-action"
              href={action.link}
              target="_blank"
              rel="noreferrer"
              aria-label={`${action.label}: ${title}`}
              title={action.label}
            >
              <FontAwesomeIcon icon={actionIcons[action.label]} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Project;
