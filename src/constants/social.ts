import type { IconType } from "react-icons";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPinterestP,
  FaXTwitter,
} from "react-icons/fa6";

type SocialLink = {
  id: string;
  label: string;
  href: string;
  icon: IconType;
};

export const SOCIAL_LINKS = [
  {
    id: "facebook",
    label: "Facebook",
    href: "https://facebook.com/",
    icon: FaFacebookF,
  },
  { id: "x", label: "X", href: "https://x.com/", icon: FaXTwitter },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://instagram.com/",
    icon: FaInstagram,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://linkedin.com/",
    icon: FaLinkedinIn,
  },
  {
    id: "pinterest",
    label: "Pinterest",
    href: "https://pinterest.com/",
    icon: FaPinterestP,
  },
] as const satisfies readonly SocialLink[];
