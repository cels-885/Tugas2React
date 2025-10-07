export default function Hero() {
  return (
    <>
      <div className="container my-5">
        <div className="row p-4 pb-0 pe-lg-0 pt-lg-5 align-items-center rounded-4 border shadow-lg bg-light">
          <div className="col-lg-7 p-3 p-lg-5 pt-lg-3 text-start">
            <h1 className="display-5 fw-bold lh-1 text-body-emphasis">
              “The Psychology of Money”
            </h1>
            <p className="lead text-secondary mt-3">
              19 kisah tentang bagaimana manusia berpikir tentang uang — dan
              cara pandang itu bisa membantu kamu membuat keputusan finansial
              yang lebih bijak.
            </p>
            <div className="d-grid gap-2 d-md-flex justify-content-md-start mt-4 mb-4 mb-lg-3">
              <button
                type="button"
                className="btn btn-primary btn-lg px-4 me-md-2 fw-bold"
              >
                Beli Sekarang
              </button>
              <button
                type="button"
                className="btn btn-outline-secondary btn-lg px-4"
              >
                Lihat Detail
              </button>
            </div>
            <p className="text-muted mt-2 small">
              Penulis: Morgan Housel | Genre: Financial Education
            </p>
          </div>

          <div className="col-lg-4 offset-lg-1 p-0 overflow-hidden shadow-lg rounded-4">
            <img
              className="rounded-4"
              src="https://images-na.ssl-images-amazon.com/images/I/71aG+xDKSYL.jpg"
              alt="The Psychology of Money book cover"
              width="100%"
            />
          </div>
        </div>
      </div>
    </>
  );
}
