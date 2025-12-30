import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Surya Vamsi Karaka | Data Analyst & Engineer</title>
        <meta 
          name="description" 
          content="Data Analyst with expertise in Python, SQL, PySpark, Databricks, and AWS Cloud. Building scalable data pipelines and delivering actionable insights." 
        />
        <meta name="keywords" content="Data Analyst, Data Engineer, Python, SQL, PySpark, Databricks, AWS, Business Intelligence, ETL" />
        <meta name="author" content="Surya Vamsi Karaka" />
        <meta property="og:title" content="Surya Vamsi Karaka | Data Analyst & Engineer" />
        <meta property="og:description" content="Data Analyst with expertise in Python, SQL, PySpark, Databricks, and AWS Cloud." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://suryavamsi.dev" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
