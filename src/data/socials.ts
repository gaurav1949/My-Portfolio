export interface SocialLink {
  name: string;
  icon: string;
  darkIcon?: string;
  href: string;
}

export const socials: SocialLink[] = [
  {
    name: "Github",
    icon: "/social/github.svg",
    darkIcon: "/social/github-dark.svg",
    href: "https://github.com/gaurav1949",
  },
  
  {
    name: "Linkedin",
    icon: "/social/linkedin.svg",
    darkIcon: "/social/linkedin-dark.svg",
    href: "https://www.linkedin.com/in/gaurav-dalvi-aa4982310/",
  },
  {
    name: "Gmail",
    icon: "/social/gmail.svg",
    href: "mailto:dalvigaurav769@gmail.com",
  },
  {
    name: "Leetcode",
    icon: "/social/leetcode.svg",
    href: "https://leetcode.com/u/gauravd2603/",
  },
];
