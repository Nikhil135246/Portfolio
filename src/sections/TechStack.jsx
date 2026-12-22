import { lazy } from "react";
import { useMediaQuery } from "react-responsive";
import TitleHeader from "../components/TitleHeader";
import { techStackIcons } from "../constants";
import Lazy3D from "../components/Lazy3D";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const TechIcon = lazy(() => import("../components/Models/TechLogos/TechIcon"));

const StaticIcon = ({ icon }) => (
  <img src={icon.imgPath} alt={icon.name} loading="lazy" className="md:size-32 size-20 object-contain" />
);

const TechStack = () => {
  const isMobile = useMediaQuery({ maxWidth: 767 });

  useGSAP(() => {
    gsap.fromTo(
      ".tech-card",
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.inOut",
        stagger: 0.2,
        scrollTrigger: {
          trigger: "#skills",
          start: "top center",
        },
      },
    );
  });

  return (
    <div id="skills" className="section-padding flex-center">
      <div className="w-full h-full md:px-10">
        <TitleHeader
          title="My Preferred Tech Stack"
          sub={"🤝The Skills I Bring to the Table"}
        />
        <div className="tech-grid">
          {/* loop throw the items  */}
          {techStackIcons.map((icon) => (
            <div
              key={icon.name}
              className="card-border tech-card max-md:last:col-span-2 overflow-hidden group xl:rounded-full rounded-lg"
            >
              <div className="tech-card-animated-bg " />
              <div className="tech-card-content">
                <div className="tech-icon-wrapper ">
                  {/* five live 3D canvases are too heavy for phones */}
                  {isMobile ? (
                    <StaticIcon icon={icon} />
                  ) : (
                    <Lazy3D fallback={<StaticIcon icon={icon} />}>
                      {(frameloop) => <TechIcon model={icon} frameloop={frameloop} />}
                    </Lazy3D>
                  )}
                </div>
                <div className="padding-x w-full"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TechStack;
