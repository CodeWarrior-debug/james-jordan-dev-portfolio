import Header from "../components/header";
import Greeting from "./greeting/Greeting";
import Skills from "./skills/Skills";
import StackProgress from "./skillProgress/skillProgress";
import WorkExperience from "./workExperience/WorkExperience";
import StartupProject from "./StartupProjects/StartupProject";
import Footer from "../components/footer/Footer";
import Education from "./education/Education";
import Top from "./topbutton/Top";
import "./Main.css";
import Profile from "./profile/Profile";

// Dark mode is not implemented. The earlier commented-out attempts are in git history.
export default function Main() {
  return (
    <div>
      <Header />
      <Greeting />
      <Skills />
      <StackProgress />
      <Education />
      <WorkExperience />
      {/* <Projects /> */}
      <StartupProject />
      <Profile />
      <Footer />
      <Top />
    </div>
  );
}
