import React, { useState } from 'react';

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      alert('Please fill all fields');
      return;
    }
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="container contact-section fade-in">
      <h3 className="section-title">Contact Me</h3>

      {submitted && (
        <div className="alert alert-success">
          Thanks! Your message has been sent.
        </div>
      )}

      <div className="contact-card p-4">
        <div className="row">
          <div className="col-md-6">
            <form onSubmit={handleSubmit}>
              <div className="mb-2">
                <h4>Get In Touch</h4>
                <label className="form-label">Name</label>
                <input name="name" placeholder="Fullname" value={form.name} onChange={handleChange}  className="form-control"/>
              </div>

              <div className="mb-2">
                <label className="form-label">Email</label>
                <input type="email" name="email" placeholder="example@gmail.com" value={form.email} onChange={handleChange} className="form-control" />
              </div>

              <div className="mb-2">
                <label className="form-label">Message</label>
                <textarea name="message" placeholder="Write your message" value={form.message} onChange={handleChange} className="form-control" rows="4"></textarea>
              </div>

              <button className="btn btn-success btn-anim" type="submit">Send</button>
            </form>
          </div>

          <div className="col-md-6 d-flex flex-column align-items-center justify-content-center">
            <div className="socials mb-3 d-flex justify-content-center">
              <a className="social-box" href="https://facebook.com" target="_blank" rel="noreferrer">
                <i className="fab fa-facebook"></i>
                <span>Facebook</span>
              </a>
              <a className="social-box" href="https://instagram.com" target="_blank" rel="noreferrer">
                <i className="fab fa-instagram"></i>
                <span>Instagram</span>
              </a>
              <a className="social-box" href="mailto:duatinchristine5@gmail.com">
                <i className="fas fa-envelope"></i>
                <span>Email</span>
              </a>
              <a className="social-box" href="tel:09630458276">
                <i className="fas fa-phone"></i>
                <span>Phone</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
