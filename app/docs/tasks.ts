import type { IconName } from "~/components/icons";

/** What people come to the docs for, in their words. Each guide is here at least once. */
export const tasks: { title: string; icon: IconName; links: [to: string, task: string, about: string][] }[] = [
  {
    title: "Get to know Sokmo",
    icon: "flag",
    links: [
      ["/docs/is-sokmo-right", "See if my app fits", "What works today, what is coming and what is not planned."],
      ["/docs/introduction", "Learn how it works", "What a panel, a server, a site and a release are."],
      ["/docs/try-sokmo", "Look around first", "One command, with example servers and sites."],
      ["/docs/panel-in-docker", "Your own panel in Docker", "An empty panel for your own servers."],
      ["/docs/run-locally", "Run it from source", "To change Sokmo itself."],
      ["/docs/security", "Know what Sokmo may do", "Its rights on your servers, and what stays your job."],
    ],
  },
  {
    title: "Set up servers",
    icon: "server",
    links: [
      ["/docs/empty-server-to-first-site", "Do everything once, from the start", "Two empty servers, an example app and nine steps."],
      ["/docs/install", "Install the panel", "What it needs and how you make your account."],
      ["/docs/connect-server", "Connect a server", "One command, and what it changes."],
      ["/docs/server-roles", "Choose where the database runs", "On the same server or on one of its own."],
    ],
  },
  {
    title: "Put an app online",
    icon: "branch",
    links: [
      ["/docs/first-deploy", "Create a site", "From a repository to the first release."],
      ["/docs/push-to-deploy", "Go live with every push", "Build on your own server or with GitHub Actions."],
      ["/docs/laravel-php", "Change the PHP version or an extension", "For one site, without touching the others."],
    ],
  },
  {
    title: "Keep it running",
    icon: "panel",
    links: [
      ["/docs/environment", "Change a setting or open the database", "Edit the .env, or connect from your computer."],
      ["/docs/queues-and-scheduler", "Run jobs and scheduled tasks", "Add workers and retry what failed."],
      ["/docs/redis", "Add a fast cache or queue", "Give one site a Redis, and know when it helps."],
      ["/docs/protection", "Turn scanners away", "Refuse them and endless password tries, for each site."],
      ["/docs/backups", "Make backups", "Encrypted copies in your own bucket, every day."],
      ["/docs/status-pages", "Show visitors that all is well", "A public page with uptime and incidents."],
    ],
  },
  {
    title: "Something is wrong",
    icon: "warning",
    links: [
      ["/docs/server-at-night", "My site is down", "Also a full disk, the memory, a certificate or the queue."],
      ["/docs/rollbacks", "The new release is bad", "Go back to the one before it."],
      ["/docs/backups#restore-a-backup", "I lost data", "Restore a copy and compare before you switch."],
      ["/docs/panel-comes-back", "The panel’s server is lost", "Bring Sokmo back on a new one, and prepare for it today."],
      ["/docs/troubleshooting", "I see a message", "Look up its words, what it means and the fix."],
    ],
  },
  {
    title: "People and access",
    icon: "lock",
    links: [
      ["/docs/teams-and-sign-in", "Invite my team", "Roles, passkeys and the second step."],
      ["/docs/agents-and-mcp", "Let an AI agent help", "Connect it and choose what it can do."],
      ["/docs/leave-sokmo", "Leave Sokmo", "Keep the sites and go on by hand."],
    ],
  },
];
