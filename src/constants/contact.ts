import type { IconType } from "react-icons";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";

export interface ContactItem {
  id: string;
  href?: string;
  label: string;
  icon: IconType;
}

export const CONTACT: ContactItem[] = [
  {
    id: "phone",
    href: "tel:+201000000000",
    label: "+20 100 000 0000",
    icon: FiPhone,
  },
  {
    id: "email",
    href: "mailto:info@elysia.com",
    label: "info@elysia.com",
    icon: FiMail,
  },
  {
    id: "address",
    label: "Cairo, Egypt",
    icon: FiMapPin,
  },
];
