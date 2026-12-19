import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';

import './styles/article.css';

interface ArticleProps {
  title: string;
  description: string;
  link: string;
}

const Article = ({ title, description, link }: ArticleProps) => {
  const label = `Read guide: ${title}`;
  const action = (
    <>
      Read guide{' '}
      <FontAwesomeIcon style={{ fontSize: '10px' }} icon={faChevronRight} />
    </>
  );

  return (
    <div className="homepage-article">
      <div className="homepage-article-content">
        <div className="homepage-article-title">{title}</div>
        <div className="homepage-article-description">{description}</div>
        <div className="homepage-article-link">
          {link.startsWith('/articles/') ? (
            <Link to={link} aria-label={label}>
              {action}
            </Link>
          ) : (
            <a href={link} target="_blank" rel="noreferrer" aria-label={label}>
              {action}
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default Article;
