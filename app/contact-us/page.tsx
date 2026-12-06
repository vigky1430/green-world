import type { Metadata } from "next";
import ContactForm from "./ContactForm";

const PAGE_URL = "https://www.greenworld.sg/contact-us";

export const metadata: Metadata = {
  title: "Contact GreenWorld Landscaping | Get a Free Quote",
  description:
    "Get in touch with GreenWorld Landscaping for a free consultation and quote. Call us at +65 9243 4946, email gogreenworld03@gmail.com, or visit us at 10 Admiralty Street, Singapore 757695.",
  keywords: [
    "contact GreenWorld Landscaping",
    "landscaping quote",
    "free landscape consultation",
    "landscape design enquiry",
    "landscaping company contact",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "Contact GreenWorld Landscaping | Get a Free Quote",
    description:
      "Get a free landscaping consultation and quote. Call +65 9243 4946 or visit us at 10 Admiralty Street, Singapore 757695.",
    url: PAGE_URL,
    images: [
      {
        url: "https://www.greenworld.sg/images/hydro-culture/hydro-culture-1.jpeg",
        width: 1200,
        height: 630,
        alt: "Contact GreenWorld Landscaping for a free garden consultation",
      },
    ],
  },
  twitter: {
    title: "Contact GreenWorld Landscaping | Get a Free Quote",
    description:
      "Get a free landscaping consultation and quote. Call +65 9243 4946 or visit us at 10 Admiralty Street, Singapore 757695.",
    images: ["https://www.greenworld.sg/images/hydro-culture/hydro-culture-1.jpeg"],
  },
};

export default function ContactUsPage() {
  return (
    <div className="min-h-dvh bg-mesh">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-10 md:py-16 text-center">
        <h1 className="font-headline text-4xl md:text-6xl font-extrabold text-on-surface mb-4 md:mb-6 tracking-tight">
          Let&apos;s Grow <span className="text-primary">Something Beautiful</span>
        </h1>
        <p className="font-body text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto">
          From residential gardens to commercial green spaces, we&apos;re here to bring your vision to life.
        </p>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-6 pb-14 md:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
        
        {/* Left Column: Inquiry Form */}
        <ContactForm />

        {/* Right Column: Manager & Info Bento */}
        <div className="lg:col-span-5 space-y-6 md:space-y-8">
          
          {/* Liaison Card */}
          <div className="bg-primary-container text-on-primary-container rounded-2xl p-6 md:p-8 overflow-hidden relative group">
            <div className="relative z-10 flex flex-col md:flex-row gap-6">
              {/* <img alt="Professional portrait of a friendly manager named Raja" className="w-24 h-24 rounded-full object-cover border-4 border-on-primary-container/20" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCc8v_Fp4xJ1h2HVwG75bg17pOese199vEMBnHgtblKSsPyWZqo5eXM8vrzkcy0eEGnZKYaSd00KEJvyG1NrcZF-kHbwwlq6ibLgFn22OgRQ-hEUZs5ONZqjw-B5y26Qo7dr3qwh-UUP7eB_HKrJqfhWunhKfmyjY1lmGqPUDSFZP47MA8xAU4QhmemIizheeeqmCzdU0jFQBHbhg9v_JnEjyfujWlRYZq9WQAF4TTTATU63EXdo3Q_8sD2fvz2lbgPPBdGDmfP2sA" /> */}
              <div>
                {/* <span className="text-xs font-bold uppercase tracking-widest text-on-primary-container/80 mb-1 block">Direct Liaison</span> */}
                <h3 className="font-headline text-2xl font-extrabold mb-1">Raja</h3>
                <p className="text-sm font-medium opacity-90 mb-4">Operations Manager</p>
                <div className="flex flex-col gap-2">
                  <a className="flex items-center gap-2 text-sm hover:underline" href="tel:+6592434946">
                    <span className="material-symbols-outlined !text-lg">call</span>
                    +65 92434946
                  </a>
                  <a className="flex items-center gap-2 text-sm hover:underline" href="mailto:gogreenworld03@gmail.com">
                    <span className="material-symbols-outlined !text-lg">mail</span>
                    gogreenworld03@gmail.com
                  </a>
                </div>
              </div>
            </div>
            <div className="absolute -right-4 -bottom-4 opacity-10">
              <span className="material-symbols-outlined !text-9xl">nature_people</span>
            </div>
          </div>

          {/* Office Address & Map Bento */}
          <div className="grid grid-cols-1 gap-6">
            <div className="bg-surface-container-high rounded-2xl p-6 md:p-8 border border-outline-variant/30">
              <div className="flex items-start gap-4 mb-6">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <span className="material-symbols-outlined text-primary">location_on</span>
                </div>
                <div>
                  <h4 className="font-headline font-bold text-on-surface">Office Address</h4>
                  <p className="text-on-surface-variant leading-relaxed">10 Admiralty Street #01-43,<br />Singapore 757695.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <span className="material-symbols-outlined text-primary">schedule</span>
                </div>
                <div>
                  <h4 className="font-headline font-bold text-on-surface">Working Hours</h4>
                  <p className="text-on-surface-variant leading-relaxed">Mon - Fri: 8:00 AM - 6:00 PM<br />Sat: 9:00 AM - 2:00 PM</p>
                </div>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="rounded-2xl overflow-hidden h-64 border border-outline-variant/30">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.518710983179!2d103.81253149999999!3d1.4624441!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31da135c618fd6ab%3A0x7a380b20e96c230!2sNorth%20Link%20Building!5e0!3m2!1sen!2sin!4v1778004737026!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Green World Landscaping Office Location"
              />
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
