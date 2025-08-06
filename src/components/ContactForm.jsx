import './ContactForm.css';

function ContactForm() {
  return (
    <form
      className="contact-form fade-in"
      action="https://formsubmit.co/akhilesh277u@gmail.com"
      method="POST"
    >
      <p className="small-heading">Let’s Chat</p>
      <h1 className="main-heading">Message Akhilesh Directly 💬</h1>
      <p className="description">
        Whether it's about a project, collab, idea, or just a quick hey —  
        I’m always up for meaningful conversations. Let’s build something cool together.
      </p>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="name">Your Name</label>
          <input type="text" name="name" placeholder="Enter your name" required />
        </div>

        <div className="form-group">
          <label htmlFor="email">Your Email</label>
          <input type="email" name="email" placeholder="you@example.com" required />
        </div>
      </div>

      <div className="form-group full-width">
        <label htmlFor="message">Your Message</label>
        <textarea
          name="message"
          rows="6"
          placeholder="Type your thoughts, questions, or ideas here..."
          required
        ></textarea>
      </div>

      {/* Hidden settings for formsubmit.co */}
      <input type="hidden" name="_captcha" value="false" />
      <input type="hidden" name="_template" value="box" />
      <input type="hidden" name="_autoresponse" value="Thanks for reaching out to Akhilesh! He’ll get back to you soon." />

      <button type="submit" className="submit-btn">Send to Akhilesh 🚀</button>
    </form>
  );
}

export default ContactForm;
