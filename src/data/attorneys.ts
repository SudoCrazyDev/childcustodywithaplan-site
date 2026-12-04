import type { ImageMetadata } from 'astro';
import steve from '../assets/attorneys/steve-lincoln.jpg';
import michael from '../assets/attorneys/michael-barrett.jpg';
import lauren from '../assets/attorneys/lauren-walker.jpg';

export interface Attorney {
  id: string;
  name: string;
  role: string;
  photo: ImageMetadata;
  /** Full profile on the parent firm's site (also used as schema sameAs). */
  profileUrl: string;
  bars: string[];
  education: string[];
  honors?: string[];
  memberships?: string[];
  experience?: string[];
  focus: string[];
  summary: string;
  bio: string[];
}

// Source: divorcewithaplan.com/attorneys (checked November 2026).
// Bios are summarised rather than copied so the two sites do not carry duplicate text.
export const ATTORNEYS: Attorney[] = [
  {
    id: 'steve-lincoln',
    name: 'Steve Lincoln, Esq.',
    role: 'Senior Attorney',
    photo: steve,
    profileUrl: 'https://divorcewithaplan.com/attorneys/steve-lincoln-esq/',
    bars: ['Maryland', 'Illinois'],
    education: [
      'J.D., DePaul University College of Law — Certificate in Family Law',
      'B.A., University of Wisconsin–Madison',
    ],
    honors: ['Super Lawyers “Rising Star” (2024, 2025)', '“Top Attorney” (2024, 2025)'],
    experience: ['Former Partner, boutique family law firm, Chicago'],
    focus: ['Child Custody & Visitation', 'Divorce', 'Child Support', 'Property Division', 'Alimony', 'Protective Orders'],
    summary:
      'A decade of high-stakes family law, including years as a partner at a Chicago family law boutique. Steve listens first, then builds the strategy.',
    bio: [
      'Steve Lincoln brings a decade of complex family law experience to Maryland. Before joining the firm he was a partner at a boutique family law firm in Chicago, handling contested custody and support disputes, detailed financial discovery, and difficult property divisions.',
      'He practices from the Baltimore and Rockville offices across the full range of family law: custody and visitation, parenting plans, relocation and post-judgment modifications, child support, divorce, alimony, and protective orders.',
      'Steve’s approach starts with listening. Custody cases involve children and futures, not just legal issues, so he takes the time to understand what a client is facing before recommending a path. He is a practiced litigator, and he also helps clients decide which issues are worth a fight and which are not.',
    ],
  },
  {
    id: 'michael-barrett',
    name: 'Michael S. Barrett, Esq.',
    role: 'Senior Attorney',
    photo: michael,
    profileUrl: 'https://divorcewithaplan.com/attorneys/michael-barrett-esq/',
    bars: ['Maryland'],
    education: [
      'J.D., University of Maryland Francis King Carey School of Law',
      'B.A., Sociology, University of Maryland, College Park',
    ],
    memberships: ['Maryland State Bar Association', 'Maryland Association for Justice'],
    experience: [
      'Founder of his own law firm for more than a decade',
      'Attorney, Law Offices of Keith A. Parris',
      'Screening Unit, Montgomery County State’s Attorney’s Office',
      'United States Secret Service',
    ],
    focus: ['Child Custody & Visitation', 'Custody Modification', 'Divorce', 'Child Support', 'Property Division', 'Protective Orders'],
    summary:
      'More than twenty years of Maryland practice, including over a decade running his own firm and representing hundreds of families.',
    bio: [
      'Mike Barrett brings more than two decades of Maryland legal experience to the firm. Before joining, he ran his own law firm for over ten years, representing hundreds of clients in divorce, custody, child support, and domestic violence matters.',
      'He represents clients in Baltimore, Rockville, and throughout Maryland in custody and visitation disputes, parenting plans, relocation cases, custody modifications, child support, divorce, property division, alimony, and protective orders.',
      'Mike’s philosophy is simple: listen carefully, think clearly, and give clients an honest picture of where they stand. He brings real courtroom experience and the judgment to know when litigation is the right tool and when a negotiated resolution serves the family better.',
    ],
  },
  {
    id: 'lauren-walker',
    name: 'Lauren Walker, Esq.',
    role: 'Senior Attorney',
    photo: lauren,
    profileUrl: 'https://divorcewithaplan.com/attorneys/lauren-walker-esq/',
    bars: ['Maryland (since 2004)'],
    education: [
      'J.D., Case Western Reserve University School of Law (2004)',
      'B.A., History, Duke University (2001)',
    ],
    memberships: ['Alliance of Black Women Attorneys'],
    focus: ['Child Custody & Visitation', 'Custody Modification', 'Divorce', 'Child Support', 'Alimony', 'Protective Orders'],
    summary:
      'A Maryland family lawyer for more than twenty years and an experienced litigator focused on protecting children, financial security, and the future.',
    bio: [
      'Lauren Walker has practiced family law in Maryland since 2004, representing clients at some of the most consequential moments of their lives.',
      'She handles custody and visitation, parenting plans, modification proceedings, child support, divorce, property division, alimony, and emergency and final protective orders, in both negotiated settlements and fully litigated cases.',
      'Lauren is comfortable in the courtroom when a case needs to go there, without manufacturing conflict when it does not. Her focus is helping clients separate what matters from the noise, and protecting their children, their financial security, and their future.',
    ],
  },
];
