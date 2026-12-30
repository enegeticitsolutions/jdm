"use client";
import { useEffect, useState } from "react";
import { faXTwitter } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

const defaultQuickLinks = [
  { title: "About Us", url: "/about" },
  { title: "Services", url: "/service" },
  { title: "Industries", url: "/industry" },
  { title: "News", url: "/news" },
  { title: "Contact Us", url: "/contact" },
  { title: "FAQ’S", url: "/faq" },
];

export default function Footer2() {
  const [quickLinks, setQuickLinks] = useState(defaultQuickLinks);

  useEffect(() => {
    const fetchQuickLinks = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL_V1 || "https://api.jdmgroups.com/api";
        const res = await fetch(`${apiUrl}/quick-links/`);
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            setQuickLinks(data);
          }
        }
      } catch (err) {
        console.error("Failed to fetch quick links:", err);
      }
    };
    fetchQuickLinks();
  }, []);
  return (
    <>
      {/* ======== Inline Styling & Hover Disable for JDM Section ========= */}
      <style jsx>{`
        /* Disable hover animation ONLY for JDM Group list */
        .no-hover-list .list-area li,
        .no-hover-list .list-area li span {
          transition: none !important;
        }

        .no-hover-list .list-area li:hover,
        .no-hover-list .list-area li:hover span,
        .no-hover-list .list-area li span:hover {
          transform: none !important;
          margin-left: 0 !important;
          padding-left: 0 !important;
        }

        /* Styling for span items */
        .footer-section .list-area li span {
          color: #b5271fbd;
          font-size: 15px;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 6px;
          cursor: default;
        }
      `}</style>

      <footer className="footer-section bg-cover">
        <div className="container">
          <div className="footer-widgets-wrapper">
            <div className="row">
              {/* QUICK LINKS */}
              <div
                className="col-xl-2 col-lg-6 col-md-6 wow fadeInUp"
                data-wow-delay=".4s"
              >
                <div className="single-footer-widget">
                  <div className="widget-head">
                    <h5>Quick Link</h5>
                  </div>
                  <ul className="list-area">
                    {quickLinks.map((item, idx) => (
                      <li key={item.id || idx}>
                        <Link
                          href={item.url || "#"}
                          target={item.open_in_new_tab ? "_blank" : undefined}
                          rel={item.open_in_new_tab ? "noopener noreferrer" : undefined}
                        >
                          <i className="fa-solid fa-chevrons-right" />
                          {item.title}
                        </Link>
                      </li>
                    ))}

                    <a
                      className="theme-btn w-100"
                      href="/assets/doc/JDM Profile_2025.pdf"
                      download="JDM Profile_2025.pdf"
                    >
                      Download Profile
                      <i className="fa-regular fa-arrow-right"></i>
                    </a>
                  </ul>
                </div>
              </div>

              {/* SERVICES */}
              <div
                className="col-xl-3 col-lg-6 col-md-6 ps-lg-5 wow fadeInUp"
                data-wow-delay=".6s"
              >
                <div className="single-footer-widget">
                  <div className="widget-head">
                    <h5>Our Services</h5>
                  </div>
                  <ul className="list-area">
                    <li>
                      <Link href="/service-details/air-freight">
                        <i className="fa-solid fa-chevrons-right" />
                        Air Freight
                      </Link>
                    </li>
                    <li>
                      <Link href="/service-details/ocean-freight">
                        <i className="fa-solid fa-chevrons-right" />
                        Ocean Freight
                      </Link>
                    </li>
                    <li>
                      <Link href="/service-details/train-freight">
                        <i className="fa-solid fa-chevrons-right" />
                        Rail Freight
                      </Link>
                    </li>
                    <li>
                      <Link href="/service-details/road-transportation">
                        <i className="fa-solid fa-chevrons-right" />
                        Road Transportation
                      </Link>
                    </li>
                    <li>
                      <Link href="/service-details/custom-clearance">
                        <i className="fa-solid fa-chevrons-right" />
                        Customs Brokerage
                      </Link>
                    </li>
                    <li>
                      <Link href="/service-details/warehousing">
                        <i className="fa-solid fa-chevrons-right" />
                        Warehousing
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
              {/* JDM GROUP */}
              <div
                className="col-xl-4 col-lg-6 col-md-7 wow fadeInUp fst-italic"
                data-wow-delay=".8s"
              >
                <div className="single-footer-widget">
                  <div className="widget-head">
                    <h5><i className="fst-italic">JDM Group</i></h5>
                  </div>
                  <ul className="list-area">
                    <li>
                      <Link href="#" onClick={(e) => e.preventDefault()}>
                        <i className="fa-solid fa-chevrons-right" />
                        JDM Worldwide Freight Solutions Pvt. Ltd.
                      </Link>
                    </li>
                    <li>
                      <Link href="#" onClick={(e) => e.preventDefault()}>
                        <i className="fa-solid fa-chevrons-right" />
                        JDM Cargo Planners Pvt. Ltd.
                      </Link>
                    </li>
                    <li>
                      <Link href="#" onClick={(e) => e.preventDefault()}>
                        <i className="fa-solid fa-chevrons-right" />
                        JDM Express Pvt. Ltd.
                      </Link>
                    </li>
                    <li>
                      <Link href="#" onClick={(e) => e.preventDefault()}>
                        <i className="fa-solid fa-chevrons-right" />
                        Arrow Transport Service
                      </Link>
                    </li>
                    <li>
                      <Link href="#" onClick={(e) => e.preventDefault()}>
                        <i className="fa-solid fa-chevrons-right" />
                        AS Transport Service
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>

              {/* CONTACT INFO */}
              <div
                className="col-xl-3 col-lg-4 col-md-4 ps-lg-5 wow fadeInUp"
                data-wow-delay="1s"
              >
                <div className="single-footer-widget">
                  <div className="widget-head">
                    <h5>Contact Info</h5>
                  </div>
                  <ul className="list-area">
                    <li>
                      <Link
                        target="_blank"
                        href="https://www.google.com/maps?ll=28.545654,77.084271&z=12&t=m&hl=en&gl=JP&mapclient=embed&cid=13113964979499734147"
                      >
                        <i className="fa-sharp fa-solid fa-location-dot" />
                        A-75, Road No. 4, Street No. 6, Mahipalpur Extn., New
                        Delhi 110037
                      </Link>
                    </li>
                    <li>
                      <Link href="mailto:info@jdmgroups.com">
                        <i className="fa-solid fa-envelope fst-italic" />
                        info@jdmgroups.com
                      </Link>
                    </li>
                    <li>
                      <Link href="tel:+9149707070">
                        <i className="fa-solid fa-phone-volume" />
                        +91-49707070-100
                      </Link>
                    </li>
                  </ul>

                  <div className="social-icon d-flex align-items-center">
                    <Link
                      href="https://www.facebook.com/profile.php?id=100090951694492"
                      target="_blank"
                    >
                      <i className="fab fa-facebook-f" />
                    </Link>
                    <Link href="https://x.com/JDMGroup" target="_blank">
                      <FontAwesomeIcon icon={faXTwitter} />
                    </Link>
                    <Link
                      href="https://www.instagram.com/we_jdm/"
                      target="_blank"
                    >
                      <i className="fab fa-instagram" />
                    </Link>
                    <Link
                      href="https://www.linkedin.com/company/27983246"
                      target="_blank"
                    >
                      <i className="fab fa-linkedin-in" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>
              © All Copyright {new Date().getFullYear()} by{" "}
              <Link href="/" className="fst-italic">
                <i className="fst-italic">JDM Group</i>
              </Link>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
