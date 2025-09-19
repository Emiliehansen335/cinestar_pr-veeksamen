import ContactForm from "../components/formContact/formContact";
import Header from "../components/Header/Header";
import SectionIdea from "../components/sectionIdea/sectionIdea";


const Contact = () => {
  return (
    <div>
      <Header
        title="KONTAKT"
        subTitle={<>Forside /</>}
        subTitle2={<>KONTAKT</>}
        headerImg={"/images/studio.jpg"}
      />
      <ContactForm />
      <SectionIdea />
    </div>
  );
};

export default Contact;
