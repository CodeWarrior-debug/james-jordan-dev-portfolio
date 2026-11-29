import "./Contact.css";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import { contactInfo} from "../../portfolio";
import Reveal from "../../components/reveal/Reveal";

export default function Contact() {
  return (
    <Reveal duration={1000} distance="20px">
      <div className="main contact-margin-top" id="contact">
        <div className="contact-div-main">
          <div className="contact-header">
            <h1 className="heading contact-title">{contactInfo.title}</h1>
            <p className= "subTitle contact-subtitle"> {contactInfo.subtitle} </p>
            {/* <p className={ isDark ? "dark-mode contact-subtitle" : "subTitle contact-subtitle" } > {contactInfo.subtitle} </p> */}
            <div
              className="contact-text-div"
                // isDark ? "dark-mode contact-text-div" : "contact-text-div"
            >
              <a
                className="contact-detail-email"
                href={"mailto:" + contactInfo.email_address}
              >
                {contactInfo.email_address}
              </a>
              <br />
              <br />
              <SocialMedia />
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
