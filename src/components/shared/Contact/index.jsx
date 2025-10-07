export default function Contact() {
  return (
    <>
      <section className="py-5 bg-light">
        <div className="container-fluid p-lg-0">
          <div className="row g-0 align-items-center">
            <div className="col-lg-6 p-5">
              <div className="col-lg-9 mx-auto">
                <span className="text-muted">Let's Talk</span>
                <h2 className="display-5 fw-bold mb-3">Contact Us</h2>
                <p className="lead mb-4">
                  Have a question or a project idea? Get in touch with our team
                  and we’ll get back to you as soon as possible.
                </p>
                <form>
                  <div className="mb-3">
                    <input
                      type="text"
                      className="form-control bg-white"
                      placeholder="Your name"
                    />
                  </div>
                  <div className="mb-3">
                    <input
                      type="email"
                      className="form-control bg-white"
                      placeholder="Your email"
                    />
                  </div>
                  <div className="mb-3">
                    <textarea
                      className="form-control bg-white"
                      rows="4"
                      placeholder="Your message"
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary px-4 py-2 fw-semibold"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>

            <div className="col-lg-6">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15829.275534543325!2d112.72839665!3d-7.3180307!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7fb7081be4f83%3A0xa9c00ebea3e64b3d!2sUniversitas%20Negeri%20Surabaya%20-%20Kampus%201!5e0!3m2!1sid!2sid!4v1759861702824!5m2!1sid!2sid"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Map of Universitas Negeri Surabaya"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
