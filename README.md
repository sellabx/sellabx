# sellabx Website Specification

## Website Description

sellabx is positioned as a technical research lab for infrastructure, platform systems, and developer tooling. The website presents the company as focused, credible, and globally oriented. The visual language is minimal and high-contrast, with deep blue and slate gray surfaces, restrained cyan accents, and a futuristic but professional tone.

The experience is designed as a responsive single-page site with smooth anchor navigation, concise technical messaging, subtle reveal motion, and no vertical-specific imagery. The emphasis stays on systems, tooling, scale, and engineering leverage rather than consumer product or e-commerce tropes.

This version supports both English and Simplified Chinese through an inline language switcher in the header. The page defaults to Chinese when the browser language starts with zh, otherwise it uses English.

The site is configured for automatic deployment to GitHub Pages through GitHub Actions on every push to the main branch.

## UI Copy

The site now ships with two copy sets:

- English: default for non-Chinese browsers
- Simplified Chinese: available through the header switcher and auto-selected for zh locales

### Hero
- Eyebrow: Technical Research Lab
- Headline: Scalable infrastructure and developer tools for companies building what comes next.
- Supporting copy: sellabx designs applied systems for teams that need resilient platforms, faster engineering loops, and production-grade tooling without operational drag.
- Primary CTA: View Projects
- Secondary CTA: Talk to the Lab

### About / Mission
- Heading: Research-led engineering for long-lived technical systems.
- Body: We work at the boundary between infrastructure research and product delivery. Our mission is to help modern businesses run faster by building systems that are observable, composable, and durable under real production load.
- Points:
  - Precision: We favor explicit architecture, measurable performance, and operational clarity over trend-driven complexity.
  - Scale: Every layer is designed to support growth across teams, regions, and evolving workloads.
  - Leverage: We build internal tools and open components that multiply engineering output across the stack.

### Products / Open Source Projects
- Heading: Platform building blocks for modern engineering organizations.
- Project 1: Axon Runtime
  - Type: Open Platform
  - Copy: A modular execution layer for internal services, background jobs, and event-driven workloads with strong deployment ergonomics.
- Project 2: Traceplane
  - Type: Observability Tooling
  - Copy: A telemetry pipeline that standardizes traces, logs, and signals into a queryable operating surface for fast-moving teams.
- Project 3: Forgekit
  - Type: Developer Experience
  - Copy: Reusable CLI and automation primitives for scaffolding services, enforcing conventions, and shortening delivery cycles.

### Tech Stack
- Heading: Built with a systems-first toolkit.
- Intro: We prefer mature infrastructure, typed interfaces, and deployment paths that remain predictable as the organization grows.
- Groups:
  - Core: TypeScript, Go, Rust, Python
  - Cloud: Kubernetes, Terraform, container platforms, edge delivery
  - Data: PostgreSQL, Redis, streaming systems, analytical pipelines
  - DX: CI automation, release tooling, internal developer portals

### Team / Careers
- Heading: Small teams. High technical ownership. Global scope.
- Team copy: sellabx is built by engineers, researchers, and product thinkers working across infrastructure, distributed systems, and applied tooling. We value rigor, calm execution, and clear technical writing.
- Careers card heading: Careers
- Careers copy: We look for builders who can reason from first principles, shape technical direction, and produce work that remains useful under real constraints.
- Careers CTA: Introduce yourself

### Contact
- Heading: Stay close to the work.
- Body: For collaboration, research partnerships, or early access to infrastructure releases, send a note and we will get back with the right technical context.
- Email: hello@sellabx.com

### Footer
- Brand: sellabx
- Meta: Built for technical teams operating globally.
- Social links: GitHub at https://github.com/sellabx/sellabx

## Component Structure

1. Sticky header
   - Brand mark and wordmark
   - Language switcher: EN / 中文
   - Desktop navigation anchors
   - Mobile menu toggle
2. Hero section
   - Intro copy block
   - Primary and secondary CTAs
   - Research focus panel
   - Three-point signal strip
3. About / Mission section
   - Section heading
   - Mission statement
   - Three mission principle blocks
4. Products / Open Source section
   - Section heading
   - Three project cards
5. Tech Stack section
   - Section heading
   - Stack intro copy
   - Four stack group items
6. Team / Careers section
   - Team description block
   - Careers card with CTA
7. Contact section
   - Contact copy and email link
8. Footer
   - Brand label
   - Social links
   - Copyright year and positioning line

## Files

- index.html: page structure and content
- styles.css: layout, theme, responsive behavior, motion styles, language switcher styles
- script.js: mobile nav, reveal animation, dynamic year, bilingual copy switching
- .github/workflows/deploy.yml: GitHub Pages automatic deployment workflow

## Deployment

This site is configured for GitHub Pages deployment through GitHub Actions.

### Automatic Publish Flow

1. Push changes to the main branch.
2. GitHub Actions runs the workflow in .github/workflows/deploy.yml.
3. The workflow uploads the repository root as a Pages artifact.
4. GitHub Pages publishes the static site.

### GitHub Repository Setup

In the GitHub repository settings:

1. Open Settings.
2. Open Pages.
3. Set Source to GitHub Actions.
4. Save the configuration.

After that, every push to main will trigger a new deployment.

### Local Preview

You can preview the site locally with Python:

```bash
python3 -m http.server 4173
```

Then open:

```text
http://127.0.0.1:4173
```

### Notes

- This is a plain static site with no build step.
- The deploy workflow publishes the repository root directly.
- If you later add a custom domain, configure it in GitHub Pages settings and add the related DNS records.