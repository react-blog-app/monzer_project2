import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  return (
    <div className="home">
      <header className="home-header">
        <h1>Monzer’s Blog</h1>
        <p>A space for stories, creativity, and exploration.</p>
      </header>

      <div className="home-actions">
        <Link to="/login" className="btn">Login</Link>
        <Link to="/posts" className="btn btn-outline">Explore Blog</Link>
      </div>

      <section className="home-feature">
        <div className="feature-card">
          <div className="feature-img"></div>
          <div className="feature-text">
            <h3>Share Your Voice</h3>
            <p>Write posts, leave comments, and explore ideas.</p>
          </div>
        </div>
      </section>

      <footer className="home-footer">
        Built with React • Project 2
      </footer>
    </div>
  );
}
