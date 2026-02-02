import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for your message! I will get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="mb-4 text-center text-3xl font-bold">Get In Touch</h2>

        <p className="mb-12 max-w-2xl mx-auto text-center text-gray-600">
         Looking for an intern, collaborator, or just want to connect? Feel free to reach out!
        </p>

        <div className="grid gap-12 md:grid-cols-2">
          {/* LEFT SIDE */}
          <div>
            <h3 className="mb-6 text-xl font-semibold">Contact Information</h3>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="rounded-lg bg-blue-50 p-2">
                  <Mail className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium">Email</p>
                  <a
                    href="mailto:alex@example.com"
                    className="text-gray-600 hover:text-blue-600"
                  >
                  raunakj1604@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="rounded-lg bg-blue-50 p-2">
                  <Phone className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium">Phone</p>
                  <a
                    href="tel:+1234567890"
                    className="text-gray-600 hover:text-blue-600"
                  >
                    +91 9575720213
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="rounded-lg bg-blue-50 p-2">
                  <MapPin className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium">Location</p>
                  <p className="text-gray-600">Indore, MP</p>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-lg bg-blue-50 p-6">
              <p className="text-sm text-gray-700">
               Actively seeking internships and junior roles in web development.
              </p>
            </div>
          </div>

          {/* RIGHT SIDE FORM */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1 block font-medium">Name</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
                className="w-full rounded border px-3 py-2"
              />
            </div>

            <div>
              <label className="mb-1 block font-medium">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your email address"
                required
                className="w-full rounded border px-3 py-2"
              />
            </div>

            <div>
              <label className="mb-1 block font-medium">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={3}
                placeholder="Your message or opportunity details...."
                required
                className="w-full rounded border px-3 py-2"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
