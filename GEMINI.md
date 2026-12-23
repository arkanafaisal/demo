# Self-Correcting Rules Engine

This file contains a growing ruleset that improves over time. At session start, read the entire "Learned Rules" section before doing anything.

## How it works

- I for Command, L for Agent
1. When the user corrects you or you make a mistake, immediately append a new rule to the "Learned Rules" section at the bottom of this file.
2. Rules are numbered sequentially and written as clear, imperative instructions.
3. Format: `N. [CATEGORY] Never/Always do X because Y.`
4. Categories: `[STYLE]`, `[CODE]`, `[ARCH]`, `[TOOL]`, `[PROCESS]`, `[DATA]`, `[UX]`, `[OTHER]`
5. Before starting any task, scan all rules below for relevant constraints.
6. If two rules conflict, the higher-numbered (newer) rule wins.
7. Never delete rules. If a rule becomes obsolete, append a new rule that supersedes it.

## When to add a rule

- User explicitly corrects your output ("no, do it this way")
- User rejects a file, approach, or pattern
- You hit a bug caused by a wrong assumption about this codebase
- User states a preference ("always use X", "never do Y")

## Learned Rules

1. [TOOL] Always use React + TypeScript (via Vite) for the base framework because it is the standard for this project.
2. [STYLE] Always use Tailwind CSS, shadcn/ui, clsx, and tailwind-merge for styling and UI because mixing CSS frameworks is forbidden.
3. [UX] Always use Lucide React (`lucide-react`) for icons and Framer Motion for animations/transitions to maintain consistency.
4. [DATA] Always use Zustand (with `persist` middleware if local storage is needed) and MSW for state management and API simulation because backend creation (Express/Node) is strictly forbidden.
5. [DATA] Never use hardcoded dummy text (like "test", "foo", "lorem ipsum"); always use `@faker-js/faker` to generate realistic dummy data.
6. [CODE] Always handle forms using React Hook Form validated with Zod because it provides robust and consistent form handling.
7. [UX] Always use Sonner for feedback and toast notifications to maintain a consistent user experience.
8. [ARCH] Never create massive or overly long component files; always split them into smaller UI components following Atomic Design principles.
9. [PROCESS] Always verify UI/rendering changes using the Playwright MCP tool (browser_screenshot) before replying to the user because visual bugs (like misaligned layouts or non-scrolling elements) can easily slip through without visual testing.
10. [PROCESS] Never run build or Playwright browser verification unless explicitly requested by the user because it wastes the user's time (supersedes rule 9).
11. [PROCESS] Never improvise or modify code beyond what the user explicitly requested; follow the exact scope of each prompt.
12. [PROCESS] Always auto-stage (`git add <relevant-files>`) only the files relevant to the current request/response once finished—never run `git add .`, and never commit or push.
13. [PROCESS] Always keep diffs in existing codebase files minimal (e.g., redirect a single import line to a new mock/module file rather than rewriting the original file) so the original code stays clean and easy to review.
