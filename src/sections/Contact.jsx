import { lazy, useRef, useState } from "react";
import { useMediaQuery } from "react-responsive";
import emailjs from "@emailjs/browser";
import toast, { Toaster } from "react-hot-toast";

import TitleHeader from "../components/TitleHeader";
import Lazy3D from "../components/Lazy3D";

const ContactExperience = lazy(() => import("../components/Models/contact/ContactExperience"));
const StarCanvas = lazy(() => import("../components/Models/contact/Star"));

const Contact = () => {
  const isMobile = useMediaQuery({ maxWidth: 767 });
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const toastId = toast.loading("Sending message...");

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      );

      toast.success("Message sent successfully!", { id: toastId });
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("EmailJS Error:", error);
      toast.error("Failed to send message.", { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="flex-center section-padding relative">
      <Toaster position="top-center" reverseOrder={false} />
      {!isMobile && (
        <div className="absolute inset-0 z-[1] pointer-events-none">
          <Lazy3D>{(frameloop) => <StarCanvas frameloop={frameloop} />}</Lazy3D>
        </div>
      )}

      <div className="w-full h-full md:px-10 z-10">
        <TitleHeader
          title="Get in Touch – Let’s Connect"
          sub="💬 Have questions or ideas? Let’s talk! 🚀"
        />
        <div className="grid-12-cols md:mt-16 mt-10">
          <div className="xl:col-span-5">
            <div className="flex-center card-border rounded-xl md:p-10 p-5">
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="w-full flex flex-col gap-7"
              >
                <div>
                  <label htmlFor="name">Your name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="What’s your good name?"
                    required
                    autoComplete="name"
                  />
                </div>

                <div>
                  <label htmlFor="email">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="What’s your email address?"
                    required
                    autoComplete="email"
                  />
                </div>

                <div>
                  <label htmlFor="message">Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="How can I help you?"
                    rows="5"
                    required
                    className="no-resize"
                  />
                </div>
                
                <button type="submit" disabled={loading}>
                  <div className="cta-button group">
                    <div className="bg-circle" />
                    <p className="text">
                      {loading ? "Sending..." : "Send Message"}
                    </p>
                    <div className="arrow-wrapper">
                      <img src="/images/arrow-down.svg" alt="arrow" />
                    </div>
                  </div>
                </button>
              </form>
            </div>
          </div>
          {!isMobile && <div className="xl:col-span-7 min-h-96">
            <div className="w-full h-96 xl:h-full relative hover:cursor-grab rounded-3xl overflow-hidden">
              <Lazy3D>
                {(frameloop) => <ContactExperience frameloop={frameloop} />}
              </Lazy3D>
            </div>
          </div>}
        </div>
      </div>
    </section>
  );
};

export default Contact;
