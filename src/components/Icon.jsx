import {
  Award, BookOpen, BookHeart, Brain, Brush, Calculator, Crown, FlaskConical, Gamepad2, Globe, GraduationCap,
  Hand, House, Info, Languages, Lightbulb, Mail, PaintBucket, Palette, PawPrint, Piano, Puzzle, Rocket,
  Shield, Sparkles, Star, Trophy, WandSparkles, Zap, Heart, Target, Medal, Flame,
} from 'lucide-react'

const ICONS = {
  Award, BookOpen, BookHeart, Brain, Brush, Calculator, Crown, FlaskConical, Gamepad2, Globe, GraduationCap,
  Hand, House, Info, Languages, Lightbulb, Mail, PaintBucket, Palette, PawPrint, Piano, Puzzle, Rocket,
  Shield, Sparkles, Star, Trophy, WandSparkles, Zap, Heart, Target, Medal, Flame,
}

export default function Icon({ name, ...props }) {
  const C = ICONS[name] ?? Sparkles
  return <C {...props} />
}
