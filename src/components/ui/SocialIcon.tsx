import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
} from "react-icons/fa";

import { MdEmail } from "react-icons/md";

type Props = {
  icon: string;
};

export default function SocialIcon({ icon }: Props) {
  switch (icon) {
    case "github":
      return <FaGithub size={22} />;

    case "linkedin":
      return <FaLinkedin size={22} />;

    case "facebook":
      return <FaFacebook size={22} />;

    case "email":
      return <MdEmail size={22} />;

    default:
      return null;
  }
}