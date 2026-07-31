export type Project = {
  title: string;
  description: string;
  tags: string[];
  href: string;
};

export const projects: Project[] = [
  {
    title: "Project One",
    description:
      "A short description of this project goes here — what it does and the problem it solves.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    href: "#",
  },
  {
    title: "Project Two",
    description:
      "A short description of this project goes here — what it does and the problem it solves.",
    tags: ["React", "Node.js"],
    href: "#",
  },
  {
    title: "Project Three",
    description:
      "A short description of this project goes here — what it does and the problem it solves.",
    tags: ["Python", "Data"],
    href: "#",
  },
];
