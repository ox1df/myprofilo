/**
 * =============================================================================
 * PROJECTS DATA - Portfolio Projects
 * =============================================================================
 *
 * AI CUSTOMIZATION INSTRUCTIONS:
 * This file contains portfolio projects displayed in the Portfolio section.
 *
 * TO CUSTOMIZE:
 * 1. Replace example projects with your actual projects
 * 2. Mark your best projects as featured (featured: true)
 * 3. Include project images if available
 * 4. Add live demo and GitHub links where applicable
 *
 * TO ADD A NEW PROJECT:
 * Copy an existing entry and modify all fields. Make sure to:
 * - Use a unique ID (e.g., 'proj-6', 'proj-7')
 * - Create a URL-friendly slug (lowercase, hyphens, no spaces)
 * - Add at least a thumbnail image
 *
 * PROJECT CATEGORIES:
 * Choose from existing categories or add new ones to projectCategories array.
 *
 * IMAGES:
 * - Store images in /public/projects/
 * - Use paths like '/projects/project-name.jpg'
 * - Recommended size: 1200x630 for thumbnails
 * =============================================================================
 */

/**
 * Project entry type definition
 */
export interface Project {
  /** Unique identifier (e.g., 'proj-1', 'proj-2') */
  id: string;

  /**
   * URL-friendly slug for the project page
   * Format: lowercase, hyphens instead of spaces
   * Example: 'my-awesome-project'
   */
  slug: string;

  /** Project title */
  title: string;

  /**
   * Short description (1-2 sentences)
   * Displayed in project cards
   */
  description: string;

  /**
   * Detailed description (optional)
   * Displayed on the project detail page
   */
  longDescription?: string;

  /**
   * Thumbnail image path
   * - Use '/projects/thumb.jpg' for local image
   * - Use full URL for external image
   */
  thumbnail: string;

  /**
   * Additional project images (optional)
   * For project detail page gallery
   */
  images: string[];

  /**
   * Technologies used in the project
   * List frameworks, languages, and tools
   */
  technologies: string[];

  /**
   * Project category
   * Must match one from projectCategories array
   */
  category: string;

  /**
   * Your role in the project
   * Examples: "Lead Developer", "Frontend Developer", "Solo Project"
   */
  role: string;

  /**
   * Project duration
   * Examples: "3 months", "6 weeks", "Ongoing"
   */
  duration: string;

  /**
   * Live project URL (optional)
   * Link to deployed project
   */
  liveUrl?: string;

  /**
   * GitHub repository URL (optional)
   * Link to source code
   */
  githubUrl?: string;

  /**
   * Is this a featured project?
   * Featured projects are highlighted on the homepage
   */
  featured: boolean;

  /**
   * Key highlights/achievements
   * Use metrics when possible (numbers, percentages)
   */
  highlights: string[];
}

/**
 * =============================================================================
 * PROJECT CATEGORIES - CUSTOMIZE BELOW
 * =============================================================================
 *
 * Categories for filtering projects.
 * 'All' is required and should always be first.
 */
export const projectCategories: string[] = [
  'All',
  'Security Tools',
  'Vulnerability Research',
  'Penetration Testing',
  'Security Research',
];

/**
 * =============================================================================
 * YOUR PROJECTS - CUSTOMIZE BELOW
 * =============================================================================
 *
 * Replace these example projects with your actual projects.
 * Mark your best 3-4 projects as featured.
 */
