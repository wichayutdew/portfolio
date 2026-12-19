import Project from './project';

import { usePortfolioContent } from '../common/portfolio-content-provider';

import './styles/allProjects.css';

const AllProjects = () => {
  const content = usePortfolioContent();

  if (content.status !== 'ready') {
    return (
      <p role="status">
        {content.status === 'loading'
          ? 'Loading projects…'
          : 'Projects are temporarily unavailable.'}
      </p>
    );
  }

  return (
    <div className="all-projects-container">
      {content.projects.map((project) => (
        <div className="all-projects-project" key={project.id}>
          <Project {...project} />
        </div>
      ))}
    </div>
  );
};

export default AllProjects;
