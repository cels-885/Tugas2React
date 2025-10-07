export default function Team() {
  return (
    <>
      <section className="py-5 bg-white">
        <div className="container">
          <div className="row justify-content-center text-center mb-4">
            <div className="col-12 col-lg-8 col-xxl-7 mx-auto">
              <span className="text-muted">Our Team</span>
              <h2 className="display-5 fw-bold">Meet the Team</h2>
              <p className="lead">
                Meet our dedicated team of professionals committed to delivering
                the best results with passion, creativity, and innovation.
              </p>
            </div>
          </div>

          <div className="row g-4">
            {/* Member 1 */}
            <div className="col-lg-6">
              <div className="card border-0 shadow-sm bg-light h-100">
                <div className="row g-0 align-items-center">
                  <div className="col-sm-5">
                    <img
                      alt="Team member"
                      className="img-fluid rounded-start"
                      src="https://randomuser.me/api/portraits/women/47.jpg"
                      style={{
                        height: "320px",
                        objectFit: "cover",
                        width: "100%",
                      }}
                    />
                  </div>
                  <div className="col-sm-7">
                    <div className="card-body mx-md-3">
                      <h5 className="fw-bold mb-1">Samantha Brooks</h5>
                      <div className="text-muted mb-3">Project Manager</div>
                      <p className="mb-4">
                        Skilled in coordinating diverse teams and ensuring
                        project milestones are achieved on time with excellence.
                      </p>
                      <div className="d-flex">
                        <a className="btn btn-sm me-2" href="#">
                          <i className="bi bi-facebook"></i>
                        </a>
                        <a className="btn btn-sm me-2" href="#">
                          <i className="bi bi-twitter"></i>
                        </a>
                        <a className="btn btn-sm" href="#">
                          <i className="bi bi-linkedin"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Member 2 */}
            <div className="col-lg-6">
              <div className="card border-0 shadow-sm bg-light h-100">
                <div className="row g-0 align-items-center">
                  <div className="col-sm-5">
                    <img
                      alt="Team member"
                      className="img-fluid rounded-start"
                      src="https://randomuser.me/api/portraits/men/53.jpg"
                      style={{
                        height: "320px",
                        objectFit: "cover",
                        width: "100%",
                      }}
                    />
                  </div>
                  <div className="col-sm-7">
                    <div className="card-body mx-md-3">
                      <h5 className="fw-bold mb-1">Daniel Carter</h5>
                      <div className="text-muted mb-3">Lead Developer</div>
                      <p className="mb-4">
                        Experienced developer with a passion for creating
                        efficient solutions and seamless digital experiences.
                      </p>
                      <div className="d-flex">
                        <a className="btn btn-sm me-2" href="#">
                          <i className="bi bi-facebook"></i>
                        </a>
                        <a className="btn btn-sm me-2" href="#">
                          <i className="bi bi-twitter"></i>
                        </a>
                        <a className="btn btn-sm" href="#">
                          <i className="bi bi-linkedin"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
