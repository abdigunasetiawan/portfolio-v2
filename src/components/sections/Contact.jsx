import { useRef, useState } from "react";
import Lootie from "lottie-react";

import paperPlaneLight from "../../assets/svg/paper-plane-light.json";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    honeypot: "", // Bot trap
  });
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const formRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleEmail = (e) => {
    e.preventDefault();

    const sendMail = async () => {
      // Basic Honeypot Validation
      if (formData.honeypot) {
        console.warn("Honeypot filled, ignoring request.");
        return;
      }

      setIsSending(true);
      setErrorMsg("");

      // Trim data before sending
      const cleanData = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
      };

      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(cleanData),
        });

        if (response.ok) {
          setIsSending(false);
          setIsSent(true);
          setTimeout(() => {
            setFormData({
              name: "",
              email: "",
              subject: "",
              message: "",
              honeypot: "",
            });
            setIsSent(false);
          }, 4000);
        } else {
          throw new Error("Failed to send email");
        }
      } catch (error) {
        console.error("Resend Error:", error);
        setIsSending(false);
        setErrorMsg("Failed to send the message. Please try again later.");
      }
    };
    sendMail();
  };

  return (
    <section
      id="contact"
      className="container-center-padding py-16"
    >
      <h2 className="text-center text-4xl font-extrabold">Contact</h2>
      <form
        ref={formRef}
        className="mx-auto mt-8 flex max-w-3xl flex-col gap-y-4"
        action=""
        onSubmit={(e) => {
          handleEmail(e);
        }}
      >
        <div className="flex flex-col gap-y-2">
          <label
            className="font-semibold"
            htmlFor="name"
          >
            Name
          </label>
          <input
            className="form-input rounded-md border border-[#e5e7eb] bg-transparent px-4 py-2.5 dark:border-[#f1f5f91a]"
            name="name"
            type="text"
            placeholder="Your username"
            required
            value={formData.name}
            onChange={(e) => handleChange(e)}
          />
        </div>
        <div className="flex flex-col gap-y-2">
          <label
            className="font-semibold"
            htmlFor="email"
          >
            Email
          </label>
          <input
            className="form-input rounded-md border border-[#e5e7eb] bg-transparent px-4 py-2.5 dark:border-[#f1f5f91a]"
            name="email"
            type="email"
            placeholder="Your email"
            required
            value={formData.email}
            onChange={(e) => handleChange(e)}
          />
        </div>
        <div className="flex flex-col gap-y-2">
          <label
            className="font-semibold"
            htmlFor="subject"
          >
            Subject
          </label>
          <input
            className="form-input rounded-md border border-[#e5e7eb] bg-transparent px-4 py-2.5 dark:border-[#f1f5f91a]"
            name="subject"
            type="text"
            placeholder="Your subject"
            required
            value={formData.subject}
            onChange={(e) => handleChange(e)}
          />
        </div>
        <div className="flex flex-col gap-y-2">
          <label htmlFor="message">Message</label>
          <textarea
            className="form-input h-20 rounded-md border border-[#e5e7eb] bg-transparent px-4 py-2.5 dark:border-[#f1f5f91a]"
            name="message"
            id=""
            placeholder="Your message"
            required
            value={formData.message}
            onChange={(e) => handleChange(e)}
          ></textarea>
        </div>

        {/* Honeypot field - hidden from users */}
        <div className="hidden">
          <label htmlFor="honeypot">Do not fill this if you are human</label>
          <input
            id="honeypot"
            name="honeypot"
            type="text"
            value={formData.honeypot}
            onChange={handleChange}
            tabIndex="-1"
            autoComplete="off"
          />
        </div>

        <button
          className="bg-blax-950 text-blax-50 dark:text-blax-100 mt-2 flex cursor-pointer items-center justify-center gap-x-3 rounded-lg px-4 py-4"
          type="submit"
          disabled={isSending}
        >
          {!isSending && !isSent && (
            <>
              <span>Send Message</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={24}
                height={24}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="icon icon-tabler icons-tabler-outline icon-tabler-send"
              >
                <path
                  stroke="none"
                  d="M0 0h24v24H0z"
                  fill="none"
                />
                <path d="M10 14l11 -11" />
                <path d="M21 3l-6.5 18a.55 .55 0 0 1 -1 0l-3.5 -7l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5" />
              </svg>
            </>
          )}
          {isSending && !isSent && (
            <>
              <span>Sending Your Message</span>
              <Lootie
                animationData={paperPlaneLight}
                loop={true}
                style={{ width: "24px", height: "24px" }}
              ></Lootie>
            </>
          )}
          {isSent && (
            <>
              <span>Message Sent</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={24}
                height={24}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="icon icon-tabler icons-tabler-outline icon-tabler-send"
              >
                <path
                  stroke="none"
                  d="M0 0h24v24H0z"
                  fill="none"
                />
                <path d="M10 14l11 -11" />
                <path d="M21 3l-6.5 18a.55 .55 0 0 1 -1 0l-3.5 -7l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5" />
              </svg>
            </>
          )}
        </button>
        {errorMsg && <p className="mt-2 text-center text-sm font-medium text-red-500">{errorMsg}</p>}
      </form>
    </section>
  );
};

export default Contact;
