import { Github, Globe, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import type { SocialLink } from "@/data/profile";

const ICONS: Record<SocialLink["icon"], React.ComponentType<{ className?: string }>> = {
  mail: Mail,
  github: Github,
  linkedin: Linkedin,
  globe: Globe,
  phone: Phone,
  "map-pin": MapPin,
};

export function SocialIcon({
  icon,
  className,
}: {
  icon: SocialLink["icon"];
  className?: string;
}) {
  const Icon = ICONS[icon];
  return <Icon className={className} />;
}