export const projects: Project[] = [
  // ---------------------------------------------------------------------------
  // FEATURED PROJECT 1 - PINGHAWK
  // ---------------------------------------------------------------------------
  {
    id: 'proj-1',
    slug: 'pinghawk-network-monitor',
    title: 'PingHawk - Network Monitoring System',
    description:
      'Python-based network monitoring system that detects ICMP lateral movement attacks and automatically blocks malicious IPs.',
    longDescription: `PingHawk is a sophisticated network monitoring tool designed to detect and prevent ICMP-based lateral movement attacks. 
      It continuously monitors network traffic, identifies suspicious ICMP patterns, and automatically blocks malicious IPs at the firewall level. 
      The system significantly reduces incident response time and provides real-time alerts for security teams.`,
    thumbnail: '/projects/pinghawk-thumb.jpg',
    images: [
      '/projects/pinghawk-1.jpg',
      '/projects/pinghawk-2.jpg',
    ],
    technologies: ['Python', 'Scapy', 'iptables', 'Linux', 'Network Protocols'],
    category: 'Security Tools',
    role: 'Lead Developer',
    duration: '3 months',
    githubUrl: 'https://github.com/ox1df/pinghawk',
    featured: true,
    highlights: [
      'Reduced incident response time by 40%',
      'Automatic malicious IP blocking',
      'Real-time ICMP attack detection',
      'Integration with existing firewall rules',
    ],
  },

  // ---------------------------------------------------------------------------
  // FEATURED PROJECT 2 - THREAT INTELLIGENCE PLATFORM
  // ---------------------------------------------------------------------------
  {
    id: 'proj-2',
    slug: 'threat-intelligence-platform',
    title: 'Threat Intelligence Platform',
    description:
      'Flask-based threat intelligence platform integrating VirusTotal, AbuseIPDB, and Shodan APIs for real-time threat detection.',
    longDescription: `A comprehensive threat intelligence platform that aggregates data from multiple sources including VirusTotal, 
      AbuseIPDB, and Shodan to provide real-time threat analysis and detection. The platform offers automated alerting, 
      reputation scoring, and actionable insights for security teams.`,
    thumbnail: '/projects/threat-platform-thumb.jpg',
    images: ['/projects/threat-platform-1.jpg', '/projects/threat-platform-2.jpg'],
    technologies: ['Python', 'Flask', 'REST APIs', 'VirusTotal API', 'Shodan API', 'AbuseIPDB API'],
    category: 'Security Tools',
    role: 'Full-Stack Developer',
    duration: '4 months',
    githubUrl: 'https://github.com/ox1df/threat-intel-platform',
    featured: true,
    highlights: [
      'Integration with 3+ threat data sources',
      'Real-time threat detection and analysis',
      'Automated security alerting',
      '30% improvement in security alerting infrastructure',
    ],
  },

  // ---------------------------------------------------------------------------
  // FEATURED PROJECT 3 - ZERO TWO
  // ---------------------------------------------------------------------------
  {
    id: 'proj-3',
    slug: 'zero-two-dns-recon',
    title: 'Zero Two - DNS Reconnaissance Framework',
    description:
      'Automated subdomain enumeration tool with integrated reputation analysis for security assessments.',
    thumbnail: '/projects/zerotwo-thumb.jpg',
    images: ['/projects/zerotwo-1.jpg', '/projects/zerotwo-2.jpg'],
    technologies: ['Python', 'DNS', 'OSINT', 'Multi-threading', 'SQLite'],
    category: 'Security Tools',
    role: 'Creator & Maintainer',
    duration: '2 months',
    githubUrl: 'https://github.com/ox1df/zero-two',
    featured: true,
    highlights: [
      'Reduced reconnaissance time by 60%',
      'Multi-threaded scanning',
      'Integrated reputation analysis',
      'Automated subdomain enumeration',
    ],
  },

  // ---------------------------------------------------------------------------
  // PROJECT 4 - BUG BOUNTY RESEARCH
  // ---------------------------------------------------------------------------
  {
    id: 'proj-4',
    slug: 'parul-university-rms-vulnerability',
    title: 'Parul University RMS Portal - Responsible Disclosure',
    description:
      'Discovered and responsibly disclosed critical exposed database vulnerability enabling unauthorized admin access.',
    longDescription: `Conducted security research on Parul University's RMS Portal and discovered a critical vulnerability 
      that exposed sensitive database information. The vulnerability could have allowed unauthorized admin access. 
      Responsible disclosure was made to the institution, leading to official recognition and improved system security.`,
    thumbnail: '/projects/bug-bounty-thumb.jpg',
    images: ['/projects/bug-bounty-1.jpg'],
    technologies: ['Web Application Security', 'SQL Injection', 'Burp Suite', 'Responsible Disclosure'],
    category: 'Vulnerability Research',
    role: 'Security Researcher',
    duration: '1 week',
    featured: false,
    highlights: [
      'Critical vulnerability discovered and reported',
      'Official recognition from institution',
      'Contributed to improved system security',
      'Responsible disclosure best practices followed',
    ],
  },

  // ---------------------------------------------------------------------------
  // PROJECT 5 - SECURITY RESEARCH
  // ---------------------------------------------------------------------------
  {
    id: 'proj-5',
    slug: 'windows-uac-bypass-poc',
    title: 'Windows UAC Bypass Proof of Concept',
    description:
      'Demonstrated privilege escalation technique via registry hijacking (fodhelper.exe) for security awareness.',
    longDescription: `Security research project demonstrating a Windows UAC bypass technique using registry hijacking (fodhelper.exe). 
      This research was conducted for security awareness purposes to help organizations understand and defend against such techniques. 
      A comprehensive technical write-up was published documenting the attack methodology and defensive countermeasures.`,
    thumbnail: '/projects/uac-bypass-thumb.jpg',
    images: ['/projects/uac-bypass-1.jpg'],
    technologies: ['Windows Internals', 'Registry Hijacking', 'Privilege Escalation', 'Security Research'],
    category: 'Security Research',
    role: 'Security Researcher',
    duration: '2 weeks',
    githubUrl: 'https://github.com/ox1df/uac-bypass-poc',
    featured: false,
    highlights: [
      'Published technical write-up for security awareness',
      'Documented attack methodology and countermeasures',
      'Educational resource for blue team defenders',
      'Contributed to Windows security awareness',
    ],
  },
];

// =============================================================================
// HELPER FUNCTIONS
// =============================================================================

/**
 * Get featured projects
 */
export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

/**
 * Get project by slug
 */
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/**
 * Get projects by category
 */
export function getProjectsByCategory(category: string): Project[] {
  if (category === 'All') return projects;
  return projects.filter((project) => project.category === category);
}

/**
 * Get all unique technologies used across projects
 */
export function getAllProjectTechnologies(): string[] {
  const techSet = new Set<string>();
  projects.forEach((project) => {
    project.technologies.forEach((tech) => techSet.add(tech));
  });
  return Array.from(techSet).sort();
}

/**
 * Get project count by category
 */
export function getProjectCountByCategory(): Record<string, number> {
  const counts: Record<string, number> = { All: projects.length };

  projectCategories.slice(1).forEach((category) => {
    counts[category] = projects.filter((p) => p.category === category).length;
  });

  return counts;
}

/**
 * Search projects by title, description, or technology
 */
export function searchProjects(query: string): Project[] {
  const lowerQuery = query.toLowerCase();
  return projects.filter(
    (project) =>
      project.title.toLowerCase().includes(lowerQuery) ||
      project.description.toLowerCase().includes(lowerQuery) ||
      project.technologies.some((tech) =>
        tech.toLowerCase().includes(lowerQuery)
      )
  );
}

/**
 * Get related projects (same category, excluding current)
 */
export function getRelatedProjects(
  currentSlug: string,
  limit: number = 3
): Project[] {
  const current = getProjectBySlug(currentSlug);
  if (!current) return [];

  return projects
    .filter((p) => p.slug !== currentSlug && p.category === current.category)
    .slice(0, limit);
}
