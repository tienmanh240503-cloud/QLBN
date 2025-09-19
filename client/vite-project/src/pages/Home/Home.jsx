import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Home.css";
import banner1 from "../../images/banner1.jpg";
import banner2 from "../../images/banner2.jpg";

const Home = () => {
  return (
    <div className="home-container">
      {/* Banner Carousel */}
      <div id="homeCarousel" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src={banner1} className="d-block w-100" alt="Banner 1" />
          </div>
          <div className="carousel-item">
            <img src={banner2} className="d-block w-100" alt="Banner 2" />
          </div>
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#homeCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#homeCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      {/* Why choose us */}
      <div className="container text-center my-5 why-choose-us">
        <h2 className="fw-bold mb-4">Vì sao nên chọn bệnh viện chúng tôi?</h2>
        <div className="row g-4 justify-content-center">
          {[1, 2, 3].map((i) => (
            <div className="col-md-3" key={i}>
              <div className="card h-100 border-primary text-center p-3">
                <div className="card-body">
                  <div className="mb-2">
                    <span style={{ fontSize: "2rem", color: "#00B5F1" }}>❤️</span>
                  </div>
                  <h5 className="card-title">Chăm sóc tận tâm</h5>
                  <p className="card-text">
                    Đội ngũ y bác sĩ luôn đặt bệnh nhân làm trung tâm
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
