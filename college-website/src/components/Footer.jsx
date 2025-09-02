import React from "react";
import './HeaderFooter.css';


const Footer = () => {
  return (
    <>
      {/* Footer الرئيسي */}
      <footer id="footer" className="footer position-relative dark-background">
        <div className="container footer-top">
          <div className="row gy-4">
            {/* العمود الأول: معلومات الجامعة */}
            <div className="col-lg-4 col-md-6 footer-about">
              <a href="/" className="logo d-flex align-items-center">
                <span className="sitename">Pharos University</span>
              </a>
              <div className="footer-contact pt-3">
                <p>
                  Pharos University, Canal El Mahmoudia Street, beside Green
                  Plaza Complex.
                </p>
                <p className="mt-3">
                  <strong>Phone:</strong> <span>+(203) 3877700</span>
                </p>
                <p>
                  <strong>Email:</strong> <span>info@pua.edu.eg</span>
                </p>
              </div>
              <div className="social-links d-flex mt-4">
                <a href="#"><i className="bi bi-twitter-x"></i></a>
                <a href="#"><i className="bi bi-facebook"></i></a>
                <a href="#"><i className="bi bi-instagram"></i></a>
                <a href="#"><i className="bi bi-linkedin"></i></a>
              </div>
            </div>

            {/* العمود الثاني: Student Help */}
            <div className="col-lg-2 col-md-3 footer-links">
              <h4>Student Help</h4>
              <ul>
                <li><a href="#">Academic Rules</a></li>
                <li><a href="#">Campus Activities</a></li>
                <li><a href="#">Campus Life</a></li>
              </ul>
            </div>

            {/* العمود الثالث: Resources */}
            <div className="col-lg-2 col-md-3 footer-links">
              <h4>Resources</h4>
              <ul>
                <li><a href="#">Media Gallery</a></li>
                <li><a href="#">Useful links</a></li>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Brochure</a></li>
                <li><a href="#">Academic Calendar</a></li>
              </ul>
            </div>

            {/* العمود الرابع: الخريطة */}
            <div className="col-lg-4 col-md-6 footer-map">
              <h4>Find Us</h4>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3412.537002050589!2d29.957722409709685!3d31.205848574252546!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14f5c4a354dcec61%3A0x6aa3847bf78e707d!2sPharos%20University%20in%20Alexandria%20(PUA)!5e0!3m2!1sen!2seg!4v1755023536749!5m2!1sen!2seg"
                width="100%"
                height="250"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Pharos University Location"
              />
            </div>
          </div>
        </div>
      </footer>

      {/* Footer الصغير */}
      <footer style={{ padding: "20px 0", textAlign: "center", marginTop: "40px" }}>
        <div className="container">
          <p style={{ margin: "5px 0" }}>
            this website created by <strong>Nour Walid , Mariem Mohamed , Mariem Osama , Mariem Wael</strong>
          </p>
          <p style={{ margin: "5px 0" }}>
            the mentor: <strong>eng yasser </strong>
          </p>
          <p style={{ margin: "5px 0" }}>
            the academy: <strong>Arabin Academy</strong>
          </p>
          <p style={{ marginTop: "15px", fontSize: "14px", opacity: 0.8 }}>
            © 2025 جميع الحقوق محفوظة
          </p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
