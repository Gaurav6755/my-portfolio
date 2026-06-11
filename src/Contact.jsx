export default function Contact() {
  return (
    <section className="page">
      <h2>Contact Me</h2>
      <form onSubmit={(e) => { e.preventDefault(); alert('Form submitted!'); }} className="form">
        <input type="email" placeholder="Your Email Address" required />
        <textarea placeholder="Your Message" required></textarea>
        <button type="submit">Send Message</button>
      </form>
    </section>
  );
}