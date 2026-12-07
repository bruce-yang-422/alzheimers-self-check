<div align="center">

<img src="assets/icons/brain-health.svg" alt="Alzheimer’s Self-Check logo" width="88" height="88">

# Alzheimer’s Self-Check

**A privacy-first brain health education and modifiable dementia risk self-check website**

[Live Site](https://bruce-yang-422.github.io/alzheimers-self-check/) · [繁體中文](README.md) · English

<p>
  <img src="https://img.shields.io/badge/Languages-8_Locales-2d6a56?style=flat-square" alt="8 Languages Supported">
  <img src="https://img.shields.io/badge/Privacy-100%25_Client--Side-16332c?style=flat-square" alt="100% Client-Side Processing">
  <img src="https://img.shields.io/badge/Stack-HTML_%C2%B7_CSS_%C2%B7_JS-44735f?style=flat-square" alt="Plain HTML CSS JS">
  <img src="https://img.shields.io/badge/Deploy-GitHub_Pages-c98f22?style=flat-square" alt="Direct GitHub Pages Deployment">
</p>

</div>

A privacy-first brain health education website that helps individuals and families review modifiable dementia risk factors or organize recent changes in memory and daily functioning, generating a printable and PDF-ready action summary to support discussions with healthcare professionals.

> [!IMPORTANT]
> The questionnaires on this website were written for health education using published research and public health materials and **have not been clinically validated**. Results reflect only the answers provided in the current session; they cannot estimate individual disease probability or be used to diagnose, treat, or rule out any condition. See the [Medical disclaimer (Traditional Chinese)](DISCLAIMER.md) for details.

## Why this project is useful

- **Dual-path self-check**: Tailored to two real-world needs—helping people or family members who have noticed cognitive or daily-living changes organize their observations, or helping people interested in prevention review modifiable health and lifestyle factors.
- **Privacy-first, zero tracking**: No account or sign-in required and no personal contact details collected. All answers are processed strictly in browser memory on the current page, never sent to a server or written to local storage, with no third-party analytics or external font CDNs loaded (see [Privacy information (Traditional Chinese)](PRIVACY.md)).
- **Structured action summary**: Automatically organizes action priority, domain breakdown, health concerns, and items to confirm, complete with practical daily suggestions, in-page multilingual disclaimer/privacy modals, and a dedicated print/PDF layout.
- **8 languages built in**: Defaults to Traditional Chinese (`zh-Hant`) and supports English, Bahasa Indonesia, Tiếng Việt, ภาษาไทย, 日本語, 한국어, and Simplified Chinese (`zh-Hans`).
- **Zero-dependency static frontend**: Built with plain HTML, CSS, and JavaScript—ready to run in any modern browser without a backend or build toolchain.

## Getting started

### Using the website

Open the website and choose the questionnaire entry card on the homepage that matches your situation:

- **I’ve noticed changes in memory or daily activities (8 questions)**: Covers changes over the past 6 months compared with before across recent memory, remembering plans, expression, sense of direction, attention, bills and planning, independent living, and daily impact. A family member familiar with the person’s day-to-day situation can help answer. The summary highlights items to discuss at a clinical visit and provides guidance on when to seek evaluation.
- **I want to review dementia risk factors I can address (18 questions)**: Includes 3 background questions (age, family history, and education, each with a “Prefer not to answer” option) and 15 health and lifestyle questions across cardiometabolic health, daily habits, mental health and social contact, and senses and environment. Results separate non-modifiable background context from actionable **Health concerns** and **To confirm** items with practical suggestions.

After completing a questionnaire, select **Print summary** to print the report or save it as a PDF through your browser. Selecting **Medical disclaimer** or **Privacy information** in the footer opens a localized modal dialog right on the page without interrupting your session or clearing your results.

### Running locally

No package installation is required. Use any of the following options:

1. Open [index.html](index.html) directly in a browser.
2. If you use VS Code with the Live Server extension, launch the homepage directly (the repository configures port `5501` in [.vscode/settings.json](.vscode/settings.json)).
3. Serve the repository root with any static HTTP server (for example, `npx serve .` or `python -m http.server`).

### Deployment

This project is designed for direct root static deployment. Configure GitHub Pages to publish from `/(root)` on your target branch (with [.nojekyll](.nojekyll) and [sitemap.xml](sitemap.xml) in the root)—every `git push` updates the live site immediately with no build step required.

## Project structure

```text
alzheimers-risk-check/
├── index.html                                # Main page (hero, assessment, results, daily care, FAQ, legal modal)
├── sitemap.xml                               # Search engine sitemap
├── .nojekyll                                 # Disables Jekyll processing on GitHub Pages
├── .gitignore                                # Git ignore rules
├── README.md                                 # Traditional Chinese README (source of truth)
├── README.en.md                              # English README
├── DISCLAIMER.md                             # Medical disclaimer (Traditional Chinese)
├── PRIVACY.md                                # Privacy and data-handling notice (Traditional Chinese)
├── assets/
│   ├── css/
│   │   ├── styles.css                        # Global design system, header, hero, sections, modal, responsive rules
│   │   └── assessment.css                    # Questionnaire workspace, validation feedback, results, print styles
│   ├── js/
│   │   ├── app.js                            # Assessment state flow, i18n switching, scoring, rendering, modals
│   │   ├── questions.js                      # Source question bank (A01–A03 background, B01–B15 health, C01–C08 cognition)
│   │   ├── recommendations.js                # Source daily wellness recommendations by health factor
│   │   └── locales.js                        # Translations for UI, questions, tips, risk copy & modals (8 languages)
│   ├── icons/
│   │   ├── brain-health.svg                  # Brand SVG logo
│   │   ├── brain-health.png                  # Brand PNG icon
│   │   ├── brain-health.ico                  # Browser favicon
│   │   ├── activity.svg                      # Daily care icon: physical activity
│   │   ├── connection.svg                    # Daily care icon: social connection
│   │   ├── senses.svg                        # Daily care icon: hearing & vision
│   │   ├── vascular.svg                      # Daily care icon: vascular health
│   │   └── wellness-banner.svg               # Decorative wellness SVG banner
│   └── images/
│       ├── family-notebook-banner.png        # Editorial banner for "Using your results"
│       ├── park-companions-banner.png        # Editorial banner for "Everyday brain health"
│       ├── brain-health-collage-banner.png   # Brain health collage banner
│       ├── social-preview.jpg                # Social sharing preview image (Open Graph / Twitter Card)
│       └── social-preview.svg                # Social sharing preview vector source
└── .vscode/
    └── settings.json                         # VS Code Live Server default port (5501)
```

## Research references and limitations

Content and modifiable risk factor groupings reference published medical and public health literature (full links are available in the **Sources and limitations** section on the website):

- 2024 Lancet Commission report on 14 modifiable dementia risk factors and UCL summary
- World Health Organization (WHO) recommendations on dementia risk reduction
- U.S. Centers for Disease Control and Prevention (CDC) signs and symptoms of Alzheimer’s disease
- Alzheimer’s Association 2025 report
- ANU-ADRI short-form reliability study (cited for research background only; this site does not use its questions or scoring)

If you or a family member notice persistent changes in memory, thinking, or daily functioning, consult a qualified healthcare professional (such as family medicine, neurology, psychiatry, or a local memory care center). If confusion, difficulty speaking, or weakness on one side starts suddenly, contact your local emergency services immediately.

## Maintenance and issue reporting

### Maintenance notes

- **Documentation sync**: The [Traditional Chinese README](README.md) is the source of truth. Update it first, then sync the corresponding sections in [README.en.md](README.en.md) in the same change.
- **Content updates**: Edit questions and answer choices in [assets/js/questions.js](assets/js/questions.js), wellness recommendations in [assets/js/recommendations.js](assets/js/recommendations.js), multilingual UI and modal copy in [assets/js/locales.js](assets/js/locales.js), and assessment flow or summary logic in [assets/js/app.js](assets/js/app.js).

### Getting help and reporting issues

If you encounter layout, translation, interaction, or content issues, please open a report in the repository’s **Issues** tab (when enabled) and include:

- Your device and browser version
- Steps to reproduce along with actual vs. expected behavior
- Screenshots only after removing any personal health information or sensitive details
