import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";

const skillsData = [
  { category: "Frontend", items: ["React", "HTML5", "CSS3", "JavaScript", "TypeScript", "Tailwind CSS", "Bootstrap"] },
  { category: "Backend", items: ["Node.js", "Express.js", "Python", "Java", "REST APIs"] },
  { category: "Data Science & AI", items: ["NumPy", "Pandas", "Matplotlib", "Seaborn", "Azure AI", "NLP", "Machine Learning"] },
  { category: "Tools & Analytics", items: ["Git", "GitHub", "Excel", "Power BI", "Postman"] }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 100 } }
};

export default function Skills() {
  return (
    <motion.section
      id="skills"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <h2>My Skills</h2>
      
      <div className="grid-container" style={{ gap: "20px" }}>
        {skillsData.map((skillGroup, index) => (
          <motion.div variants={itemVariants} key={index} style={{ height: "100%" }}>
            <Tilt 
              tiltMaxAngleX={10} 
              tiltMaxAngleY={10} 
              glareEnable={true} 
              glareMaxOpacity={0.1} 
              glareColor="#ffffff"
              scale={1.03}
              transitionSpeed={400}
              style={{ height: "100%" }}
            >
              <div className="card" style={{ padding: "24px", height: "100%" }}>
                <h3 style={{ fontSize: "20px", marginBottom: "16px" }}>{skillGroup.category}</h3>
                <div className="tags" style={{ margin: 0 }}>
                  {skillGroup.items.map((item, i) => (
                    <span className="tag" key={i}>{item}</span>
                  ))}
                </div>
              </div>
            </Tilt>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}