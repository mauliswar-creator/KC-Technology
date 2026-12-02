import {
  Award, BadgeCheck, BookOpen, Boxes, Briefcase, CircuitBoard, Code2, Cog, Cpu, Droplets, Factory, FileText, Flame,
  Gauge, Globe, GraduationCap, Microscope, Newspaper, PenLine, ScanSearch, School, SearchCheck, ShieldCheck,
  TrendingUp, Users, Wallet, Wrench, type LucideProps,
} from "lucide-react";

const icons = {
  Award, BadgeCheck, BookOpen, Boxes, Briefcase, CircuitBoard, Code2, Cog, Cpu, Droplets, Factory, FileText, Flame,
  Gauge, Globe, GraduationCap, Microscope, Newspaper, PenLine, ScanSearch, School, SearchCheck, ShieldCheck,
  TrendingUp, Users, Wallet, Wrench,
};

export type IconName = keyof typeof icons;

export function Icon({ name, ...props }: { name: IconName | (string & {}) } & LucideProps) {
  const C = icons[name as IconName] ?? Cog;
  return <C aria-hidden="true" {...props} />;
}
