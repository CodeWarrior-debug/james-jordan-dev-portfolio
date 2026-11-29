import { Suspense, lazy, useEffect, useState } from "react";
import type { Profile as ProfileData } from "../../components/githubProfileCard/GithubProfileCard";
import { openSource } from "../../portfolio";
import Contact from "../contact/Contact";
import Loading from "../loading/Loading";

const GithubProfileCard = lazy(() => import("../../components/githubProfileCard/GithubProfileCard"));

export default function Profile() {
  // null until profile.json loads, so the prerendered page shows the contact section.
  const [prof, setProf] = useState<ProfileData | null>(null);

  useEffect(() => {
    if (openSource.showGithubProfile !== "true") return;
    // Deliberately root-relative, as before: on the project Pages URL this 404s and
    // the contact section is shown. Using BASE_URL here would switch on the profile card.
    fetch("/profile.json")
      .then((result) => {
        if (!result.ok) throw result;
        return result.json();
      })
      .then((response) => setProf(response.data.user))
      .catch((error) => {
        console.log("Because of this error, contact section has reverted to default");
        console.error(error);
      });
  }, []);

  if (openSource.display && openSource.showGithubProfile === "true" && prof) {
    return (
      <Suspense fallback={<Loading />}>
        <GithubProfileCard prof={prof} />
      </Suspense>
    );
  }
  return <Contact />;
}
