function Alumni() {
  return (
    <main className="main alumni-page">
      {/* Page Title */}
      <div
        className="page-title dark-background"
        style={{ backgroundImage: "url(/assets/img/person/33.jpg)" }}
      >
        <div className="container position-relative">
          <h1>Alumni</h1>
          <nav className="breadcrumbs">
            <ol>
              <li><a href="/">Home</a></li>
              <li className="current">Alumni</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Alumni Section */}
      <section id="alumni" className="alumni section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="alumni-hero">
            <div className="row align-items-center">
              <div className="col-lg-7" data-aos="fade-up" data-aos-delay="200">
                <div className="hero-content">
                  <span className="alumni-badge">Alumni Community</span>
                  <h2>Welcome to Alumni Associations</h2>
                  <p>
                    Pharos University aspires to develop the alumni's
                    professional competence and skills and qualify them
                    for the labour market needs...
                  </p>
                  <div className="alumni-metrics">
                    <a href="#" className="metric-btn">
                      <div className="counter">Vision And Mission</div>
                    </a>
                    <a href="#" className="metric-btn">
                      <div className="counter">Our Responsibility</div>
                    </a>
                    <a href="#" className="metric-btn">
                      <div className="counter">Graduate Date Application</div>
                    </a>
                  </div>
                  <a href="#" className="btn btn-discover">Contact Us</a>
                </div>
              </div>
              <div className="col-lg-5" data-aos="zoom-in" data-aos-delay="300">
                <div className="hero-image-wrapper">
                  <img
                    src="/assets/img/person/11.jpg"
                    alt="Alumni Network"
                    className="img-fluid"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Carousel Example (shortened) */}
          <div id="alumniCarousel" className="carousel slide" data-bs-ride="carousel">
            <div className="carousel-inner">
              <div className="carousel-item active">
                <div className="notable-alumni">
                  <div className="section-header text-center">
                    <h3>News</h3>
                  </div>
                  <div className="row">
                    <div className="col-lg-4 col-md-6">
                      <div className="alumni-profile">
                        <div className="profile-img">
                          <img src="/assets/img/person/22.jpg" alt="Alumni" className="img-fluid" />
                        </div>
                        <div className="profile-body">
                          <h4 style={{ textAlign: "center" }}>Graduates Meeting</h4>
                        </div>
                        <div className="achievement-badge">
                          <i className="bi bi-award"></i>
                          <span>Posted On December 28, 2021</span>
                        </div>
                      </div>
                    </div>
                    {/* باقي الكروت نفس النظام */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Alumni;
