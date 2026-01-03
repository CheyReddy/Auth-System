import './PageNotFound.css';
import { useNavigate } from 'react-router-dom';

function PageNotFound() {

  const navigate = useNavigate();

  return (
    <div className="not-found-container">
      <div className="not-found-content">
        <h1 className="not-found-title">404</h1>
        <h2 className="not-found-subtitle">Ooops! Page not found</h2>
        <p className="note-found-message">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <button className="not-found-button" onClick={() => navigate('/')}>Go to homepage</button>
      </div>
    </div>
  )
}

export default PageNotFound
