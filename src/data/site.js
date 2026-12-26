export const site = {
  url: "https://abdi-dev.vercel.app",
  name: "Abdi Guna Setiawan",
};

export const whatsappWith = (greeting) => `https://wa.me/6282163862223?text=${encodeURIComponent(greeting)}`;
export const whatsapp = whatsappWith("Hello Abdi");

export const socials = [
  { label: "WhatsApp", href: whatsapp },
  { label: "LinkedIn", href: "https://linkedin.com/in/abdigunasetiawan" },
  { label: "GitHub", href: "https://github.com/abdigunasetiawan" },
  { label: "Instagram", href: "https://www.instagram.com/abdigunasetiawan/" },
  { label: "Discord", href: "https://discord.com/users/1171088544102617140" },
];

// Used day to day, but not listed in any project's stack.
export const otherTools = ["Figma", "Sass", "Node.js", "Git", "GitHub", "VS Code"];
