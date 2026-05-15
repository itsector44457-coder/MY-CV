import { useState } from "react";

function telHref(phone) {
  if (!phone?.trim()) return "";
  const digits = phone.replace(/[^\d+]/g, "");
  return digits ? `tel:${digits}` : "";
}

const Contact = ({ contact = {} }) => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [visitorEmail, setVisitorEmail] = useState("");
  const [message, setMessage] = useState("");

  const emailTo = contact.email?.trim() || "";
  const phone = contact.phone?.trim();
  const tel = phone ? telHref(phone) : "";
  const address = typeof contact.address === "string" ? contact.address.trim() : "";

  const web3formsKey = contact.web3formsKey?.trim();
  const [status, setStatus] = useState("idle"); // "idle", "submitting", "success", "error"
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fullName = [firstName.trim(), lastName.trim()].filter(Boolean).join(" ");
    
    // Fallback to mailto if no web3forms key is provided
    if (!web3formsKey) {
      if (!emailTo) {
        alert("Please set your email in the Admin panel first.");
        return;
      }
      const subject = encodeURIComponent(`Contact form — ${fullName || "Website visitor"}`);
      const body = encodeURIComponent(
        [
          fullName && `Name: ${fullName}`,
          visitorEmail.trim() && `Email: ${visitorEmail.trim()}`,
          "",
          message.trim() || "(No message)",
        ].filter(Boolean).join("\n")
      );
      
      // Open Gmail Web Compose synchronously to avoid Popup Blockers
      const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${emailTo}&su=${subject}&body=${body}`;
      window.open(gmailLink, '_blank');

      setStatus("submitting");
      
      setTimeout(() => {
        setStatus("success");
        setErrorMessage("Gmail opened! Please hit send there."); // Reusing errorMessage state for custom success msg
        setFirstName("");
        setLastName("");
        setVisitorEmail("");
        setMessage("");
        
        setTimeout(() => {
          setStatus("idle");
          setErrorMessage("");
        }, 6000);
      }, 800);
      
      return;
    }

    setStatus("submitting");
    
    const formData = {
      access_key: web3formsKey,
      name: fullName || "Website visitor",
      email: visitorEmail.trim(),
      message: message.trim(),
      subject: `New Contact Form Submission from ${fullName || "Website visitor"}`,
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });
      const result = await response.json();
      
      if (result.success) {
        setStatus("success");
        setFirstName("");
        setLastName("");
        setVisitorEmail("");
        setMessage("");
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setErrorMessage(result.message || "Something went wrong.");
      }
    } catch (error) {
      setStatus("error");
      setErrorMessage("Network error. Please try again later.");
    }
  };

  return (
    <section id="contact" className="contact-me-page relative z-50">
      <h1 className="contact-me-heading">Contact me</h1>

      <div className="contact-me-grid">
        <div className="contact-me-info">
          {emailTo ? (
            <p>
              <a href={`mailto:${emailTo}`}>{emailTo}</a>
            </p>
          ) : (
            <p style={{ opacity: 0.45 }}>—</p>
          )}
          {phone ? (
            <p>
              {tel ? <a href={tel}>{phone}</a> : phone}
            </p>
          ) : null}
          {address ? (
            <p className="contact-me-address">{address}</p>
          ) : null}
          {!address && !phone && !emailTo ? (
            <p className="contact-me-note" style={{ marginTop: 0 }}>
              Add email, phone, and address in the admin panel.
            </p>
          ) : null}
        </div>

        <form className="contact-me-form" onSubmit={handleSubmit} noValidate>
          <div className="contact-me-block">
            <span className="contact-me-label">Name (required)</span>
            <div className="contact-me-name-row">
              <div>
                <label htmlFor="contact-first" className="contact-me-sublabel">
                  First Name
                </label>
                <input
                  id="contact-first"
                  name="firstName"
                  type="text"
                  autoComplete="given-name"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder=""
                  className="contact-me-input-line"
                />
              </div>
              <div>
                <label htmlFor="contact-last" className="contact-me-sublabel">
                  Last Name
                </label>
                <input
                  id="contact-last"
                  name="lastName"
                  type="text"
                  autoComplete="family-name"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder=""
                  className="contact-me-input-line"
                />
              </div>
            </div>
          </div>

          <div className="contact-me-block">
            <label htmlFor="contact-visitor-email" className="contact-me-label">
              Email (required)
            </label>
            <input
              id="contact-visitor-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={visitorEmail}
              onChange={(e) => setVisitorEmail(e.target.value)}
              placeholder=""
              className="contact-me-input-line"
            />
          </div>

          <div className="contact-me-block">
            <label htmlFor="contact-message" className="contact-me-label">
              Message (required)
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={6}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder=""
              className="contact-me-input-line contact-me-textarea-line"
            />
          </div>

          <button 
            type="submit" 
            className="contact-me-submit hover:bg-zinc-200 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]" 
            disabled={status === "submitting"}
            style={{ opacity: status === "submitting" ? 0.7 : 1 }}
          >
            {status === "submitting" ? "SENDING..." : "SUBMIT"}
          </button>

          {status === "success" && (
            <p className="contact-me-note" style={{ color: "#4ade80", marginTop: "16px", fontWeight: "bold" }}>
              {errorMessage || "Message sent successfully! I will get back to you soon."}
            </p>
          )}

          {status === "error" && (
            <p className="contact-me-note" style={{ color: "#f87171", marginTop: "16px" }}>
              Failed to send message: {errorMessage}
            </p>
          )}

          {!web3formsKey && emailTo && (
            <p className="contact-me-note" style={{ color: "#a1a1aa", marginTop: "16px", fontSize: "11px" }}>
              Currently using email draft mode. Add Web3Forms key in Admin to send directly.
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;
