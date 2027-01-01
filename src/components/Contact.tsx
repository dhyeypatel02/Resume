import { FormEvent, useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { MdArrowOutward, MdCheck, MdContentCopy, MdCopyright, MdSend } from "react-icons/md";
import "./styles/Contact.css";

const WHATSAPP_NUMBER = "918160064407";
const DEFAULT_WA_TEXT =
  "Hi Dhyey, I visited your portfolio and would like to connect!";

const Contact = () => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  const handleCopy = (label: string, value: string) => {
    navigator.clipboard.writeText(value);
    setCopiedField(label);
    showToast(`Copied ${label} to clipboard!`);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    try {
      const res = await fetch(
        "https://formsubmit.co/ajax/dhyeypatel0204@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            message,
            _subject: `Portfolio Inquiry from ${name}`,
            _template: "table",
          }),
        }
      );
      if (!res.ok) throw new Error("Failed to send");
      setName("");
      setEmail("");
      setMessage("");
      showToast("Message sent to Dhyey's email!");
    } catch {
      showToast("Could not send right now. Please try email or WhatsApp.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <div className="contact-copy-row">
              <a href="mailto:dhyeypatel0204@gmail.com" data-cursor="disable">
                dhyeypatel0204@gmail.com
              </a>
              <button
                type="button"
                className="copy-btn"
                onClick={() => handleCopy("email", "dhyeypatel0204@gmail.com")}
                data-cursor="disable"
                aria-label="Copy email"
              >
                {copiedField === "email" ? <MdCheck /> : <MdContentCopy />}
              </button>
            </div>

            <h4>Phone</h4>
            <div className="contact-copy-row">
              <a href="tel:+918160064407" data-cursor="disable">
                +91 8160064407
              </a>
              <button
                type="button"
                className="copy-btn"
                onClick={() => handleCopy("phone", "+91 8160064407")}
                data-cursor="disable"
                aria-label="Copy phone number"
              >
                {copiedField === "phone" ? <MdCheck /> : <MdContentCopy />}
              </button>
            </div>

            <h4>WhatsApp</h4>
            <div className="contact-copy-row">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  DEFAULT_WA_TEXT
                )}`}
                target="_blank"
                rel="noreferrer"
                className="whatsapp-pill"
                data-cursor="disable"
              >
                <FaWhatsapp /> Chat on WhatsApp <MdArrowOutward />
              </a>
            </div>

            <h4>Location</h4>
            <p>Ahmedabad, Gujarat, India</p>
          </div>

          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/dhyeypatel02"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Github <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/dhyeypatel0204/"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Linkedin <MdArrowOutward />
            </a>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} data-cursor="disable">
            <h4>Quick Message</h4>
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <textarea
              placeholder="Write a quick message..."
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
            <button
              type="submit"
              className="contact-submit"
              disabled={sending}
            >
              {sending ? "Sending..." : "Send Message"} <MdSend />
            </button>
          </form>

          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Dhyey Patel</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>

      {toastMsg && <div className="contact-toast">{toastMsg}</div>}
    </div>
  );
};

export default Contact;
