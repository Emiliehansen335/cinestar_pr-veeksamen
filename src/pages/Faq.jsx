import FaqSection from "../components/faqSection/FaqSection";
import Header from "../components/Header/Header";
import SectionIdea from "../components/sectionIdea/sectionIdea";

const Faq = () => {
  return (
    <div>
      <Header
        title="FAQ"
        subTitle={<>Forside /</>}
        subTitle2={<>FAQ</>}
        headerImg={"/images/studio.jpg"}
      />
      <FaqSection/>
      <SectionIdea />
    </div>
  );
};

export default Faq;
