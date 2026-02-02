/**
 * =============================================================================
 * SKILLS DATA - Technical & Professional Skills
 * =============================================================================
 *
 * AI CUSTOMIZATION INSTRUCTIONS:
 * This file contains skills displayed in the Skills section.
 *
 * TO CUSTOMIZE:
 * 1. Replace example skills with your actual skills
 * 2. Set proficiency levels honestly (0-100)
 * 3. Organize skills by category
 * 4. Update spoken languages if applicable
 *
 * PROFICIENCY LEVEL GUIDE:
 * - 90-100: Expert (can teach others, deep knowledge)
 * - 70-89:  Advanced (proficient, used extensively)
 * - 50-69:  Intermediate (comfortable, moderate experience)
 * - 30-49:  Basic (familiar, some experience)
 * - 10-29:  Beginner (learning, minimal experience)
 *
 * TO ADD A NEW SKILL:
 * { name: 'Skill Name', level: 85, category: 'Category', yearsOfExperience: 3 }
 *
 * TO ADD A NEW CATEGORY:
 * 1. Add the category name to the skillCategories array
 * 2. Add skills with that category to the skills array
 * =============================================================================
 */

/**
 * Skill entry type definition
 */
export interface Skill {
  /** Skill name (e.g., "React", "Python", "Project Management") */
  name: string;

  /**
   * Proficiency level from 0-100
   * See guide above for recommended ranges
   */
  level: number;

  /**
   * Category for grouping skills
   * Must match one of the categories in skillCategories array
   */
  category: string;

  /**
   * Icon identifier (optional)
   * Can be used to display skill icons
   */
  icon?: string;

  /**
   * Years of experience with this skill (optional)
   */
  yearsOfExperience?: number;
}

/**
 * Spoken language type definition
 */
export interface Language {
  /** Language name (e.g., "English", "Spanish") */
  name: string;

  /**
   * Proficiency level
   * Options: 'Native' | 'Fluent' | 'Professional' | 'Intermediate' | 'Basic'
   */
  level: 'Native' | 'Fluent' | 'Professional' | 'Intermediate' | 'Basic';
}

/**
 * =============================================================================
 * SKILL CATEGORIES - CUSTOMIZE BELOW
 * =============================================================================
 *
 * These categories are used to group skills in the UI.
 * Add, remove, or rename categories as needed.
 */
export const skillCategories: string[] = [
  'Languages',       // Programming languages
  'Security Tools',  // Security and penetration testing tools
  'Frameworks',      // Frameworks and technologies
  'Specializations', // Security specializations
  'Operating Systems', // OS expertise
];

/**
 * =============================================================================
 * YOUR SKILLS - CUSTOMIZE BELOW
 * =============================================================================
 *
 * Replace these example skills with your actual skills.
 * Group skills by category for better organization.
 */
