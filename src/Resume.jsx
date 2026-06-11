export default function Resume() {
  return (
    <section className="page">
      <h2>Resume / Experience</h2>
      <p>Building high-performance frontend codebases since day one.</p>
      <button onClick={() => alert('Downloading Resume...')}>Download PDF</button>
    </section>
  );
}