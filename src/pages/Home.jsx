import Testimonial from "../components/testimonial/Testimonial";
import PageHeader from "../components/pageHeader/pageHeader";
import SliderPortfolio from "../components/sliderPortfolio/sliderportfolio";
import SectionStudio from "../components/sectionStudio/sectionStudio";
import SectionService from "../components/sectionService/sectionService";
import SectionIdea from "../components/sectionIdea/sectionIdea";
import SectionStory from "../components/sectionStory/sectionStory";
import SectionContact from "../components/sectionContact/sectionContact";
import BlogSection from "../components/blogSection/blogSection";

const images = [
  "../../images/daughter_mom.jpg",
  "../../images/school_life.jpg",
  "../../images/into_your_heart.jpg",
];

const Home = () => {

  return (
    <div>
      <PageHeader
        title="CINESTAR STUDIO"
        subtitle="FILM & TV"
        text="PRODUKTION"
      />
      <SectionStudio />
      <SliderPortfolio images={images} />
      <SectionService />
      <SectionStory/>
      <Testimonial />
      <SectionContact/>
      <BlogSection/>
      <SectionIdea />
    </div>
  );
};

export default Home;
