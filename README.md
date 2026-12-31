# BriefReady · TEAM ACE

CodePulse India 2026–27 · Round 2

Paste a freelance request, review the exact evidence behind each decision, and ask the client about gaps before committing to work.

## Try it

Use Node 22. Run `npm ci`, `npm test`, `npm run build` and `npm run dev`. Use the URL printed by Vite. The core workflow needs no account or API key.

1. Select **90s tour** or try **Event website**. Samples use saved pointers and fictional messages.
2. Check the handoff and launch condition. Open a decision in the English map and adjust the suggested links. Check that payment collection is excluded.
3. Edit the questions and copy the selected ones. Try **Bakery message** for a sample client reply. Compare the revised verdict with the original and check remaining questions.
4. Use History to reopen a saved brief. Edit the draft or checklist before copying. Use Print for PDF.

## Architecture and privacy

React and TypeScript render the review. The local engine checks source spans, negatives, hedges and conflicting statements. The optional Vercel function in api/point.mjs asks Gemini for candidate quotes. Code validates those quotes and calculates the verdict. A matching quote alone cannot prove a correct interpretation. Review all outputs.

On Vercel use Vite, npm run build, dist and Node 22. Set GEMINI_API_KEY and GEMINI_MODEL to a supported model in server settings only. Never put keys in source control. Without a key the keyword engine and samples work. AI translation and audio file transcription need a working provider. Private mode defaults on. AI mode asks before sending masked text, audio is unmasked and speech recognition may use a browser provider. Use fictional data during evaluation.

Briefs and local profiles are stored unencrypted in the browser, shared by profiles on that device. Profile selection is for personalization only. Disable saving before a sensitive session. Reopening recomputes the verdict locally from stored evidence without requesting another AI analysis.

TXT, text PDF and DOCX are read locally using browser APIs, PDF.js and Mammoth. Screenshot OCR uses Tesseract.js and downloads runtime assets. Check extracted text before using it. Basic script detection is a hint. English, Hindi, Marathi and Hinglish have local rules of varying coverage. Other languages can use an optional English working translation. Evidence then refers to the edited translation. Use the original separately for verification. Audio files are limited to 3 MB. The interface has partial Hindi and Marathi translations. New controls and the guided tour use English.

## Verification

Run npm test for conditional handoff, competing dates and exclusion checks. Run npm run fuzz for 200 generated inputs. These checks do not measure accuracy across all requests. Use the in-app examples for interactive testing.

## How AI was used to build this

This is an adaptation of the MIT-licensed [TEAM ACE source](https://github.com/saachibiyani111-collab/BriefReady). See LICENSE. The upstream team disclosed AI-assisted development including Claude. OpenAI Codex adapted that source, including the dashboard, guided tour, decision links, import and privacy controls, tests and documentation. This repository is a snapshot. Its first commit does not establish the date of original development. Consult the upstream history for prior work. Legacy recorded results and private-looking test fixtures are excluded. The project uses React, Vite, Vitest, Lucide, Instrument Sans and Newsreader. See package-lock.json for dependency versions.
