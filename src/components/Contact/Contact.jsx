import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import GlobeDemo from "../../Globaldemo";
import "./Contact.scss";

export default function Contact() {
  // status: "idle" | "sending" | "sent" | "error"
  const [status, setStatus] = useState("idle");
  const form = useRef();

  const showFor = (next, ms = 3000) => {
    setStatus(next);
    setTimeout(() => setStatus("idle"), ms);
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("sending");
    emailjs
      .sendForm("service_ndpco1k", "template_tiynq0a", form.current, {
        publicKey: "vIbjs14kjVFPPb7AD",
      })
      .then(
        () => {
          form.current.reset();
          showFor("sent");
        },
        (error) => {
          console.log("FAILED...", error.text);
          showFor("error", 4000);
        }
      );
  };

  return (
    <div className="contact-container container">
      <div className="contact-main">
        <div className="connect">
          <h2 className="gradient-text">Connect</h2>
          <p>Let&apos;s Build Something Amazing Together!</p>
        </div>

        <form ref={form} onSubmit={sendEmail} className="contact-form">
          <div className="inputGroup">
            <input required type="text" name="user_name" id="contact-name" placeholder=" " autoComplete="name" />
            <label htmlFor="contact-name">Name</label>
          </div>
          <div className="inputGroup">
            <input required type="email" name="user_email" id="contact-email" placeholder=" " autoComplete="email" />
            <label htmlFor="contact-email">Email</label>
          </div>
          <div className="inputGroup">
            <textarea name="message" id="contact-message" rows={4} placeholder=" " required></textarea>
            <label htmlFor="contact-message">Message</label>
          </div>
          <button type="submit" className="contact-submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Submit"}
          </button>
        </form>
      </div>

      <div className="contactss" aria-hidden="true">
        <GlobeDemo className="globe" />
      </div>

      <div className="popup" role="status" aria-live="polite">
        {status === "sent" && <p className="popup-content">Message sent!</p>}
        {status === "error" && (
          <p className="popup-content popup-error">Couldn&apos;t send. Please try again.</p>
        )}
      </div>
    </div>
  );
}
