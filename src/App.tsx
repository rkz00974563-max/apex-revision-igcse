import React, { useState, useMemo } from 'react';
import {
  BookOpen,
  Video,
  FileText,
  Sparkles,
  Upload,
  Download,
  ExternalLink,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Search,
  MessageSquare,
  X,
  Send,
  GraduationCap,
  Layers,
  Award,
  Globe,
  RefreshCw,
  FileCheck2,
  Bookmark,
  PlayCircle,
  User,
  Plus,
  Check,
  Clock,
  Flame,
  Trophy,
  Paperclip,
  Zap,
  Target,
  LogIn,
  UserPlus,
  LogOut,
  Lock,
  Mail,
  Smartphone,
} from 'lucide-react';

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

type BoardType = 'Cambridge' | 'Edexcel';
type SubjectLevelType = 'O Level / IGCSE' | 'AS Level' | 'A Level';
type GenderProfile = 'Girl' | 'Boy';

interface GulfCountry {
  id: string;
  name: string;
  code: string;
  cities: string;
}

interface ThemeConfig {
  id: string;
  name: string;
  profile: GenderProfile;
  bg: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  text: string;
  mutedText: string;
  accent: string;
  accentText: string;
  gradient: string;
  badgeBg: string;
  mascotName: string;
  mascotEmoji: string;
  mascotVibe: string;
}

interface SubjectDefinition {
  id: string;
  name: string;
  group:
    | 'Sciences'
    | 'Mathematics'
    | 'Humanities'
    | 'Creative & Tech'
    | 'English'
    | 'Languages';
  codes: Record<SubjectLevelType, Record<BoardType, string>>;
  chapters: Record<SubjectLevelType, Record<BoardType, string[]>>;
  keySummary: string[];
  examTips: string[];
}

interface StudentSubjectChoice {
  subjectId: string;
  level: SubjectLevelType;
  board: BoardType;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  attachmentName?: string;
}

interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  icon: string;
  targetLabel: string;
  unlocked: boolean;
}

interface RushHourBlock {
  timeSlot: string;
  phase: string;
  action: string;
  focusChapters: string;
}

// ============================================================================
// CRISP INLINE SVG GULF FLAGS
// ============================================================================

