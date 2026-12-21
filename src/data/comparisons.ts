import { ALL_PROBLEMS, SHEET, TOTAL, TOTAL_BY_DIFF } from "@/data/sheet";

/** Counts reflect rows in the bundled sheet, not unique judge problems or verified free URLs. */
export const SHEET_LINK_COUNTS = {
  leetcode: ALL_PROBLEMS.filter((p) => Boolean(p.lcLink)).length,
  gfg: ALL_PROBLEMS.filter((p) => p.others.some((link) => link.label.startsWith("GFG"))).length,
  tuf: ALL_PROBLEMS.filter((p) => Boolean(p.tufLink)).length,
};

export const COMPARISON_REVIEW_DATE = "2026-12-21";
export const BLOG_PATH = "/blog";
export const BLOG_TITLE = "DSA Sheet Comparisons & Interview Prep Guides | dsa.rip";
export const BLOG_DESCRIPTION =
  "Compare Striver A2Z, NeetCode, LeetCode, GFG 160, Grind 75 and DSA Tracker. Find the right coding interview preparation workflow for your goals.";

export type ComparisonRow = {
  feature: string;
  ours: string;
  theirs: string;
};
export type ComparisonSource = { label: string; url: string };
export type ComparisonSection = { heading: string; paragraphs: string[] };
export type ComparisonQuestion = { question: string; answer: string };

export type Comparison = {
  slug: string;
  competitor: string;
  title: string;
  seoTitle: string;
  description: string;
  summary: string;
  bestForOurs: string;
  bestForTheirs: string;
  rows: ComparisonRow[];
  ours: string[];
  theirs: string[];
  sections: ComparisonSection[];
  questions: ComparisonQuestion[];
  sources: ComparisonSource[];
};

const localProgress = "Manual solved status, revision stars and notes in this browser";
const sheetSize = `${TOTAL} tracked rows across ${SHEET.length} topic steps`;
const externalPractice = "Open linked LeetCode, GFG or TUF exercises when available";

