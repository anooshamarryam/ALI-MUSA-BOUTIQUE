
import { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    setSuccess("Your message has been submitted successfully!");

    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <div>
      <h1>Contact Us</h1>
      <p>Have a question? Contact Ali Musa Boutique.</p>

      <form onSubmit={handleSubmit}>
        <label>Your Name:</label>
        <br />
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <br /><br />

        <label>Your Email:</label>
        <br />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <br /><br />

        <label>Your Message:</label>
        <br />
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />

        <br /><br />

        <button type="submit">Send Message</button>
      </form>

      <p>{success}</p>
    </div>
  );
}

export default Contact;
