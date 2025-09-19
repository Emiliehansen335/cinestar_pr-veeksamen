import { Swiper, SwiperSlide,  } from 'swiper/react';
import {Pagination, EffectCoverflow, Navigation, Autoplay} from "swiper/modules"
import 'swiper/css';
import "swiper/css/pagination"
import "swiper/css/navigation"
import styles from "./testimonial.module.css"
import { FaStar } from "react-icons/fa";
import { useRef } from 'react';
import { useFetchTestimonial } from '../../hooks/useFetchTestimonial';


const Testimonial = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const { testimonials, isLoading, error } = useFetchTestimonial();

  return (
    <div className={styles.wrapper}>
      <div className={styles.txtWrapper}>
        <h3 className={styles.orange}>UDTALELSER</h3>
        <h2>HVAD SIGER VORES SAMARBEJDSPARTNERE OM OS?</h2>
        <div>
        <p>“Cinestar er en fantastisk samarbejdspartner, der formår at kombinere kreativitet med professionalisme. Deres evne til at skabe unikke og engagerende produktioner er imponerende, og resultatet taler altid for sig selv.”</p>
        </div>
      </div>
      <div className={styles.sliderContainer}>
        {isLoading && <p>Indlæser anmeldelser...</p>}
        {error && <p>Der opstod en fejl: {error}</p>}

        {!isLoading && testimonials.length > 0 && (
          <Swiper
            effect="coverflow"
            spaceBetween={30}
            centeredSlides={true}
            slidesPerView={1.12}
            loop={testimonials.length > 3}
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
            {testimonials.map((item) => (
              <SwiperSlide key={item._id}>
                <div className={styles.reviewCard}>
                  <p className={styles.star}>
                    {[...Array(item.rating)].map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </p>
                  <p>“{item.text}”</p>
                  <div>
                    <h2 className={styles.orange}>{item.name}</h2>
                    <p>{item.position}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>
    </div>
  );
};

export default Testimonial;

