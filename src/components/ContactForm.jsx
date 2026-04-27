import './ContactForm.css'

function ContactForm() {
  return (
    <section className="contact">
      <h2 className="contact-title">contact us</h2>

      <form className="contact-form">
        <input type="text" placeholder="name" />
        <input type="email" placeholder="email" />
        <textarea placeholder="message" rows="5" />
        <button type="submit">submit</button>
      </form>

      <div className="socials">
        <span>instagram</span>
        <span>linkedin</span>
        <span>tiktok</span>
      </div>
    </section>
  );
}

export default ContactForm;