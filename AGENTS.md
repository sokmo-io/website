# Working on sokmo.io

The website and documentation of Sokmo. `README.md` says what each folder holds.

## Commands

```sh
npm install
npm run dev
npm run typecheck && npm test && npm run build   # all three must pass
```

## Code practice

The same in every Sokmo repository. SOLID, DRY, KISS and clean code, as far as they make the next change easier and no further.

**How code is written**

- **One responsibility.** A file, a component, a module and a function each have one reason to change. No god files and no god components.
- **One place for a rule.** One function decides, and everything else asks it. Code that only looks alike may stay apart.
- **Dependencies go one way.** What decides knows nothing of what shows it or sends it.
- **Wrong states cannot be written.** Types and enums instead of texts, positions in a list or several flags.
- **Derive, do not copy.** What follows from other state is calculated, and what one answer needs twice is read once.
- **An error is never a good answer.** What cannot be read is unknown. One failure does not stop unrelated work.
- **No layer without a need.** No wrapper, option or abstraction for a later day.
- **Look first.** Use the part that is there, and name and place a new one like its neighbours.

**How code is changed**

- Every change belongs to an issue, and a pull request has one topic. A bug gets its issue before its repair.
- A repair comes with a test that fails without it.
- Before you add to a part that is already large, split it first, in a change of its own. Split by responsibility, never to get under a number.
- Moving code changes no behaviour. The old tests pass unchanged, and what people see or measure is compared before and after.
- Run every check of CI before a push and look at its exit code. A warning is a failure.
- A second reader reviews the change before the merge. Each finding is checked in the code before it is repaired or refused.
- The documentation and the changelog change together with the code.

### In this repository

- A page in `app/routes/` chooses what stands on it. What two pages share is in `app/components/`, and a list such as the files of the brand page is data of its own (`app/brand.ts`).
- The site says only what the released panel does. Check each sentence, command and number in the code of `sokmo`, and name the measure of a number.
- `app/changelog.json` gets its entry in the same go as a release.
- Look at each changed page at 360 and 1440 pixels, in light and dark. Nothing moves while a person scrolls.
- No analytics, no script or font from elsewhere, and no style that the Content Security Policy would need an exception for.
