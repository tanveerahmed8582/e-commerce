import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import About from "../Components/About";
import BrandSlider from "../Components/BrandSlider";
import Maincategory from "../Components/MaincategorySlider";
import Products from "../Components/Products";
import ProductSlider from "../Components/ProductSlider";
import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <>
      <section id="hero" className="hero">
        <Swiper
          className="mySwiper"
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop={true}
        >
          <SwiperSlide className="hero-slider-one">
            <div className="container">
              <div className="col-lg-6">
                <div className="wrapper-section" data-aos="fade-up">
                  <div className="wrapper-info">
                    <h5 className="wrapper-subtitle text-light">
                      UP TO <span className="wrapper-inner-title">70%</span> OFF
                    </h5>
                    <h4 className="wrapper-details text-light">
                      Shop the Latest Men’s Fashion Essentials Crafted for
                      Style, Durability, and All-Day Comfort
                    </h4>
                    <Link to="/shop?mc=Male" className="shop-btn">
                      Shop Now
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide className="hero-slider-two">
            <div className="container">
              <div className="col-lg-6">
                <div className="wrapper-section">
                  <div className="wrapper-info">
                    <h5 className="wrapper-subtitle">
                      UP TO <span className="wrapper-inner-title">70%</span> OFF
                    </h5>
                    <h4 className="wrapper-details">
                      Discover Elegant Women’s Fashion Designed to Celebrate
                      Your Style, Confidence, and Everyday Comfort
                    </h4>
                    <Link to="/shop?mc=Female" className="shop-btn">
                      Shop Now
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide className="hero-slider-three">
            <div className="container">
              <div className="col-lg-6">
                <div className="wrapper-section">
                  <div className="wrapper-info">
                    <h5 className="wrapper-subtitle text-light">
                      UP TO <span className="wrapper-inner-title">70%</span> OFF
                    </h5>
                    <h4 className="wrapper-details text-light">
                      Cute, Colorful, and Comfy Styles Designed for Kids’ Fun,
                      Play, and Everyday Adventures
                    </h4>
                    <Link to="/shop?mc=Kids" className="shop-btn">
                      Shop Now
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="hero-slider-four">
            <div className="container">
              <div className="col-lg-6">
                <div className="wrapper-section">
                  <div className="wrapper-info">
                    <h5 className="wrapper-subtitle text-light">
                      UP TO <span className="wrapper-inner-title">70%</span> OFF
                    </h5>
                    <h4 className="wrapper-details text-light">
                      Upgrade Your Tech Life with the Latest Electronics Built
                      for Speed, Power, and Performance
                    </h4>
                    <Link to="/shop?mc=Furniture" className="shop-btn">
                      Shop Now
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="hero-slider-five">
            <div className="container">
              <div className="col-lg-6">
                <div className="wrapper-section">
                  <div className="wrapper-info">
                    <h5 className="wrapper-subtitle">
                      UP TO <span className="wrapper-inner-title">70%</span> OFF
                    </h5>
                    <h4 className="wrapper-details">
                      Upgrade Your Home with Stylish Furniture Designed for
                      Comfort, Durability, and Modern Living
                    </h4>
                    <Link to="/shop?mc=Electronics" className="shop-btn">
                      Shop Now
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </section>

      <section className="product fashion-style">
        <div className="container">
          <div className="style-section">
            <div className="row gy-4 gx-5 gy-lg-0">
              <div className="col-lg-6">
                <div
                  className="product-wrapper wrapper-one"
                  data-aos="fade-right"
                >
                  <div className="wrapper-info">
                    <span className="wrapper-subtitle">NEW STYLE</span>
                    <h4 className="wrapper-details">
                      Get 65% Offer
                      <span className="wrapper-inner-title">
                        & Make New
                      </span>{" "}
                      Fusion.
                    </h4>
                    <a href="product-sidebar.html" className="shop-btn">
                      Shop Now
                      <span>
                        <svg
                          width="8"
                          height="14"
                          viewBox="0 0 8 14"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <rect
                            x="1.45312"
                            y="0.914062"
                            width="9.25346"
                            height="2.05632"
                            transform="rotate(45 1.45312 0.914062)"
                          />
                          <rect
                            x="8"
                            y="7.45703"
                            width="9.25346"
                            height="2.05632"
                            transform="rotate(135 8 7.45703)"
                          />
                        </svg>
                      </span>
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="product-wrapper wrapper-two" data-aos="fade-up">
                  <div className="wrapper-info">
                    <span className="wrapper-subtitle">Mega OFFER</span>
                    <h4 className="wrapper-details">
                      Make your New
                      <span className="wrapper-inner-title">
                        Styles with Our
                      </span>
                      Products
                    </h4>
                    <a href="product-sidebar.html" className="shop-btn">
                      Shop Now
                      <span>
                        <svg
                          width="8"
                          height="14"
                          viewBox="0 0 8 14"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <rect
                            x="1.45312"
                            y="0.914062"
                            width="9.25346"
                            height="2.05632"
                            transform="rotate(45 1.45312 0.914062)"
                          />
                          <rect
                            x="8"
                            y="7.45703"
                            width="9.25346"
                            height="2.05632"
                            transform="rotate(135 8 7.45703)"
                          />
                        </svg>
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <About />
      <Maincategory />
      <ProductSlider />
      <BrandSlider />
      <Products />
      <Products />
    </>
  );
};
export default HomePage;
