import { useState } from 'react';
import "./ContactForm.css"

export default function ContactForm() {
  const [result, setResult] = useState("");

  /* The code that checks all proper contact us information is inputed then makes the post request to the web3forms API*/
  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
     if (
      !formData.get("name") ||
      !formData.get("email") ||
      !formData.get("message")
    ) {
      setResult("Please fill in all required fields.");
      return;
    }
    setResult("Sending....");
    formData.append("access_key", "a1ecc07b-4c18-4c07-a86b-81425fafa241");

    try{

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      setResult(data.message || "Error");
    }
} catch (error) {
    setResult("Network error. Pleas try again");
}
  };

  return (
    <section className="contact-section" id='contact'>
      <div className="contact-intro">
        <h2 className="contact-title">Get in Touch</h2>
        <p className="contact-description">
          Fill out the form below and we'll get back to you as soon as possible.
        </p>
      </div>

      <form className="contact-form" onSubmit={onSubmit}>
        <input
          type="hidden"
          name="subject"
          value="New Message via Contact Form"
        />
        <input
          type="hidden"
          name="from_name"
          value="Contact Form"
        />

        <div className="form-group-container">
          <div className="form-group">
            <label htmlFor="name" className="form-label">
              Name
            </label>
            <input
              id="name"
              name="name"
              className="form-input"
              placeholder="Your name"
              type="text"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input
              id="email"
              name="email"
              className="form-input"
              placeholder="Your email"
              type="email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="message" className="form-label">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              className="form-textarea"
              placeholder="Your message"
            />
          </div>
        </div>

        <button className="form-submit" type="submit">
          Send Message
        </button>

        {result && <p>{result}</p>}
      </form>
      </section>
  );
}