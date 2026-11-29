import Reveal from "../reveal/Reveal";
import "./EducationCard.css";
import type {educationInfo} from "../../portfolio";

export default function EducationCard({school}: {school: (typeof educationInfo)["schools"][number]}) {

  const GetDescBullets = ({descBullets}: {descBullets?: string[]}) => {
    return descBullets
      ? descBullets.map((item, i) => (
          <li key={i} className="subTitle">
            {item}
          </li>
        ))
      : null;
  };
  return (
    <div>
      <Reveal from="left" duration={1000}>
        <div className="education-card">
          <div>
            <img
              crossOrigin={"anonymous"}
              className="education-roundedimg"
              src={school.logo}
              alt={school.schoolName}
            />
          </div>
          <div className="education-card-right">
            <h5 className="education-text-school">{school.schoolName}</h5>

            <div className="education-text-details">
              <h5
                // className={
                //   isDark
                //     ? "dark-mode education-text-subHeader"
                //     : "education-text-subHeader"
                // }
                className="education-test-subHeader"
              >
                {school.subHeader}
              </h5>
              <p
                // className={`${
                //   isDark ? "dark-mode" : ""
                // } education-text-duration`}
                className="education-text-duration"
              >
                {school.duration}
              </p>
              <p className="education-text-desc">{school.desc}</p>
              <div className="education-text-bullets">
                <ul>
                  <GetDescBullets descBullets={school.descBullets} />
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
      <Reveal from="left" fade={false} duration={2000}>
        <div className="education-card-border"></div>
      </Reveal>
    </div>
  );
}
