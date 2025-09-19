import React from "react";
import { useRoutes } from "react-router-dom";
import Footer from "./components/footer/Footer";
import Navigation from "./components/Navigation";
import Home from "./pages/Home";
import Blog from "./pages/Blog";
import Faq from "./pages/Faq";
import Contact from "./pages/Contact";
import BlogDetail from "./components/blogDetail/BlogDetail";
import BackOffice from "./pages/Backoffice";

function App() {
  const routes = useRoutes([
    { path: "/", element: <Home /> },
    { path: "/Blog", element: <Blog /> },
    {
      path: "/Blog/:id",
      element: <BlogDetail/>,
    },
    { path: "/Faq", element: <Faq /> },
    { path: "/Contact", element: <Contact /> },
    { path: "/Backoffice", element: <BackOffice /> },
  ]);

  return (
    <div className="app">
      <Navigation />
      {routes}
      <Footer title="COPYRIGHT 202 © CINESTAR | POWERED BY ROMETHEM E STUDIO" />
    </div>
  );
}

export default App;
