import { Link } from "react-router-dom";
import {
  FileText,
  House,
  HandHeart,
  ClipboardList,
  MessageSquare,
  Megaphone,
  ArrowRight,
} from "lucide-react";

import "../styles/Services.css";

const services = [
  {
    id: 1,
    title: "Barangay Clearance",
    description:
      "Request a barangay clearance for employment, personal, and other applicable purposes.",
    icon: FileText,
    color: "green",
    link: "/login",
    button: "Request Clearance",
  },
  {
    id: 2,
    title: "Certificate of Residency",
    description:
      "Request a certificate that serves as proof of your residency within the barangay.",
    icon: House,
    color: "blue",
    link: "/login",
    button: "Request Certificate",
  },
  {
    id: 3,
    title: "Certificate of Indigency",
    description:
      "Request a certificate for applicable financial, educational, or medical assistance.",
    icon: HandHeart,
    color: "orange",
    link: "/login",
    button: "Request Certificate",
  },
  {
    id: 4,
    title: "Request Tracking",
    description:
      "View your document request history and check the status of your applications.",
    icon: ClipboardList,
    color: "purple",
    link: "/login",
    button: "Track Requests",
  },
  {
    id: 5,
    title: "Community Concerns",
    description:
      "Share your concerns, suggestions, and feedback to help improve your community.",
    icon: MessageSquare,
    color: "teal",
    link: "/login",
    button: "Submit a Concern",
  },
  {
    id: 6,
    title: "Barangay Announcements",
    description:
      "Stay informed about barangay activities, community events, and important advisories.",
    icon: Megaphone,
    color: "red",
    link: "/#announcements",
    button: "View Announcements",
  },
];

function Services() {
  return (
    <section className="services-section" id="services">
      <div className="container">

        {/* Section Heading */}
        <div className="services-heading">
          <span className="section-label">
            OUR SERVICES
          </span>

          <h2>How Can We Help You?</h2>

          <p>
            Discover essential barangay services designed to make
            everyday transactions easier and more convenient for
            every resident.
          </p>
        </div>

        {/* Service Cards */}
        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                className="service-card"
                key={service.id}
              >
                <div
                  className={`service-icon ${service.color}`}
                >
                  <Icon size={28} />
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                {service.link.includes("#") ? (
                  <a
                    href={service.link}
                    className="service-link"
                  >
                    {service.button}
                    <ArrowRight size={17} />
                  </a>
                ) : (
                  <Link
                    to={service.link}
                    className="service-link"
                  >
                    {service.button}
                    <ArrowRight size={17} />
                  </Link>
                )}
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default Services;