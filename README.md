\# Digital Certificate Verification System



A lightweight web platform to issue and verify digital certificates using a unique Certificate ID or QR code.



\## Features

\- \*\*Certificate Entry:\*\* Enter recipient name, course/event, and issue date to generate a unique Certificate ID.

\- \*\*QR Code Generation:\*\* Automatically generates a scannable QR code containing the Certificate ID.

\- \*\*Instant Verification:\*\* Verify any certificate by entering its ID and view a clear \*\*VALID / INVALID\*\* result card.

\- \*\*CI \& Quality Checks:\*\* Includes a Git pre-commit hook (blocks `console.log()` in `.js` files) and a GitHub Actions workflow (`check.yml`) running on every push.



\## Team Members \& Branch Roles

\- \*\*Shreya.Y:\*\* `feat/certificate-entry` — Certificate entry form, unique ID generation, core JavaScript logic

\- \*\*Vanitha.SS:\*\* `feat/verification-engine` — Sample certificate seed data (`certificates.json`) and verification flow

\- \*\*Rakshithashree.K:\*\* `feat/qr-and-styling` — Responsive dark-theme UI styling (`style.css`)

\- \*\*Shravya M:\*\* `chore/ci-hooks-docs` — GitHub Actions CI workflow, pre-commit hook, and documentation (`README.md`)



\## Setup \& Execution

1\. Clone the repository:

&#x20;  ```bash

&#x20;  git clone \[https://github.com/shreyyeahh16/digital-certificate-verifier.git](https://github.com/shreyyeahh16/digital-certificate-verifier.git)

&#x20;  cd digital-certificate-verifier

