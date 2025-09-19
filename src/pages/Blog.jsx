import BlogPosts from "../components/blogPosts/BlogPosts";
import Header from "../components/Header/Header";
import SectionIdea from "../components/sectionIdea/sectionIdea";
import SubscriberForm from "../components/subscribeBlog/subscribeBlog";


const Blog = () => {
  return (
    <div>
      <Header
        title="BLOG ARKIV"
        subTitle={
          <>
            Forside /
          </>
        }
        subTitle2={
          <>
          BLOG ARKIV
          </>
        }
        headerImg={"/images/studio.jpg"}
      />
      <BlogPosts/>
      <SubscriberForm/>

      <SectionIdea />
    </div>
  );
};

export default Blog;
