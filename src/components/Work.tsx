import { useState, useCallback } from "react";
import "./styles/Work.css";

const projects = [
  {
    title: "Solid Starters",
    category: "Low-Code Platform",
    tools: "Angular, Next.js, NestJS, MongoDB",
    image: "/images/Solidx.png",
  },
  {
    title: "Radix",
    category: "E-Commerce",
    tools: "Angular, Next.js, NestJS, CMS",
    image: "/images/radix.png",
  },
  {
    title: "Bond Cancellation",
    category: "Import-Export Automation",
    tools: "Angular, Next.js, NestJS, Workflows",
    image: "/images/bond.png",
  },
  {
    title: "Sapphire",
    category: "CRM Platform",
    tools: "AngularJS, NestJS, PostgreSQL",
    image: "/images/sapphire.png",
  },
  {
    title: "Mpro",
    category: "Insurance Platform",
    tools: "React.js, Node.js, Microservices",
    image: "/images/Maxlife.png",
  },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback((index: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex(index);
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating]);

  return (
    <div className="work-section" id="work">
      {/* <h2>
        My <span>Work</span>
      </h2> */}

      <div className="carousel-wrapper">

        <div className="carousel-track-container">
          <div
            className="carousel-track"
            style={{
              transform: `translateX(-${currentIndex * 100}%)`,
            }}
          >
            {/* {projects.map((project, index) => (
              <div className="carousel-slide" key={index}>
                <div className="carousel-content">

                  <div className="carousel-info">
                    <h3>0{index + 1}</h3>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                    <p>{project.tools}</p>
                  </div>

                  <div className="carousel-image-wrapper">
                    <img src={project.image} alt={project.title} />
                  </div>

                </div>
              </div>
            ))} */}
          </div>
        </div>

        <div className="carousel-dots">
          {projects.map((_, index) => (
            <button
              key={index}
              className={`carousel-dot ${
                index === currentIndex ? "carousel-dot-active" : ""
              }`}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>

      </div>
    </div>
  );
};

export default Work;