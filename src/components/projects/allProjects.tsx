import Project from './project';

import { usePortfolioContent } from '../common/portfolio-content-provider';

import './styles/allProjects.css';

const AllProjects = () => {
  const { projects } = usePortfolioContent();

  return (
    <div className="all-projects-container">
      {projects.map((project) => (
        <div className="all-projects-project" key={project.id ?? project.title}>
          <Project
            title={project.title}
            description={project.description}
            actions={project.actions}
          />
        </div>
      ))}
    </div>
  );
};

export default AllProjects;
