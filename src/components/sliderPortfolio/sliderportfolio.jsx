import styles from "./sliderportfolio.module.css";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Pagination,
  EffectCoverflow,
  Navigation,
  Autoplay,
} from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { useRef } from "react";

const SliderPortfolio = ({ images }) => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  return (
    <>
      <div className={styles.grey}>
        <div className={styles.portfoliotext}>
          <h3>PORTFOLIO</h3>
          <h2>UDVALGTE PROJEKTER</h2>
        </div>

        <div className={styles.sliderPortfolioContainer}>
          <Swiper
            effect="coverflow"
            spaceBetween={30}
            centeredSlides={true}
            slidesPerView={1.12}
            loop={images.length > 3}
            pagination={{ clickable: true }}
            modules={[Pagination, EffectCoverflow, Navigation, Autoplay]}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            onBeforeInit={(swiper) => {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
            }}
          >
            {images.map((item, index) => (
              <SwiperSlide key={index}>
                <div className={styles.imageCard}>
                  <img src={item} alt={`Portfolio ${index + 1}`} />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className={styles.navigationButtons}>
            <button ref={prevRef} className={styles.navButton}>
              &#8592;
            </button>
            <button ref={nextRef} className={styles.navButton}>
              &#8594;
            </button>
          </div>
        </div>

        <div className={styles.portfoliotextContainer}>
          <p>
            Her præsenterer vi et udvalg af de produktioner, vi er stolte af at
            have skabt. <br /> <br />
            Hvert projekt fortæller sin unikke historie og illustrerer vores
            ambition om at levere høj kvalitet, originalitet og visuel
            gennemslagskraft. <br /> <br />
            Gå på opdagelse, og lad dig inspirere af vores arbejde. 
          </p>
        </div>
      </div>
    </>
  );
};

export default SliderPortfolio;
