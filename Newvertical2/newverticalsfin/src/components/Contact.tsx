import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, Loader2, CheckCircle, MessageCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

// Form validation schema
// Form validation schema
const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name is too long"),
  phone: z.string().trim().min(10, "Phone must be at least 10 digits").max(20, "Phone is too long"),
  email: z.string().trim().email("Invalid email address").max(255, "Email is too long"),
  subject: z.string().trim().min(1, "Subject is required").max(200, "Subject is too long"),
  message: z.string().trim().min(1, "Message is required").max(2000, "Message is too long"),
  attachment: z.any().optional(),
});

type ContactFormData = z.infer<typeof contactSchema>;

import { API_BASE_URL } from "@/lib/api";

// API URL - Update this to your PHP backend URL in production
const API_URL = `${API_BASE_URL}/contact.php`;

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
    attachment: null,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  // Separate state for file name display
  const [fileName, setFileName] = useState<string>("");

  const locations = [
    {
      type: "Office & Experience center",
      address: "No. 170, 1st Floor, 3rd Cross, 20th Main, BTM Layout 1st stage, Bengaluru - 560068",
      phone: "080 6882 3028, +91 97423 75544",
      email: "Sales@nvupvcwindows.com",
    },
    {
      type: "Factory",
      address: "No.197, Ittangur Road, Near Someshwara Temple, Anekal Taluk, Bangalore - 562 125",
      phone: "+91 97423 75544",
      email: "admin@nvupvcwindows.com",
    },
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof ContactFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setErrors((prev) => ({ ...prev, attachment: "File size must be less than 5MB" }));
        return;
      }
      setFormData((prev) => ({ ...prev, attachment: file }));
      setFileName(file.name);
      setErrors((prev) => ({ ...prev, attachment: undefined }));
    } else {
      setFormData((prev) => ({ ...prev, attachment: null }));
      setFileName("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    // Validate form data
    const result = contactSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof ContactFormData, string>> = {};
      result.error.errors.forEach((err) => {
        const field = err.path[0] as keyof ContactFormData;
        fieldErrors[field] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      // Create FormData to send file
      const submitData = new FormData();
      submitData.append("name", result.data.name);
      submitData.append("phone", result.data.phone);
      submitData.append("email", result.data.email);
      submitData.append("subject", result.data.subject);
      submitData.append("message", result.data.message);
      if (result.data.attachment) {
        submitData.append("attachment", result.data.attachment);
      }

      const response = await fetch(API_URL, {
        method: "POST",
        // Do NOT set Content-Type header when sending FormData, browser sets it with boundary
        body: submitData,
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setIsSubmitted(true);
        toast({
          title: "Message Sent!",
          description: data.message || "We'll get back to you soon.",
        });
        // Reset form after short delay
        setTimeout(() => {
          setFormData({ name: "", phone: "", email: "", subject: "", message: "", attachment: null });
          setFileName("");
          setIsSubmitted(false);
          // Reset file input manually if needed, or by key
        }, 3000);
      } else {
        throw new Error(data.message || "Failed to send message");
      }
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to send message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
            Get in Touch
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Contact Us
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Ready to upgrade your windows? Contact us for a free consultation and estimate.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 bg-card rounded-3xl shadow-card border border-border"
          >
            <h3 className="font-display font-semibold text-xl text-foreground mb-6">
              Request a Free Quote
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Input
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`bg-background border-border focus:border-primary ${errors.name ? "border-destructive" : ""}`}
                    disabled={isSubmitting}
                  />
                  {errors.name && (
                    <p className="text-destructive text-xs mt-1">{errors.name}</p>
                  )}
                </div>
                <div>
                  <Input
                    name="phone"
                    type="tel"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={`bg-background border-border focus:border-primary ${errors.phone ? "border-destructive" : ""}`}
                    disabled={isSubmitting}
                  />
                  {errors.phone && (
                    <p className="text-destructive text-xs mt-1">{errors.phone}</p>
                  )}
                </div>
              </div>
              <div>
                <Input
                  name="email"
                  type="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`bg-background border-border focus:border-primary ${errors.email ? "border-destructive" : ""}`}
                  disabled={isSubmitting}
                />
                {errors.email && (
                  <p className="text-destructive text-xs mt-1">{errors.email}</p>
                )}
              </div>
              <div>
                <Input
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className={`bg-background border-border focus:border-primary ${errors.subject ? "border-destructive" : ""}`}
                  disabled={isSubmitting}
                />
                {errors.subject && (
                  <p className="text-destructive text-xs mt-1">{errors.subject}</p>
                )}
              </div>
              <div>
                <Textarea
                  name="message"
                  placeholder="Tell us about your requirements..."
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  className={`bg-background border-border focus:border-primary resize-none ${errors.message ? "border-destructive" : ""}`}
                  disabled={isSubmitting}
                />
                {errors.message && (
                  <p className="text-destructive text-xs mt-1">{errors.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  Attachment (Optional, Max 5MB)
                </label>
                <div className="flex items-center gap-2">
                  <Input
                    type="file"
                    name="attachment"
                    onChange={handleFileChange}
                    className="bg-background border-border focus:border-primary file:text-primary file:font-semibold file:border-0 file:bg-primary/10 file:rounded-full file:px-4 file:py-1 file:mr-4 hover:file:bg-primary/20 transition-all cursor-pointer"
                    disabled={isSubmitting}
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.txt"
                  />
                </div>
                {fileName && <p className="text-xs text-muted-foreground mt-1">Selected: {fileName}</p>}
                {errors.attachment && (
                  <p className="text-destructive text-xs mt-1">{errors.attachment}</p>
                )}
              </div>

              <Button
                type="submit"
                disabled={isSubmitting || isSubmitted}
                className="w-full gradient-primary text-white font-semibold shadow-soft hover:shadow-hover transition-all group [&_svg]:text-white"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin text-white" />
                    Sending...
                  </>
                ) : isSubmitted ? (
                  <>
                    <CheckCircle className="mr-2 h-4 w-4 text-white" />
                    Message Sent!
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="ml-2 h-4 w-4 text-white group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Phone Numbers */}
            <div className="p-6 gradient-bg rounded-2xl border border-border">
              <h4 className="font-display font-semibold text-lg text-foreground mb-4 flex items-center gap-2">
                <Phone className="h-5 w-5 text-primary" />
                Call Us
              </h4>
              <div className="space-y-2">
                <a href="tel:+919742375544" className="block text-lg font-semibold text-foreground hover:text-primary transition-colors">
                  +91 97423 75544
                </a>
                <a href="tel:08068823028" className="block text-lg font-semibold text-foreground hover:text-primary transition-colors">
                  080 6882 3028
                </a>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="p-6 bg-[#25D366]/10 rounded-2xl border border-[#25D366]/20">
              <h4 className="font-display font-semibold text-lg text-foreground mb-4 flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-[#25D366]" />
                WhatsApp
              </h4>
              <a
                href="https://wa.me/919742375544"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-lg font-semibold text-foreground hover:text-[#25D366] transition-colors"
              >
                +91 97423 75544
              </a>
              <p className="text-sm text-muted-foreground mt-2">
                Click to chat with us directly
              </p>
            </div>

            {/* Locations */}
            {locations.map((location) => (
              <div
                key={location.type}
                className="p-6 bg-card rounded-2xl shadow-card border border-border"
              >
                <h4 className="font-display font-semibold text-lg text-foreground mb-4 flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  {location.type}
                </h4>
                <p className="text-muted-foreground text-sm mb-3">{location.address}</p>
                <div className="space-y-2">
                  {location.phone.split(',').map((phoneStr, idx) => (
                    <a
                      key={idx}
                      href={`tel:${phoneStr.trim().replace(/\s/g, "")}`}
                      className="flex items-center gap-2 text-sm text-foreground hover:text-primary transition-colors"
                    >
                      <Phone className="h-4 w-4" />
                      {phoneStr.trim()}
                    </a>
                  ))}
                  <a
                    href={`mailto:${location.email}`}
                    className="flex items-center gap-2 text-sm text-foreground hover:text-primary transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                    {location.email}
                  </a>
                </div>
              </div>
            ))}

            {/* Working Hours */}
            <div className="p-6 bg-card rounded-2xl shadow-card border border-border">
              <h4 className="font-display font-semibold text-lg text-foreground mb-4 flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                Working Hours
              </h4>
              <p className="text-muted-foreground text-sm">
                Monday - Saturday: 9:00 AM - 7:00 PM<br />
                Sunday: By Appointment Only
              </p>
            </div>
          </motion.div>
        </div>

        {/* Google Map Section */}
        {/* Google Maps Section */}
        <div className="mt-20 grid md:grid-cols-2 gap-8">
          {/* Showroom Map */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl overflow-hidden shadow-card border border-border h-[400px] flex flex-col relative group"
          >
            <div className="bg-primary/5 p-4 text-center border-b border-border relative z-20">
              <h4 className="font-display font-semibold text-lg text-foreground">Office & Experience center</h4>
              <p className="text-xs text-muted-foreground mt-1">BTM Layout</p>
            </div>
            <div className="relative flex-grow">
              <iframe
                src="https://maps.google.com/maps?q=12.912812,77.609219+(No. 170, 1st Floor, 3rd Cross, 20th Main, BTM Layout 1st stage, Bengaluru - 560068)&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Office & Experience center Location"
                className="w-full h-full"
              ></iframe>
              <a
                href="https://www.google.com/maps/search/?api=1&query=No.+170,+1st+Floor,+3rd+Cross,+20th+Main,+BTM+Layout+1st+stage,+Bengaluru+-+560068"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 z-10 bg-transparent"
                aria-label="View Office & Experience center on Google Maps"
              ></a>
            </div>
          </motion.div>

          {/* Factory Map */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="rounded-3xl overflow-hidden shadow-card border border-border h-[400px] flex flex-col relative group"
          >
            <div className="bg-primary/5 p-4 text-center border-b border-border relative z-20">
              <h4 className="font-display font-semibold text-lg text-foreground">Factory</h4>
              <p className="text-xs text-muted-foreground mt-1">Anekal Taluk</p>
            </div>
            <div className="relative flex-grow">
              <iframe
                src="https://maps.google.com/maps?q=12.8804676,77.7875104+(No.197, Ittangur Road, Near Someshwara Temple, Anekal Taluk, Bangalore - 562 125)&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Factory Location"
                className="w-full h-full"
              ></iframe>
              <a
                href="https://www.google.com/maps/search/?api=1&query=No.197,+Ittangur+Road,+Near+Someshwara+Temple,+Anekal+Taluk,+Bangalore+-+562+125"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 z-10 bg-transparent"
                aria-label="View Factory on Google Maps"
              ></a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
