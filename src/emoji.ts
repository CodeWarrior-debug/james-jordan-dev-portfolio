import easyEmoji from "react-easy-emoji";

// The library's default URL takes its protocol from `location`, which differs between
// the prerender and the browser and breaks hydration. A full https URL is the same in both.
const options = { baseUrl: "https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/" };

export default function emoji(input: string) {
  return easyEmoji(input, options);
}
