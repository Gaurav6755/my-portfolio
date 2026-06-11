export default function Projects() {
  return (
    <section className="page">
      <h2>My Projects</h2>
      <div className="grid-container">
        {/* Optimization: loading="lazy" speeds up browser rendering */}
        <div className="card">
          <img src="https://via.placeholder.com/150" alt="Project 1" loading="lazy" />
          <h3>Project One</h3>
          <p>A responsive single-page web app layout.</p>
        </div>
      </div>
    </section>
  );
}