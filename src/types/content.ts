export interface NavLink {
  label: string;
  href: string;
}

export interface Project {
  title: string;
  subtitle: string;
  image: string;
  href: string;
}

export interface Testimonial {
  quote: string;
  authorName: string;
  authorRole: string;
  authorImage: string;
  logoImage: string;
}

export interface BlogPost {
  date: string;
  title: string;
  description: string;
  image: string;
  href: string;
}
