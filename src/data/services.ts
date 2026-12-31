import type { ImageMetadata } from 'astro';
import childCustody from '../assets/child-custody.png';
import custodyMod from '../assets/child-custody-modification.png';
import divorce from '../assets/divorce.png';
import assetDivision from '../assets/asset-division.png';
import hnw from '../assets/high-net-worth-divorce.png';
import spousal from '../assets/spousal-support.png';
import professionals from '../assets/divorce-lawyer-for-professionals.png';
import business from '../assets/divorces-involving-businesses.png';

/**
 * Inline links in any paragraph string use markdown syntax: [text](/path).
 * They are rendered by src/lib/md.ts.
 */
export type Section =
  | { type: 'prose'; heading: string; paras: string[] }
  | { type: 'cards'; heading: string; intro?: string; items: { title: string; text: string; bullets?: string[] }[] }
  | { type: 'list'; heading: string; intro?: string; items: string[] }
  | { type: 'steps'; heading: string; items: { title: string; text: string }[] }
  | { type: 'pair'; items: { title: string; paras: string[] }[] }
  | { type: 'callout'; heading: string; paras: string[] };

export interface Service {
  slug: string;
  name: string;
  /** Short label for nav / related links */
  short: string;
  /** Card blurb */
  blurb: string;
  title: string;
  description: string;
  h1: string;
  lede: string;
  image: ImageMetadata;
  imageAlt: string;
  ctaLabel?: string;
  highlights: string[];
  sections: Section[];
  faqs: { q: string; a: string }[];
  related: string[];
  sidebar: { heading: string; text: string };
}