export const COMPARISONS: readonly Comparison[] = [
  {
    slug: "dsa-rip-vs-neetcode",
    competitor: "NeetCode",
    title: "dsa.rip vs NeetCode 150: A2Z DSA or a focused interview list?",
    seoTitle: "Striver A2Z vs NeetCode 150 | dsa.rip Comparison",
    description:
      "Compare the A2Z DSA tracker with NeetCode 150, including scope, difficulty, patterns, coding practice, learning materials and who should use each.",
    summary:
      "NeetCode 150 is a focused, pattern-oriented list for learners who know the fundamentals. dsa.rip follows a broader A2Z sequence and is better suited to systematic topic tracking without an account. Your starting skill and interview deadline matter more than the number of questions.",
    bestForOurs: "A broad, topic-by-topic foundation and revision checklist",
    bestForTheirs: "Focused interview patterns after learning DSA fundamentals",
    rows: [
      {
        feature: "Scope",
        ours: sheetSize,
        theirs: "150 curated interview problems (Blind 75 plus another 75)",
      },
      {
        feature: "Difficulty distribution",
        ours: `${TOTAL_BY_DIFF.Easy} easy, ${TOTAL_BY_DIFF.Medium} medium, ${TOTAL_BY_DIFF.Hard} hard rows`,
        theirs: "28 easy, 101 medium, 21 hard problems",
      },
      {
        feature: "Organization",
        ours: "Basics, sorting, arrays, trees, graphs, DP and more",
        theirs: "Pattern groups and a roadmap",
      },
      {
        feature: "Practice",
        ours: externalPractice,
        theirs: "NeetCode practice ecosystem with solutions and an editor advertised by Pro",
      },
      {
        feature: "Tracking",
        ours: localProgress,
        theirs: "Progress tracking; Pro also advertises cloud code storage",
      },
      {
        feature: "Pricing",
        ours: "Free tracker",
        theirs: "Public practice lists; optional Pro membership",
      },
    ],
    ours: [
      "More foundational topics and intermediate exercises before advanced interview problems.",
      "A single place to track practice across multiple external coding sites.",
      "No sign-up for progress, including revision stars and personal notes.",
    ],
    theirs: [
      "A manageable 150-question shortlist organized around common interview patterns.",
      "A roadmap connecting related topics, with teaching and code solutions available through the NeetCode ecosystem.",
      "Pro offers integrated practice, additional courses and other advanced learning tools.",
    ],
    sections: [
      {
        heading: "Depth versus breadth: what the two lists are designed to do",
        paragraphs: [
          "NeetCode describes its 150 list as an extension of Blind 75 for people already comfortable with basic algorithms and data structures. Its mix is heavily weighted toward medium questions, making it suitable for rehearsing familiar patterns under interview conditions.",
          "dsa.rip includes foundational learning items and easier exercises alongside advanced problems. That extra breadth is useful if you are not yet comfortable choosing a data structure or implementing a basic operation. Raw question counts are not like-for-like: dsa.rip counts its sheet rows while NeetCode counts the problems in this curated list.",
        ],
      },
      {
        heading: "Which one makes sense if interviews are approaching?",
        paragraphs: [
          "If you have a short deadline and can already implement binary search, linked lists and basic graph traversal, select a focused list such as NeetCode 150. Avoid beginning hundreds of new exercises just to maximize completion percentage.",
          "If you struggle to explain why a sliding window works or how recursion terminates, start with the corresponding A2Z steps. On dsa.rip, filter by difficulty and work up to harder versions. Use the revision filter to revisit exercises you could not solve independently.",
        ],
      },
      {
        heading: "A practical bridge between A2Z and NeetCode",
        paragraphs: [
          "Complete an A2Z topic, then choose a few unseen problems from the equivalent NeetCode pattern group. For example, after arrays and hashing, try two pointers and sliding window questions without checking the pattern label first. Explain your time and space complexity before looking at a solution.",
          "Keep one primary checklist so overlapping problems do not become a counting exercise. NeetCode can be your targeted interview drill; dsa.rip can be your longer-term map of the topics you know and those you still need to revise.",
        ],
      },
    ],
    questions: [
      {
        question: "Is NeetCode 150 enough for interviews?",
        answer:
          "It covers a curated range of common interview patterns, but no list guarantees readiness. Your starting knowledge, ability to solve unseen problems and target role matter.",
      },
      {
        question: "Does dsa.rip include NeetCode 150 as a separate sheet?",
        answer:
          "No. dsa.rip tracks a Striver-style A2Z dataset. Individual problem overlaps do not make it a synced NeetCode checklist.",
      },
      {
        question: "Does dsa.rip offer its own code editor like NeetCode?",
        answer:
          "No. dsa.rip links out to practice resources; it does not compile or judge your solutions.",
      },
    ],
    sources: [
      {
        label: "Official NeetCode 150 practice list and difficulty breakdown",
        url: "https://neetcode.io/practice/practice/neetcode150",
      },
      { label: "NeetCode Pro feature overview", url: "https://neetcode.io/pro" },
    ],
  },
  {
    slug: "dsa-rip-vs-leetcode",
    competitor: "LeetCode",
    title: "dsa.rip vs LeetCode: A2Z tracker, LeetCode 75 or Top Interview 150?",
    seoTitle: "A2Z DSA vs LeetCode 75 & Top Interview 150 | dsa.rip",
    description:
      "Understand the difference between an account-free A2Z DSA tracker and LeetCode study plans, online judging, revision notes and Premium features.",
    summary:
      "LeetCode is where you submit and test code. dsa.rip is where you can organize a broader A2Z roadmap, launch available LeetCode problems and keep personal revision notes. If you already practice on LeetCode, using dsa.rip does not require replacing it.",
    bestForOurs: "A structured, cross-platform A2Z practice ledger",
    bestForTheirs: "Writing, running and submitting interview code",
    rows: [
      {
        feature: "Purpose",
        ours: "A2Z learning and progress checklist",
        theirs: "Coding judge and interview practice platform",
      },
      {
        feature: "Curated plans",
        ours: sheetSize,
        theirs: "LeetCode 75, Top Interview 150 and other study plans",
      },
      {
        feature: "LeetCode links",
        ours: `${SHEET_LINK_COUNTS.leetcode} sheet rows carry a LeetCode URL`,
        theirs: "LeetCode problems are native to the platform",
      },
      {
        feature: "Code judging",
        ours: "Not provided",
        theirs: "Built-in submissions and test execution",
      },
      {
        feature: "Progress",
        ours: localProgress,
        theirs: "Platform submission and study-plan progress",
      },
      {
        feature: "Pricing",
        ours: "Free tracker; external access can vary",
        theirs: "Free practice plus optional Premium content and features",
      },
    ],
    ours: [
      "A roadmap that begins at programming basics instead of requiring you to search the entire LeetCode catalog.",
      "Dedicated links to multiple coding platforms alongside the problem title.",
      "Independent notes and revision stars, without linking a LeetCode account.",
    ],
    theirs: [
      "Executable problems, test cases, judging and submission feedback.",
      "Several curated study plans, including 75- and 150-problem interview lists.",
      "Premium capabilities such as company-specific questions and additional content.",
    ],
    sections: [
      {
        heading: "LeetCode links are not the same as LeetCode submissions",
        paragraphs: [
          `dsa.rip includes ${SHEET_LINK_COUNTS.leetcode} rows with a LeetCode URL out of ${TOTAL} rows in its current dataset. That is a count of populated URL fields, not a guarantee of unique questions, free access, or a working external link. Some lessons and exercises use GFG, TUF or other resources instead.`,
          "The link takes you to the original problem. LeetCode remains responsible for the problem statement, code editor, test cases, accepted submissions and any access rules. dsa.rip only tracks the personal status you record.",
        ],
      },
      {
        heading: "When to choose LeetCode 75 or Top Interview 150",
        paragraphs: [
          "LeetCode 75 is a compact curated plan for interview preparation. Top Interview 150 covers a larger set of problems while still giving you a finite target. Both are easier to fit into a short practice period than a full foundation-to-advanced roadmap if you already know the core structures.",
          "If you are new to DSA, start with A2Z topics such as arrays, sorting, recursion and binary search before tackling a large collection of interview questions. As your interview approaches, move to timed practice on whichever curated shortlist fits your available time.",
        ],
      },
      {
        heading: "Use accepted submissions and revision notes together",
        paragraphs: [
          "A green accepted submission tells you the code passed the judge; it does not necessarily tell you whether you will recognize the pattern next week. After solving a problem through LeetCode, return to the dsa.rip row, mark it complete and star it if you needed a hint.",
          "In the note, add the invariant, complexity and one edge case that broke your first attempt. When you start a revision session, use starred items to revisit mistakes rather than chasing a higher problem total. No automatic submission import is included.",
        ],
      },
    ],
    questions: [
      {
        question: "Can I solve LeetCode questions directly on dsa.rip?",
        answer:
          "No. dsa.rip opens the original practice links. Use LeetCode or the relevant judge to run and submit code.",
      },
      {
        question: "Does dsa.rip require LeetCode Premium?",
        answer:
          "No. The tracker is free. Any requirements for a linked problem or resource are determined by the destination platform, so link availability does not guarantee free access.",
      },
      {
        question: "Should I finish A2Z before LeetCode 75?",
        answer:
          "Not necessarily. If your fundamentals are strong, a shorter plan can be appropriate immediately. If you have topic gaps, use A2Z to strengthen them.",
      },
    ],
    sources: [
      {
        label: "Official LeetCode 75 study plan",
        url: "https://leetcode.com/studyplan/leetcode-75/",
      },
      {
        label: "Official Top Interview 150 study plan",
        url: "https://leetcode.com/studyplan/top-interview-150/",
      },
      { label: "LeetCode Premium feature overview", url: "https://leetcode.com/subscribe/" },
    ],
  },
  {
    slug: "dsa-rip-vs-geeksforgeeks",
    competitor: "GeeksforGeeks",
    title: "dsa.rip vs GeeksforGeeks 160: which DSA practice workflow fits you?",
    seoTitle: "A2Z DSA Sheet vs GeeksforGeeks 160 | dsa.rip",
    description:
      "Compare dsa.rip and GeeksforGeeks GFG 160 for DSA interview prep, daily practice, learning resources, registration, progress tracking and coding.",
    summary:
      "GFG 160 is a structured daily practice program with learning resources and an online judge. dsa.rip is a self-paced A2Z tracker with links to GFG and other platforms. Choose GFG 160 for daily course structure or dsa.rip when you want to work through a wider roadmap at your own pace.",
    bestForOurs: "Self-paced A2Z study and flexible external practice",
    bestForTheirs: "A daily question habit backed by articles and explanations",
    rows: [
      {
        feature: "Curriculum",
        ours: sheetSize,
        theirs: "160-day problem-solving series, with bonus practice",
      },
      {
        feature: "Pacing",
        ours: "Self-directed; no required sequence or daily deadline",
        theirs: "One core problem per day as a program structure",
      },
      {
        feature: "Practice",
        ours: `${SHEET_LINK_COUNTS.gfg} rows have a GFG link; also links to other judges`,
        theirs: "Native GFG coding practice",
      },
      {
        feature: "Learning",
        ours: "Linked external articles and videos where available",
        theirs: "Course articles, video explanations and bonus resources",
      },
      {
        feature: "Registration",
        ours: "Not required for the tracker",
        theirs: "Course registration prompts for login",
      },
      { feature: "Price", ours: "Free tracker", theirs: "GFG 160 is advertised as a free program" },
    ],
    ours: [
      "A broader A2Z topic sequence, including basics and more advanced algorithm topics.",
      "Pick among available GFG, LeetCode and TUF destinations without changing your tracker.",
      "Local personal notes and revision stars without registering for a course.",
    ],
    theirs: [
      "An explicit daily problem-solving format that helps structure a routine.",
      "Native coding practice with articles and video explanations.",
      "A program designed around a limited run of daily problems, plus optional bonus exercises.",
    ],
    sections: [
      {
        heading: "A daily challenge is different from a complete roadmap",
        paragraphs: [
          "GFG 160 is organized as a habit-building program: its course page describes working on a selected problem each day and using accompanying explanations and additional problems. The schedule can reduce the daily decision of what to practice next.",
          "dsa.rip leaves pacing to you. It groups a larger set of A2Z learning items and exercises by topic. If you are studying graphs for a class or dynamic programming for interviews, you can stay in that topic, adjust the difficulty and jump to an available practice resource.",
        ],
      },
      {
        heading: "Working with GFG questions from the A2Z sheet",
        paragraphs: [
          "If you like the GFG editor or its theory explanations, you do not have to give them up. Open a GFG link from a matching dsa.rip row when one exists. When an exercise has multiple resource links, choose the destination that fits your preferred language and learning workflow.",
          `There are ${SHEET_LINK_COUNTS.gfg} rows with a GFG URL in the bundled dsa.rip data. This does not mean they cover the full GFG 160 curriculum, and linked pages can change after the tracker is updated. dsa.rip does not reproduce the GFG course or issue a course certificate.`,
        ],
      },
      {
        heading: "A simple weekly routine",
        paragraphs: [
          "Use one daily GFG problem as a consistent practice session if that format helps. Keep A2Z as your map for weak areas: after a daily problem, note the underlying technique, work through a related exercise if you have time, and star tasks that need another attempt.",
          "If your priority is a particular placement syllabus with a fixed set of topics, build your own schedule around the A2Z steps instead of waiting for a daily challenge to reach the right topic. Progress on dsa.rip is manually maintained, not synchronized with GFG.",
        ],
      },
    ],
    questions: [
      {
        question: "Is GFG 160 free?",
        answer:
          "GeeksforGeeks advertises GFG 160 as a free course and requires login to register. Other GFG offerings may have different terms.",
      },
      {
        question: "Is dsa.rip a replacement for GFG compiler or articles?",
        answer:
          "No. It is a tracker with links to external practice and learning resources, while GFG hosts its own material and code execution.",
      },
      {
        question: "Do solved questions automatically sync from GFG?",
        answer:
          "No. Mark rows solved manually in dsa.rip after completing practice on the external site.",
      },
    ],
    sources: [
      {
        label: "Official GFG 160 program description",
        url: "https://www.geeksforgeeks.org/courses/gfg-160-series",
      },
      {
        label: "GeeksforGeeks coding practice platform",
        url: "https://www.geeksforgeeks.org/dsa/geeksforgeeks-practice-best-online-coding-platform/",
      },
    ],
  },
  {
    slug: "dsa-rip-vs-grind-75",
    competitor: "Grind 75",
    title: "dsa.rip vs Grind 75: a full DSA roadmap or a deadline-driven plan?",
    seoTitle: "A2Z DSA Sheet vs Grind 75 & Blind 75 | dsa.rip",
    description:
      "Compare the free Striver-style A2Z tracker with Grind 75, an adjustable coding interview list by the Blind 75 creator, including schedule and revision.",
    summary:
      "Grind 75 is built to prioritize interview practice around weeks, hours and selected topics; dsa.rip is a broader A2Z study tracker with personal notes, revision stars and multiple practice destinations. For a time-limited interview plan, Grind 75 may be the better starting point.",
    bestForOurs: "A long-term topic map and manual revision workflow",
    bestForTheirs: "Prioritized questions fitted to an interview deadline",
    rows: [
      {
        feature: "Scope",
        ours: sheetSize,
        theirs: "75 prioritized questions, expandable to a pool of 169",
      },
      {
        feature: "Scheduling",
        ours: "Choose your own pace and topic",
        theirs: "Configure weeks, hours, topics and difficulty",
      },
      { feature: "Practice links", ours: externalPractice, theirs: "Curated LeetCode links" },
      {
        feature: "Completion storage",
        ours: localProgress,
        theirs: "Completion stored locally; preference settings reflected in URL",
      },
      { feature: "Code execution", ours: "External judges", theirs: "External LeetCode judge" },
      {
        feature: "Cost",
        ours: "Free tracker",
        theirs: "Public planner; initial 75 selected without Premium questions",
      },
    ],
    ours: [
      "Follow the entire A2Z topic progression rather than a condensed interview list.",
      "Use a star and per-problem note to record topics needing more revision.",
      "Practice on several external coding platforms where mapped.",
    ],
    theirs: [
      "Automatically prioritizes a manageable list for the available study hours.",
      "Customizable difficulty, subject selection and grouping by week or topic.",
      "An explicitly selected initial set with no LeetCode Premium questions, according to its creator.",
    ],
    sections: [
      {
        heading: "Why Grind 75 exists",
        paragraphs: [
          "Grind 75 was created by the author of Blind 75 to improve on a fixed shortlist. Instead of giving everyone the same target, it selects from a ranked pool of 169 questions based on available hours, weeks and preferences. It can generate a shorter or longer list than its name suggests.",
          "This solves a problem dsa.rip does not attempt to solve: deciding which interview questions fit a specific deadline. dsa.rip offers filters and a roadmap, but it does not automatically estimate study time or generate a weekly plan.",
        ],
      },
      {
        heading: "A simple way to choose using your available hours",
        paragraphs: [
          "Imagine an interview in eight weeks with seven study hours per week. That is 56 total hours. A planner such as Grind 75 can prioritize a subset that matches that budget. In contrast, dividing 56 hours among hundreds of A2Z rows would encourage rushing through concepts instead of deliberate practice.",
          "With a longer preparation window, use dsa.rip to fill foundational gaps topic by topic. You can start with easy exercises, write notes as you learn, then move on to medium and hard variants. Both tools store completion locally, so browser data loss should be considered in either case.",
        ],
      },
      {
        heading: "From foundation to a timed interview plan",
        paragraphs: [
          "Work through the A2Z topic sections that you have not studied before. Once you can implement common algorithms confidently, generate a Grind 75 plan matching your available time. Attempt its questions without looking at solutions, and practice explaining decisions out loud.",
          "Do not try to maintain two identical records for every overlapping problem. Pick one tool for your main status checklist and let the other serve as a planning or gap-filling reference. dsa.rip does not import a Grind 75 plan or synchronize completion with it.",
        ],
      },
    ],
    questions: [
      {
        question: "Are Blind 75 and Grind 75 the same?",
        answer:
          "No. Blind 75 is a static curated list. Grind 75 was built by its creator as a customizable, prioritized successor with a larger pool.",
      },
      {
        question: "Does dsa.rip generate a study plan like Grind 75?",
        answer:
          "No. dsa.rip is a self-directed checklist with topic and difficulty filters rather than an hour-based schedule generator.",
      },
      {
        question: "Should I complete the entire A2Z sheet if my interview is next month?",
        answer:
          "Prioritize your skill gaps and problems you can practice carefully. A short customized interview list may be a better fit than rushing through an entire roadmap.",
      },
    ],
    sources: [
      {
        label: "Grind 75: planner and question preferences",
        url: "https://www.techinterviewhandbook.org/grind75/",
      },
      {
        label: "Grind 75: creator’s explanation of the 169-question pool",
        url: "https://www.techinterviewhandbook.org/grind75/about",
      },
      {
        label: "Grind 75 changelog: URL preferences and local progress",
        url: "https://www.techinterviewhandbook.org/grind75/changelog",
      },
    ],
  },
  {
    slug: "dsa-rip-vs-dsa-tracker",
    competitor: "DSA Tracker (dsatracker.in)",
    title: "dsa.rip vs DSA Tracker: a focused A2Z sheet or multi-sheet dashboard?",
    seoTitle: "dsa.rip vs DSA Tracker (dsatracker.in): A2Z Sheet",
    description:
      "Compare two DSA progress trackers: dsa.rip’s account-free A2Z checklist and dsatracker.in’s multi-sheet dashboard, cloud sync and revision tools.",
    summary:
      "dsa.rip focuses on a single, simple A2Z tracking workflow. DSA Tracker (dsatracker.in) advertises a broader combined catalog, multiple named sheets and cloud sync. The right choice depends on whether you want to finish one coherent roadmap or consolidate several lists.",
    bestForOurs: "A focused A2Z tracker with no account or backend sync",
    bestForTheirs: "A combined dashboard across multiple curated sheets",
    rows: [
      {
        feature: "Catalog",
        ours: sheetSize,
        theirs: "1,464 combined problems advertised across multiple curated sheets",
      },
      {
        feature: "Sheet approach",
        ours: "One Striver-style A2Z topic roadmap",
        theirs: "A2Z, Striver SDE, Love Babbar, NeetCode and other sheets",
      },
      {
        feature: "Links",
        ours: "Dedicated LeetCode, GFG and TUF columns",
        theirs: "Advertises direct LeetCode and GFG links",
      },
      {
        feature: "Progress",
        ours: localProgress,
        theirs: "Advertises local saving and real-time cloud sync",
      },
      {
        feature: "Revision",
        ours: "Manual stars, per-problem notes and filters",
        theirs: "Advertises spaced repetition, notes and a contribution heatmap",
      },
      { feature: "Pricing", ours: "Free tracker", theirs: "Advertises a free interactive tracker" },
    ],
    ours: [
      "No need to choose between several sheets or manage a combined catalog.",
      "Account-free storage of solved status, notes and revision stars in the browser.",
      "A dedicated TUF link column alongside LeetCode and GFG for A2Z practice.",
    ],
    theirs: [
      "Multiple popular interview sheets combined into a larger catalog.",
      "Advertised cross-device progress sync in addition to local saving.",
      "Additional reported dashboard and revision features, such as a heatmap and spaced repetition.",
    ],
    sections: [
      {
        heading: "How much coverage do you actually need?",
        paragraphs: [
          "DSA Tracker is closer to dsa.rip than platforms such as LeetCode, because both organize external coding problems and personal progress. Its published catalog includes Striver, Love Babbar and NeetCode collections, with a combined problem count larger than a single A2Z sheet.",
          "For some learners, a single roadmap reduces decision fatigue: instead of switching sheets whenever another list is recommended, finish the A2Z topic sequence and revise weak areas. For people following several preparation plans, a combined catalog can be a genuine advantage.",
        ],
      },
      {
        heading: "Local-only progress versus a cross-device workflow",
        paragraphs: [
          "dsa.rip deliberately keeps tracker state in localStorage. That means a refresh of the same browser can restore saved progress without signing in, but switching browsers or clearing site data can lose that state. Nothing about the tracker implies that external sites do not collect their own data.",
          "DSA Tracker’s website advertises cloud synchronization and local autosaving, useful if you practice on both a laptop and another device. Check its current sign-in and sync behavior before relying on it; this comparison uses its public documentation and does not test its private account features.",
        ],
      },
      {
        heading: "Choose the tracker you will actually keep using",
        paragraphs: [
          "If you only intend to follow Striver A2Z, choose whichever tracker makes your next practice session easy: open a topic, solve a task, mark it and record your next revision. A smaller set of controls can be useful when all you need is a checklist.",
          "If you deliberately want to combine A2Z, Love Babbar and NeetCode coverage, the multi-sheet approach is better aligned with that workflow. Do not measure your interview readiness by the combined count alone; test whether you can transfer patterns to unfamiliar problems and explain your reasoning.",
        ],
      },
    ],
    questions: [
      {
        question: "Are dsa.rip and dsatracker.in the same product?",
        answer:
          "No. They are separate trackers. dsa.rip focuses on a single A2Z-style sequence; dsatracker.in advertises multiple curated sheets and a combined tracker.",
      },
      {
        question: "Which tracker supports multiple sheets?",
        answer:
          "DSA Tracker publicly lists several popular sheets in its catalog. dsa.rip currently offers its A2Z roadmap only.",
      },
      {
        question: "Can I move my progress automatically between the trackers?",
        answer:
          "No integration or automatic migration is available in dsa.rip. Treat the progress stored in each service as separate.",
      },
    ],
    sources: [
      {
        label: "DSA Tracker: catalog, features and advertised sync",
        url: "https://www.dsatracker.in/",
      },
      { label: "DSA Tracker: curriculum and mission", url: "https://www.dsatracker.in/about" },
    ],
  },
];

export function findComparison(slug: string): Comparison | undefined {
  return COMPARISONS.find((comparison) => comparison.slug === slug);
}

export function comparisonPath(slug: string): string {
  return `${BLOG_PATH}/${slug}`;
}
