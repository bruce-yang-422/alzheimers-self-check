# Alzheimer's Self-Check

[繁體中文](README.md) · English

Quick Risk Self-Check and Daily Wellness Tips

This health education website helps people review modifiable brain health factors or describe changes they have noticed in their memory and daily activities. It defaults to Traditional Chinese and also supports English, Indonesian, Vietnamese, Thai, Japanese, Korean, and Simplified Chinese. It uses HTML, CSS, and JavaScript and runs in a browser with JavaScript enabled. It requires no account or backend service.

## How to use the website

Open the website and select the questionnaire card that fits your situation to begin.

- **Concerned about future dementia risk:** Answer 3 background questions and 15 health and lifestyle questions. The results show age and family history separately from health concerns, items to confirm, and wellness suggestions.
- **Noticed changes in memory or daily functioning:** Answer 8 questions about cognition and daily activities. Based on your answers, the summary suggests what to observe or when to seek professional advice. A family member familiar with your situation can help you answer.

Select **列印行動摘要** (Print action summary) to print your results or save them as a PDF through your browser.

## Run locally

Open [index.html](index.html) directly in a browser or serve the repository root with any static web server. If you already use the Live Server extension in VS Code, open the homepage with it. The project sets the port to `5501`.

## Deployment

GitHub Pages can publish from `/(root)` on the configured branch. Once branch deployment is enabled, pushing to that branch triggers an update with no build step.

## Research and limitations

The questionnaire was written for this project using published research and public health education materials. It has not been clinically validated. The summary reflects your answers and can help guide a conversation with a healthcare professional. It does not estimate individual disease probability or establish or rule out a diagnosis.

The current page processes answers in browser memory. The website does not upload or permanently store them.

Research citations are listed under **Sources and limitations** on the website.

- [Medical disclaimer (Traditional Chinese)](DISCLAIMER.md)
- [Privacy information (Traditional Chinese)](PRIVACY.md)

## Maintenance and issue reporting

The [Traditional Chinese README](README.md) is the source of truth. Update it first, then update the corresponding English sections in the same change.

Questions and answer choices are in [questions.js](assets/js/questions.js), wellness suggestions are in [recommendations.js](assets/js/recommendations.js), and the questionnaire flow and result rules are in [app.js](assets/js/app.js).

If Issues are enabled for the repository, report interface or content problems there. Include the browser, steps to reproduce, and expected behavior. Remove health information and other personal data from screenshots before sharing.
