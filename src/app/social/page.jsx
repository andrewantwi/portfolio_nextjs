import Link from "next/link";
import { FaGithub, FaLinkedin, FaTwitter, FaYoutube } from "react-icons/fa";

const socials = [
  {
    name: "GitHub",
    icon: <FaGithub />,
    url: "https://github.com/andrewantwi",
  },
  {
    name: "LinkedIn",
    icon: <FaLinkedin />,
    url: "https://www.linkedin.com/in/andrew-antwi",
  },
  { name: "Twitter", icon: <FaTwitter />, url: "" },
  { name: "YouTube", icon: <FaYoutube />, url: "" },
];

const Socials = ({ containerStyles, iconStyles }) => {
  return (
    <div className={`flex items-center gap-4 ${containerStyles}`}>
      {socials.map((social) => (
        <Link key={social.name} href={social.url} className={iconStyles}>
          {social.icon}
        </Link>
      ))}
    </div>
  );
};

export default Socials;