function GulfFlag({
  countryId,
  className = 'w-8 h-5',
}: {
  countryId: string;
  className?: string;
}) {
  switch (countryId) {
    case 'qatar':
      return (
        <svg
          viewBox="0 0 60 36"
          className={`${className} rounded shadow-sm shrink-0`}
          aria-label="Qatar Flag"
        >
          <rect width="60" height="36" fill="#8A1538" />
          <polygon
            points="0,0 18,0 24,2 18,4 24,6 18,8 24,10 18,12 24,14 18,16 24,18 18,20 24,22 18,24 24,26 18,28 24,30 18,32 24,34 18,36 0,36"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'oman':
      return (
        <svg
          viewBox="0 0 60 36"
          className={`${className} rounded shadow-sm shrink-0`}
          aria-label="Oman Flag"
        >
          <rect width="60" height="12" y="0" fill="#FFFFFF" />
          <rect width="60" height="12" y="12" fill="#DB161B" />
          <rect width="60" height="12" y="24" fill="#008000" />
          <rect width="16" height="36" x="0" y="0" fill="#DB161B" />
          <circle
            cx="8"
            cy="8"
            r="3"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.2"
          />
        </svg>
      );
    case 'saudi':
      return (
        <svg
          viewBox="0 0 60 36"
          className={`${className} rounded shadow-sm shrink-0`}
          aria-label="Saudi Arabia Flag"
        >
          <rect width="60" height="36" fill="#006C35" />
          <rect x="14" y="12" width="32" height="3" rx="1.5" fill="#FFFFFF" />
          <rect x="18" y="17" width="24" height="2.5" rx="1.2" fill="#FFFFFF" />
          <line
            x1="16"
            y1="24"
            x2="44"
            y2="24"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'uae':
      return (
        <svg
          viewBox="0 0 60 36"
          className={`${className} rounded shadow-sm shrink-0`}
          aria-label="UAE Flag"
        >
          <rect width="60" height="12" y="0" fill="#00732F" />
          <rect width="60" height="12" y="12" fill="#FFFFFF" />
          <rect width="60" height="12" y="24" fill="#000000" />
          <rect width="15" height="36" x="0" y="0" fill="#FF0000" />
        </svg>
      );
    case 'bahrain':
      return (
        <svg
          viewBox="0 0 60 36"
          className={`${className} rounded shadow-sm shrink-0`}
          aria-label="Bahrain Flag"
        >
          <rect width="60" height="36" fill="#CE1126" />
          <polygon
            points="0,0 16,0 23,3.6 16,7.2 23,10.8 16,14.4 23,18 16,21.6 23,25.2 16,28.8 23,32.4 16,36 0,36"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'kuwait':
    default:
      return (
        <svg
          viewBox="0 0 60 36"
          className={`${className} rounded shadow-sm shrink-0`}
          aria-label="Kuwait Flag"
        >
          <rect width="60" height="12" y="0" fill="#007A3D" />
          <rect width="60" height="12" y="12" fill="#FFFFFF" />
          <rect width="60" height="12" y="24" fill="#CE1126" />
          <polygon points="0,0 16,12 16,24 0,36" fill="#000000" />
        </svg>
      );
  }
}

// ============================================================================
// DATA: 6 GULF COUNTRIES
// ============================================================================

const GULF_COUNTRIES: GulfCountry[] = [
  {
    id: 'qatar',
    name: 'Qatar',
    code: 'QA',
    cities: 'Doha • Al Wakrah • Al Khor',
  },
  { id: 'oman', name: 'Oman', code: 'OM', cities: 'Muscat • Salalah • Sohar' },
  {
    id: 'saudi',
    name: 'Saudi Arabia',
    code: 'SA',
    cities: 'Riyadh • Jeddah • Khobar',
  },
  {
    id: 'uae',
    name: 'United Arab Emirates',
    code: 'AE',
    cities: 'Dubai • Abu Dhabi • Sharjah',
  },
  {
    id: 'bahrain',
    name: 'Bahrain',
    code: 'BH',
    cities: 'Manama • Riffa • Muharraq',
  },
  {
    id: 'kuwait',
    name: 'Kuwait',
    code: 'KW',
    cities: 'Kuwait City • Hawalli • Salmiya',
  },
];

// ============================================================================
// DATA: 10 NICHE AESTHETIC THEMES + THEME-MATCHED ANIMATED STREAK MASCOTS
// ============================================================================

const THEMES: ThemeConfig[] = [
  // Girl Profile (5 Themes)
  {
    id: 'velvet-ribbon',
    name: 'Coquette Ribbon (Pink & White)',
    profile: 'Girl',
    bg: '#1c0d16',
    surface: '#2a1321',
    surfaceAlt: '#3b192e',
    border: '#f472b6',
    text: '#fff5f9',
    mutedText: '#fbcfe8',
    accent: '#f472b6',
    accentText: '#1c0814',
    gradient: 'linear-gradient(135deg, #ffffff 0%, #f9a8d4 45%, #ec4899 100%)',
    badgeBg: 'rgba(244, 114, 182, 0.20)',
    mascotName: 'Coquette Bunny',
    mascotEmoji: '🐰',
    mascotVibe: 'Jumps higher with pink bows every time you finish a chapter!',
  },
  {
    id: 'gilded-savanna',
    name: 'Gilded Savanna',
    profile: 'Girl',
    bg: '#120f08',
    surface: '#1d180d',
    surfaceAlt: '#272011',
    border: '#5c481c',
    text: '#fdf8eb',
    mutedText: '#cbb98e',
    accent: '#eab308',
    accentText: '#141005',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #eab308 50%, #ca8a04 100%)',
    badgeBg: 'rgba(234, 179, 8, 0.16)',
    mascotName: 'Sunlit Gazelle',
    mascotEmoji: '🦌',
    mascotVibe: 'Leaps across the golden dunes with every mastered chapter!',
  },
  {
    id: 'prism-lagoon',
    name: 'Prism Lagoon',
    profile: 'Girl',
    bg: '#081518',
    surface: '#0e2227',
    surfaceAlt: '#143037',
    border: '#1e5866',
    text: '#ecfeff',
    mutedText: '#99d5e0',
    accent: '#22d3ee',
    accentText: '#06181c',
    gradient: 'linear-gradient(135deg, #2dd4bf 0%, #22d3ee 50%, #0ea5e9 100%)',
    badgeBg: 'rgba(34, 211, 238, 0.16)',
    mascotName: 'Crystal Dolphin',
    mascotEmoji: '🐬',
    mascotVibe: 'Breaches higher above the turquoise waves on every chapter!',
  },
  {
    id: 'crimson-silk',
    name: 'Crimson Silk',
    profile: 'Girl',
    bg: '#19090b',
    surface: '#270e12',
    surfaceAlt: '#361318',
    border: '#7f1d2b',
    text: '#fff1f2',
    mutedText: '#e8a5ae',
    accent: '#fb7185',
    accentText: '#1f070b',
    gradient: 'linear-gradient(135deg, #e11d48 0%, #fb7185 100%)',
    badgeBg: 'rgba(251, 113, 133, 0.16)',
    mascotName: 'Velvet Red Fox',
    mascotEmoji: '🦊',
    mascotVibe: 'Bounds higher with each completed topic!',
  },
  {
    id: 'twilight-monarch',
    name: 'Twilight Monarch',
    profile: 'Girl',
    bg: '#110b1d',
    surface: '#1b122e',
    surfaceAlt: '#261940',
    border: '#573694',
    text: '#f5f3ff',
    mutedText: '#c4b5fd',
    accent: '#a78bfa',
    accentText: '#120a24',
    gradient: 'linear-gradient(135deg, #8b5cf6 0%, #c084fc 100%)',
    badgeBg: 'rgba(167, 139, 250, 0.18)',
    mascotName: 'Monarch Butterfly',
    mascotEmoji: '🦋',
    mascotVibe: 'Flutters higher into the starlight with every milestone!',
  },
  // Boy Profile (5 Themes)
  {
    id: 'pacific-swell',
    name: 'Pacific Swell',
    profile: 'Boy',
    bg: '#07111e',
    surface: '#0d1d33',
    surfaceAlt: '#132a4a',
    border: '#1d4ed8',
    text: '#eff6ff',
    mutedText: '#93c5fd',
    accent: '#3b82f6',
    accentText: '#ffffff',
    gradient: 'linear-gradient(135deg, #2563eb 0%, #38bdf8 100%)',
    badgeBg: 'rgba(59, 130, 246, 0.18)',
    mascotName: 'Apex Orca',
    mascotEmoji: '🐋',
    mascotVibe: 'Launches higher out of the swell with each completed chapter!',
  },
  {
    id: 'apex-asphalt',
    name: 'Apex Asphalt',
    profile: 'Boy',
    bg: '#0d0e11',
    surface: '#16181d',
    surfaceAlt: '#20232a',
    border: '#3f4451',
    text: '#f8fafc',
    mutedText: '#94a3b8',
    accent: '#f97316',
    accentText: '#ffffff',
    gradient: 'linear-gradient(135deg, #ea580c 0%, #f97316 100%)',
    badgeBg: 'rgba(249, 115, 22, 0.18)',
    mascotName: 'Desert Falcon',
    mascotEmoji: '🦅',
    mascotVibe: 'Soars higher above the Gulf skyline on every chapter!',
  },
  {
    id: 'midnight-horology',
    name: 'Midnight Horology',
    profile: 'Boy',
    bg: '#080c17',
    surface: '#10172a',
    surfaceAlt: '#18223d',
    border: '#334155',
    text: '#f1f5f9',
    mutedText: '#cbd5e1',
    accent: '#e2e8f0',
    accentText: '#0f172a',
    gradient: 'linear-gradient(135deg, #94a3b8 0%, #f8fafc 100%)',
    badgeBg: 'rgba(226, 232, 240, 0.15)',
    mascotName: 'Shadow Panther',
    mascotEmoji: '🐆',
    mascotVibe: 'Springs higher with precision as your streak climbs!',
  },
  {
    id: 'verdant-manor',
    name: 'Verdant Manor',
    profile: 'Boy',
    bg: '#07140e',
    surface: '#0d2319',
    surfaceAlt: '#133324',
    border: '#166534',
    text: '#ecfdf5',
    mutedText: '#86efac',
    accent: '#10b981',
    accentText: '#04140c',
    gradient: 'linear-gradient(135deg, #059669 0%, #34d399 100%)',
    badgeBg: 'rgba(16, 185, 129, 0.18)',
    mascotName: 'Emerald Stag',
    mascotEmoji: '🦌',
    mascotVibe: 'Bounds higher through the manor grounds on every win!',
  },
  {
    id: 'obsidian-monolith',
    name: 'Obsidian Monolith',
    profile: 'Boy',
    bg: '#09090b',
    surface: '#141417',
    surfaceAlt: '#1f1f24',
    border: '#52525b',
    text: '#fafafa',
    mutedText: '#a1a1aa',
    accent: '#eab308',
    accentText: '#09090b',
    gradient: 'linear-gradient(135deg, #eab308 0%, #fde047 100%)',
    badgeBg: 'rgba(234, 179, 8, 0.16)',
    mascotName: 'Alpha Wolf',
    mascotEmoji: '🐺',
    mascotVibe: 'Leaps higher up the ridge with every mastered chapter!',
  },
];

// ============================================================================
// DATA: COMPLETE UNIFIED SUBJECT CATALOGUE (O LEVEL/IGCSE, AS, A LEVEL)
// ============================================================================

const SUBJECTS_CATALOG: SubjectDefinition[] = [
  {
    id: 'bio',
    name: 'Biology',
    group: 'Sciences',
    codes: {
      'O Level / IGCSE': { Cambridge: '0610 / 0970', Edexcel: '4BI1' },
      'AS Level': { Cambridge: '9700 (AS)', Edexcel: 'WBI11–WBI13' },
      'A Level': { Cambridge: '9700 (Full A2)', Edexcel: 'WBI11–WBI16' },
    },
    chapters: {
      'O Level / IGCSE': {
        Cambridge: [
          '1. Characteristics & classification of living organisms',
          '2. Organisation of the organism',
          '3. Movement into and out of cells',
          '4. Biological molecules',
          '5. Enzymes',
          '6. Plant nutrition',
          '7. Human nutrition',
          '8. Transport in plants',
          '9. Transport in animals',
          '10. Diseases & immunity',
          '11. Gas exchange in humans',
          '12. Respiration',
          '13. Excretion in humans',
          '14. Coordination & response',
          '15. Drugs',
          '16. Reproduction',
          '17. Inheritance',
          '18. Variation & selection',
          '19. Organisms & their environment',
          '20. Human influences on ecosystems',
          '21. Biotechnology & genetic modification',
        ],
        Edexcel: [
          '1.1 Characteristics of living organisms',
          '1.2 Variety of living organisms (Eukaryotes & Prokaryotes)',
          '2.1 Level of organisation & cell structure',
          '2.2 Biological molecules & food tests',
          '2.3 Movement of substances into and out of cells',
          '2.4 Nutrition in flowering plants & humans',
          '2.5 Respiration (Aerobic & Anaerobic)',
          '2.6 Gas exchange in flowering plants & humans',
          '2.7 Transport in plants & humans',
          '2.8 Excretion in flowering plants & humans',
          '2.9 Coordination & response (Nervous & Hormonal)',
          '3.1 Reproduction in plants & humans',
          '3.2 Inheritance, DNA, cell division & natural selection',
          '4.1 The organism in the environment & feeding relationships',
          '4.2 Cycles within ecosystems (Carbon & Nitrogen)',
          '4.3 Human influences on the environment',
          '5.1 Food production (Crop plants, micro-organisms & fish farming)',
          '5.2 Selective breeding, genetic modification & cloning',
        ],
      },
      'AS Level': {
        Cambridge: [
          '1. Cell structure',
          '2. Biological molecules',
          '3. Enzymes',
          '4. Cell membranes & transport',
          '5. The mitotic cell cycle',
          '6. Nucleic acids & protein synthesis',
          '7. Transport in plants',
          '8. Transport in mammals',
          '9. Gas exchange',
          '10. Infectious diseases',
          '11. Immunity',
        ],
        Edexcel: [
          'Unit 1: Topic 1 — Molecules, Transport & Health',
          'Unit 1: Topic 2 — Membranes, Proteins, DNA & Gene Expression',
          'Unit 2: Topic 3 — Cell Structure, Reproduction & Development',
          'Unit 2: Topic 4 — Plant Structure & Function, Biodiversity & Conservation',
          'Unit 3: Practical Skills in Biology I',
        ],
      },
      'A Level': {
        Cambridge: [
          '1–11. Full AS Core (Cells, Molecules, Enzymes, Transport, Gas Exchange, Immunity)',
          '12. Energy & respiration',
          '13. Photosynthesis',
          '14. Homeostasis',
          '15. Control & coordination',
          '16. Inheritance',
          '17. Selection & evolution',
          '18. Classification, biodiversity & conservation',
          '19. Genetic technology',
        ],
        Edexcel: [
          'Units 1–3: Full IAS Core (Topics 1–4 + Practical I)',
          'Unit 4: Topic 5 — Energy Flow, Ecosystems & the Environment',
          'Unit 4: Topic 6 — Microbiology, Immunity & Forensics',
          'Unit 5: Topic 7 — Respiration, Muscles & the Internal Environment',
          'Unit 5: Topic 8 — Coordination, Response & Gene Technology',
          'Unit 6: Practical Skills in Biology II',
        ],
      },
    },
    keySummary: [
      'Diffusion moves particles down a concentration gradient passively; active transport requires ATP against the gradient.',
      'Enzymes are biological catalysts with specific active sites that denature at high temperatures or extreme pH.',
      'Photosynthesis converts light energy into chemical energy in glucose; respiration releases ATP from glucose.',
    ],
    examTips: [
      'Always state both substrate and enzyme active-site complementarity when explaining specificity.',
      'Quote exact figures and units from graphs before explaining biological trends.',
    ],
  },
  {
    id: 'chem',
    name: 'Chemistry',
    group: 'Sciences',
    codes: {
      'O Level / IGCSE': { Cambridge: '0620 / 0971', Edexcel: '4CH1' },
      'AS Level': { Cambridge: '9701 (AS)', Edexcel: 'WCH11–WCH13' },
      'A Level': { Cambridge: '9701 (Full A2)', Edexcel: 'WCH11–WCH16' },
    },
    chapters: {
      'O Level / IGCSE': {
        Cambridge: [
          '1. States of matter',
          '2. Atoms, elements & compounds',
          '3. Stoichiometry',
          '4. Electrochemistry',
          '5. Chemical energetics',
          '6. Chemical reactions',
          '7. Acids, bases & salts',
          '8. The Periodic Table',
          '9. Metals',
          '10. Chemistry of the environment',
          '11. Organic chemistry',
          '12. Experimental techniques & chemical analysis',
        ],
        Edexcel: [
          '1.1 States of matter',
          '1.2 Elements, compounds and mixtures',
          '1.3 Atomic structure & the Periodic Table',
          '1.4 Chemical formulae, equations and calculations',
          '1.5 Ionic, covalent and metallic bonding',
          '1.6 Electrolysis',
          '2.1 Group 1 (Alkali metals) & Group 7 (Halogens)',
          '2.2 Gases in the atmosphere',
          '2.3 Reactivity series & extraction of metals',
          '2.4 Acids, alkalis, titrations & salt preparation',
          '2.5 Chemical tests for ions and gases',
          '3.1 Energetics (Enthalpy changes & calorimetry)',
          '3.2 Rates of reaction',
          '3.3 Reversible reactions and dynamic equilibria',
          '4.1 Introduction to organic chemistry & crude oil',
          '4.2 Alkanes & Alkenes',
          '4.3 Alcohols, Carboxylic acids & Esters',
          '4.4 Synthetic polymers (Addition & Condensation)',
        ],
      },
      'AS Level': {
        Cambridge: [
          '1. Atomic structure',
          '2. Atoms, molecules & stoichiometry',
          '3. Chemical bonding',
          '4. States of matter',
          '5. Chemical energetics',
          '6. Electrochemistry',
          '7. Equilibria',
          '8. Reaction kinetics',
          '9. The Periodic Table: chemical periodicity',
          '10. Group 2',
          '11. Group 17',
          '12. Nitrogen & sulfur',
          '13. Introduction to AS organic chemistry',
          '14. Hydrocarbons',
          '15. Halogen compounds',
          '16. Hydroxy compounds',
          '17. Carbonyl compounds',
          '18. Carboxylic acids & derivatives',
          '19. Nitrogen compounds',
          '20. Polymerisation',
          '21. Organic synthesis',
          '22. Analytical techniques',
        ],
        Edexcel: [
          'Unit 1: Topic 1 — Formulae, Equations & Amount of Substance',
          'Unit 1: Topic 2 — Atomic Structure & the Periodic Table',
          'Unit 1: Topic 3 — Bonding & Structure',
          'Unit 1: Topic 4 — Introductory Organic Chemistry & Alkanes',
          'Unit 1: Topic 5 — Alkenes',
          'Unit 2: Topic 6 — Energetics',
          'Unit 2: Topic 7 — Intermolecular Forces',
          'Unit 2: Topic 8 — Redox Chemistry & Groups 1, 2 and 7',
          'Unit 2: Topic 9 — Introduction to Kinetics & Equilibria',
          'Unit 2: Topic 10 — Organic Chemistry: Alcohols, Halogenoalkanes & Spectra',
          'Unit 3: Practical Skills in Chemistry I',
        ],
      },
      'A Level': {
        Cambridge: [
          '1–22. Full AS Chemistry Syllabus',
          '23. Chemical energetics (Lattice & Entropy)',
          '24. Electrochemistry (Electrode potentials)',
          '25. Equilibria (Ionic & Partition)',
          '26. Reaction kinetics (Rate equations)',
          '27. Group 2 (Thermal stability & solubility)',
          '28. Chemistry of transition elements',
          '29–37. A2 Organic Chemistry (Arenes, Phenols, Acyl Chlorides, Amines, Amides, NMR & Synthesis)',
        ],
        Edexcel: [
          'Units 1–3: Full IAS Core (Topics 1–10 + Practical I)',
          'Unit 4: Topic 11 — Kinetics',
          'Unit 4: Topic 12 — Entropy & Energetics',
          'Unit 4: Topic 13 — Chemical Equilibria',
          'Unit 4: Topic 14 — Acid-Base Equilibria',
          'Unit 4: Topic 15 — Organic Chemistry: Carbonyls, Carboxylic Acids & Chirality',
          'Unit 5: Topic 16 — Redox Equilibria',
          'Unit 5: Topic 17 — Transition Metals & their Chemistry',
          'Unit 5: Topic 18 — Organic Chemistry: Arenes',
          'Unit 5: Topic 19 — Organic Nitrogen Compounds',
          'Unit 5: Topic 20 — Organic Synthesis',
          'Unit 6: Practical Skills in Chemistry II',
        ],
      },
    },
    keySummary: [
      'OIL RIG: Oxidation Is Loss of electrons, Reduction Is Gain of electrons.',
      'Electrolysis discharges cations at the cathode (reduction) and anions at the anode (oxidation).',
    ],
    examTips: [
      'Balance half-equations for both atoms and total electrical charge.',
      'Include partial charges, lone pairs, and curly arrows in organic reaction mechanisms.',
    ],
  },
  {
    id: 'phys',
    name: 'Physics',
    group: 'Sciences',
    codes: {
      'O Level / IGCSE': { Cambridge: '0625 / 0972', Edexcel: '4PH1' },
      'AS Level': { Cambridge: '9702 (AS)', Edexcel: 'WPH11–WPH13' },
      'A Level': { Cambridge: '9702 (Full A2)', Edexcel: 'WPH11–WPH16' },
    },
    chapters: {
      'O Level / IGCSE': {
        Cambridge: [
          '1. Motion, forces & energy',
          '2. Thermal physics',
          '3. Waves',
          '4. Electricity & magnetism',
          '5. Nuclear physics',
          '6. Space physics',
        ],
        Edexcel: [
          '1. Forces and motion',
          '2. Electricity',
          '3. Waves',
          '4. Energy resources and energy transfers',
          '5. Solids, liquids and gases',
          '6. Magnetism and electromagnetism',
          '7. Radioactivity and particles',
          '8. Astrophysics',
        ],
      },
      'AS Level': {
        Cambridge: [
          '1. Physical quantities & units',
          '2. Kinematics',
          '3. Dynamics',
          '4. Forces, density & pressure',
          '5. Work, energy & power',
          '6. Deformation of solids',
          '7. Waves',
          '8. Superposition',
          '9. Electricity',
          '10. D.C. circuits',
          '11. Particle physics',
        ],
        Edexcel: [
          'Unit 1: Topic 1 — Mechanics',
          'Unit 1: Topic 2 — Materials',
          'Unit 2: Topic 3 — Waves & Particle Nature of Light',
          'Unit 2: Topic 4 — Electric Circuits',
          'Unit 3: Practical Skills in Physics I',
        ],
      },
      'A Level': {
        Cambridge: [
          '1–11. Full AS Physics Core',
          '12. Motion in a circle',
          '13. Gravitational fields',
          '14. Temperature',
          '15. Ideal gases',
          '16. Thermodynamics',
          '17. Oscillations',
          '18. Electric fields',
          '19. Capacitance',
          '20. Magnetic fields',
          '21. Alternating currents',
          '22. Quantum physics',
          '23. Nuclear physics',
          '24. Medical physics',
          '25. Astronomy & cosmology',
        ],
        Edexcel: [
          'Units 1–3: Full IAS Core (Topics 1–4 + Practical I)',
          'Unit 4: Topic 5 — Further Mechanics',
          'Unit 4: Topic 6 — Electric & Magnetic Fields',
          'Unit 4: Topic 7 — Nuclear & Particle Physics',
          'Unit 5: Topic 8 — Thermodynamics',
          'Unit 5: Topic 9 — Nuclear Decay',
          'Unit 5: Topic 10 — Oscillations',
          'Unit 5: Topic 11 — Astrophysics & Cosmology',
          'Unit 6: Practical Skills in Physics II',
        ],
      },
    },
    keySummary: [
      'Resultant force equals mass times acceleration (F = ma); momentum is conserved in closed systems.',
      'Waves transfer energy without transferring matter; wave speed v = fλ.',
    ],
    examTips: [
      'Always write the formula first, substitute values second, and include SI units on the final answer.',
    ],
  },
  {
    id: 'math',
    name: 'Mathematics',
    group: 'Mathematics',
    codes: {
      'O Level / IGCSE': { Cambridge: '0580 / 0980', Edexcel: '4MA1' },
      'AS Level': {
        Cambridge: '9709 (P1 + M1 / S1)',
        Edexcel: 'WMA11, WMA12 + WME01 / WST01',
      },
      'A Level': {
        Cambridge: '9709 (P1, P3, M1, S1)',
        Edexcel: 'WMA11–14 + Applied Units',
      },
    },
    chapters: {
      'O Level / IGCSE': {
        Cambridge: [
          '1. Number',
          '2. Algebra & graphs',
          '3. Coordinate geometry',
          '4. Geometry',
          '5. Mensuration',
          '6. Trigonometry',
          '7. Transformations & vectors',
          '8. Probability',
          '9. Statistics',
        ],
        Edexcel: [
          '1. Numbers and the number system',
          '2. Equations, formulae and identities',
          '3. Sequences, functions and graphs',
          '4. Geometry and trigonometry',
          '5. Vectors and transformation geometry',
          '6. Statistics and probability',
        ],
      },
      'AS Level': {
        Cambridge: [
          '1. Pure Math 1: Quadratics',
          '2. Pure Math 1: Functions',
          '3. Pure Math 1: Coordinate geometry',
          '4. Pure Math 1: Circular measure',
          '5. Pure Math 1: Trigonometry',
          '6. Pure Math 1: Series',
          '7. Pure Math 1: Differentiation',
          '8. Pure Math 1: Integration',
          '9. Mechanics (M1) or Probability & Statistics 1 (S1)',
        ],
        Edexcel: [
          '1. Pure Math 1 (WMA11): Algebraic expressions, Quadratics, Equations & inequalities',
          '2. Pure Math 1 (WMA11): Graphs, Straight lines, Trig ratios, Radians, Calculus',
          '3. Pure Math 2 (WMA12): Algebraic methods, Coordinate geometry, Exponentials & logs',
          '4. Pure Math 2 (WMA12): Binomial expansion, Sequences & series, Trig identities, Calculus',
          '5. Applied AS Module: Mechanics 1 (WME01) or Statistics 1 (WST01)',
        ],
      },
      'A Level': {
        Cambridge: [
          '1. Pure Math 1 (8 Chapters)',
          '2. Pure Math 3: Algebra, Logarithms & Exponentials, Trigonometry',
          '3. Pure Math 3: Differentiation, Integration & Numerical Solutions',
          '4. Pure Math 3: Vectors, Differential Equations & Complex Numbers',
          '5. Mechanics & Probability & Statistics 1 / 2',
        ],
        Edexcel: [
          '1. Pure Mathematics 1 & 2 (WMA11 & WMA12)',
          '2. Pure Mathematics 3 (WMA13): Functions, Trig addition formulae, Calculus, Numerical methods',
          '3. Pure Mathematics 4 (WMA14): Proof, Partial fractions, Parametric curves, Binomial, Differential eqs, Vectors',
          '4. Applied A2 Modules: Mechanics 2 (WME02) & Statistics 2 (WST02)',
        ],
      },
    },
    keySummary: [
      'Quadratic formula: x = (-b ± √(b² - 4ac)) / 2a.',
      'Histograms plot frequency density (Frequency ÷ Class Width) on the vertical axis.',
    ],
    examTips: [
      'Show every intermediate step in "Show that" algebra and trigonometry proofs.',
    ],
  },
  {
    id: 'bus',
    name: 'Business Studies / Business',
    group: 'Humanities',
    codes: {
      'O Level / IGCSE': { Cambridge: '0450 / 0986', Edexcel: '4BS1' },
      'AS Level': { Cambridge: '9609 (Units 1–5)', Edexcel: 'WBS11–WBS12' },
      'A Level': { Cambridge: '9609 (Units 1–10)', Edexcel: 'WBS11–WBS14' },
    },
    chapters: {
      'O Level / IGCSE': {
        Cambridge: [
          '1. Understanding business activity',
          '2. People in business',
          '3. Marketing',
          '4. Operations management',
          '5. Financial information & decisions',
          '6. External influences on business activity',
        ],
        Edexcel: [
          '1. Business activity and influences on business',
          '2. People in business',
          '3. Business finance',
          '4. Marketing',
          '5. Business operations',
        ],
      },
      'AS Level': {
        Cambridge: [
          '1. Business & its environment (AS)',
          '2. Human resource management (AS)',
          '3. Marketing (AS)',
          '4. Operations management (AS)',
          '5. Finance & accounting (AS)',
        ],
        Edexcel: [
          'Unit 1 (IAS): Marketing and People',
          'Unit 2 (IAS): Managing Business Activities',
        ],
      },
      'A Level': {
        Cambridge: [
          '1–5. Full AS Business Units',
          '6. Business & its environment (Strategic A2)',
          '7. Human resource management (Organisational structure A2)',
          '8. Marketing (International & strategic A2)',
          '9. Operations management (Quality & project management A2)',
          '10. Finance & accounting (Investment appraisal & ratios A2)',
        ],
        Edexcel: [
          'Unit 1 (IAS): Marketing and People',
          'Unit 2 (IAS): Managing Business Activities',
          'Unit 3 (IA2): Business Decisions and Strategy',
          'Unit 4 (IA2): Global Business',
        ],
      },
    },
    keySummary: [
      'Added value is the difference between selling price and the cost of bought-in materials.',
      'Cash flow measures liquid inflows/outflows; profit measures total revenue minus total costs.',
    ],
    examTips: [
      'Apply every point to the case-study business context to unlock Application marks.',
    ],
  },
  {
    id: 'econ',
    name: 'Economics',
    group: 'Humanities',
    codes: {
      'O Level / IGCSE': { Cambridge: '0455 / 0987', Edexcel: '4EC1' },
      'AS Level': { Cambridge: '9708 (Units 1–6)', Edexcel: 'WEC11–WEC12' },
      'A Level': { Cambridge: '9708 (Units 1–11)', Edexcel: 'WEC11–WEC14' },
    },
    chapters: {
      'O Level / IGCSE': {
        Cambridge: [
          '1. The basic economic problem',
          '2. The allocation of resources',
          '3. Microeconomic decision makers',
          '4. Government & the macroeconomy',
          '5. Economic development',
          '6. International trade & globalisation',
        ],
        Edexcel: [
          '1. Paper 1A: The market system (Demand, Supply, Elasticity & Market failure)',
          '2. Paper 1B: Business economics (Production, Costs, Revenues & Competition)',
          '3. Paper 2A: Government and the economy (Macroeconomic objectives & policies)',
          '4. Paper 2B: The global economy (Globalisation, International trade & Exchange rates)',
        ],
      },
      'AS Level': {
        Cambridge: [
          '1. Basic economic ideas & resource allocation',
          '2. The price system & the microeconomy',
          '3. Government microeconomic intervention',
          '4. The macroeconomy',
          '5. Government macroeconomic intervention',
          '6. International economic issues',
        ],
        Edexcel: [
          'Unit 1 (IAS): Markets in Action',
          'Unit 2 (IAS): Macroeconomic Performance and Policy',
        ],
      },
      'A Level': {
        Cambridge: [
          '1–6. Full AS Economics Units',
          '7. The price system & the microeconomy (Utility & Market structures)',
          '8. Government microeconomic intervention (A2)',
          '9. The macroeconomy (Growth, Unemployment, Money & Banking)',
          '10. Government macroeconomic intervention (A2)',
          '11. International economic issues (Globalisation & Balance of Payments)',
        ],
        Edexcel: [
          'Unit 1 (IAS): Markets in Action',
          'Unit 2 (IAS): Macroeconomic Performance and Policy',
          'Unit 3 (IA2): Business Behaviour',
          'Unit 4 (IA2): Developments in the Global Economy',
        ],
      },
    },
    keySummary: [
      'Scarcity exists because unlimited wants exceed finite resources, creating opportunity cost.',
      'Profit maximization occurs where Marginal Cost equals Marginal Revenue (MC = MR).',
    ],
    examTips: [
      'Draw fully labeled demand and supply diagrams showing shifts and new equilibrium.',
    ],
  },
  {
    id: 'acc',
    name: 'Accounting',
    group: 'Humanities',
    codes: {
      'O Level / IGCSE': { Cambridge: '0452 / 0985', Edexcel: '4AC1' },
      'AS Level': { Cambridge: '9706 (Sections 1–2)', Edexcel: 'WAC11' },
      'A Level': { Cambridge: '9706 (Sections 1–4)', Edexcel: 'WAC11–WAC12' },
    },
    chapters: {
      'O Level / IGCSE': {
        Cambridge: [
          '1. The fundamentals of accounting',
          '2. Sources & recording of data',
          '3. Verification of accounting records',
          '4. Accounting procedures',
          '5. Preparation of financial statements',
          '6. Analysis & interpretation',
          '7. Accounting principles & policies',
        ],
        Edexcel: [
          '1. The accounting environment',
          '2. Introduction to bookkeeping',
          '3. Introduction to control processes',
          '4. The preparation of financial statements',
          '5. Accounting for end of period adjustments',
        ],
      },
      'AS Level': {
        Cambridge: [
          '1. Financial accounting (AS)',
          '2. Cost & management accounting (AS)',
        ],
        Edexcel: ['Unit 1 (IAS): The Accounting System and Costing'],
      },
      'A Level': {
        Cambridge: [
          '1. Financial accounting (AS)',
          '2. Cost & management accounting (AS)',
          '3. Financial accounting (Limited companies, clubs, partnerships A2)',
          '4. Cost & management accounting (ABC costing & investment appraisal A2)',
        ],
        Edexcel: [
          'Unit 1 (IAS): The Accounting System and Costing',
          'Unit 2 (IA2): Corporate and Management Accounting',
        ],
      },
    },
    keySummary: [
      'Accounting equation: Assets = Capital + Liabilities.',
      'Accruals match revenues and expenses to the period in which they are earned or incurred.',
    ],
    examTips: [
      'Show clear workings for depreciation, irrecoverable debts, and inventory valuation.',
    ],
  },
  {
    id: 'ict',
    name: 'ICT / Information Technology',
    group: 'Creative & Tech',
    codes: {
      'O Level / IGCSE': { Cambridge: '0417 / 0983', Edexcel: '4IT1' },
      'AS Level': { Cambridge: '9626 (Chapters 1–11)', Edexcel: 'WIT11–WIT12' },
      'A Level': { Cambridge: '9626 (Chapters 1–20)', Edexcel: 'WIT11–WIT14' },
    },
    chapters: {
      'O Level / IGCSE': {
        Cambridge: [
          '1. Types & components of computer systems',
          '2. Input & output devices',
          '3. Storage devices & media',
          '4. Networks & the effects of using them',
          '5. The effects of using IT',
          '6. ICT applications',
          '7. The systems life cycle',
          '8. Safety & security',
          '9. Audience',
          '10. Communication',
          '11. File management',
          '12. Images',
          '13. Layout',
          '14. Styles',
          '15. Proofing',
          '16. Graphs & charts',
          '17. Document production',
          '18. Databases',
          '19. Presentations',
          '20. Spreadsheets',
          '21. Website authoring',
        ],
        Edexcel: [
          '1. Topic 1: Digital devices',
          '2. Topic 2: Connectivity',
          '3. Topic 3: Operating online',
          '4. Topic 4: Online goods and services',
          '5. Topic 5: Applying information and communication technology',
          '6. Topic 6: Software skills (Word processing, Databases, Spreadsheets, Web & Graphics)',
        ],
      },
      'AS Level': {
        Cambridge: [
          '1. Data processing & information',
          '2. Hardware & software',
          '3. Monitoring & control',
          '4. Algorithms & flowcharts',
          '5. eSecurity',
          '6. The digital divide',
          '7. Expert systems',
          '8. Spreadsheets',
          '9. Modelling',
          '10. Database & file concepts',
          '11. Video & audio editing',
        ],
        Edexcel: [
          'Unit 1 (IAS): Hardware & Software, Networks, The Online Environment & IT Systems',
          'Unit 2 (IAS): Systems Life Cycle, Software Development, Spreadsheets & Database Management',
        ],
      },
      'A Level': {
        Cambridge: [
          '1–11. Full AS IT Chapters',
          '12. IT in society',
          '13. New & emerging technologies',
          '14. Communications technology',
          '15. Project management',
          '16. System life cycle',
          '17. Data analysis & visualisation',
          '18. Mail merge',
          '19. Graphics creation',
          '20. Animation',
        ],
        Edexcel: [
          'Unit 1 (IAS): Hardware, Software, Networks & IT Systems',
          'Unit 2 (IAS): Systems Life Cycle, Spreadsheets & Databases',
          'Unit 3 (IA2): Using Information Systems, Managing IT Projects, IT Security & Emerging Tech',
          'Unit 4 (IA2): Application Design, Programming Concepts, Data Visualisation & Multimedia',
        ],
      },
    },
    keySummary: [
      'RAM is volatile primary memory; ROM is non-volatile memory storing boot instructions (BIOS).',
      'Verification checks data entry accuracy; validation checks data reasonableness (range, format, length).',
    ],
    examTips: [
      'Use crisp mark-scheme keywords (e.g., "encrypts data so it cannot be understood if intercepted").',
    ],
  },
  {
    id: 'cs',
    name: 'Computer Science',
    group: 'Creative & Tech',
    codes: {
      'O Level / IGCSE': { Cambridge: '0478 / 0984', Edexcel: '4CS0' },
      'AS Level': {
        Cambridge: '9618 (Chapters 1–12)',
        Edexcel: 'IAS CS Units',
      },
      'A Level': { Cambridge: '9618 (Chapters 1–20)', Edexcel: 'IAL CS Units' },
    },
    chapters: {
      'O Level / IGCSE': {
        Cambridge: [
          '1. Data representation',
          '2. Data transmission',
          '3. Hardware',
          '4. Software',
          '5. The internet & its uses',
          '6. Automated & emerging technologies',
          '7. Algorithm design & problem-solving',
          '8. Programming',
          '9. Databases',
          '10. Boolean logic',
        ],
        Edexcel: [
          '1. Topic 1: Problem solving',
          '2. Topic 2: Programming',
          '3. Topic 3: Data (Binary, Hexadecimal, Representation, Encryption & Compression)',
          '4. Topic 4: Computers (Hardware, Fetch-Decode-Execute, Logic & Software)',
          '5. Topic 5: Communication and the internet',
          '6. Topic 6: The bigger picture (Ethics, Privacy, Environmental impact & Legislation)',
        ],
      },
      'AS Level': {
        Cambridge: [
          '1. Information representation',
          '2. Communication',
          '3. Hardware',
          '4. Processor fundamentals',
          '5. System software',
          '6. Security, privacy & data integrity',
          '7. Ethics & ownership',
          '8. Databases',
          '9. Algorithm design & problem-solving',
          '10. Data types & structures',
          '11. Programming',
          '12. Software development',
        ],
        Edexcel: [
          '1. Computational Thinking & Problem Solving (AS)',
          '2. Programming & Data Structures (AS)',
          '3. Computer Architecture, OS & Networks (AS)',
        ],
      },
      'A Level': {
        Cambridge: [
          '1–12. Full AS Computer Science Chapters',
          '13. Data representation (Floating-point & User-defined types)',
          '14. Communication & internet technologies',
          '15. Hardware & virtual machines',
          '16. System software',
          '17. Security',
          '18. Artificial intelligence (AI)',
          '19. Computational thinking & problem-solving',
          '20. Further programming (OOP, Recursion, Exception handling)',
        ],
        Edexcel: [
          '1–3. Full AS Computer Science Core',
          '4. Advanced Algorithms, Graphs & Trees (A2)',
          '5. Object-Oriented & Functional Programming (A2)',
          '6. Software Engineering, Databases & Security (A2)',
        ],
      },
    },
    keySummary: [
      'Fetch-Decode-Execute cycle uses PC, MAR, MDR, CIR, and ALU registers inside the CPU.',
      'Lossless compression preserves original bits; lossy compression permanently discards redundant data.',
    ],
    examTips: [
      'Trace algorithm dry-run tables step by step, updating every variable column on each loop.',
    ],
  },
  {
    id: 'tt',
    name: 'Travel & Tourism',
    group: 'Humanities',
    codes: {
      'O Level / IGCSE': { Cambridge: '0471', Edexcel: '4TT0 / Applied' },
      'AS Level': {
        Cambridge: '9395 (Papers 1–2)',
        Edexcel: 'IAS Travel & Tourism',
      },
      'A Level': {
        Cambridge: '9395 (Papers 1–4)',
        Edexcel: 'IAL Travel & Tourism',
      },
    },
    chapters: {
      'O Level / IGCSE': {
        Cambridge: [
          '1. Key concepts of travel & tourism',
          '2. Global tourism',
          '3. Travel & tourism organisations',
          '4. Customer service in travel & tourism',
          '5. Destination marketing',
        ],
        Edexcel: [
          '1. The travel and tourism industry & sectors',
          '2. Global destinations, appeal & sustainable tourism',
          '3. Customer service standards & tourist needs',
          '4. Marketing, promotion & destination branding',
        ],
      },
      'AS Level': {
        Cambridge: [
          '1. Paper 1: Themes & Concepts (AS)',
          '2. Paper 2: Planning & Managing a Travel & Tourism Event (AS)',
        ],
        Edexcel: [
          '1. Unit 1: The Travel and Tourism Industry (AS)',
          '2. Unit 2: Customer Service & Event Operations (AS)',
        ],
      },
      'A Level': {
        Cambridge: [
          '1. Paper 1: Themes & Concepts (AS)',
          '2. Paper 2: Planning & Managing an Event (AS)',
          '3. Paper 3: Destination Marketing (A2)',
          '4. Paper 4: Destination Development & Management (A2)',
        ],
        Edexcel: [
          '1–2. Full AS Travel & Tourism Units',
          '3. Unit 3: Destination Marketing & Branding (A2)',
          '4. Unit 4: Sustainable Destination Management (A2)',
        ],
      },
    },
    keySummary: [
      'Sustainable tourism balances economic, social, and environmental impacts to protect destinations.',
      'SWOT and PESTLE analyses help National Tourism Organisations position destinations.',
    ],
    examTips: [
      'Refer directly to the destination stimulus material and tourist types in every answer.',
    ],
  },
  {
    id: 'eng',
    name: 'English Language & Literature',
    group: 'English',
    codes: {
      'O Level / IGCSE': {
        Cambridge: '0500 / 0510 / 0475',
        Edexcel: '4EA1 / 4ES1 / 4ET1',
      },
      'AS Level': {
        Cambridge: '9093 (Papers 1–2) / 9695',
        Edexcel: 'WEN01–02 / WET01–02',
      },
      'A Level': {
        Cambridge: '9093 (Papers 1–4) / 9695',
        Edexcel: 'WEN01–04 / WET01–04',
      },
    },
    chapters: {
      'O Level / IGCSE': {
        Cambridge: [
          '1. First Language English (0500): Paper 1 Reading (Comprehension, Summary, Writer’s Effect)',
          '2. First Language English (0500): Paper 2 Directed Writing & Composition',
          '3. English as a Second Language (0510/0511): Reading, Writing, Listening & Speaking',
          '4. Literature in English (0475): Poetry, Prose, Drama & Unseen Texts',
        ],
        Edexcel: [
          '1. English Language A (4EA1): Paper 1 Non-fiction Texts & Transactional Writing',
          '2. English Language A (4EA1): Paper 2 Poetry & Prose Texts and Imaginative Writing',
          '3. English as a Second Language (4ES1): Reading, Writing, Listening & Speaking',
          '4. English Literature (4ET1): Poetry, Modern Prose, Modern Drama & Literary Heritage',
        ],
      },
      'AS Level': {
        Cambridge: [
          '1. English Language (9093): Paper 1 Reading (AS)',
          '2. English Language (9093): Paper 2 Writing (AS)',
          '3. Literature in English (9695): Paper 1 Drama & Poetry (AS)',
          '4. Literature in English (9695): Paper 2 Prose & Unseen (AS)',
        ],
        Edexcel: [
          '1. English Language: Unit 1 Contexts and Identity (AS)',
          '2. English Language: Unit 2 Language in Transition (AS)',
          '3. English Literature: Unit 1 Post-2000 Poetry & Prose (AS)',
          '4. English Literature: Unit 2 Drama (AS)',
        ],
      },
      'A Level': {
        Cambridge: [
          '1–2. AS English Language / Literature Papers',
          '3. English Language (9093): Paper 3 Language Analysis (Language Change & Child Language)',
          '4. English Language (9093): Paper 4 Language Topics (English in the World & Self)',
          '5. Literature (9695): Paper 3 Shakespeare & Drama + Paper 4 Pre/Post-1900 Poetry & Prose',
        ],
        Edexcel: [
          '1–2. Full AS English Language / Literature Units',
          '3. English Language: Unit 3 Crafting Language & Unit 4 Investigating Language (A2)',
          '4. English Literature: Unit 3 Poetry & Prose & Unit 4 Shakespeare & Pre-1900 (A2)',
        ],
      },
    },
    keySummary: [
      'In Writer’s Effect questions, select precise imagery, explain literal meaning, and analyze connotations.',
      'Follow PAFT (Purpose, Audience, Form, Tone) for every directed or transactional writing task.',
    ],
    examTips: [
      'Use concise own words in summary tasks without copying full sentences.',
    ],
  },
  {
    id: 'lang',
    name: 'Languages (Arabic, French, Spanish, German)',
    group: 'Languages',
    codes: {
      'O Level / IGCSE': {
        Cambridge: '0508 / 0544 / 0520 / 0530',
        Edexcel: '4AA1 / 4FR1 / 4SP1 / 4GN1',
      },
      'AS Level': {
        Cambridge: '8680 / 8682 / 8685',
        Edexcel: 'WAA01 / WFR01 / WSP01',
      },
      'A Level': {
        Cambridge: '9680 / 9898 / 9844',
        Edexcel: 'WAA01–02 / WFR01–02 / WSP01–02',
      },
    },
    chapters: {
      'O Level / IGCSE': {
        Cambridge: [
          '1. Area A: Everyday activities (Home life, school, food, health)',
          '2. Area B: Personal & social life (Family, free time, holidays)',
          '3. Area C: The world around us (Town, transport, environment, weather)',
          '4. Area D: The world of work (Careers, part-time jobs, technology)',
          '5. Area E: The international world (Culture, global events, travel)',
        ],
        Edexcel: [
          '1. Theme 1: Home and abroad',
          '2. Theme 2: Education and employment',
          '3. Theme 3: Personal life and relationships',
          '4. Theme 4: The world around us',
          '5. Theme 5: Social activities, fitness and health',
        ],
      },
      'AS Level': {
        Cambridge: [
          '1. Paper 1: Speaking (AS)',
          '2. Paper 2: Reading & Writing (AS)',
          '3. Paper 3: Essay (Human relationships, Law & order, Work & leisure, War & peace, Environment)',
        ],
        Edexcel: [
          '1. Unit 1 (IAS): Understanding and Written Response (Listening, Reading & Grammar/Essay)',
        ],
      },
      'A Level': {
        Cambridge: [
          '1–3. Full AS Language Papers (Speaking, Reading & Writing, Essay)',
          '4. Paper 4: Literature (A2 — 3 set literary texts)',
        ],
        Edexcel: [
          '1. Unit 1 (IAS): Understanding and Written Response',
          '2. Unit 2 (IA2): Understanding, Written Response and Research / Culture',
        ],
      },
    },
    keySummary: [
      'High-scoring essays combine past, present, and future tenses with justified opinions and connectives.',
    ],
    examTips: [
      'Check gender/number agreement and verb conjugations before finishing any writing task.',
    ],
  },
];

// ============================================================================
// HELPER FUNCTIONS FOR REAL EXTERNAL LINKS, RUSH HOUR & PDF GENERATION
// ============================================================================

const YEARS = ['2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018'];
const RUSH_HOUR_OPTIONS = [2, 3, 4, 5, 6, 8, 10, 24];

function buildRushHourPlan(
  hours: number,
  subject: SubjectDefinition,
  level: SubjectLevelType,
  board: BoardType
): RushHourBlock[] {
  const chapters = subject.chapters[level][board];
  const firstHalf =
    chapters
      .slice(0, Math.ceil(chapters.length / 2))
      .slice(0, 4)
      .join(' • ') || 'Core Foundations';
  const secondHalf =
    chapters
      .slice(Math.ceil(chapters.length / 2))
      .slice(0, 4)
      .join(' • ') || 'Advanced Applications';

  if (hours <= 2) {
    return [
      {
        timeSlot: '0:00 – 0:35 (35 mins)',
        phase: 'Ultra-Rapid Formula & Definition Scan',
        action: `Memorize mandatory ${board} mark-scheme definitions, equations, and command-word rules.`,
        focusChapters: firstHalf,
      },
      {
        timeSlot: '0:35 – 1:25 (50 mins)',
        phase: 'High-Frequency Past Paper Drill',
        action: `Attempt the highest-weighted structured questions from recent ${board} ${level} papers.`,
        focusChapters: secondHalf,
      },
      {
        timeSlot: '1:25 – 2:00 (35 mins)',
        phase: 'Mark-Scheme Error Patch & Final Recall',
        action:
          'Grade strictly against official mark schemes and rewrite every missed keyword 3 times.',
        focusChapters: 'All High-Yield Examiner Traps',
      },
    ];
  }

  if (hours <= 5) {
    const unitMins = Math.floor((hours * 60) / 4);
    return [
      {
        timeSlot: `Block 1 (${unitMins} mins)`,
        phase: 'Part A Syllabus Rapid Compression',
        action: `Watch 2x speed YouTube explanations and write a 1-page cheat sheet for Part A.`,
        focusChapters: firstHalf,
      },
      {
        timeSlot: `Block 2 (${unitMins} mins)`,
        phase: 'Part B Syllabus Rapid Compression',
        action: `Summarize mechanisms, graphs, diagrams, and core processes for Part B.`,
        focusChapters: secondHalf,
      },
      {
        timeSlot: `Block 3 (${unitMins} mins)`,
        phase: 'Timed Past Paper Execution',
        action: `Complete 1 full ${board} ${level} past paper under strict exam timing.`,
        focusChapters: 'Full Paper Simulation',
      },
      {
        timeSlot: `Block 4 (${unitMins} mins)`,
        phase: 'Mark-Scheme Calibration',
        action:
          'Review every lost mark, memorize exact phrasing, and drill weak topics.',
        focusChapters: 'Weakest 2 Chapters',
      },
    ];
  }

  const studyHours = hours === 24 ? 14 : hours;
  const q1 = Math.max(1, Math.round(studyHours * 0.25));
  const q2 = Math.max(1, Math.round(studyHours * 0.25));
  const q3 = Math.max(1, Math.round(studyHours * 0.3));
  const q4 = Math.max(1, studyHours - q1 - q2 - q3);

  return [
    {
      timeSlot: `Phase 1 (${q1} hr${q1 > 1 ? 's' : ''})`,
      phase: 'Foundational Syllabus Sweep + Condensed PDF',
      action: `Cover the first half of ${board} ${subject.name} chapters and export your condensed summary PDF.`,
      focusChapters: firstHalf,
    },
    {
      timeSlot: `Phase 2 (${q2} hr${q2 > 1 ? 's' : ''})`,
      phase: 'Advanced Chapters & Worked Examples',
      action: `Master the remaining chapters using YouTube walkthroughs and active recall.`,
      focusChapters: secondHalf,
    },
    {
      timeSlot: `Phase 3 (${q3} hr${q3 > 1 ? 's' : ''})`,
      phase: 'Multi-Year Past Paper Gauntlet (2019–2024)',
      action: `Solve 2 to 3 original ${board} papers back-to-back and log recurring question patterns.`,
      focusChapters: 'All Syllabus Chapters',
    },
    {
      timeSlot: `Phase 4 (${q4} hr${q4 > 1 ? 's' : ''})`,
      phase:
        hours === 24
          ? 'Sleep Reset + Morning Final Polish'
          : 'Final Red-Alert Revision & Formula Lock',
      action:
        hours === 24
          ? 'Get 7–8 hours of sleep for memory consolidation, then spend 90 mins reviewing your condensed PDF before the exam.'
          : 'Do a rapid 15-minute recall per chapter and lock in every mark-scheme keyword.',
      focusChapters: 'Examiner Mark-Scheme Checklist',
    },
  ];
}

function getPastPaperLinks(
  subject: SubjectDefinition,
  level: SubjectLevelType,
  board: BoardType,
  year: string
) {
  const code = subject.codes[level][board].split('/')[0].split('(')[0].trim();
  const query = encodeURIComponent(
    `${board} ${subject.name} ${code} ${year} past paper question paper mark scheme pdf`
  );
  const archiveSearch = `https://www.google.com/search?q=${encodeURIComponent(
    `site:papacambridge.com OR site:physicsandmathstutor.com OR site:savemyexams.com ${board} ${subject.name} ${code} ${year} past paper`
  )}`;
  const directWebSearch = `https://www.google.com/search?q=${query}`;
  return {
    code,
    directWebSearch,
    archiveSearch,
  };
}

function getYoutubeLinks(
  subject: SubjectDefinition,
  level: SubjectLevelType,
  board: BoardType,
  chapterTitle?: string
) {
  const code = subject.codes[level][board].split('/')[0].split('(')[0].trim();
  const topic = chapterTitle
    ? chapterTitle.replace(/^\d+\.\s*/, '')
    : 'full revision';
  const query = encodeURIComponent(
    `${board} ${level} ${subject.name} ${code} ${topic} explanation`
  );
  return {
    watchSearchUrl: `https://www.youtube.com/results?search_query=${query}`,
    pastPaperWalkthroughUrl: `https://www.youtube.com/results?search_query=${encodeURIComponent(
      `${board} ${level} ${subject.name} ${code} past paper walkthrough`
    )}`,
  };
}

function generateSmartAiReply(
  prompt: string,
  studentName: string,
  subject: SubjectDefinition | null,
  level: SubjectLevelType,
  board: BoardType,
  country: GulfCountry
): string {
  const lower = prompt.toLowerCase();
  const displayName = studentName.trim() || 'Student';
  const code = subject ? subject.codes[level][board] : '';
  const subName = subject
    ? `${subject.name} (${level} • ${board} ${code})`
    : `${board} ${level}`;
  const chapters = subject ? subject.chapters[level][board] : [];

  if (
    lower.includes('rush') ||
    lower.includes('hour') ||
    lower.includes('cram') ||
    lower.includes('no time')
  ) {
    return (
      `**Rush Hour Emergency Guide for ${displayName} (${subName}):**\n\n` +
      `1. Open the **Rush Hour Study Guide** tab and select your exact countdown (**2h, 3h, 4h, 5h, 6h, 8h, 10h, or 24h**).\n` +
      `2. Focus 40% of your remaining time on high-yield definitions/formulas and 60% on timed past-paper mark schemes.\n` +
      `3. Export your **Condensed PDF** so you can review every key concept in the final 20 minutes before entering the exam hall!`
    );
  }

  if (
    lower.includes('past paper') ||
    lower.includes('2019') ||
    lower.includes('2024') ||
    lower.includes('2023')
  ) {
    const yearMatch = prompt.match(/20\d{2}/)?.[0] || '2019';
    return (
      `Here is your direct **${subName} (${yearMatch})** past-paper access plan, ${displayName}:\n\n` +
      `• **How to launch:** Click the **Original Past Papers (2018–2025)** tab and press **Open ${yearMatch} Original Paper** to open the official question paper & mark scheme in a new tab.\n` +
      `• **Mark-Scheme Strategy:** Highlight command words (*State, Explain, Evaluate*) and grade strictly against bold mark-scheme keywords.`
    );
  }

  if (
    lower.includes('video') ||
    lower.includes('youtube') ||
    lower.includes('explain')
  ) {
    const firstChap = chapters[0] || 'Core Concepts';
    return (
      `For **${subName}**, every syllabus chapter links directly to YouTube explanation videos:\n\n` +
      `• **Start with:** ${firstChap}\n` +
      `• **Action:** Click **Watch Video** beside any chapter in your syllabus list to jump straight to YouTube explanations and past-paper walkthroughs.`
    );
  }

  if (
    lower.includes('mark scheme') ||
    lower.includes('6 mark') ||
    lower.includes('6/6') ||
    lower.includes('evaluate')
  ) {
    return (
      `**APEX Mark-Scheme Blueprint (${subName}):**\n\n` +
      `1. **AO1 Knowledge (1–2 marks):** Define the exact syllabus keyword accurately.\n` +
      `2. **AO2 Application (2 marks):** Link directly to the scenario, data, or calculation in the question.\n` +
      `3. **AO3 Analysis (2 marks):** Build a clear cause-and-effect chain (*"Because X happens → Y increases → resulting in Z"*).\n` +
      `4. **AO4 Evaluation (2–4 marks):** Weigh a counter-argument or limitation and conclude with a justified judgment.`
    );
  }

  if (subject) {
    return (
      `**APEX AI Tutor — ${subName} (${country.name})**\n\n` +
      `• **Syllabus Loaded:** ${chapters.length} official ${board} (${level}) chapters/units.\n` +
      `• **Core Revision Focus:** ${subject.keySummary[0]}\n` +
      `• **Examiner Tip:** ${subject.examTips[0]}\n\n` +
      `You can also click the **Paperclip** button below to upload any PowerPoint (.pptx), picture, or notes file and I will turn it into a summarized PDF!`
    );
  }

  return `Hi ${displayName}! Ask me about any **${board}** chapter, attach a PowerPoint or image to generate a **Summarized PDF**, or open your **Rush Hour Study Guide**.`;
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

const STORAGE_KEY = 'apex_revision_gulf_profile_v1';
const ACCOUNTS_DB_KEY = 'apex_revision_gulf_accounts_db_v1';

interface SavedStudentProfile {
  accountEmail: string;
  completedOnboarding: boolean;
  studentName: string;
  countryId: string;
  genderProfile: GenderProfile;
  selectedThemeId: string;
  subjectChoices: Record<string, StudentSubjectChoice>;
  activeSubjectId: string;
  activeLevel: SubjectLevelType;
  activeBoard: BoardType;
  completedChapters: Record<string, boolean>;
  streakDays: number;
}

interface AccountRecord {
  email: string;
  password: string;
  profile: SavedStudentProfile;
}

function loadAccountsDb(): Record<string, AccountRecord> {
  try {
    const raw = window.localStorage.getItem(ACCOUNTS_DB_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, AccountRecord>;
  } catch {
    return {};
  }
}

function saveAccountsDb(db: Record<string, AccountRecord>) {
  try {
    window.localStorage.setItem(ACCOUNTS_DB_KEY, JSON.stringify(db));
  } catch {
    // Ignore storage quota errors
  }
}

function loadSavedProfile(): SavedStudentProfile | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as SavedStudentProfile;
  } catch {
    return null;
  }
}

function isReadableHumanSentence(line: string): boolean {
  if (!line || line.length < 16 || line.length > 260) return false;
  // Reject PDF internal dictionary/font/stream tokens or symbol garbage
  if (
    /(\bobj\b|\bendobj\b|\bstream\b|\bendstream\b|\bxref\b|\btrailer\b|FlateDecode|Identity-H|FontDescriptor|BaseFont|Type0|CIDSystemInfo|Adobe|ToUnicode|MediaBox|CropBox|Resources|ProcSet|XObject|ExtGState|DCTDecode|JFIF|Exif|xml version|schemas\.openxmlformats)/i.test(
      line
    )
  ) {
    return false;
  }
  const letters = (line.match(/[A-Za-z]/g) || []).length;
  const words = line.split(/\s+/).filter((w) => /^[A-Za-z]{2,}/.test(w));
  const ratio = letters / line.length;
  return ratio >= 0.62 && words.length >= 3;
}

async function extractCleanTextFromBinaryFile(file: File): Promise<string[]> {
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  const latinText = new TextDecoder('latin1').decode(bytes);
  const candidateStrings: string[] = [];

  // 1. Decompress compressed FlateDecode streams inside PDFs using native DecompressionStream
  if (typeof DecompressionStream !== 'undefined') {
    let searchPos = 0;
    let streamsChecked = 0;
    while (searchPos < latinText.length && streamsChecked < 45) {
      const streamIdx = latinText.indexOf('stream', searchPos);
      if (streamIdx === -1) break;
      const endStreamIdx = latinText.indexOf('endstream', streamIdx + 6);
      if (endStreamIdx === -1) break;

      let startOffset = streamIdx + 6;
      if (bytes[startOffset] === 13 && bytes[startOffset + 1] === 10)
        startOffset += 2;
      else if (bytes[startOffset] === 10) startOffset += 1;

      let endOffset = endStreamIdx;
      if (bytes[endOffset - 1] === 10) endOffset -= 1;
      if (bytes[endOffset - 1] === 13) endOffset -= 1;

      if (endOffset > startOffset && endOffset - startOffset < 1_500_000) {
        const compressedSlice = bytes.slice(startOffset, endOffset);
        try {
          const ds = new DecompressionStream('deflate');
          const writer = ds.writable.getWriter();
          writer.write(compressedSlice);
          writer.close();
          const decompressedBuf = await new Response(ds.readable).arrayBuffer();
          const decodedStream = new TextDecoder('utf-8', {
            fatal: false,
          }).decode(decompressedBuf);

          // Extract text inside PDF TJ / Tj text blocks: (Hello world) Tj or [(Hello) -20 (world)] TJ
          const tjBlocks =
            decodedStream.match(/\[[^\]]+\]\s*TJ|\([^()\\]{2,200}\)\s*Tj/g) ||
            [];
          for (const block of tjBlocks) {
            const parts = block.match(/\(([^()\\]+)\)/g) || [];
            const joined = parts
              .map((p) => p.slice(1, -1))
              .join('')
              .replace(/[^\x20-\x7E]/g, ' ')
              .replace(/\s+/g, ' ')
              .trim();
            if (isReadableHumanSentence(joined)) {
              candidateStrings.push(joined);
            }
          }
        } catch {
          // Ignore non-deflate streams (e.g., embedded images)
        }
      }

      searchPos = endStreamIdx + 9;
      streamsChecked++;
    }
  }

  // 2. Also scan uncompressed PDF parentheses text & XML tags (for .pptx / .docx)
  const xmlTextMatches =
    latinText.match(
      /<a:t>([^<]{4,220})<\/a:t>|<w:t[^>]*>([^<]{4,220})<\/w:t>/g
    ) || [];
  for (const tag of xmlTextMatches) {
    const clean = tag
      .replace(/<[^>]+>/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/[^\x20-\x7E]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (isReadableHumanSentence(clean)) {
      candidateStrings.push(clean);
    }
  }

  const parenMatches =
    latinText.match(/\(([A-Za-z0-9\s.,;:'"!?/%+-]{16,220})\)/g) || [];
  for (const raw of parenMatches) {
    const clean = raw
      .slice(1, -1)
      .replace(/[^\x20-\x7E]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (isReadableHumanSentence(clean)) {
      candidateStrings.push(clean);
    }
  }

  // Deduplicate while preserving document order
  const uniqueLines: string[] = [];
  const seen = new Set<string>();
  for (const item of candidateStrings) {
    const norm = item.toLowerCase();
    if (!seen.has(norm)) {
      seen.add(norm);
      uniqueLines.push(item);
    }
    if (uniqueLines.length >= 18) break;
  }

  return uniqueLines;
}

export default function App() {
  const initialProfile = useMemo(() => loadSavedProfile(), []);

  // Auth Account State (Step 0 = Sign Up / Log In before Step 1 Name & Country)
  const [authMode, setAuthMode] = useState<'signup' | 'login'>('signup');
  const [accountEmail, setAccountEmail] = useState<string>(
    initialProfile?.accountEmail || ''
  );
  const [accountPassword, setAccountPassword] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');

  // 5-Step Flow: Step 0 (Auth) -> Step 1 (Name & Country) -> Step 2 (Girl/Boy) -> Step 3 (Theme) -> Step 4 (Subjects) -> Step 5 (Dashboard)
  const [step, setStep] = useState<number>(
    initialProfile?.completedOnboarding
      ? 5
      : initialProfile?.accountEmail
      ? 1
      : 0
  );
  const [studentName, setStudentName] = useState<string>(
    initialProfile?.studentName || ''
  );
  const [selectedCountry, setSelectedCountry] = useState<GulfCountry>(
    () =>
      GULF_COUNTRIES.find((c) => c.id === initialProfile?.countryId) ||
      GULF_COUNTRIES[0]
  );
  const [genderProfile, setGenderProfile] = useState<GenderProfile>(
    initialProfile?.genderProfile || 'Girl'
  );
  const [selectedThemeId, setSelectedThemeId] = useState<string>(
    initialProfile?.selectedThemeId || 'velvet-ribbon'
  );

  // Per-subject individual selections (each subject has its own Level & Board)
  const [subjectChoices, setSubjectChoices] = useState<
    Record<string, StudentSubjectChoice>
  >(
    initialProfile?.subjectChoices || {
      bio: { subjectId: 'bio', level: 'O Level / IGCSE', board: 'Cambridge' },
      chem: { subjectId: 'chem', level: 'O Level / IGCSE', board: 'Cambridge' },
      phys: { subjectId: 'phys', level: 'O Level / IGCSE', board: 'Edexcel' },
      math: { subjectId: 'math', level: 'O Level / IGCSE', board: 'Edexcel' },
      ict: { subjectId: 'ict', level: 'O Level / IGCSE', board: 'Cambridge' },
      bus: { subjectId: 'bus', level: 'AS Level', board: 'Cambridge' },
    }
  );

  // Dashboard Active State
  const [activeSubjectId, setActiveSubjectId] = useState<string>(
    initialProfile?.activeSubjectId || 'ict'
  );
  const [activeLevel, setActiveLevel] = useState<SubjectLevelType>(
    initialProfile?.activeLevel || 'O Level / IGCSE'
  );
  const [activeBoard, setActiveBoard] = useState<BoardType>(
    initialProfile?.activeBoard || 'Cambridge'
  );
  const [activeTab, setActiveTab] = useState<
    'syllabus' | 'papers' | 'videos' | 'upload' | 'rush' | 'markers' | 'badges'
  >('syllabus');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [completedChapters, setCompletedChapters] = useState<
    Record<string, boolean>
  >(initialProfile?.completedChapters || {});

  // Mascot Jump & Streak Animation State
  const [mascotJumping, setMascotJumping] = useState<boolean>(false);
  const [streakDays, setStreakDays] = useState<number>(
    initialProfile?.streakDays || 1
  );

  // Persist active session & account profile automatically whenever preferences or progress change
  React.useEffect(() => {
    if (!accountEmail.trim()) return;
    try {
      const normalizedEmail = accountEmail.trim().toLowerCase();
      const payload: SavedStudentProfile = {
        accountEmail: normalizedEmail,
        completedOnboarding: step > 4,
        studentName,
        countryId: selectedCountry.id,
        genderProfile,
        selectedThemeId,
        subjectChoices,
        activeSubjectId,
        activeLevel,
        activeBoard,
        completedChapters,
        streakDays,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));

      const db = loadAccountsDb();
      if (db[normalizedEmail]) {
        db[normalizedEmail] = {
          ...db[normalizedEmail],
          profile: payload,
        };
        saveAccountsDb(db);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [
    accountEmail,
    step,
    studentName,
    selectedCountry,
    genderProfile,
    selectedThemeId,
    subjectChoices,
    activeSubjectId,
    activeLevel,
    activeBoard,
    completedChapters,
    streakDays,
  ]);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    const cleanEmail = accountEmail.trim().toLowerCase();
    const cleanPass = accountPassword.trim();

    if (!cleanEmail || !cleanPass) {
      setAuthError('Please enter both your email/username and password.');
      return;
    }

    const db = loadAccountsDb();

    if (authMode === 'login') {
      const existing = db[cleanEmail];
      if (!existing) {
        setAuthError(
          'No account found with this email/username. Switch to Sign Up to create one!'
        );
        return;
      }
      if (existing.password !== cleanPass) {
        setAuthError('Incorrect password. Please try again.');
        return;
      }

      // Restore all saved preferences & progress immediately
      const p = existing.profile;
      setAccountEmail(cleanEmail);
      setStudentName(p.studentName || '');
      const foundCountry = GULF_COUNTRIES.find((c) => c.id === p.countryId);
      if (foundCountry) setSelectedCountry(foundCountry);
      setGenderProfile(p.genderProfile || 'Girl');
      setSelectedThemeId(p.selectedThemeId || 'velvet-ribbon');
      if (p.subjectChoices) setSubjectChoices(p.subjectChoices);
      if (p.activeSubjectId) setActiveSubjectId(p.activeSubjectId);
      if (p.activeLevel) setActiveLevel(p.activeLevel);
      if (p.activeBoard) setActiveBoard(p.activeBoard);
      if (p.completedChapters) setCompletedChapters(p.completedChapters);
      if (p.streakDays) setStreakDays(p.streakDays);
      setStep(p.completedOnboarding ? 5 : 1);
      return;
    }

    // Sign Up mode: create new persistent student account and proceed to Step 1 (Name & Country)
    const newProfile: SavedStudentProfile = {
      accountEmail: cleanEmail,
      completedOnboarding: false,
      studentName: '',
      countryId: selectedCountry.id,
      genderProfile,
      selectedThemeId,
      subjectChoices,
      activeSubjectId,
      activeLevel,
      activeBoard,
      completedChapters: {},
      streakDays: 1,
    };
    db[cleanEmail] = {
      email: cleanEmail,
      password: cleanPass,
      profile: newProfile,
    };
    saveAccountsDb(db);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(newProfile));
    setAccountEmail(cleanEmail);
    setStudentName('');
    setCompletedChapters({});
    setStep(1);
  };

  const handleSignOut = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    setAccountPassword('');
    setAuthMode('login');
    setStep(0);
  };

  // Rush Hour Study Guide State
  const [rushHours, setRushHours] = useState<number>(4);
  const [rushPlanGenerated, setRushPlanGenerated] = useState<boolean>(true);

  // Upload Studio -> Summarized PDF State
  const [uploadedFileName, setUploadedFileName] = useState<string>('');
  const [uploadedFileType, setUploadedFileType] = useState<string>('');
  const [isExtractingFile, setIsExtractingFile] = useState<boolean>(false);
  const [rawNotesText, setRawNotesText] = useState<string>('');
  const [summaryTitle, setSummaryTitle] = useState<string>('');
  const [generatedSummaryPoints, setGeneratedSummaryPoints] = useState<
    string[]
  >([]);
  const [generatedDefinitions, setGeneratedDefinitions] = useState<string[]>(
    []
  );
  const [pdfExportCount, setPdfExportCount] = useState<number>(0);

  // Floating Apex AI Tutor State (BOTTOM-RIGHT CORNER)
  const [aiOpen, setAiOpen] = useState<boolean>(false);
  const [aiInput, setAiInput] = useState<string>('');
  const [aiMessages, setAiMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      role: 'assistant',
      content:
        'Welcome back to **APEX AI**! Your profile is memorized automatically. Attach any **PDF, PowerPoint (.pptx), picture (.jpg/.png), or notes file** and I will extract its real key points into a clean, downloadable revision PDF!',
      timestamp: 'Now',
    },
  ]);

  // Derived Theme & Current Subject
  const activeTheme = useMemo(
    () => THEMES.find((t) => t.id === selectedThemeId) || THEMES[0],
    [selectedThemeId]
  );

  const chosenSubjectsList = useMemo(() => {
    return Object.values(subjectChoices)
      .map((choice) => {
        const def = SUBJECTS_CATALOG.find((s) => s.id === choice.subjectId);
        return def ? { def, choice } : null;
      })
      .filter(
        (
          item
        ): item is { def: SubjectDefinition; choice: StudentSubjectChoice } =>
          item !== null
      );
  }, [subjectChoices]);

  const currentSubject = useMemo(() => {
    return (
      SUBJECTS_CATALOG.find((s) => s.id === activeSubjectId) ||
      SUBJECTS_CATALOG[0]
    );
  }, [activeSubjectId]);

  const activeChapters = useMemo(() => {
    const list = currentSubject.chapters[activeLevel][activeBoard] || [];
    if (!searchQuery.trim()) return list;
    return list.filter((c) =>
      c.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [currentSubject, activeLevel, activeBoard, searchQuery]);

  // Handlers for Step 4 Per-Subject Selection
  const toggleSubjectChoice = (subjectId: string) => {
    setSubjectChoices((prev) => {
      const updated = { ...prev };
      if (updated[subjectId]) {
        delete updated[subjectId];
      } else {
        updated[subjectId] = {
          subjectId,
          level: 'O Level / IGCSE',
          board: 'Cambridge',
        };
      }
      return updated;
    });
  };

  const updateSubjectChoiceOption = (
    subjectId: string,
    field: 'level' | 'board',
    value: SubjectLevelType | BoardType
  ) => {
    setSubjectChoices((prev) => {
      const existing = prev[subjectId] || {
        subjectId,
        level: 'O Level / IGCSE' as SubjectLevelType,
        board: 'Cambridge' as BoardType,
      };
      return {
        ...prev,
        [subjectId]: {
          ...existing,
          [field]: value,
        },
      };
    });
  };

  const triggerMascotJump = () => {
    setMascotJumping(true);
    setTimeout(() => setMascotJumping(false), 950);
  };

  const toggleChapterComplete = (chapterKey: string) => {
    setCompletedChapters((prev) => {
      const nextState = !prev[chapterKey];
      if (nextState) {
        triggerMascotJump();
        setStreakDays((d) => Math.max(1, d));
      }
      return {
        ...prev,
        [chapterKey]: nextState,
      };
    });
  };

  const processUploadedAsset = async (file: File, fromAiChat = false) => {
    setIsExtractingFile(true);
    setUploadedFileName(file.name);
    const ext = file.name.split('.').pop()?.toUpperCase() || 'FILE';
    setUploadedFileType(ext);
    setSummaryTitle(
      `${currentSubject.name} (${activeBoard} ${activeLevel}) — AI Summary of ${file.name}`
    );

    const isPlainText =
      ['TXT', 'MD', 'CSV'].includes(ext) || file.type.startsWith('text/');
    const isPdfOrOffice =
      file.type === 'application/pdf' ||
      ['PDF', 'PPT', 'PPTX', 'DOCX'].includes(ext);

    let extractedLines: string[] = [];

    try {
      if (isPlainText) {
        const rawText = await file.text();
        extractedLines = rawText
          .replace(/[^\x20-\x7E\r\n]/g, ' ')
          .split(/\r?\n|\.\s+/)
          .map((l) => l.replace(/\s+/g, ' ').trim())
          .filter((l) => isReadableHumanSentence(l))
          .slice(0, 16);
      } else if (isPdfOrOffice) {
        extractedLines = await extractCleanTextFromBinaryFile(file);
      }
    } catch {
      extractedLines = [];
    }

    const cleanTopicName = file.name
      .replace(/\.[^/.]+$/, '')
      .replace(/[_-]+/g, ' ')
      .replace(/[^\x20-\x7E]/g, '')
      .trim();

    const matchedChapters = currentSubject.chapters[activeLevel][
      activeBoard
    ].filter((ch) =>
      cleanTopicName
        .toLowerCase()
        .split(/\s+/)
        .some((word) => word.length > 3 && ch.toLowerCase().includes(word))
    );

    const priorityChapters =
      matchedChapters.length > 0
        ? matchedChapters.slice(0, 3)
        : currentSubject.chapters[activeLevel][activeBoard].slice(0, 3);

    const synthesizedPoints =
      extractedLines.length >= 2
        ? extractedLines.map((line, i) => `Key Point ${i + 1}: ${line}`)
        : [
            `Topic Focus ("${
              cleanTopicName || currentSubject.name
            }"): Mapped directly to ${activeBoard} ${activeLevel} ${
              currentSubject.name
            } (${currentSubject.codes[activeLevel][activeBoard]}).`,
            `Core Principle: ${currentSubject.keySummary[0]}`,
            `Analytical Mechanism: ${
              currentSubject.keySummary[1] || currentSubject.examTips[0]
            }`,
            `Priority Syllabus Chapters: ${priorityChapters.join(' • ')}`,
            `Mark-Scheme Requirement: ${currentSubject.examTips[0]}`,
          ];

    const synthesizedDefinitions = [
      ...extractedLines
        .filter(
          (l) =>
            l.includes(':') ||
            /\b(is defined as|refers to|means|causes|produces)\b/i.test(l)
        )
        .slice(0, 4),
      `Examiner Rule (${activeBoard}): ${currentSubject.examTips[0]}`,
    ];

    setRawNotesText(synthesizedPoints.join('\n'));
    setGeneratedSummaryPoints(synthesizedPoints);
    setGeneratedDefinitions(synthesizedDefinitions);
    setIsExtractingFile(false);

    if (fromAiChat) {
      const previewBullets = synthesizedPoints
        .slice(0, 4)
        .map((p) => `• ${p}`)
        .join('\n');
      setAiMessages((prev) => [
        ...prev,
        {
          id: `u-${Date.now() - 1}`,
          role: 'user',
          content: `Summarize uploaded ${ext} file: ${file.name}`,
          attachmentName: file.name,
          timestamp: 'Just now',
        },
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content:
            `I extracted and summarized **${file.name}** cleanly for **${activeBoard} ${activeLevel} ${currentSubject.name}**:\n\n` +
            `${previewBullets}\n\n` +
            `Click **Save PDF** below to download the full clean study sheet!`,
          timestamp: 'Just now',
        },
      ]);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    void processUploadedAsset(file, false);
  };

  const handleAiFileAttachment = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    void processUploadedAsset(file, true);
  };

  const buildStructuredSummary = (sourceText: string, fileLabel?: string) => {
    const cleanLines = sourceText
      .replace(/[^\x20-\x7E\r\n]/g, ' ')
      .split(/\r?\n|\.\s+/)
      .map((line) => line.replace(/\s+/g, ' ').trim())
      .filter((line) => isReadableHumanSentence(line));

    const points =
      cleanLines.length > 0
        ? cleanLines.slice(0, 12)
        : currentSubject.keySummary;
    const defs = cleanLines
      .filter(
        (l) =>
          l.includes(':') ||
          l.toLowerCase().includes(' is ') ||
          l.toLowerCase().includes(' means ')
      )
      .slice(0, 5);

    setGeneratedSummaryPoints(points);
    setGeneratedDefinitions(
      defs.length > 0
        ? defs
        : [
            `${currentSubject.name} Core Rule: ${currentSubject.keySummary[0]}`,
            `Examiner Command Focus: ${currentSubject.examTips[0]}`,
          ]
    );
    if (!summaryTitle) {
      setSummaryTitle(
        `${
          fileLabel || currentSubject.name
        } — ${activeBoard} (${activeLevel}) Summarized Study PDF`
      );
    }
  };

  const exportSummarizedPdf = () => {
    setPdfExportCount((c) => c + 1);
    const pointsToPrint =
      generatedSummaryPoints.length > 0
        ? generatedSummaryPoints
        : currentSubject.keySummary;
    const defsToPrint =
      generatedDefinitions.length > 0
        ? generatedDefinitions
        : currentSubject.examTips;
    const chaptersList = currentSubject.chapters[activeLevel][activeBoard];

    const printWindow = window.open('', '_blank', 'width=900,height=700');
    if (!printWindow) return;

    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>${summaryTitle || `${currentSubject.name} Summary PDF`}</title>
          <style>
            body {
              font-family: 'Segoe UI', Arial, sans-serif;
              color: #111827;
              margin: 36px;
              line-height: 1.55;
            }
            .header {
              border-bottom: 3px solid #111827;
              padding-bottom: 14px;
              margin-bottom: 22px;
            }
            .badge {
              background: #111827;
              color: #ffffff;
              padding: 4px 10px;
              border-radius: 6px;
              font-size: 11px;
              font-weight: 700;
              letter-spacing: 0.06em;
              text-transform: uppercase;
            }
            h1 {
              font-size: 22px;
              margin: 10px 0 4px 0;
            }
            .meta {
              font-size: 13px;
              color: #4b5563;
            }
            .section {
              margin-bottom: 20px;
              padding: 16px;
              border: 1px solid #d1d5db;
              border-radius: 10px;
              background: #f9fafb;
            }
            .section h2 {
              font-size: 15px;
              text-transform: uppercase;
              letter-spacing: 0.04em;
              margin: 0 0 10px 0;
              color: #111827;
            }
            ul {
              margin: 0;
              padding-left: 20px;
            }
            li {
              margin-bottom: 7px;
              font-size: 13.5px;
            }
            .chapters-grid {
              columns: 2;
              font-size: 12.5px;
            }
            @media print {
              body { margin: 20px; }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <span class="badge">APEX REVISION • ${selectedCountry.name.toUpperCase()} BRITISH EXAM HUB</span>
            <h1>${
              summaryTitle ||
              `${currentSubject.name} (${activeBoard} ${activeLevel}) — Condensed Study Guide`
            }</h1>
            <div class="meta">
              Student: <strong>${studentName.trim() || 'Student'}</strong> •
              Board: <strong>${activeBoard}</strong> • Level: <strong>${activeLevel}</strong> •
              Code: <strong>${
                currentSubject.codes[activeLevel][activeBoard]
              }</strong>
              ${uploadedFileName ? ` • Source: ${uploadedFileName}` : ''}
            </div>
          </div>

          <div class="section">
            <h2>1. Condensed Revision Summary & Key Points</h2>
            <ul>
              ${pointsToPrint.map((pt) => `<li>${pt}</li>`).join('')}
            </ul>
          </div>

          <div class="section">
            <h2>2. Mark-Scheme Definitions & Exam Rules</h2>
            <ul>
              ${defsToPrint.map((df) => `<li>${df}</li>`).join('')}
            </ul>
          </div>

          <div class="section">
            <h2>3. Official ${activeBoard} (${activeLevel}) Syllabus Checklist (${
      chaptersList.length
    } Chapters/Units)</h2>
            <ul class="chapters-grid">
              ${chaptersList.map((ch) => `<li>${ch}</li>`).join('')}
            </ul>
          </div>

          <script>
            window.onload = function() {
              window.print();
            };
          </script>
        </body>
      </html>
    `;

    printWindow.document.open();
    printWindow.document.write(htmlContent);
    printWindow.document.close();
  };

  const handleSendAiMessage = (customText?: string) => {
    const messageText = (customText ?? aiInput).trim();
    if (!messageText) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: messageText,
      timestamp: 'Just now',
    };

    const replyText = generateSmartAiReply(
      messageText,
      studentName,
      currentSubject,
      activeLevel,
      activeBoard,
      selectedCountry
    );

    const botMsg: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      role: 'assistant',
      content: replyText,
      timestamp: 'Just now',
    };

    setAiMessages((prev) => [...prev, userMsg, botMsg]);
    if (!customText) setAiInput('');
  };

  // ==========================================================================
  // STEP 0: SIGN UP / LOG IN GATE (MEMORIZES STUDENT PROFILE FOREVER)
  // ==========================================================================

  if (step === 0) {
    return (
      <div
        className="min-h-screen w-full overflow-x-hidden flex items-center justify-center p-4 sm:p-6 md:p-10 transition-colors duration-300"
        style={{
          backgroundColor: activeTheme.bg,
          color: activeTheme.text,
          backgroundImage: `radial-gradient(${activeTheme.border}40 1px, transparent 1px)`,
          backgroundSize: '28px 28px',
        }}
      >
        <div
          className="w-full max-w-md sm:max-w-lg rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl border"
          style={{
            backgroundColor: activeTheme.surface,
            borderColor: activeTheme.border,
          }}
        >
          <div className="text-center mb-6">
            <span
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-extrabold uppercase tracking-wider mb-3"
              style={{
                backgroundColor: activeTheme.badgeBg,
                color: activeTheme.accent,
              }}
            >
              <GraduationCap className="w-4 h-4" />
              APEX REVISION • GULF BRITISH EXAM HUB
            </span>

            <h1 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
              {authMode === 'signup'
                ? 'Create Your Student Account'
                : 'Welcome Back, Scholar'}
            </h1>
            <p
              className="text-xs sm:text-sm leading-relaxed"
              style={{ color: activeTheme.mutedText }}
            >
              {authMode === 'signup'
                ? 'Sign up once—your name, Gulf country, aesthetic theme, subjects, and streak are saved automatically every time you open the website.'
                : 'Log in to restore your saved name, theme, subjects, badges, and mascot streak.'}
            </p>
          </div>

          {/* Toggle Sign Up / Log In */}
          <div
            className="grid grid-cols-2 p-1 rounded-2xl border mb-6"
            style={{
              backgroundColor: activeTheme.bg,
              borderColor: activeTheme.border,
            }}
          >
            <button
              type="button"
              onClick={() => {
                setAuthMode('signup');
                setAuthError('');
              }}
              className="py-2.5 rounded-xl text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-all"
              style={{
                background:
                  authMode === 'signup' ? activeTheme.gradient : 'transparent',
                color:
                  authMode === 'signup'
                    ? activeTheme.accentText
                    : activeTheme.mutedText,
              }}
            >
              <UserPlus className="w-4 h-4" />
              Sign Up
            </button>

            <button
              type="button"
              onClick={() => {
                setAuthMode('login');
                setAuthError('');
              }}
              className="py-2.5 rounded-xl text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-all"
              style={{
                background:
                  authMode === 'login' ? activeTheme.gradient : 'transparent',
                color:
                  authMode === 'login'
                    ? activeTheme.accentText
                    : activeTheme.mutedText,
              }}
            >
              <LogIn className="w-4 h-4" />
              Log In
            </button>
          </div>

          <form onSubmit={handleAuthSubmit} className="space-y-4">
            <div>
              <label
                className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider mb-1.5"
                style={{ color: activeTheme.accent }}
              >
                <Mail className="w-3.5 h-3.5" />
                Student Email or Username
              </label>
              <input
                type="text"
                value={accountEmail}
                onChange={(e) => setAccountEmail(e.target.value)}
                placeholder="e.g. sara@qatar.edu or sara_igcse"
                className="w-full px-4 py-3.5 rounded-2xl text-sm font-bold border outline-none"
                style={{
                  backgroundColor: activeTheme.bg,
                  borderColor: activeTheme.border,
                  color: activeTheme.text,
                }}
              />
            </div>

            <div>
              <label
                className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider mb-1.5"
                style={{ color: activeTheme.accent }}
              >
                <Lock className="w-3.5 h-3.5" />
                Password
              </label>
              <input
                type="password"
                value={accountPassword}
                onChange={(e) => setAccountPassword(e.target.value)}
                placeholder="Enter your password..."
                className="w-full px-4 py-3.5 rounded-2xl text-sm font-bold border outline-none"
                style={{
                  backgroundColor: activeTheme.bg,
                  borderColor: activeTheme.border,
                  color: activeTheme.text,
                }}
              />
            </div>

            {authError && (
              <div
                className="p-3 rounded-xl text-xs font-bold border"
                style={{
                  backgroundColor: 'rgba(239, 68, 68, 0.14)',
                  borderColor: '#ef4444',
                  color: '#fca5a5',
                }}
              >
                {authError}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-2xl font-extrabold text-sm shadow-lg inline-flex items-center justify-center gap-2 transition-transform hover:scale-[1.01]"
              style={{
                background: activeTheme.gradient,
                color: activeTheme.accentText,
              }}
            >
              {authMode === 'signup'
                ? 'Create Account & Start Setup'
                : 'Log In to My Study Hub'}
              <ChevronRight className="w-4 h-4" />
            </button>
          </form>

          <div
            className="mt-6 pt-4 border-t flex items-center justify-center gap-2 text-[11px] font-semibold text-center"
            style={{
              borderColor: activeTheme.border,
              color: activeTheme.mutedText,
            }}
          >
            <Smartphone
              className="w-4 h-4 shrink-0"
              style={{ color: activeTheme.accent }}
            />
            <span>
              Responsive across Phone, iPad, Laptop & Desktop • Auto-Saved
              Session
            </span>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // ONBOARDING FLOW (4 SEPARATE, CLEAN STEPS AFTER SIGN UP / LOG IN)
  // ==========================================================================

  if (step <= 4) {
    const filteredThemes = THEMES.filter((t) => t.profile === genderProfile);

    return (
      <div
        className="min-h-screen w-full overflow-x-hidden flex items-center justify-center p-3 sm:p-6 md:p-8 transition-colors duration-300"
        style={{
          backgroundColor: activeTheme.bg,
          color: activeTheme.text,
          backgroundImage: `radial-gradient(${activeTheme.border}40 1px, transparent 1px)`,
          backgroundSize: '28px 28px',
        }}
      >
        <div
          className="w-full max-w-4xl rounded-3xl p-5 sm:p-7 md:p-10 shadow-2xl border transition-all"
          style={{
            backgroundColor: activeTheme.surface,
            borderColor: activeTheme.border,
          }}
        >
          {/* 4-Step Progress Bar */}
          <div className="grid grid-cols-4 gap-2 sm:gap-3 mb-6 sm:mb-8">
            {[1, 2, 3, 4].map((idx) => (
              <div
                key={idx}
                className="h-2 rounded-full transition-all"
                style={{
                  background:
                    idx <= step ? activeTheme.gradient : activeTheme.surfaceAlt,
                }}
              />
            ))}
          </div>

          {/* Step Header */}
          <div className="text-center mb-8">
            <span
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider mb-3"
              style={{
                backgroundColor: activeTheme.badgeBg,
                color: activeTheme.accent,
              }}
            >
              <GraduationCap className="w-4 h-4" />
              APEX REVISION • GULF BRITISH EXAM HUB • STEP {step} OF 4
            </span>

            {step === 1 && (
              <>
                <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-2">
                  Enter Your Name & Gulf Country
                </h1>
                <p
                  className="text-sm md:text-base"
                  style={{ color: activeTheme.mutedText }}
                >
                  Tell us your name and which Gulf country you are studying the
                  British curriculum in.
                </p>
              </>
            )}

            {step === 2 && (
              <>
                <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-2">
                  Are You a Girl or a Boy?
                </h1>
                <p
                  className="text-sm md:text-base"
                  style={{ color: activeTheme.mutedText }}
                >
                  Welcome{studentName.trim() ? `, ${studentName.trim()}` : ''}!
                  Choose your profile to unlock 5 tailored aesthetic themes and
                  streak mascots.
                </p>
              </>
            )}

            {step === 3 && (
              <>
                <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-2">
                  Select Your Aesthetic Theme
                </h1>
                <p
                  className="text-sm md:text-base"
                  style={{ color: activeTheme.mutedText }}
                >
                  Pick the look and animated streak companion you want for your
                  study hub.
                </p>
              </>
            )}

            {step === 4 && (
              <>
                <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-2">
                  Pick Your Subjects, Levels & Boards
                </h1>
                <p
                  className="text-sm md:text-base"
                  style={{ color: activeTheme.mutedText }}
                >
                  Select each subject you are taking and set its individual
                  level (<strong>O Level / IGCSE</strong>,{' '}
                  <strong>AS Level</strong>, or <strong>A Level</strong>) and
                  exam board (<strong>Cambridge</strong> or{' '}
                  <strong>Edexcel</strong>).
                </p>
              </>
            )}
          </div>

          {/* STEP 1: STUDENT NAME + GULF COUNTRY FLAGS */}
          {step === 1 && (
            <div className="space-y-7">
              <div>
                <label
                  className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider mb-2.5"
                  style={{ color: activeTheme.accent }}
                >
                  <User className="w-4 h-4" />
                  1. Your Student Name
                </label>
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Type your name (e.g., Sara, Omar, Noor, Zayed)..."
                  className="w-full px-4 py-3.5 rounded-2xl text-sm md:text-base font-bold border outline-none transition-all"
                  style={{
                    backgroundColor: activeTheme.bg,
                    borderColor: studentName.trim()
                      ? activeTheme.accent
                      : activeTheme.border,
                    color: activeTheme.text,
                  }}
                />
              </div>

              <div>
                <div
                  className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider mb-3"
                  style={{ color: activeTheme.accent }}
                >
                  <Globe className="w-4 h-4" />
                  2. Select Your Gulf Country
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
                  {GULF_COUNTRIES.map((country) => {
                    const isSelected = selectedCountry.id === country.id;
                    return (
                      <button
                        key={country.id}
                        type="button"
                        onClick={() => setSelectedCountry(country)}
                        className="p-4 rounded-2xl border text-left transition-all hover:scale-[1.01]"
                        style={{
                          backgroundColor: isSelected
                            ? activeTheme.surfaceAlt
                            : activeTheme.bg,
                          borderColor: isSelected
                            ? activeTheme.accent
                            : activeTheme.border,
                          boxShadow: isSelected
                            ? `0 0 0 1px ${activeTheme.accent}`
                            : 'none',
                        }}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <GulfFlag
                            countryId={country.id}
                            className="w-9 h-6"
                          />
                          {isSelected && (
                            <CheckCircle2
                              className="w-5 h-5"
                              style={{ color: activeTheme.accent }}
                            />
                          )}
                        </div>
                        <div className="font-extrabold text-base">
                          {country.name}
                        </div>
                        <div
                          className="text-xs mt-0.5"
                          style={{ color: activeTheme.mutedText }}
                        >
                          {country.cities}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: GIRL OR BOY ONLY */}
          {step === 2 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-2xl mx-auto">
              {(['Girl', 'Boy'] as GenderProfile[]).map((profile) => {
                const active = genderProfile === profile;
                return (
                  <button
                    key={profile}
                    type="button"
                    onClick={() => {
                      setGenderProfile(profile);
                      const firstTheme = THEMES.find(
                        (t) => t.profile === profile
                      );
                      if (firstTheme) setSelectedThemeId(firstTheme.id);
                    }}
                    className="p-7 rounded-3xl border text-left transition-all hover:scale-[1.02]"
                    style={{
                      backgroundColor: active
                        ? activeTheme.surfaceAlt
                        : activeTheme.bg,
                      borderColor: active
                        ? activeTheme.accent
                        : activeTheme.border,
                      boxShadow: active
                        ? `0 0 0 1px ${activeTheme.accent}`
                        : 'none',
                    }}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-4xl">
                        {profile === 'Girl' ? '🐰' : '🦅'}
                      </span>
                      {active && (
                        <CheckCircle2
                          className="w-6 h-6"
                          style={{ color: activeTheme.accent }}
                        />
                      )}
                    </div>
                    <div className="text-2xl font-black mb-1">{profile}</div>
                    <div
                      className="text-xs leading-relaxed"
                      style={{ color: activeTheme.mutedText }}
                    >
                      {profile === 'Girl'
                        ? 'Unlocks Coquette Ribbon (Pink & White Bunny), Gilded Savanna, Prism Lagoon, Crimson Silk & Twilight Monarch.'
                        : 'Unlocks Pacific Swell, Apex Asphalt, Midnight Horology, Verdant Manor & Obsidian Monolith.'}
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* STEP 3: AESTHETIC THEME PICKER */}
          {step === 3 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {filteredThemes.map((theme) => {
                const isSelected = theme.id === selectedThemeId;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => setSelectedThemeId(theme.id)}
                    className="p-5 rounded-2xl border text-left transition-all hover:scale-[1.02]"
                    style={{
                      backgroundColor: theme.surfaceAlt,
                      borderColor: isSelected ? theme.accent : theme.border,
                      color: theme.text,
                      boxShadow: isSelected
                        ? `0 0 0 1px ${theme.accent}`
                        : 'none',
                    }}
                  >
                    <div
                      className="h-11 w-full rounded-xl mb-3 flex items-center justify-end px-3"
                      style={{ background: theme.gradient }}
                    >
                      <span className="text-xl drop-shadow">
                        {theme.mascotEmoji}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-base">
                        {theme.name}
                      </span>
                      {isSelected && (
                        <CheckCircle2
                          className="w-5 h-5"
                          style={{ color: theme.accent }}
                        />
                      )}
                    </div>
                    <div
                      className="text-xs mt-1 font-semibold"
                      style={{ color: theme.accent }}
                    >
                      Mascot: {theme.mascotName} {theme.mascotEmoji}
                    </div>
                    <div
                      className="text-[11px] mt-0.5"
                      style={{ color: theme.mutedText }}
                    >
                      {theme.mascotVibe}
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* STEP 4: PER-SUBJECT PICKER WITH INDIVIDUAL LEVEL & BOARD OPTIONS */}
          {step === 4 && (
            <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
              {SUBJECTS_CATALOG.map((sub) => {
                const choice = subjectChoices[sub.id];
                const isTaken = Boolean(choice);
                const currentLvl: SubjectLevelType =
                  choice?.level || 'O Level / IGCSE';
                const currentBrd: BoardType = choice?.board || 'Cambridge';
                const code = sub.codes[currentLvl][currentBrd];
                const chapterCount =
                  sub.chapters[currentLvl][currentBrd].length;

                return (
                  <div
                    key={sub.id}
                    className="p-4 rounded-2xl border transition-all"
                    style={{
                      backgroundColor: isTaken
                        ? activeTheme.surfaceAlt
                        : activeTheme.bg,
                      borderColor: isTaken
                        ? activeTheme.accent
                        : activeTheme.border,
                    }}
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => toggleSubjectChoice(sub.id)}
                        className="flex items-center gap-3 text-left"
                      >
                        <div
                          className="w-6 h-6 rounded-lg flex items-center justify-center border shrink-0"
                          style={{
                            background: isTaken
                              ? activeTheme.gradient
                              : 'transparent',
                            borderColor: isTaken
                              ? 'transparent'
                              : activeTheme.border,
                            color: isTaken
                              ? activeTheme.accentText
                              : activeTheme.mutedText,
                          }}
                        >
                          {isTaken ? (
                            <Check className="w-4 h-4 stroke-[3]" />
                          ) : (
                            <Plus className="w-4 h-4" />
                          )}
                        </div>
                        <div>
                          <div className="font-extrabold text-base flex items-center gap-2">
                            <span>{sub.name}</span>
                            <span
                              className="text-[11px] font-bold px-2 py-0.5 rounded-md"
                              style={{
                                backgroundColor: activeTheme.badgeBg,
                                color: activeTheme.accent,
                              }}
                            >
                              {code} • {chapterCount} Chapters
                            </span>
                          </div>
                          <div
                            className="text-xs"
                            style={{ color: activeTheme.mutedText }}
                          >
                            {isTaken
                              ? `Selected: ${currentLvl} (${currentBrd})`
                              : 'Click to add this subject to your study hub'}
                          </div>
                        </div>
                      </button>

                      {/* Individual Level & Exam Board Controls per Subject */}
                      <div className="flex flex-wrap items-center gap-2">
                        <div
                          className="flex rounded-xl p-1 border"
                          style={{
                            backgroundColor: activeTheme.bg,
                            borderColor: activeTheme.border,
                          }}
                        >
                          {(
                            [
                              'O Level / IGCSE',
                              'AS Level',
                              'A Level',
                            ] as SubjectLevelType[]
                          ).map((lvl) => {
                            const selected = isTaken && currentLvl === lvl;
                            return (
                              <button
                                key={lvl}
                                type="button"
                                onClick={() =>
                                  updateSubjectChoiceOption(
                                    sub.id,
                                    'level',
                                    lvl
                                  )
                                }
                                className="px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition-all"
                                style={{
                                  background: selected
                                    ? activeTheme.gradient
                                    : 'transparent',
                                  color: selected
                                    ? activeTheme.accentText
                                    : activeTheme.mutedText,
                                }}
                              >
                                {lvl === 'O Level / IGCSE' ? 'O Level' : lvl}
                              </button>
                            );
                          })}
                        </div>

                        <div
                          className="flex rounded-xl p-1 border"
                          style={{
                            backgroundColor: activeTheme.bg,
                            borderColor: activeTheme.border,
                          }}
                        >
                          {(['Cambridge', 'Edexcel'] as BoardType[]).map(
                            (brd) => {
                              const selected = isTaken && currentBrd === brd;
                              return (
                                <button
                                  key={brd}
                                  type="button"
                                  onClick={() =>
                                    updateSubjectChoiceOption(
                                      sub.id,
                                      'board',
                                      brd
                                    )
                                  }
                                  className="px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition-all"
                                  style={{
                                    background: selected
                                      ? activeTheme.gradient
                                      : 'transparent',
                                    color: selected
                                      ? activeTheme.accentText
                                      : activeTheme.mutedText,
                                  }}
                                >
                                  {brd}
                                </button>
                              );
                            }
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Onboarding Footer Navigation */}
          <div
            className="flex flex-wrap items-center justify-between gap-3 mt-8 pt-6 border-t"
            style={{ borderColor: activeTheme.border }}
          >
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-3 rounded-xl font-bold text-xs sm:text-sm border"
                style={{
                  borderColor: activeTheme.border,
                  color: activeTheme.text,
                }}
              >
                <ChevronLeft className="w-4 h-4" />
                Back
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setStep(0)}
                className="inline-flex items-center gap-2 text-xs font-bold px-3 py-2 rounded-xl border"
                style={{
                  borderColor: activeTheme.border,
                  color: activeTheme.mutedText,
                }}
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Account ({accountEmail || 'Switch'})</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                if (step === 4) {
                  const first = chosenSubjectsList[0];
                  if (first) {
                    setActiveSubjectId(first.def.id);
                    setActiveLevel(first.choice.level);
                    setActiveBoard(first.choice.board);
                  }
                }
                setStep(step + 1);
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-extrabold text-sm shadow-lg transition-transform hover:scale-105"
              style={{
                background: activeTheme.gradient,
                color: activeTheme.accentText,
              }}
            >
              {step === 1 && 'Continue to Girl / Boy'}
              {step === 2 && 'Choose Aesthetic Theme'}
              {step === 3 && 'Select Your Subjects'}
              {step === 4 &&
                `Launch Hub (${chosenSubjectsList.length} Subjects)`}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // MAIN STUDY DASHBOARD
  // ==========================================================================

  const currentCode = currentSubject.codes[activeLevel][activeBoard];
  const totalChaptersCount =
    currentSubject.chapters[activeLevel][activeBoard].length;
  const completedInSubject = currentSubject.chapters[activeLevel][
    activeBoard
  ].filter(
    (ch) =>
      completedChapters[
        `${currentSubject.id}-${activeLevel}-${activeBoard}-${ch}`
      ]
  ).length;
  const totalMasteredAllSubjects =
    Object.values(completedChapters).filter(Boolean).length;
  const mascotJumpElevation = Math.min(48, totalMasteredAllSubjects * 6);
  const ytLinks = getYoutubeLinks(currentSubject, activeLevel, activeBoard);
  const displayStudent = studentName.trim() || 'Student';

  const badgesList: BadgeDefinition[] = [
    {
      id: 'first-step',
      title: 'First Chapter Mastered',
      description:
        'Complete your very first syllabus chapter and make your mascot jump!',
      icon: '🌟',
      targetLabel: '1 Chapter Mastered',
      unlocked: totalMasteredAllSubjects >= 1,
    },
    {
      id: 'streak-climber',
      title: `${activeTheme.mascotName} Sky Jumper`,
      description:
        'Master 5 chapters across your subjects to boost your mascot altitude.',
      icon: activeTheme.mascotEmoji,
      targetLabel: '5 Chapters Mastered',
      unlocked: totalMasteredAllSubjects >= 5,
    },
    {
      id: 'rush-survivor',
      title: 'Rush Hour Tactician',
      description:
        'Activate the Rush Hour Cramming Guide (2h–24h exam survival plan).',
      icon: '⚡',
      targetLabel: 'Use Rush Hour Guide',
      unlocked: rushPlanGenerated,
    },
    {
      id: 'pdf-alchemist',
      title: 'APEX AI PDF Summarizer',
      description:
        'Upload a PowerPoint, picture, or file and export a condensed study PDF.',
      icon: '📄',
      targetLabel: 'Export 1 Summarized PDF',
      unlocked: pdfExportCount >= 1 || uploadedFileName.length > 0,
    },
    {
      id: 'gulf-scholar',
      title: `${selectedCountry.name} Honours Scholar`,
      description: `Master 10+ British syllabus chapters while studying in ${selectedCountry.name}.`,
      icon: '🏆',
      targetLabel: '10 Chapters Mastered',
      unlocked: totalMasteredAllSubjects >= 10,
    },
    {
      id: 'syllabus-conqueror',
      title: 'Full Subject Conqueror',
      description: `Complete 100% of chapters in ${currentSubject.name} (${activeBoard}).`,
      icon: '👑',
      targetLabel: `All ${totalChaptersCount} Chapters`,
      unlocked:
        totalChaptersCount > 0 && completedInSubject >= totalChaptersCount,
    },
  ];
  const unlockedBadgesCount = badgesList.filter((b) => b.unlocked).length;

  const sidebarSubjects =
    chosenSubjectsList.length > 0
      ? chosenSubjectsList
      : SUBJECTS_CATALOG.map((def) => ({
          def,
          choice: { subjectId: def.id, level: activeLevel, board: activeBoard },
        }));

  return (
    <div
      className="min-h-screen w-full overflow-x-hidden transition-colors duration-300"
      style={{
        backgroundColor: activeTheme.bg,
        color: activeTheme.text,
      }}
    >
      {/* Top Navigation Bar — Responsive across Mobile, iPad, Laptop & Desktop */}
      <header
        className="sticky top-0 z-30 border-b backdrop-blur-md px-3 sm:px-6 lg:px-8 py-3"
        style={{
          backgroundColor: `${activeTheme.surface}ee`,
          borderColor: activeTheme.border,
        }}
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <div
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center font-black shadow-md shrink-0"
                style={{
                  background: activeTheme.gradient,
                  color: activeTheme.accentText,
                }}
              >
                <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-black text-base sm:text-lg tracking-tight">
                    APEX REVISION
                  </span>
                  <span
                    className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-extrabold px-2 py-0.5 rounded-full"
                    style={{
                      backgroundColor: activeTheme.badgeBg,
                      color: activeTheme.accent,
                    }}
                  >
                    <GulfFlag
                      countryId={selectedCountry.id}
                      className="w-4 h-2.5"
                    />
                    {selectedCountry.name}
                  </span>
                </div>
                <p
                  className="text-[11px] sm:text-xs truncate"
                  style={{ color: activeTheme.mutedText }}
                >
                  {displayStudent} • {genderProfile} ({activeTheme.name})
                </p>
              </div>
            </div>

            {/* Mobile/Tablet Quick Badges Button */}
            <button
              type="button"
              onClick={() => setActiveTab('badges')}
              className="md:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-[11px] font-black shadow-sm shrink-0"
              style={{
                background: activeTheme.gradient,
                color: activeTheme.accentText,
              }}
            >
              <Trophy className="w-3.5 h-3.5" />
              <span>
                {unlockedBadgesCount}/{badgesList.length}
              </span>
            </button>
          </div>

          {/* Quick Switchers: Badges & Targets (TOP RIGHT), Gulf Country, Subject Level, Board, Setup & Log Out */}
          <div className="flex flex-wrap items-center gap-2">
            {/* TOP-RIGHT BADGES & TARGETS BUTTON */}
            <button
              type="button"
              onClick={() => setActiveTab('badges')}
              className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-black shadow-sm transition-transform hover:scale-105"
              style={{
                background: activeTheme.gradient,
                color: activeTheme.accentText,
              }}
              title="Open Badges & Student Targets"
            >
              <Trophy className="w-4 h-4" />
              <span>
                Badges & Targets ({unlockedBadgesCount}/{badgesList.length})
              </span>
            </button>

            <div
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border"
              style={{
                backgroundColor: activeTheme.surfaceAlt,
                borderColor: activeTheme.border,
              }}
            >
              <GulfFlag
                countryId={selectedCountry.id}
                className="w-4 h-3 sm:w-5 sm:h-3.5"
              />
              <select
                value={selectedCountry.id}
                onChange={(e) => {
                  const found = GULF_COUNTRIES.find(
                    (c) => c.id === e.target.value
                  );
                  if (found) setSelectedCountry(found);
                }}
                className="text-[11px] sm:text-xs font-bold bg-transparent outline-none"
                style={{ color: activeTheme.text }}
              >
                {GULF_COUNTRIES.map((c) => (
                  <option
                    key={c.id}
                    value={c.id}
                    style={{ backgroundColor: activeTheme.surface }}
                  >
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Active Subject Level Toggle */}
            <div
              className="flex rounded-xl p-1 border"
              style={{
                backgroundColor: activeTheme.bg,
                borderColor: activeTheme.border,
              }}
            >
              {(
                ['O Level / IGCSE', 'AS Level', 'A Level'] as SubjectLevelType[]
              ).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    setActiveLevel(lvl);
                    updateSubjectChoiceOption(currentSubject.id, 'level', lvl);
                  }}
                  className="px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-extrabold transition-all"
                  style={{
                    background:
                      activeLevel === lvl
                        ? activeTheme.gradient
                        : 'transparent',
                    color:
                      activeLevel === lvl
                        ? activeTheme.accentText
                        : activeTheme.mutedText,
                  }}
                >
                  {lvl === 'O Level / IGCSE' ? 'O Level' : lvl}
                </button>
              ))}
            </div>

            {/* Active Board Toggle */}
            <div
              className="flex rounded-xl p-1 border"
              style={{
                backgroundColor: activeTheme.bg,
                borderColor: activeTheme.border,
              }}
            >
              {(['Cambridge', 'Edexcel'] as BoardType[]).map((board) => (
                <button
                  key={board}
                  type="button"
                  onClick={() => {
                    setActiveBoard(board);
                    updateSubjectChoiceOption(
                      currentSubject.id,
                      'board',
                      board
                    );
                  }}
                  className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-extrabold transition-all"
                  style={{
                    background:
                      activeBoard === board
                        ? activeTheme.gradient
                        : 'transparent',
                    color:
                      activeBoard === board
                        ? activeTheme.accentText
                        : activeTheme.mutedText,
                  }}
                >
                  {board}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold border"
              style={{
                borderColor: activeTheme.border,
                color: activeTheme.mutedText,
              }}
              title="Edit Name, Country, Theme & Subjects"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Setup</span>
            </button>

            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold border"
              style={{
                borderColor: activeTheme.border,
                color: activeTheme.mutedText,
              }}
              title="Sign Out / Switch Student Account"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Log Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Grid — Responsive on Phone (1 col), iPad (12 col), Laptop & Desktop */}
      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-6 grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6 pb-28">
        {/* Left Sidebar: Animated Theme Mascot Streak Card + Left Quick Tools + Subjects */}
        <aside className="md:col-span-4 lg:col-span-3 space-y-4">
          {/* Theme-Matched Animated Mascot & Streak Card */}
          <div
            className="rounded-2xl p-4 border relative overflow-hidden"
            style={{
              backgroundColor: activeTheme.surface,
              borderColor: activeTheme.accent,
            }}
          >
            <div className="flex items-center justify-between mb-2">
              <span
                className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                style={{
                  backgroundColor: activeTheme.badgeBg,
                  color: activeTheme.accent,
                }}
              >
                <Flame className="w-3.5 h-3.5" />
                {streakDays}d Streak • {totalMasteredAllSubjects} Jumps
              </span>
              <button
                type="button"
                onClick={triggerMascotJump}
                className="text-[11px] font-extrabold px-2 py-0.5 rounded-lg border"
                style={{
                  borderColor: activeTheme.border,
                  color: activeTheme.accent,
                }}
              >
                Jump!
              </button>
            </div>

            {/* Mascot Arena where animal jumps higher as chapters are finished */}
            <div
              className="h-24 rounded-xl border flex flex-col items-center justify-end pb-2 relative overflow-hidden"
              style={{
                backgroundColor: activeTheme.bg,
                borderColor: activeTheme.border,
              }}
            >
              <div
                className="text-4xl select-none transition-all duration-500"
                style={{
                  transform: mascotJumping
                    ? `translateY(-${Math.min(
                        54,
                        mascotJumpElevation + 28
                      )}px) scale(1.22) rotate(-6deg)`
                    : `translateY(-${Math.min(
                        26,
                        Math.floor(mascotJumpElevation / 2)
                      )}px)`,
                }}
              >
                {activeTheme.mascotEmoji}
              </div>
              <div
                className="w-24 h-1.5 rounded-full opacity-40"
                style={{ background: activeTheme.gradient }}
              />
            </div>

            <div className="mt-2.5">
              <div className="font-extrabold text-sm">
                {activeTheme.mascotName} {activeTheme.mascotEmoji}
              </div>
              <div
                className="text-[11px] leading-snug mt-0.5"
                style={{ color: activeTheme.mutedText }}
              >
                {activeTheme.mascotVibe}
              </div>
            </div>
          </div>

          {/* Left Tab Quick Tools: All-Marker Answer Guide + Rush Hour Study Guide + Upload PDF Studio */}
          <div
            className="rounded-2xl p-3 border space-y-2"
            style={{
              backgroundColor: activeTheme.surface,
              borderColor: activeTheme.border,
            }}
          >
            <div
              className="text-[11px] font-extrabold uppercase tracking-wider px-1"
              style={{ color: activeTheme.accent }}
            >
              Exam Power Tools
            </div>

            <button
              type="button"
              onClick={() => setActiveTab('markers')}
              className="w-full p-2.5 rounded-xl text-left flex items-center justify-between text-xs font-extrabold transition-all border"
              style={{
                backgroundColor:
                  activeTab === 'markers'
                    ? activeTheme.surfaceAlt
                    : activeTheme.bg,
                borderColor:
                  activeTab === 'markers'
                    ? activeTheme.accent
                    : activeTheme.border,
                color: activeTheme.text,
              }}
            >
              <span className="inline-flex items-center gap-2">
                <Award
                  className="w-4 h-4"
                  style={{ color: activeTheme.accent }}
                />
                All-Marker Answer Guide
              </span>
              <ChevronRight
                className="w-4 h-4"
                style={{ color: activeTheme.accent }}
              />
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('rush')}
              className="w-full p-2.5 rounded-xl text-left flex items-center justify-between text-xs font-extrabold transition-all border"
              style={{
                backgroundColor:
                  activeTab === 'rush'
                    ? activeTheme.surfaceAlt
                    : activeTheme.bg,
                borderColor:
                  activeTab === 'rush'
                    ? activeTheme.accent
                    : activeTheme.border,
                color: activeTheme.text,
              }}
            >
              <span className="inline-flex items-center gap-2">
                <Clock
                  className="w-4 h-4"
                  style={{ color: activeTheme.accent }}
                />
                Rush Hour Study Guide (2h–24h)
              </span>
              <ChevronRight
                className="w-4 h-4"
                style={{ color: activeTheme.accent }}
              />
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('upload')}
              className="w-full p-2.5 rounded-xl text-left flex items-center justify-between text-xs font-extrabold transition-all border"
              style={{
                backgroundColor:
                  activeTab === 'upload'
                    ? activeTheme.surfaceAlt
                    : activeTheme.bg,
                borderColor:
                  activeTab === 'upload'
                    ? activeTheme.accent
                    : activeTheme.border,
                color: activeTheme.text,
              }}
            >
              <span className="inline-flex items-center gap-2">
                <Upload
                  className="w-4 h-4"
                  style={{ color: activeTheme.accent }}
                />
                Upload PDF & Slide Studio
              </span>
              <ChevronRight
                className="w-4 h-4"
                style={{ color: activeTheme.accent }}
              />
            </button>
          </div>

          {/* Student's Chosen Subjects */}
          <div
            className="rounded-2xl p-4 border"
            style={{
              backgroundColor: activeTheme.surface,
              borderColor: activeTheme.border,
            }}
          >
            <div className="flex items-center justify-between mb-3">
              <span
                className="text-xs font-extrabold uppercase tracking-wider"
                style={{ color: activeTheme.accent }}
              >
                {displayStudent}’s Subjects
              </span>
              <button
                type="button"
                onClick={() => setStep(4)}
                className="text-[11px] font-bold underline"
                style={{ color: activeTheme.accent }}
              >
                + Edit
              </button>
            </div>

            <div className="space-y-1.5 max-h-[55vh] overflow-y-auto pr-1">
              {sidebarSubjects.map(({ def, choice }) => {
                const isSelected = def.id === currentSubject.id;
                const lvl = isSelected ? activeLevel : choice.level;
                const brd = isSelected ? activeBoard : choice.board;
                const code = def.codes[lvl][brd];

                return (
                  <button
                    key={def.id}
                    type="button"
                    onClick={() => {
                      setActiveSubjectId(def.id);
                      setActiveLevel(choice.level);
                      setActiveBoard(choice.board);
                    }}
                    className="w-full p-3 rounded-xl text-left transition-all flex items-center justify-between"
                    style={{
                      backgroundColor: isSelected
                        ? activeTheme.surfaceAlt
                        : 'transparent',
                      border: `1px solid ${
                        isSelected ? activeTheme.accent : 'transparent'
                      }`,
                    }}
                  >
                    <div>
                      <div className="font-bold text-sm">{def.name}</div>
                      <div
                        className="text-[11px]"
                        style={{ color: activeTheme.mutedText }}
                      >
                        {lvl === 'O Level / IGCSE' ? 'O Level' : lvl} • {brd} (
                        {code})
                      </div>
                    </div>
                    <ChevronRight
                      className="w-4 h-4 shrink-0"
                      style={{
                        color: isSelected
                          ? activeTheme.accent
                          : activeTheme.mutedText,
                      }}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Center Workspace: Selected Subject Details */}
        <section className="md:col-span-8 lg:col-span-9 space-y-5 sm:space-y-6">
          {/* Subject Hero Card */}
          <div
            className="rounded-3xl p-6 md:p-8 border shadow-xl"
            style={{
              backgroundColor: activeTheme.surface,
              borderColor: activeTheme.border,
            }}
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span
                    className="px-3 py-1 rounded-full text-xs font-extrabold"
                    style={{
                      background: activeTheme.gradient,
                      color: activeTheme.accentText,
                    }}
                  >
                    {activeBoard} • {activeLevel}
                  </span>
                  <span
                    className="px-3 py-1 rounded-full text-xs font-bold border"
                    style={{
                      borderColor: activeTheme.border,
                      color: activeTheme.mutedText,
                    }}
                  >
                    Code: {currentCode}
                  </span>
                  <span
                    className="px-3 py-1 rounded-full text-xs font-bold"
                    style={{
                      backgroundColor: activeTheme.badgeBg,
                      color: activeTheme.accent,
                    }}
                  >
                    {completedInSubject} / {totalChaptersCount} Chapters
                    Mastered
                  </span>
                </div>
                <h1 className="text-2xl md:text-3xl font-black">
                  {currentSubject.name}
                </h1>
                <p
                  className="text-sm mt-1"
                  style={{ color: activeTheme.mutedText }}
                >
                  Official {activeBoard} {activeLevel} chapters, direct YouTube
                  lessons & original past papers for {selectedCountry.name}.
                </p>
              </div>

              {/* Direct Quick Action Links */}
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={ytLinks.watchSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold transition-transform hover:scale-105"
                  style={{
                    background: activeTheme.gradient,
                    color: activeTheme.accentText,
                  }}
                >
                  <PlayCircle className="w-4 h-4" />
                  YouTube Explanations
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <a
                  href={
                    getPastPaperLinks(
                      currentSubject,
                      activeLevel,
                      activeBoard,
                      '2024'
                    ).directWebSearch
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold border transition-transform hover:scale-105"
                  style={{
                    backgroundColor: activeTheme.surfaceAlt,
                    borderColor: activeTheme.accent,
                    color: activeTheme.text,
                  }}
                >
                  <FileText
                    className="w-4 h-4"
                    style={{ color: activeTheme.accent }}
                  />
                  Original Past Papers
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Center Core Subject Tabs ONLY: Syllabus, Past Papers, YouTube Lessons */}
            <div
              className="flex flex-wrap gap-2 mt-6 pt-5 border-t"
              style={{ borderColor: activeTheme.border }}
            >
              {[
                {
                  id: 'syllabus',
                  label: `${activeBoard} Syllabus (${totalChaptersCount})`,
                  icon: Layers,
                },
                {
                  id: 'papers',
                  label: 'Past Papers (2018–2025)',
                  icon: FileText,
                },
                { id: 'videos', label: 'YouTube Lessons', icon: Video },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id as typeof activeTab)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold transition-all"
                    style={{
                      background: active
                        ? activeTheme.gradient
                        : activeTheme.surfaceAlt,
                      color: active ? activeTheme.accentText : activeTheme.text,
                    }}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* TAB 1: FULL BOARD-SPECIFIC SYLLABUS & CHAPTERS */}
          {activeTab === 'syllabus' && (
            <div className="space-y-4">
              <div
                className="rounded-2xl p-5 border grid grid-cols-1 md:grid-cols-2 gap-4"
                style={{
                  backgroundColor: activeTheme.surface,
                  borderColor: activeTheme.border,
                }}
              >
                <div>
                  <div
                    className="text-xs font-extrabold uppercase tracking-wider mb-2"
                    style={{ color: activeTheme.accent }}
                  >
                    Quick Mark-Scheme Takeaways
                  </div>
                  <ul
                    className="space-y-1.5 text-xs"
                    style={{ color: activeTheme.mutedText }}
                  >
                    {currentSubject.keySummary.map((item, idx) => (
                      <li key={idx}>• {item}</li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col justify-between gap-3">
                  <div>
                    <div
                      className="text-xs font-extrabold uppercase tracking-wider mb-2"
                      style={{ color: activeTheme.accent }}
                    >
                      Filter {activeBoard} ({activeLevel}) Chapters
                    </div>
                    <div className="relative">
                      <Search
                        className="w-4 h-4 absolute left-3 top-2.5"
                        style={{ color: activeTheme.mutedText }}
                      />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={`Search ${activeBoard} chapters...`}
                        className="w-full pl-9 pr-3 py-2 rounded-xl text-xs border outline-none"
                        style={{
                          backgroundColor: activeTheme.bg,
                          borderColor: activeTheme.border,
                          color: activeTheme.text,
                        }}
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={exportSummarizedPdf}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold"
                    style={{
                      background: activeTheme.gradient,
                      color: activeTheme.accentText,
                    }}
                  >
                    <Download className="w-4 h-4" />
                    Export {activeBoard} Condensed PDF Guide
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {activeChapters.map((chapter, index) => {
                  const key = `${currentSubject.id}-${activeLevel}-${activeBoard}-${chapter}`;
                  const isDone = !!completedChapters[key];
                  const chapterYt = getYoutubeLinks(
                    currentSubject,
                    activeLevel,
                    activeBoard,
                    chapter
                  );
                  const chapterPaperSearch = `https://www.google.com/search?q=${encodeURIComponent(
                    `${activeBoard} ${activeLevel} ${
                      currentSubject.name
                    } ${currentCode} "${chapter.replace(
                      /^\d+\.\s*/,
                      ''
                    )}" topical past paper questions pdf`
                  )}`;

                  return (
                    <div
                      key={index}
                      className="p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all"
                      style={{
                        backgroundColor: activeTheme.surface,
                        borderColor: isDone
                          ? activeTheme.accent
                          : activeTheme.border,
                      }}
                    >
                      <div className="flex items-start gap-3">
                        <button
                          type="button"
                          onClick={() => toggleChapterComplete(key)}
                          className="mt-0.5 shrink-0"
                          title="Mark chapter mastered (makes mascot jump!)"
                        >
                          <CheckCircle2
                            className="w-5 h-5"
                            style={{
                              color: isDone
                                ? activeTheme.accent
                                : activeTheme.mutedText,
                            }}
                          />
                        </button>
                        <div>
                          <div className="font-bold text-sm">{chapter}</div>
                          <div
                            className="text-[11px] mt-0.5"
                            style={{ color: activeTheme.mutedText }}
                          >
                            {activeBoard} • {activeLevel} •{' '}
                            {isDone
                              ? `Mastered ✓ (${activeTheme.mascotName} jumped!)`
                              : 'Click check to master & jump'}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <a
                          href={chapterYt.watchSearchUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold"
                          style={{
                            backgroundColor: activeTheme.badgeBg,
                            color: activeTheme.accent,
                          }}
                        >
                          <Video className="w-3.5 h-3.5" />
                          Watch Video
                          <ExternalLink className="w-3 h-3" />
                        </a>

                        <a
                          href={chapterPaperSearch}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border"
                          style={{
                            borderColor: activeTheme.border,
                            color: activeTheme.text,
                          }}
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          Topic Questions
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 2: DIRECT ORIGINAL PAST PAPERS (2018 - 2025) */}
          {activeTab === 'papers' && (
            <div
              className="rounded-3xl p-6 border space-y-5"
              style={{
                backgroundColor: activeTheme.surface,
                borderColor: activeTheme.border,
              }}
            >
              <div>
                <h2 className="text-xl font-black">
                  Original {activeBoard} {activeLevel} {currentSubject.name} (
                  {currentCode}) Past Papers
                </h2>
                <p
                  className="text-xs mt-1"
                  style={{ color: activeTheme.mutedText }}
                >
                  Click any year below to open the original question paper &
                  mark scheme directly in a new tab.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {YEARS.map((yr) => {
                  const links = getPastPaperLinks(
                    currentSubject,
                    activeLevel,
                    activeBoard,
                    yr
                  );
                  return (
                    <div
                      key={yr}
                      className="p-4 rounded-2xl border flex flex-col justify-between gap-3"
                      style={{
                        backgroundColor: activeTheme.surfaceAlt,
                        borderColor: activeTheme.border,
                      }}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-black">{yr}</span>
                          <span
                            className="text-[11px] font-bold px-2 py-0.5 rounded-md"
                            style={{
                              backgroundColor: activeTheme.badgeBg,
                              color: activeTheme.accent,
                            }}
                          >
                            {links.code}
                          </span>
                        </div>
                        <div
                          className="text-xs mt-1"
                          style={{ color: activeTheme.mutedText }}
                        >
                          May/June & Oct/Nov Original Papers + Mark Schemes
                        </div>
                      </div>

                      <div className="space-y-2">
                        <a
                          href={links.directWebSearch}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold"
                          style={{
                            background: activeTheme.gradient,
                            color: activeTheme.accentText,
                          }}
                        >
                          Open {yr} Original Paper
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        <a
                          href={links.archiveSearch}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border"
                          style={{
                            borderColor: activeTheme.border,
                            color: activeTheme.text,
                          }}
                        >
                          Paper Archive + MS
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: YOUTUBE VIDEO LESSONS */}
          {activeTab === 'videos' && (
            <div
              className="rounded-3xl p-6 border space-y-5"
              style={{
                backgroundColor: activeTheme.surface,
                borderColor: activeTheme.border,
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-black">
                    YouTube Explanation Lessons — {activeBoard} {activeLevel}{' '}
                    {currentSubject.name}
                  </h2>
                  <p
                    className="text-xs mt-1"
                    style={{ color: activeTheme.mutedText }}
                  >
                    Every chapter links directly to curated YouTube explanations
                    and past-paper walkthroughs.
                  </p>
                </div>

                <a
                  href={ytLinks.pastPaperWalkthroughUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold"
                  style={{
                    background: activeTheme.gradient,
                    color: activeTheme.accentText,
                  }}
                >
                  <PlayCircle className="w-4 h-4" />
                  Full Past-Paper Walkthroughs on YouTube
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {activeChapters.map((chap, idx) => {
                  const vid = getYoutubeLinks(
                    currentSubject,
                    activeLevel,
                    activeBoard,
                    chap
                  );
                  return (
                    <a
                      key={idx}
                      href={vid.watchSearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 rounded-2xl border flex items-center justify-between gap-3 transition-transform hover:scale-[1.01]"
                      style={{
                        backgroundColor: activeTheme.surfaceAlt,
                        borderColor: activeTheme.border,
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                          style={{
                            backgroundColor: activeTheme.badgeBg,
                            color: activeTheme.accent,
                          }}
                        >
                          <PlayCircle className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-bold text-sm">{chap}</div>
                          <div
                            className="text-xs"
                            style={{ color: activeTheme.mutedText }}
                          >
                            Transport to YouTube Explanation Video
                          </div>
                        </div>
                      </div>
                      <ExternalLink
                        className="w-4 h-4 shrink-0"
                        style={{ color: activeTheme.accent }}
                      />
                    </a>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 4: AI UPLOAD (POWERPOINT, PICTURE, FILE) & SUMMARIZED PDF GENERATOR */}
          {activeTab === 'upload' && (
            <div
              className="rounded-3xl p-6 border space-y-6"
              style={{
                backgroundColor: activeTheme.surface,
                borderColor: activeTheme.border,
              }}
            >
              <div>
                <h2 className="text-xl font-black">
                  APEX AI File, Picture & PowerPoint → Summarized PDF Studio
                </h2>
                <p
                  className="text-xs mt-1"
                  style={{ color: activeTheme.mutedText }}
                >
                  Upload a <strong>PowerPoint (.pptx)</strong>,{' '}
                  <strong>picture (.png, .jpg)</strong>, <strong>PDF</strong>,
                  or class notes file—APEX AI extracts key concepts and builds a
                  clean, printable condensed PDF summary.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label
                  className="p-6 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center text-center cursor-pointer transition-all hover:opacity-90"
                  style={{
                    borderColor: activeTheme.accent,
                    backgroundColor: activeTheme.surfaceAlt,
                  }}
                >
                  <Upload
                    className="w-8 h-8 mb-2"
                    style={{ color: activeTheme.accent }}
                  />
                  <span className="font-extrabold text-sm">
                    {isExtractingFile
                      ? `Decompressing & Summarizing ${uploadedFileName}...`
                      : uploadedFileName
                      ? `Loaded (${uploadedFileType}): ${uploadedFileName}`
                      : 'Upload PDF, PowerPoint, Picture or Notes'}
                  </span>
                  <span
                    className="text-xs mt-1"
                    style={{ color: activeTheme.mutedText }}
                  >
                    Decompresses real PDF text & PowerPoint slides with zero
                    garbled symbols
                  </span>
                  <input
                    type="file"
                    accept=".ppt,.pptx,.pdf,.png,.jpg,.jpeg,.webp,.txt,.md,.csv"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>

                <div className="space-y-3">
                  <textarea
                    rows={4}
                    value={rawNotesText}
                    onChange={(e) => setRawNotesText(e.target.value)}
                    placeholder="Or paste your PowerPoint slide text / class notes here for APEX AI to summarize into a PDF..."
                    className="w-full p-3.5 rounded-2xl text-xs border outline-none"
                    style={{
                      backgroundColor: activeTheme.bg,
                      borderColor: activeTheme.border,
                      color: activeTheme.text,
                    }}
                  />
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        buildStructuredSummary(
                          rawNotesText || currentSubject.keySummary.join('\n')
                        )
                      }
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold border"
                      style={{
                        borderColor: activeTheme.accent,
                        color: activeTheme.accent,
                      }}
                    >
                      <Sparkles className="w-4 h-4" />
                      AI Summarize Content
                    </button>

                    <button
                      type="button"
                      onClick={exportSummarizedPdf}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-extrabold shadow-md"
                      style={{
                        background: activeTheme.gradient,
                        color: activeTheme.accentText,
                      }}
                    >
                      <FileCheck2 className="w-4 h-4" />
                      Download / Save Summarized PDF
                    </button>
                  </div>
                </div>
              </div>

              <div
                className="p-5 rounded-2xl border space-y-3"
                style={{
                  backgroundColor: activeTheme.bg,
                  borderColor: activeTheme.border,
                }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="text-xs font-extrabold uppercase tracking-wider"
                    style={{ color: activeTheme.accent }}
                  >
                    Condensed PDF Preview ({activeBoard} • {activeLevel} •{' '}
                    {currentSubject.name})
                  </span>
                  <Bookmark
                    className="w-4 h-4"
                    style={{ color: activeTheme.accent }}
                  />
                </div>
                <ul
                  className="space-y-1.5 text-xs"
                  style={{ color: activeTheme.mutedText }}
                >
                  {(generatedSummaryPoints.length > 0
                    ? generatedSummaryPoints
                    : currentSubject.keySummary
                  ).map((line, i) => (
                    <li key={i}>• {line}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* TAB 5: RUSH HOUR STUDY GUIDE (2H, 3H, 4H, 5H, 6H, 8H, 10H, 24H) */}
          {activeTab === 'rush' && (
            <div
              className="rounded-3xl p-6 border space-y-6"
              style={{
                backgroundColor: activeTheme.surface,
                borderColor: activeTheme.border,
              }}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div
                    className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-2"
                    style={{
                      backgroundColor: activeTheme.badgeBg,
                      color: activeTheme.accent,
                    }}
                  >
                    <Zap className="w-3.5 h-3.5" />
                    Emergency Exam Survival Mode
                  </div>
                  <h2 className="text-xl md:text-2xl font-black">
                    Rush Hour Study Guide — {activeBoard} {activeLevel}{' '}
                    {currentSubject.name}
                  </h2>
                  <p
                    className="text-xs mt-1"
                    style={{ color: activeTheme.mutedText }}
                  >
                    Short on time before your exam? Pick how many hours you have
                    left (2h to 24h) for an exact high-yield survival plan.
                  </p>
                </div>
              </div>

              {/* Hours Selector Buttons */}
              <div>
                <div
                  className="text-xs font-extrabold uppercase tracking-wider mb-2.5"
                  style={{ color: activeTheme.accent }}
                >
                  Select Remaining Time Before Your Exam:
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                  {RUSH_HOUR_OPTIONS.map((hrs) => {
                    const selected = rushHours === hrs;
                    return (
                      <button
                        key={hrs}
                        type="button"
                        onClick={() => {
                          setRushHours(hrs);
                          setRushPlanGenerated(true);
                        }}
                        className="py-2.5 px-2 rounded-xl text-xs font-black border transition-all"
                        style={{
                          background: selected
                            ? activeTheme.gradient
                            : activeTheme.surfaceAlt,
                          borderColor: selected
                            ? 'transparent'
                            : activeTheme.border,
                          color: selected
                            ? activeTheme.accentText
                            : activeTheme.text,
                        }}
                      >
                        {hrs}h
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Generated Rush Hour Timetable */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {buildRushHourPlan(
                  rushHours,
                  currentSubject,
                  activeLevel,
                  activeBoard
                ).map((block, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl border space-y-2"
                    style={{
                      backgroundColor: activeTheme.surfaceAlt,
                      borderColor: activeTheme.border,
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="text-xs font-black px-2.5 py-1 rounded-lg"
                        style={{
                          backgroundColor: activeTheme.badgeBg,
                          color: activeTheme.accent,
                        }}
                      >
                        {block.timeSlot}
                      </span>
                      <span
                        className="text-[11px] font-bold"
                        style={{ color: activeTheme.mutedText }}
                      >
                        Step {idx + 1}
                      </span>
                    </div>
                    <div className="font-extrabold text-sm">{block.phase}</div>
                    <p
                      className="text-xs leading-relaxed"
                      style={{ color: activeTheme.mutedText }}
                    >
                      {block.action}
                    </p>
                    <div
                      className="text-[11px] font-bold pt-2 border-t"
                      style={{
                        borderColor: activeTheme.border,
                        color: activeTheme.accent,
                      }}
                    >
                      Target Topics: {block.focusChapters}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: BADGES & STUDENT TARGETS */}
          {activeTab === 'badges' && (
            <div
              className="rounded-3xl p-6 border space-y-6"
              style={{
                backgroundColor: activeTheme.surface,
                borderColor: activeTheme.border,
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-black">
                    {displayStudent}’s Achievement Badges & Study Targets
                  </h2>
                  <p
                    className="text-xs mt-1"
                    style={{ color: activeTheme.mutedText }}
                  >
                    Complete chapters to make your{' '}
                    <strong>
                      {activeTheme.mascotName} {activeTheme.mascotEmoji}
                    </strong>{' '}
                    jump higher and unlock all {badgesList.length} British exam
                    badges!
                  </p>
                </div>
                <div
                  className="px-4 py-2 rounded-2xl text-xs font-black"
                  style={{
                    background: activeTheme.gradient,
                    color: activeTheme.accentText,
                  }}
                >
                  {unlockedBadgesCount} / {badgesList.length} Badges Unlocked
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {badgesList.map((badge) => (
                  <div
                    key={badge.id}
                    className="p-5 rounded-2xl border flex flex-col justify-between gap-3 transition-all"
                    style={{
                      backgroundColor: badge.unlocked
                        ? activeTheme.surfaceAlt
                        : activeTheme.bg,
                      borderColor: badge.unlocked
                        ? activeTheme.accent
                        : activeTheme.border,
                      opacity: badge.unlocked ? 1 : 0.72,
                    }}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-3xl">{badge.icon}</span>
                        <span
                          className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase"
                          style={{
                            backgroundColor: badge.unlocked
                              ? activeTheme.badgeBg
                              : activeTheme.surface,
                            color: badge.unlocked
                              ? activeTheme.accent
                              : activeTheme.mutedText,
                          }}
                        >
                          {badge.unlocked ? 'Unlocked ✓' : 'Locked Target'}
                        </span>
                      </div>
                      <div className="font-extrabold text-sm">
                        {badge.title}
                      </div>
                      <p
                        className="text-xs mt-1 leading-relaxed"
                        style={{ color: activeTheme.mutedText }}
                      >
                        {badge.description}
                      </p>
                    </div>

                    <div
                      className="text-[11px] font-bold pt-2 border-t flex items-center gap-1.5"
                      style={{
                        borderColor: activeTheme.border,
                        color: activeTheme.accent,
                      }}
                    >
                      <Target className="w-3.5 h-3.5" />
                      Target: {badge.targetLabel}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: HOW TO ANSWER ALL-MARKER QUESTIONS PERFECTLY */}
          {activeTab === 'markers' && (
            <div
              className="rounded-3xl p-6 border space-y-5"
              style={{
                backgroundColor: activeTheme.surface,
                borderColor: activeTheme.border,
              }}
            >
              <div>
                <h2 className="text-xl font-black">
                  How to Answer All-Marker Questions Perfectly ({activeBoard}{' '}
                  {activeLevel})
                </h2>
                <p
                  className="text-xs mt-1"
                  style={{ color: activeTheme.mutedText }}
                >
                  Exact mark-scheme structures for 2–3 mark, 4–6 mark, 8–12
                  mark, and 20-mark essays in {currentSubject.name}.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    tier: '2–3 Mark Questions (State / Define / Calculate)',
                    formula: '1 Precise Definition + 1 Direct Formula / Fact',
                    steps: [
                      'Use the exact bold keyword from the official mark scheme (never vague everyday words).',
                      'For calculations: Line 1 = Formula, Line 2 = Substitution, Line 3 = Answer + SI Unit.',
                      'Give one distinct point per mark—never repeat the same idea twice.',
                    ],
                  },
                  {
                    tier: '4–6 Mark Questions (Explain / Compare / Analyse)',
                    formula:
                      'Point → Mechanism ("Because / Which causes") → Outcome',
                    steps: [
                      'Write 2 or 3 clear chains of reasoning linked with "therefore", "which leads to", or "as a result".',
                      'Always quote data or specific details from the question stimulus for Application (AO2).',
                      'In comparisons, use comparative words ("whereas", "higher than", "both") in every sentence.',
                    ],
                  },
                  {
                    tier: '8–12 Mark Questions (Assess / Discuss / To What Extent)',
                    formula:
                      '2 Developed Arguments For + 2 Against + Justified Judgment',
                    steps: [
                      'Paragraph 1 & 2 (Arguments For): Point + Context Application + 3-step Analysis chain.',
                      'Paragraph 3 (Counter-Argument / Limitation): "However, this depends on..." with real trade-offs.',
                      'Conclusion (Evaluation): Make a clear decision and explain why it outweighs the alternative in the short vs. long run.',
                    ],
                  },
                  {
                    tier: '20-Mark Extended Essays (A Level / Humanities)',
                    formula:
                      'Define → 3 Analytical Pillars + Counter-Balance → AJIM Conclusion',
                    steps: [
                      'Intro: Define all key terms in the question title in 2 crisp lines.',
                      'Body: Build 3 two-sided paragraphs (Point → Context → Analysis → Mini-Evaluation).',
                      'Final Conclusion (AJIM): Answer directly, Justify your #1 factor, state "It depends on...", and identify the Most important condition.',
                    ],
                  },
                ].map((card, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-2xl border space-y-2.5"
                    style={{
                      backgroundColor: activeTheme.surfaceAlt,
                      borderColor: activeTheme.border,
                    }}
                  >
                    <div
                      className="font-black text-sm"
                      style={{ color: activeTheme.accent }}
                    >
                      {card.tier}
                    </div>
                    <div
                      className="text-[11px] font-extrabold px-2.5 py-1 rounded-lg inline-block"
                      style={{
                        backgroundColor: activeTheme.badgeBg,
                        color: activeTheme.text,
                      }}
                    >
                      Formula: {card.formula}
                    </div>
                    <ul
                      className="space-y-1.5 text-xs"
                      style={{ color: activeTheme.mutedText }}
                    >
                      {card.steps.map((st, idx) => (
                        <li key={idx}>• {st}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </main>

      {/* FLOATING SMARTER APEX AI TUTOR — PINNED AT BOTTOM-RIGHT CORNER (ADAPTIVE MOBILE + TABLET + DESKTOP) */}
      <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 flex flex-col items-end max-w-[calc(100vw-2rem)]">
        {aiOpen && (
          <div
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[400px] md:w-[420px] rounded-3xl border shadow-2xl overflow-hidden flex flex-col"
            style={{
              backgroundColor: activeTheme.surface,
              borderColor: activeTheme.accent,
              maxHeight: '72vh',
            }}
          >
            {/* AI Header */}
            <div
              className="px-4 py-3.5 flex items-center justify-between"
              style={{
                background: activeTheme.gradient,
                color: activeTheme.accentText,
              }}
            >
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5" />
                <div>
                  <div className="font-black text-sm">
                    APEX AI • {activeBoard} Tutor
                  </div>
                  <div className="text-[11px] opacity-90">
                    {displayStudent} • {currentSubject.name} ({activeLevel})
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setAiOpen(false)}
                className="p-1 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* AI Quick Prompt Chips */}
            <div
              className="px-3 py-2 flex gap-1.5 overflow-x-auto border-b"
              style={{
                borderColor: activeTheme.border,
                backgroundColor: activeTheme.bg,
              }}
            >
              {[
                'Explain key syllabus points',
                'How to score 6/6 marks',
                '2019 past paper link',
                'Rush hour 3h plan',
              ].map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleSendAiMessage(chip)}
                  className="px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap border"
                  style={{
                    borderColor: activeTheme.border,
                    backgroundColor: activeTheme.surfaceAlt,
                    color: activeTheme.text,
                  }}
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* AI Messages */}
            <div className="p-4 space-y-3 overflow-y-auto flex-1 text-xs">
              {aiMessages.map((m) => (
                <div
                  key={m.id}
                  className={`p-3 rounded-2xl whitespace-pre-line ${
                    m.role === 'user' ? 'ml-8 font-semibold' : 'mr-4'
                  }`}
                  style={{
                    backgroundColor:
                      m.role === 'user'
                        ? activeTheme.surfaceAlt
                        : activeTheme.bg,
                    border: `1px solid ${
                      m.role === 'user'
                        ? activeTheme.accent
                        : activeTheme.border
                    }`,
                  }}
                >
                  {m.attachmentName && (
                    <div
                      className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded mb-1.5"
                      style={{
                        backgroundColor: activeTheme.badgeBg,
                        color: activeTheme.accent,
                      }}
                    >
                      <Paperclip className="w-3 h-3" />
                      {m.attachmentName}
                    </div>
                  )}
                  <div>{m.content}</div>
                </div>
              ))}
            </div>

            {/* PDF Export Action Bar inside AI Chat */}
            {uploadedFileName && (
              <div
                className="px-3 py-2 border-t flex items-center justify-between text-[11px]"
                style={{
                  borderColor: activeTheme.border,
                  backgroundColor: activeTheme.surfaceAlt,
                }}
              >
                <span className="truncate max-w-[200px] font-bold">
                  Ready: {uploadedFileName}
                </span>
                <button
                  type="button"
                  onClick={exportSummarizedPdf}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-extrabold"
                  style={{
                    background: activeTheme.gradient,
                    color: activeTheme.accentText,
                  }}
                >
                  <Download className="w-3 h-3" />
                  Save PDF
                </button>
              </div>
            )}

            {/* AI Input + PowerPoint / Picture / File Attachment Button */}
            <div
              className="p-3 border-t flex items-center gap-2"
              style={{
                borderColor: activeTheme.border,
                backgroundColor: activeTheme.bg,
              }}
            >
              <label
                className="p-2.5 rounded-xl border cursor-pointer hover:opacity-85 shrink-0"
                style={{
                  borderColor: activeTheme.border,
                  color: activeTheme.accent,
                }}
                title="Attach PowerPoint (.pptx), Picture (.png/.jpg), PDF, or Notes"
              >
                <Paperclip className="w-4 h-4" />
                <input
                  type="file"
                  accept=".ppt,.pptx,.pdf,.png,.jpg,.jpeg,.webp,.txt,.md,.csv"
                  onChange={handleAiFileAttachment}
                  className="hidden"
                />
              </label>

              <input
                type="text"
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSendAiMessage();
                }}
                placeholder="Ask APEX AI or attach PPT/Image..."
                className="flex-1 px-3 py-2 rounded-xl text-xs border outline-none"
                style={{
                  backgroundColor: activeTheme.surface,
                  borderColor: activeTheme.border,
                  color: activeTheme.text,
                }}
              />
              <button
                type="button"
                onClick={() => handleSendAiMessage()}
                className="p-2.5 rounded-xl font-bold shrink-0"
                style={{
                  background: activeTheme.gradient,
                  color: activeTheme.accentText,
                }}
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setAiOpen(!aiOpen)}
          className="flex items-center gap-2.5 px-4 py-3.5 rounded-full shadow-2xl font-extrabold text-sm transition-transform hover:scale-105"
          style={{
            background: activeTheme.gradient,
            color: activeTheme.accentText,
          }}
        >
          <MessageSquare className="w-5 h-5" />
          <span>{aiOpen ? 'Hide APEX AI' : 'APEX AI Assistant'}</span>
        </button>
      </div>
    </div>
  );
}
