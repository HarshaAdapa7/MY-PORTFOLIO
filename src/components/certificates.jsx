import { motion } from "framer-motion";
import { FiAward } from "react-icons/fi";
import Tilt from "react-parallax-tilt";

const certificatesData = [
  {
    title: "Generative AI & Cloud Computing Foundations",
    desc: "Completed a foundational program covering Generative AI concepts, cloud computing basics, real-world use cases, and responsible AI practices.",
    issuer: "Google Cloud",
  },
  {
    title: "Python for Data Science",
    desc: "Gained hands-on experience with Python for data analysis including NumPy, Pandas, data cleaning, exploratory data analysis, and basic visualizations.",
    issuer: "ISTDIO",
  },
  {
    title: "Microsoft Azure AI Fundamentals",
    desc: "Learned core AI concepts, Azure AI services, machine learning basics, and responsible AI principles using Microsoft Azure.",
    issuer: "Microsoft",
  },
  {
    title: "Full Stack Web Development",
    desc: "Built responsive web applications using HTML, CSS, JavaScript, and backend technologies, focusing on real-world development practices.",
    issuer: "GenZ",
  },
  {
    title: "Data Analysis & Visualization",
    desc: "Worked with structured datasets to analyze trends and create interactive dashboards using tools like Excel and Power BI.",
    issuer: "ISTDIO",
  },
  {
    title: "Java using DSA",
    desc: "Proficient in Java with a strong foundation in Data Structures and Algorithms, applying efficient problem-solving techniques to build optimized solutions.",
    issuer: "NPTEL",
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const cardVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80 } }
};

export default function Certificates() {
  return (
    <motion.section
      id="certificates"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      <h2>Certificates & Achievements</h2>

      <div className="grid-container">
        {certificatesData.map((cert, index) => (
          <motion.div variants={cardVariant} key={index} style={{ height: "100%" }}>
            <Tilt 
              tiltMaxAngleX={8} 
              tiltMaxAngleY={8} 
              glareEnable={true} 
              glareMaxOpacity={0.15} 
              glareColor="#c084fc" 
              glarePosition="all"
              scale={1.02}
              transitionSpeed={400}
              style={{ height: "100%" }}
            >
              <div className="card" style={{ height: "100%" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                  <FiAward style={{ color: "#22d3ee", fontSize: "24px" }} />
                  <h3 style={{ margin: 0, fontSize: "18px" }}>{cert.title}</h3>
                </div>
                <p>{cert.desc}</p>
                <div className="card-footer" style={{ marginTop: "16px" }}>
                  <span className="issuer tag" style={{ background: "rgba(168, 85, 247, 0.1)", borderColor: "rgba(168, 85, 247, 0.3)", color: "#c084fc" }}>
                    {cert.issuer}
                  </span>
                </div>
              </div>
            </Tilt>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
