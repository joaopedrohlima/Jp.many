// import Instagram from "../components/icons/Instagram.astro";
// import { Icon } from "astro-icon/components";

type contactItem = {
  url: string;
  icon: string;
  label: string;
  value: string;
};

export const contacts: contactItem[] = [
  {
    url: "mailto:jpemanywebsites@gmail.com",
    icon: "lucide:mail",
    label: "E-mail",
    value: "jpemanywebsites@gmail.com",
  },
  {
    url: "https://wa.me/5551980317019",
    icon: "lucide:phone",
    label: "Telefone / WhatsApp",
    value: "+55 (51) 98031-7019",
  },
  {
    url: "https://www.instagram.com/jp.many.web/",
    icon: "instagram",
    label: "Instagram",
    value: "@jp.many.web",
  },
];

export const urlWhatsapp = contacts[1].url;