export const SERVICES: Service[] = [
  {
    slug: 'child-custody',
    name: 'Child Custody',
    short: 'Child Custody',
    blurb:
      'Strategic custody representation for mothers and fathers. We fight for parenting plans that serve your children and protect your parental rights.',
    title: 'Maryland Child Custody Attorney | Rockville & Baltimore',
    description:
      'Maryland child custody attorneys in Rockville & Baltimore. We protect your children and parental rights — for mothers and fathers. Call (240) 326-7712.',
    h1: 'Child Custody Attorney in Maryland',
    lede:
      'Our Maryland child custody attorneys represent mothers and fathers in custody cases across Maryland, from our offices in Rockville and Baltimore. Whether you are separating, divorcing or were never married to your child’s other parent, we work toward a custody arrangement that protects your children and your relationship with them.',
    image: childCustody,
    imageAlt: 'Parent holding a child’s hand — Maryland child custody attorney',
    highlights: ['Physical & legal custody', 'Fathers’ rights', 'Parenting plans', 'Emergency custody'],
    sections: [
      {
        type: 'prose',
        heading: 'Child Custody in Maryland: The Foundation',
        paras: [
          'In Maryland, all child custody decisions are governed by one overriding principle: the best interests of the child. Maryland courts do not automatically favor mothers over fathers, or married parents over unmarried parents. The inquiry is always focused on what arrangement will best serve the child’s physical, emotional, and developmental needs.',
          'Custody cases arise in several contexts: as part of a [divorce](/divorce), as a standalone custody action between unmarried parents, or as a [modification of an existing custody order](/child-custody-modification). Each context has its own procedural requirements and strategic considerations.',
          'Our Maryland child custody attorneys represent parents in all of these contexts. Whether you are seeking initial custody, defending against a custody modification, or addressing an emergency custody situation, we are ready to fight for your family.',
        ],
      },
      {
        type: 'cards',
        heading: 'Types of Child Custody in Maryland',
        items: [
          { title: 'Physical Custody', text: 'Determines where the child lives. Physical custody can be sole (the child lives primarily with one parent) or shared (the child spends significant time with both parents).' },
          { title: 'Legal Custody', text: 'The right and responsibility to make major decisions about the child’s life — education, healthcare, religious upbringing, and extracurricular activities. Legal custody can be sole or joint.' },
          { title: 'Joint Custody', text: 'Maryland courts often favor some form of joint custody when both parents are fit and able to cooperate, because it supports the child’s relationship with both parents.' },
          { title: 'Sole Custody', text: 'Where there is domestic violence, substance abuse, parental alienation, or a parent cannot care for the child, sole physical and/or legal custody may be appropriate and necessary.' },
        ],
      },
      {
        type: 'list',
        heading: 'Best Interests of the Child: Key Factors',
        intro: 'Maryland courts apply a multi-factor analysis to decide which custody arrangement best serves the child. We build evidence around each factor that applies to your case:',
        items: [
          'Fitness and character of each parent',
          'Desires of the parents and the child’s preference (based on maturity)',
          'Material opportunities affecting the child’s future',
          'Age, health, and sex of the child',
          'Residence of each parent and opportunities for visitation',
          'Length of any prior separation from one parent',
          'Prior voluntary abandonment or surrender of custody',
          'Quality of the relationship between parent and child',
          'Ability of each parent to communicate and cooperate',
          'History of domestic violence or abuse',
          'Stability of each parent’s home environment',
          'Effect on the child of a change in custody',
        ],
      },
      {
        type: 'prose',
        heading: 'Fathers’ Custody Rights in Maryland',
        paras: [
          'Maryland law treats both parents equally. Fathers have the same legal rights as mothers to seek physical custody, legal custody, or shared parenting arrangements.',
          'Whether you are an unmarried father establishing paternity and seeking custody, a divorced father defending existing custody rights, or a father seeking a modification due to changed circumstances, we provide the same strategic, evidence-focused representation.',
          'The Circuit Court for Montgomery County in Rockville and the Circuit Court for Baltimore City evaluate fathers on the same best-interests factors as mothers. We help fathers build the strongest possible case for meaningful time and decision-making authority with their children.',
        ],
      },
      {
        type: 'list',
        heading: 'Building a Comprehensive Parenting Plan',
        intro: 'A well-crafted parenting plan is the foundation of stable co-parenting. We help clients build detailed, specific plans that reduce future conflict and give both parents clear guidance:',
        items: [
          'Primary residence and holiday schedule',
          'Pick-up and drop-off logistics',
          'Communication between parents',
          'Educational decisions and school selection',
          'Medical care and healthcare decisions',
          'Extracurricular activities and scheduling',
          'Travel and vacation arrangements',
          'Religious upbringing and observance',
          'Decision-making process for disputes',
          'Modification procedures for schedule changes',
        ],
      },
      {
        type: 'callout',
        heading: 'Emergency Custody & Protective Orders',
        paras: [
          'When a child is in immediate danger — due to abuse, neglect, domestic violence, or a parent’s substance abuse — time is of the essence. Maryland courts can issue emergency custody orders to protect children in crisis.',
          'Our attorneys move quickly when emergency action is needed. We know how to marshal evidence, file emergency motions, and appear in court on an expedited basis to protect your children.',
        ],
      },
    ],
    faqs: [
      { q: 'Do Maryland courts favor mothers in custody cases?', a: 'No. Maryland courts decide custody based on the best interests of the child and do not automatically favor mothers over fathers. Both parents have equal rights to seek physical and legal custody.' },
      { q: 'What is the difference between legal and physical custody in Maryland?', a: 'Physical custody determines where the child lives. Legal custody is the right to make major decisions about the child’s education, healthcare, religion, and activities. Either can be sole or shared/joint.' },
      { q: 'Can I get emergency custody in Maryland?', a: 'Yes. When a child faces immediate danger from abuse, neglect, domestic violence, or substance abuse, Maryland courts can issue emergency custody orders on an expedited basis while a full hearing is scheduled.' },
      { q: 'What should a Maryland parenting plan include?', a: 'A strong parenting plan covers the residential and holiday schedule, exchanges, parent communication, school and medical decisions, activities, travel, religious upbringing, and a process for resolving disputes and changing the schedule.' },
    ],
    related: ['child-custody-modification', 'divorce', 'spousal-support', 'asset-division'],
    sidebar: { heading: 'Protect Your Parental Rights', text: 'Custody decisions have lifelong consequences. We fight for arrangements that put your children first while protecting your rights as a parent.' },
  },
  {
    slug: 'child-custody-modification',
    name: 'Child Custody Modification',
    short: 'Custody Modification',
    blurb:
      'Life changes. When circumstances shift, we help you modify existing custody orders to reflect your family’s new reality and your children’s evolving needs.',
    title: 'Child Custody Modification Lawyer in Maryland',
    description:
      'Maryland custody modification lawyers helping parents seek or defend changes to custody orders. Rockville & Baltimore offices. Call (240) 326-7712.',
    h1: 'Child Custody Modification Lawyer in Maryland',
    lede:
      'We represent Maryland parents who want to change an existing custody order, and parents responding to a request to change one. When circumstances shift significantly after a custody order, Maryland law provides a path to modify that order so it reflects your children’s current needs and your family’s new reality. We help you navigate that process strategically.',
    image: custodyMod,
    imageAlt: 'Family reviewing a new custody arrangement — Maryland custody modification lawyer',
    highlights: ['Material change analysis', 'Seeking or defending', 'Relocation cases', 'Emergency modifications'],
    sections: [
      {
        type: 'prose',
        heading: 'When Can a Custody Order Be Modified in Maryland?',
        paras: [
          'In Maryland, an existing custody order can be modified when a party shows (1) a material change in circumstances since the last order was entered, and (2) that a modification would be in the child’s best interests.',
          'The “material change” requirement is a meaningful legal threshold — not every change justifies revisiting a custody order. Courts are generally reluctant to disturb existing arrangements because stability itself serves children. When a genuine material change has occurred, the court conducts a fresh best-interests analysis.',
          'We carefully evaluate whether your circumstances meet this threshold, and build the most compelling case for the modification you need. We also handle related [child custody](/child-custody) and [divorce](/divorce) matters throughout Maryland.',
        ],
      },
      {
        type: 'cards',
        heading: 'Common Grounds for Custody Modification',
        items: [
          { title: 'Relocation of a Parent', text: 'A custodial parent’s plan to relocate — especially out of state — is one of the most common and contentious grounds for modification.' },
          { title: 'Change in Work Schedule', text: 'A significant change in a parent’s hours, travel demands, or employment status can warrant a new custody arrangement.' },
          { title: 'Child’s Changing Needs', text: 'As children grow, their educational, medical, social, and developmental needs evolve, and custody arrangements may need to follow.' },
          { title: 'Domestic Violence or Abuse', text: 'Credible evidence of abuse, neglect, or domestic violence in either household is among the most urgent grounds, often handled on an emergency basis.' },
          { title: 'Substance Abuse', text: 'A parent’s new or worsening struggle with alcohol or drugs directly affects their ability to provide a safe environment.' },
          { title: 'Child’s Own Preference', text: 'As children mature, their stated preference about where to live carries increasing weight in modification proceedings.' },
          { title: 'New Relationship or Remarriage', text: 'A new partner or stepparent in the child’s life may raise legitimate concerns that support a custody review.' },
          { title: 'Violation of the Existing Order', text: 'Repeated violations — including interference with visitation — may support a modification in favor of the compliant parent.' },
        ],
      },
      {
        type: 'steps',
        heading: 'The Custody Modification Process',
        items: [
          { title: 'Identify the Material Change', text: 'We determine whether a material change in circumstances has occurred since the last custody order.' },
          { title: 'Assess the Child’s Best Interests', text: 'We evaluate how the change you are seeking serves the child — the ultimate standard Maryland courts apply.' },
          { title: 'Gather Evidence', text: 'We document the changed circumstances with records, testimony, and expert evidence.' },
          { title: 'File the Petition', text: 'We file a Petition to Modify Custody in the appropriate circuit court with all supporting documents.' },
          { title: 'Negotiate or Litigate', text: 'Many modifications resolve through negotiation or mediation. When the other parent refuses a reasonable arrangement, we litigate.' },
          { title: 'Obtain the Revised Order', text: 'A successful modification results in a new, enforceable court order reflecting the updated arrangement.' },
        ],
      },
      {
        type: 'pair',
        items: [
          { title: 'Seeking Modification', paras: ['If your circumstances have changed and the existing order no longer serves your children, we build a compelling case for modification — with the documentation, expert testimony, and strategy the request calls for.'] },
          { title: 'Defending Against Modification', paras: ['If the other parent is trying to change an arrangement that is working for your children, we challenge the claimed material change and advocate for the stability your children rely on.'] },
        ],
      },
      {
        type: 'callout',
        heading: 'Emergency Custody Modifications',
        paras: [
          'When a child is in immediate danger, Maryland courts can issue emergency temporary custody orders on an expedited basis — sometimes the same day as filing — while a full hearing is scheduled.',
          'Our attorneys move quickly. We evaluate your circumstances and, if emergency action is warranted, file the necessary motions without delay.',
        ],
      },
    ],
    faqs: [
      { q: 'What counts as a material change in circumstances in Maryland?', a: 'A material change is a significant change since the last custody order that affects the child’s welfare — for example a parent’s relocation, a major work-schedule change, abuse or substance abuse, the child’s evolving needs, or repeated violations of the order.' },
      { q: 'How do I modify a custody order in Maryland?', a: 'You file a petition to modify custody in the circuit court that issued the order, showing a material change in circumstances and that the change you request is in the child’s best interests. Many cases settle through negotiation or mediation.' },
      { q: 'Can I stop the other parent from changing our custody order?', a: 'Yes. You can contest a modification by challenging whether a material change occurred and by showing that the current arrangement still serves the child’s best interests.' },
    ],
    related: ['child-custody', 'divorce', 'spousal-support'],
    sidebar: { heading: 'Has Something Changed?', text: 'If your circumstances have changed since your custody order was entered, talk with our attorneys about your modification options.' },
  },
  {
    slug: 'divorce',
    name: 'Divorce',
    short: 'Divorce',
    blurb:
      'Strategic divorce representation from filing through final judgment. We protect your rights in contested and uncontested matters throughout Maryland.',
    title: 'Maryland Divorce Attorney | Contested & Uncontested Divorce',
    description:
      'Maryland divorce attorneys in Rockville & Baltimore for contested and uncontested divorce, custody, support, and property. Call (240) 326-7712.',
    h1: 'Divorce Attorney in Maryland',
    lede:
      'Our Maryland divorce attorneys represent spouses in contested and uncontested divorce cases across Maryland, from our offices in Rockville and Baltimore. Whether you are thinking about separating or are already in court, we work to protect your rights, your finances and your relationship with your children.',
    image: divorce,
    imageAlt: 'Couple meeting with a Maryland divorce attorney',
    highlights: ['Contested & uncontested', 'Settlement agreements', 'Custody & support', 'Trial-ready'],
    sections: [
      {
        type: 'prose',
        heading: 'Maryland Divorce Law: What You Need to Know',
        paras: [
          'Maryland overhauled its divorce law effective October 1, 2023. The legislature eliminated limited divorce and the traditional fault-based grounds, and replaced them with three no-fault grounds for absolute divorce. Understanding how these rules apply to your situation is essential before you take any legal steps.',
          'An absolute divorce is a complete legal dissolution of the marriage. In the same case, the court can decide [child custody](/child-custody), child support, [alimony](/spousal-support), and [division of marital property](/asset-division).',
          'Our Maryland divorce attorneys handle both contested and uncontested matters. Whether you and your spouse agree on everything or face disputes over property, custody, and support, we provide the guidance and advocacy your situation requires.',
        ],
      },
      {
        type: 'cards',
        heading: 'Grounds for Divorce in Maryland',
        intro: 'For cases filed on or after October 1, 2023, Maryland recognizes three grounds for absolute divorce:',
        items: [
          { title: 'Six-Month Separation', text: 'The spouses have lived separate and apart for six months without interruption before filing. They may live under the same roof, provided they do not share a bedroom or have sexual relations.' },
          { title: 'Irreconcilable Differences', text: 'One spouse states that there are irreconcilable differences that have caused the irremediable breakdown of the marriage. No waiting period is required.' },
          { title: 'Mutual Consent', text: 'Both spouses sign a written settlement agreement resolving alimony, property, and — if there are minor children — custody, access, and support, and both appear at the hearing (subject to limited exceptions).' },
        ],
      },
      {
        type: 'steps',
        heading: 'The Maryland Divorce Process',
        items: [
          { title: 'File the Complaint', text: 'Your attorney files a Complaint for Absolute Divorce in the appropriate Maryland circuit court.' },
          { title: 'Service of Process', text: 'The other spouse is formally served and given an opportunity to respond.' },
          { title: 'Discovery', text: 'Both sides exchange financial information, documents, and other evidence.' },
          { title: 'Negotiation / Mediation', text: 'Most divorces settle out of court. We negotiate firmly for a fair resolution.' },
          { title: 'Trial (if needed)', text: 'If negotiation fails, we present your case powerfully before a circuit court judge.' },
          { title: 'Judgment of Absolute Divorce', text: 'The court issues its judgment, finalizing the divorce and the related orders.' },
        ],
      },
      {
        type: 'pair',
        items: [
          { title: 'Uncontested Divorce', paras: ['When both spouses agree on property, custody, visitation, and support, the case can often be resolved more efficiently and cost-effectively. We help clients reach fair, comprehensive marital settlement agreements.'] },
          { title: 'Contested Divorce', paras: ['When spouses disagree on one or more key issues, the case requires skilled negotiation and litigation. Our attorneys are experienced trial lawyers in Maryland circuit courts.'] },
        ],
      },
    ],
    faqs: [
      { q: 'What are the grounds for divorce in Maryland?', a: 'For cases filed on or after October 1, 2023, Maryland has three grounds for absolute divorce: six months of separation, irreconcilable differences, and mutual consent with a signed settlement agreement. Limited divorce and the old fault grounds were eliminated.' },
      { q: 'Can we be separated while living in the same house in Maryland?', a: 'Yes. Under the 2023 law, spouses can be considered separated while living under the same roof as long as they have not shared a bedroom or had sexual relations for the separation period.' },
      { q: 'What is the difference between a contested and uncontested divorce?', a: 'In an uncontested divorce the spouses agree on all issues, usually through a marital settlement agreement. In a contested divorce they disagree on one or more issues, which the court decides if they cannot settle.' },
    ],
    related: ['child-custody', 'asset-division', 'spousal-support', 'high-net-worth-divorce'],
    sidebar: { heading: 'Talk to a Divorce Attorney First', text: 'Speak with an experienced Maryland divorce attorney before making any decisions. Your consultation is confidential.' },
  },
  {
    slug: 'asset-division',
    name: 'Asset Division',
    short: 'Asset Division',
    blurb:
      'Maryland equitable distribution is not a 50/50 guarantee. Our attorneys work to identify, value and present every asset so the court sees the full picture.',
    title: 'Asset Division in Maryland Divorce | Equitable Distribution',
    description:
      'Maryland asset division attorneys protecting your share of marital property — real estate, retirement, investments, and businesses.',
    h1: 'Asset Division in Maryland Divorce',
    lede:
      'This page is for spouses in Maryland who are divorcing and need to divide a home, retirement accounts, investments or a business. Maryland’s equitable distribution law does not mean a simple 50/50 split. It means the court divides marital property in a way that is fair given all the circumstances. Our attorneys help you build a clear, well-documented case for how that property should be divided.',
    image: assetDivision,
    imageAlt: 'Financial documents reviewed during a Maryland asset division case',
    highlights: ['Marital vs. non-marital', 'Retirement & QDROs', 'Business interests', 'Hidden assets'],
    sections: [
      {
        type: 'prose',
        heading: 'Understanding Marital Property Division in Maryland',
        paras: [
          'Under Maryland law, property acquired during the marriage is generally marital property and subject to equitable distribution. The line between marital and non-marital property is not always clear — especially in long marriages or those involving inheritances, gifts, and property brought into the marriage.',
          'Non-marital property — assets owned before the marriage, inheritances, and gifts from third parties — is generally excluded. But when non-marital assets are commingled with marital funds, they may become partly or fully marital.',
          'We conduct thorough financial investigations to identify all marital property, trace the origin of every asset, and make sure nothing is overlooked or undervalued. In complex cases, we work alongside our [high net worth divorce](/high-net-worth-divorce) team.',
        ],
      },
      {
        type: 'cards',
        heading: 'Types of Marital Assets We Handle',
        items: [
          { title: 'Real Estate', text: 'Marital homes, investment and rental properties, and vacation homes must all be valued and equitably divided.' },
          { title: 'Retirement Accounts', text: 'Pensions, 401(k)s, IRAs, and other retirement assets accumulated during the marriage, divided through QDROs where required.' },
          { title: 'Investment Portfolios', text: 'Stocks, bonds, mutual funds, and brokerage accounts require careful valuation.' },
          { title: 'Business Interests', text: 'Stakes in LLCs, partnerships, and corporations must be valued and accounted for. See [business divorce](/divorces-involving-businesses).' },
          { title: 'Vehicles & Personal Property', text: 'Cars, boats, and valuable personal property are part of the marital estate.' },
          { title: 'Deferred Compensation', text: 'Stock options, RSUs, deferred compensation plans, and unvested benefits may be marital property.' },
        ],
      },
      {
        type: 'list',
        heading: 'Factors Maryland Courts Consider',
        intro: 'When deciding a monetary award or transfer of property, Maryland courts weigh factors including:',
        items: [
          'Duration of the marriage',
          'Age and physical and mental health of each spouse',
          'Economic circumstances of each spouse when the award is made',
          'Monetary and non-monetary contributions to the family',
          'Circumstances that led to the estrangement',
          'How and when specific property was acquired',
          'The value of each spouse’s property interests',
          'Any award of alimony or use of the family home',
          'Tax consequences of the proposed distribution',
        ],
      },
      {
        type: 'callout',
        heading: 'Hidden Assets: Tracing the Full Picture',
        paras: [
          'In high-conflict divorces, spouses sometimes conceal assets through undervalued businesses, hidden accounts, deferred compensation, or transfers to third parties.',
          'We work with forensic accountants, business valuation experts, and financial analysts to uncover the complete picture of marital wealth so the court can divide it on accurate numbers.',
        ],
      },
    ],
    faqs: [
      { q: 'Is Maryland a 50/50 divorce state?', a: 'No. Maryland is an equitable distribution state. Courts divide marital property fairly based on statutory factors, which does not necessarily mean equally.' },
      { q: 'Is an inheritance marital property in Maryland?', a: 'Generally no — inheritances and gifts from third parties are non-marital. But if inherited funds are commingled with marital money, all or part of them may become marital property.' },
      { q: 'How are retirement accounts divided in a Maryland divorce?', a: 'The marital portion of pensions, 401(k)s, and similar plans is typically divided through a Qualified Domestic Relations Order (QDRO) or comparable court order.' },
    ],
    related: ['divorce', 'high-net-worth-divorce', 'divorces-involving-businesses', 'spousal-support'],
    sidebar: { heading: 'Protect Your Financial Future', text: 'Asset division decisions are permanent. Get strategic representation before agreeing to anything.' },
  },
  {
    slug: 'high-net-worth-divorce',
    name: 'High Net Worth Divorce',
    short: 'High Net Worth Divorce',
    blurb:
      'Complex, high-stakes divorces demand careful financial work. We protect your wealth, investments, business interests, and financial legacy with discretion.',
    title: 'High Net Worth Divorce Attorney in Maryland',
    description:
      'Maryland high net worth divorce attorneys protecting complex assets, equity compensation, and business interests. Discreet counsel in Rockville & Baltimore.',
    h1: 'High Net Worth Divorce Attorney in Maryland',
    lede:
      'When significant wealth, complex assets, and sophisticated financial structures are involved, your divorce demands more than a general practitioner. We bring focused financial analysis, careful strategy, and discretion to protect what you have built.',
    image: hnw,
    imageAlt: 'Executive office — Maryland high net worth divorce attorney',
    ctaLabel: 'Confidential Consultation',
    highlights: ['Forensic accounting', 'Equity & deferred comp', 'Prenup review', 'Privacy-first'],
    sections: [
      {
        type: 'prose',
        heading: 'The Stakes Are Higher — So Must Be Your Attorney',
        paras: [
          'A high net worth divorce is categorically different from a typical family law case. Multiple asset classes, business interests, offshore accounts, trusts, and deferred compensation demand an attorney who thinks in terms of long-term financial strategy.',
          'In Maryland, high-asset property division involves painstaking analysis of what is marital versus non-marital, how to value complex assets, and which division structure produces the best after-tax, long-term outcome.',
          'Financial decisions made in your divorce compound over decades. Our [asset division](/asset-division) attorneys work alongside financial experts to get it right the first time.',
        ],
      },
      {
        type: 'list',
        heading: 'Complex Assets We Handle',
        items: [
          'Real estate portfolios and commercial holdings',
          'Investment accounts and stock portfolios',
          'Hedge fund and private equity interests',
          'Cryptocurrency and digital assets',
          'Deferred executive compensation',
          'Stock options, RSUs, and equity grants',
          'Business ownership and partnership stakes',
          'Art, jewelry, and collectibles',
          'Offshore accounts and foreign assets',
          'Family trusts and estate planning structures',
          'Pensions, 401(k)s, and profit-sharing plans',
          'Intellectual property and royalty streams',
        ],
      },
      {
        type: 'cards',
        heading: 'Why High-Asset Cases Need Different Representation',
        items: [
          { title: 'Expert Financial Analysis', text: 'We work with financial analysts, forensic accountants, and business valuation experts so every asset is properly identified and valued.' },
          { title: 'Hidden Asset Detection', text: 'Assets can be obscured through business structures, offshore accounts, or underreported income. We have the tools to find them.' },
          { title: 'Settlement Strategy', text: 'Not every asset is best divided. A strategic trade-off — keeping the business in exchange for retirement accounts — can produce better long-term results.' },
          { title: 'Trial-Ready Representation', text: 'When the other side is unreasonable, we are fully prepared to present a compelling case in a Maryland circuit court.' },
          { title: 'Prenuptial & Postnuptial Agreements', text: 'We analyze existing agreements carefully and challenge provisions that are unconscionable, improperly executed, or breached.' },
          { title: 'Protecting Privacy', text: 'For high-profile clients we use litigation strategies designed to minimize public exposure while maximizing outcomes.' },
        ],
      },
      {
        type: 'callout',
        heading: 'The Tax Dimension',
        paras: [
          'In high net worth cases, the tax consequences of different division structures can reach hundreds of thousands of dollars. We work with your financial and tax advisors so settlement proposals are judged on their true after-tax value.',
          'From capital gains on real estate transfers to dividing retirement accounts by QDRO, you will understand the full financial picture before agreeing to anything. See also [spousal support in high-asset divorces](/spousal-support).',
        ],
      },
    ],
    faqs: [
      { q: 'How are stock options and RSUs divided in a Maryland divorce?', a: 'Equity compensation earned during the marriage may be marital property, even if unvested. Courts look at when the grant was made and what it rewards, and the marital share is valued and divided or offset with other assets.' },
      { q: 'Can a prenuptial agreement be challenged in Maryland?', a: 'Yes. A prenuptial or postnuptial agreement can be challenged if it was not entered into voluntarily with fair disclosure, was improperly executed, or is unconscionable.' },
      { q: 'How do you keep a high-profile divorce private?', a: 'We favor negotiated and mediated resolutions, careful handling of financial disclosures, and protective measures where available to limit public exposure.' },
    ],
    related: ['asset-division', 'divorces-involving-businesses', 'divorce-lawyer-for-professionals', 'spousal-support'],
    sidebar: { heading: 'Confidential Consultation', text: 'High-asset matters require discretion from day one. Your consultation is completely confidential.' },
  },
  {
    slug: 'spousal-support',
    name: 'Spousal Support',
    short: 'Spousal Support',
    blurb:
      'Whether you are seeking alimony or defending against an unjust award, we build strategic, evidence-backed cases for your financial future.',
    title: 'Spousal Support & Alimony Lawyer in Maryland',
    description:
      'Maryland alimony lawyers representing recipients and payors. Strategic, evidence-based advocacy for fair spousal support in Rockville & Baltimore.',
    h1: 'Spousal Support & Alimony Lawyer in Maryland',
    lede:
      'Whether you need alimony to rebuild financial stability after divorce or are defending against an award you believe is unjust, our Maryland spousal support attorneys provide strategic, evidence-based advocacy to protect your financial future.',
    image: spousal,
    imageAlt: 'Reviewing household finances for a Maryland alimony case',
    highlights: ['Seeking alimony', 'Defending claims', 'Pendente lite support', 'Modification & termination'],
    sections: [
      {
        type: 'prose',
        heading: 'Understanding Alimony Under Maryland Law',
        paras: [
          'In Maryland, alimony is not automatically awarded. Courts weigh a set of statutory factors to decide whether alimony is appropriate, what type to award, and for how long.',
          'Unlike child support, which follows a formula, alimony involves significant judicial discretion. That makes strategic advocacy and thorough financial documentation essential.',
          'Whether you need support to rebuild independence or are facing an excessive claim, we build a compelling, evidence-supported case. These issues often arise alongside [divorce](/divorce) and [asset division](/asset-division).',
        ],
      },
      {
        type: 'cards',
        heading: 'Types of Alimony in Maryland',
        items: [
          { title: 'Pendente Lite Alimony', text: 'Temporary support ordered while the divorce is pending, to maintain the financial status quo and allow both spouses to take part in the litigation.' },
          { title: 'Rehabilitative Alimony', text: 'Time-limited support that lets a lower-earning spouse become self-supporting through education, training, or career development. This is the most common award in Maryland.' },
          { title: 'Indefinite Alimony', text: 'Available when the recipient cannot reasonably become self-supporting, or when the parties’ post-divorce standards of living would be unconscionably disparate.' },
        ],
      },
      {
        type: 'list',
        heading: 'Factors Maryland Courts Consider',
        items: [
          'Ability of the requesting spouse to be wholly or partly self-supporting',
          'Time needed to gain sufficient education or training',
          'Standard of living established during the marriage',
          'Duration of the marriage',
          'Monetary and non-monetary contributions of each spouse',
          'Circumstances that contributed to the estrangement',
          'Age of each spouse',
          'Physical and mental condition of each spouse',
          'Ability of the paying spouse to meet their own needs',
          'Financial needs and resources of each spouse',
          'Any agreement between the spouses',
        ],
      },
      {
        type: 'pair',
        items: [
          { title: 'Seeking Alimony', paras: ['If you set aside career advancement, education, or earning potential during the marriage, you may have a strong claim. We build detailed financial narratives documenting your contributions and future needs.'] },
          { title: 'Defending Against Alimony', paras: ['If a claim against you is excessive, we challenge inflated lifestyle claims, document the other spouse’s earning capacity, and advocate for a fair, appropriately limited award.'] },
        ],
      },
      {
        type: 'callout',
        heading: 'Alimony Modification & Termination',
        paras: [
          'Alimony awards can be modified when circumstances change materially — such as a significant change in either party’s income or health.',
          'Unless the parties agree otherwise, alimony ends on the death of either party or the recipient’s remarriage. It may also be modified or terminated in other circumstances, such as cohabitation. The process is similar in spirit to [custody modification](/child-custody-modification).',
        ],
      },
    ],
    faqs: [
      { q: 'Is alimony automatic in Maryland?', a: 'No. Maryland courts decide whether to award alimony, and what type and duration, by weighing statutory factors such as each spouse’s ability to be self-supporting, the length of the marriage, and the marital standard of living.' },
      { q: 'What types of alimony exist in Maryland?', a: 'Maryland recognizes pendente lite (temporary) alimony during the case, rehabilitative alimony for a set period, and indefinite alimony in limited circumstances.' },
      { q: 'When does alimony end in Maryland?', a: 'Unless the parties agree otherwise, alimony ends on the death of either party or the recipient’s remarriage. A court may also modify or end it after a material change in circumstances.' },
    ],
    related: ['divorce', 'asset-division', 'high-net-worth-divorce', 'child-custody'],
    sidebar: { heading: 'Discuss Your Alimony Matter', text: 'Get an honest assessment of your alimony rights or obligations from experienced Maryland attorneys.' },
  },
  {
    slug: 'divorce-lawyer-for-professionals',
    name: 'Divorce for Professionals',
    short: 'Divorce for Professionals',
    blurb:
      'Doctors, executives, and professionals face unique divorce challenges. We understand your career, income structure, licensing risks, and reputation.',
    title: 'Divorce Lawyer for Professionals in Maryland',
    description:
      'Maryland divorce lawyers for physicians, executives, attorneys, and business owners. We protect complex income, practices, and reputations.',
    h1: 'Divorce Lawyer for Professionals in Maryland',
    lede:
      'We represent physicians, attorneys, executives and business owners going through divorce in Maryland, from our offices in Rockville and Baltimore. In these cases your income, practice, reputation and career can all be affected, so we plan for those issues from the start.',
    image: professionals,
    imageAlt: 'Professional reviewing documents — Maryland divorce lawyer for professionals',
    highlights: ['Complex compensation', 'Professional goodwill', 'Licensing & reputation', 'Non-competes'],
    sections: [
      {
        type: 'prose',
        heading: 'When Your Career Is Part of the Equation',
        paras: [
          'Professionals invest years building their careers, practices, and reputations. A poorly managed divorce can put all of it at risk. Multiple income streams, deferred compensation, professional goodwill, and business interests call for careful financial analysis.',
          'We know how to analyze complex compensation packages, contest improper business valuations, and protect your professional reputation throughout the process. This work often overlaps with our [high net worth divorce](/high-net-worth-divorce) and [asset division](/asset-division) practices.',
        ],
      },
      {
        type: 'cards',
        heading: 'Professionals We Represent',
        items: [
          { title: 'Physicians & Surgeons', text: '', bullets: ['Medical practice valuation', 'Malpractice tail coverage', 'Hospital privileges & partnerships', 'Complex income averaging'] },
          { title: 'Attorneys & Judges', text: '', bullets: ['Law firm partnership interests', 'Client confidentiality', 'Deferred compensation', 'Bar licensing considerations'] },
          { title: 'Corporate Executives', text: '', bullets: ['Stock options and RSUs', 'Bonuses and deferred pay', 'Non-compete agreements', 'Corporate benefit plans'] },
          { title: 'Business Owners', text: '', bullets: ['Business valuation', 'Personal vs. enterprise goodwill', 'Key-person insurance', 'Succession planning'] },
          { title: 'Financial Professionals', text: '', bullets: ['Book of business', 'Regulatory compliance', 'Licensing and registration', 'Bonus and commission structures'] },
          { title: 'Academics & Researchers', text: '', bullets: ['Tenure and appointments', 'Grants and intellectual property', 'Sabbatical pay', 'University benefit plans'] },
        ],
      },
      {
        type: 'cards',
        heading: 'Unique Challenges in Professional Divorce',
        items: [
          { title: 'Complex Income Structures', text: 'Salary, bonuses, commissions, profit-sharing, and deferred compensation all require detailed analysis to calculate income for support.' },
          { title: 'Professional Goodwill', text: 'Maryland distinguishes personal goodwill (tied to the individual) from enterprise goodwill (tied to the business). Only enterprise goodwill is divisible marital property.' },
          { title: 'Licensing & Reputation', text: 'Divorce can create professional and reputational risk. We handle your matter discreetly to protect your standing with employers and licensing boards.' },
          { title: 'Non-Compete Agreements', text: 'Restrictive covenants can affect business valuation, income potential, and post-divorce career options — all of which must be addressed in settlement.' },
        ],
      },
      {
        type: 'callout',
        heading: 'Discretion Is Not Optional',
        paras: [
          'For professionals, a publicly messy divorce can have consequences far beyond the courtroom. We protect your reputation with employers, boards, and licensing authorities.',
          'Our goal is not just a favorable legal outcome — it is an outcome that positions you for continued professional success.',
        ],
      },
    ],
    faqs: [
      { q: 'Is my medical or law practice marital property in Maryland?', a: 'The portion of a practice acquired or grown during the marriage may be marital property. Courts value it and distinguish enterprise goodwill, which is divisible, from personal goodwill, which is not.' },
      { q: 'How is income calculated for support when pay includes bonuses?', a: 'Courts look at all sources of income, often averaging bonuses, commissions, and variable pay over several years to reach a fair figure.' },
    ],
    related: ['high-net-worth-divorce', 'divorces-involving-businesses', 'asset-division', 'spousal-support'],
    sidebar: { heading: 'Protect Your Career & Future', text: 'Do not let divorce derail what you spent your career building. Our team is ready to help.' },
  },
  {
    slug: 'divorces-involving-businesses',
    name: 'Business Divorce',
    short: 'Business Divorce',
    blurb:
      'Business ownership in a marriage creates complex legal issues. We untangle ownership, valuation, goodwill, and distribution to protect what you built.',
    title: 'Business Divorce Attorney in Maryland | Valuation & Division',
    description:
      'Maryland business divorce attorneys handling valuation, ownership disputes, and division of LLCs, partnerships, and corporations.',
    h1: 'Divorces Involving Businesses in Maryland',
    lede:
      'When a business is part of the marital estate, your divorce becomes far more complex. Our Maryland business divorce attorneys focus on protecting your ownership interest, business value, and financial legacy.',
    image: business,
    imageAlt: 'Business owner reviewing valuation reports during a Maryland divorce',
    highlights: ['Business valuation', 'Marital vs. separate', 'Buy-out structures', 'Goodwill exclusions'],
    sections: [
      {
        type: 'prose',
        heading: 'The Unique Challenges of Business Divorce',
        paras: [
          'When one or both spouses own a business, divorce becomes significantly more involved than a typical property case. Ownership, valuation, contribution, and continuity must all be addressed — often at the same time.',
          'Maryland courts treat business interests as potentially marital property subject to equitable distribution. Deciding how much of a business is marital, how to value it, and how to divide it without destroying it calls for careful financial and legal analysis.',
          'We collaborate with business valuation experts, forensic accountants, and financial advisors so every dimension of your business interest is identified, valued, and protected. See also [high net worth divorce](/high-net-worth-divorce) and [asset division](/asset-division).',
        ],
      },
      {
        type: 'list',
        heading: 'Types of Businesses We Handle',
        items: [
          'Sole proprietorships and professional practices',
          'Limited liability companies (LLCs)',
          'S-corporations and C-corporations',
          'Partnerships and joint ventures',
          'Franchise operations',
          'Family-owned businesses',
          'Start-ups with significant equity',
          'Real estate holding companies',
        ],
      },
      {
        type: 'cards',
        heading: 'Business Valuation Methods',
        intro: 'Valuation is the first battleground in a business divorce. Different methods can produce dramatically different numbers.',
        items: [
          { title: 'Income Approach', text: 'Values the business on its future earning capacity using appropriate discount and capitalization rates.' },
          { title: 'Market Approach', text: 'Compares the business to similar companies that have sold, using transaction multiples.' },
          { title: 'Asset Approach', text: 'Fair market value of assets minus liabilities — especially relevant for asset-heavy businesses.' },
          { title: 'Discounted Cash Flow', text: 'Projects future cash flows and discounts them to present value, accounting for risk and growth.' },
        ],
      },
      {
        type: 'list',
        heading: 'How We Protect Your Business',
        items: [
          'Challenging classification of business interests as marital vs. separate',
          'Advocating for personal goodwill exclusions',
          'Negotiating buy-out structures that keep the business running',
          'Arguing for offsetting assets instead of forced liquidation',
          'Protecting minority interests from undervaluation',
          'Addressing deferred compensation, carried interest, and unvested equity',
        ],
      },
    ],
    faqs: [
      { q: 'Will I lose my business in a Maryland divorce?', a: 'Not necessarily. Courts can award the business to one spouse and offset its marital value with other assets or a structured buy-out, avoiding a forced sale.' },
      { q: 'Is a business started before marriage marital property?', a: 'The pre-marital value is generally non-marital, but growth during the marriage — especially from marital effort or funds — may be marital and subject to division.' },
    ],
    related: ['high-net-worth-divorce', 'asset-division', 'divorce-lawyer-for-professionals', 'divorce'],
    sidebar: { heading: 'Protect Your Business', text: 'Business valuation disputes are won or lost at the strategy stage. Contact us early.' },
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug)!;