export const skills: Skill[] = [
  // ---------------------------------------------------------------------------
  // PROGRAMMING LANGUAGES
  // ---------------------------------------------------------------------------
  {
    name: 'Python',
    level: 90,
    category: 'Languages',
    yearsOfExperience: 3,
  },
  {
    name: 'Bash',
    level: 80,
    category: 'Languages',
    yearsOfExperience: 2,
  },
  {
    name: 'C',
    level: 70,
    category: 'Languages',
    yearsOfExperience: 2,
  },
  {
    name: 'SQL',
    level: 85,
    category: 'Languages',
    yearsOfExperience: 2,
  },

  // ---------------------------------------------------------------------------
  // SECURITY TOOLS
  // ---------------------------------------------------------------------------
  {
    name: 'Burp Suite',
    level: 90,
    category: 'Security Tools',
    yearsOfExperience: 2,
  },
  {
    name: 'Metasploit',
    level: 85,
    category: 'Security Tools',
    yearsOfExperience: 2,
  },
  {
    name: 'Nmap',
    level: 90,
    category: 'Security Tools',
    yearsOfExperience: 2,
  },
  {
    name: 'SQLmap',
    level: 88,
    category: 'Security Tools',
    yearsOfExperience: 2,
  },
  {
    name: 'OWASP ZAP',
    level: 85,
    category: 'Security Tools',
    yearsOfExperience: 2,
  },
  {
    name: 'Wireshark',
    level: 80,
    category: 'Security Tools',
    yearsOfExperience: 2,
  },
  {
    name: 'Nessus',
    level: 82,
    category: 'Security Tools',
    yearsOfExperience: 1,
  },
  {
    name: 'Snort',
    level: 75,
    category: 'Security Tools',
    yearsOfExperience: 1,
  },
  {
    name: 'Hydra',
    level: 78,
    category: 'Security Tools',
    yearsOfExperience: 1,
  },

  // ---------------------------------------------------------------------------
  // FRAMEWORKS & TECHNOLOGIES
  // ---------------------------------------------------------------------------
  {
    name: 'Flask',
    level: 85,
    category: 'Frameworks',
    yearsOfExperience: 1,
  },
  {
    name: 'REST APIs',
    level: 82,
    category: 'Frameworks',
    yearsOfExperience: 2,
  },
  {
    name: 'Linux/Kali',
    level: 90,
    category: 'Frameworks',
    yearsOfExperience: 2,
  },
  {
    name: 'Active Directory',
    level: 78,
    category: 'Frameworks',
    yearsOfExperience: 1,
  },
  {
    name: 'Network Protocols',
    level: 85,
    category: 'Frameworks',
    yearsOfExperience: 2,
  },
  {
    name: 'OSINT',
    level: 88,
    category: 'Frameworks',
    yearsOfExperience: 2,
  },

  // ---------------------------------------------------------------------------
  // SPECIALIZATIONS
  // ---------------------------------------------------------------------------
  {
    name: 'Penetration Testing',
    level: 90,
    category: 'Specializations',
    yearsOfExperience: 2,
  },
  {
    name: 'Vulnerability Assessment',
    level: 88,
    category: 'Specializations',
    yearsOfExperience: 2,
  },
  {
    name: 'Threat Intelligence',
    level: 85,
    category: 'Specializations',
    yearsOfExperience: 1,
  },
  {
    name: 'Network Security',
    level: 87,
    category: 'Specializations',
    yearsOfExperience: 2,
  },
];

/**
 * =============================================================================
 * SPOKEN LANGUAGES - CUSTOMIZE BELOW
 * =============================================================================
 *
 * List the languages you speak and your proficiency level.
 */
export const languages: Language[] = [
  { name: 'English', level: 'Professional' },
  { name: 'Hindi', level: 'Native' },
  { name: 'Telugu', level: 'Native' },
];

// =============================================================================
// HELPER FUNCTIONS
// =============================================================================

/**
 * Get skills filtered by category
 */
export function getSkillsByCategory(category: string): Skill[] {
  return skills.filter((skill) => skill.category === category);
}

/**
 * Get top N skills sorted by proficiency level
 */
export function getTopSkills(count: number = 6): Skill[] {
  return [...skills].sort((a, b) => b.level - a.level).slice(0, count);
}

/**
 * Get all unique skill categories actually used in skills array
 */
export function getUsedCategories(): string[] {
  const categories = new Set(skills.map((skill) => skill.category));
  // Return in the order defined in skillCategories
  return skillCategories.filter((cat) => categories.has(cat));
}

/**
 * Get skills grouped by category
 */
export function getSkillsGroupedByCategory(): Record<string, Skill[]> {
  const grouped: Record<string, Skill[]> = {};

  skillCategories.forEach((category) => {
    const categorySkills = getSkillsByCategory(category);
    if (categorySkills.length > 0) {
      grouped[category] = categorySkills;
    }
  });

  return grouped;
}

/**
 * Calculate average skill level
 */
export function getAverageSkillLevel(): number {
  if (skills.length === 0) return 0;
  const total = skills.reduce((sum, skill) => sum + skill.level, 0);
  return Math.round(total / skills.length);
}

/**
 * Get proficiency label for a skill level
 */
export function getSkillProficiencyLabel(level: number): string {
  if (level >= 90) return 'Expert';
  if (level >= 70) return 'Advanced';
  if (level >= 50) return 'Intermediate';
  if (level >= 30) return 'Basic';
  return 'Beginner';
}
