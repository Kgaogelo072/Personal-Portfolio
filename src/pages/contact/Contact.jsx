import React, { useRef, useState } from "react";
import {
  FaEnvelopeOpen,
  FaPhoneSquareAlt,
  FaTwitter,
  FaFacebook,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";
import { FiSend } from "react-icons/fi";
import "./contact.css";

const Contact = () => {
  const [status, setStatus] = useState("idle");
  const submitting = useRef(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (["name", "email", "subject", "message"].some((field) => !String(data.get(field) || "").trim())) {
      setStatus("invalid");
      return;
    }
    submitting.current = true;
    setStatus("sending");
    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data).toString(),
      });
      if (!response.ok) throw new Error(`Submission failed: ${response.status}`);
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      submitting.current = false;
    }
  };

  return (
    <section className="contact section">
      <h2 className="section__title">
        Get <span>Intouch</span>
      </h2>
      <div className="contact__container container grid">
        <div className="contact__data">
          <h3 className="contact__title">Don't be shy!</h3>
          <p className="contact__description">
            Feel free to get in touch with me.
          </p>
          <div className="contact__info">
            <div className="info__item">
              <FaEnvelopeOpen className="info__icon" />
              <div>
                <span className="info__title">Mail me</span>
                <h4 className="info__desc">fortunatekgaogelo@gmail.com</h4>
              </div>
            </div>
            <div className="info__item">
              <FaPhoneSquareAlt className="info__icon" />
              <div>
                <span className="info__title">Call me</span>
                <h4 className="info__desc">0732831206</h4>
              </div>
            </div>
          </div>
          <div className="contact__socials">
            <a
              href="https://www.linkedin.com/in/kgaogelo-tshabalala-a48035120"
              className="contact__social-link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              title="LinkedIn"
            >
              <FaLinkedinIn />
            </a>
            <a href="https://facebook.com" className="contact__social-link">
              <FaFacebook />
            </a>
            <a href="https://twitter.com" className="contact__social-link">
              <FaTwitter />
            </a>
            <a href="https://youtube.com" className="contact__social-link">
              <FaYoutube />
            </a>
          </div>
        </div>
        <form className="contact__form" name="contact" method="POST" onSubmit={handleSubmit} aria-busy={status === "sending"}>
          <input type="hidden" name="form-name" value="contact" />
          <div hidden aria-hidden="true">
            <label>Leave this field empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
          </div>
          <div className="form__input-group">
            <input
              type="text"
              placeholder="Your Name"
              name="name"
              aria-label="Your Name"
              required
              maxLength={120}
              autoComplete="name"
              disabled={status === "sending"}
              className="form__control"
            />
            <input
              type="email"
              placeholder="Your Email"
              name="email"
              aria-label="Your Email"
              required
              maxLength={254}
              autoComplete="email"
              disabled={status === "sending"}
              className="form__control"
            />
            <input
              type="text"
              placeholder="Your Subject"
              name="subject"
              aria-label="Your Subject"
              required
              maxLength={200}
              disabled={status === "sending"}
              className="form__control"
            />
          </div>
          <div className="form__input-div">
            <textarea
              placeholder="Your Message"
              name="message"
              aria-label="Your Message"
              required
              maxLength={5000}
              disabled={status === "sending"}
              className="form__control textarea"
            ></textarea>
          </div>
          <button className="button" type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : "Send Message"}
            <span className="button__icon contact">
              <FiSend />
            </span>
          </button>
          <div className="contact__feedback" role="status" aria-live="polite">
            {status === "success" && <p className="contact__feedback--success">Thank you! Your message has been submitted.</p>}
            {status === "invalid" && <p className="contact__feedback--error">Please complete all fields before sending.</p>}
            {status === "error" && <p className="contact__feedback--error">Your message could not be sent. Please try again or email me directly.</p>}
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;
