import Reveal from "../../components/reveal/Reveal";
import "./Greeting.css";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import Button from "../../components/button/Button";

import {greeting} from "../../portfolio";

export default function Greeting() {
  if (!greeting.displayGreeting) {
    return null;
  }
  return (
    <Reveal duration={1000} distance="40px">
      <div className="greet-main" id="greeting">
        <div className="greeting-main">
          <div className="greeting-text-div">
            <div>
              <h1 className= "greeting-text"> {" "} {greeting.title}{" "} </h1>
              {/* <h1 className={isDark ? "dark-mode greeting-text" : "greeting-text"} > {" "} {greeting.title}{" "} </h1> */}
              <p className= "greeting-text-p subTitle"> {greeting.subTitle} </p>
              {/* <p className={ isDark ? "dark-mode greeting-text-p" : "greeting-text-p subTitle" } > {greeting.subTitle} </p> */}
              <SocialMedia />
              <div className="button-greeting-div">
                <Button text="Contact me" href="#contact" />
                <Button
                  text="See my resume"
                  newTab={true}
                  href={greeting.resumeLink}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
