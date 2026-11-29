import {useEffect, useRef, useState} from "react";
import "./ExperienceCard.css";
import {getColorSync} from "colorthief";
import type {workExperiences} from "../../portfolio";

export default function ExperienceCard({cardInfo}: {cardInfo: (typeof workExperiences)["experience"][number]}) {
// export default function ExperienceCard({cardInfo, isDark}) {
  const [colorArrays, setColorArrays] = useState<number[]>();
  const imgRef = useRef<HTMLImageElement>(null);

  function getColorArrays() {
    if (!imgRef.current) return;
    // "rgb" reproduces the banner colours of the previous colorthief 2 release.
    setColorArrays(getColorSync(imgRef.current, {colorSpace: "rgb"})?.array());
  }

  // The prerendered logo can finish loading before React attaches onLoad.
  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth) getColorArrays();
  }, []);

  function rgb(values?: number[]) {
    return typeof values === "undefined"
      ? undefined
      : "rgb(" + values.join(", ") + ")";
  }

  const GetDescBullets = ({descBullets}: {descBullets?: string[]}) => {
    // ({descBullets, isDark})
    return descBullets
      ? descBullets.map((item, i) => (
          <li
            key={i}
            className="subTitle"
            // {isDark ? "subTitle dark-mode-text" : "subTitle"}
          >
            {item}
            <br/>
            <br/>
          </li>
        ))
      : null;
  };

  return (
    <div className= "experience-card">
    {/* <div className={isDark ? "experience-card-dark" : "experience-card"}> */}
      <div style={{background: rgb(colorArrays)}} className="experience-banner">
        <div className="experience-blurred_div"></div>
        <div className="experience-div-company">
          <h5 className="experience-text-company">{cardInfo.company}</h5>
        </div>

        <img
          crossOrigin={"anonymous"}
          ref={imgRef}
          className="experience-roundedimg"
          src={cardInfo.companylogo}
          alt={cardInfo.company}
          onLoad={() => getColorArrays()}
        />
      </div>
      <div className="experience-text-details">
        <h5
          className= "experience-text-role" 
          // className={ isDark ? "experience-text-role dark-mode-text" : "experience-text-role" }
        >
          {cardInfo.role}
        </h5>
        <h5
          className= "experience-text-date" 
          // className={ isDark ? "experience-text-date dark-mode-text" : "experience-text-date" }
        >
          {cardInfo.date}
        </h5>
        <p
          className="subTitle experience-text-desc" 
          // className={ isDark ? "subTitle experience-text-desc dark-mode-text" : "subTitle experience-text-desc" }
        >
          {cardInfo.desc}
        </p>
        <ul>
          <GetDescBullets descBullets={cardInfo.descBullets}/>
          {/* <GetDescBullets descBullets={cardInfo.descBullets} isDark={isDark}/> */}
        </ul>
      </div>
    </div>
  );
}
