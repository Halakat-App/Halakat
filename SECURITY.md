# Security Policy

Halakat takes the security of its users, contributors, and services
seriously. This policy explains which versions receive security fixes
and how to report a suspected vulnerability responsibly.

## Supported Versions

Security fixes are applied to the latest maintained version of Halakat.
Older releases may not receive security updates; please upgrade to the
latest available release where possible.

  Version                           Supported
  --------------------------------- --------------
  Latest release / default branch   Yes
  Older releases                    No guarantee

## Reporting a Vulnerability

**Please do not report security vulnerabilities through public GitHub
issues, pull requests, discussions, or other public channels.**

Use GitHub's private vulnerability reporting feature for this repository
if it is enabled:

1.  Open the repository's **Security** tab.
2.  Select **Report a vulnerability**.
3.  Provide the details requested in the private report.

If private vulnerability reporting is unavailable, contact the
repository maintainer privately through GitHub before sharing any
technical details. Do not publish the vulnerability while waiting for a
response.

When reporting, include as much of the following as you can safely
provide:

-   A clear description of the issue and its potential impact.
-   The affected component (mobile app, backend/API, authentication, or
    deployment configuration).
-   The steps needed to reproduce it, preferably in a test environment.
-   Relevant request/response examples, logs, or screenshots with
    secrets and personal data removed.
-   Any practical mitigation you have identified.

Please allow the maintainer reasonable time to investigate, validate,
and prepare a fix before public disclosure. We will make a good-faith
effort to acknowledge reports and communicate next steps, but no
response or remediation time is guaranteed.

## Scope

Examples of issues that may be in scope include:

-   Authentication or authorization bypasses, including improper access
    to another user's data.
-   Session or token handling flaws, including tokens remaining usable
    after logout when they should be invalidated.
-   Exposure of credentials, signing keys, API secrets, or other
    sensitive configuration.
-   Insecure handling or unintended disclosure of personal or account
    information.
-   Backend/API access-control issues, injection vulnerabilities, and
    unsafe input handling.
-   Security weaknesses in the mobile application's handling of
    sensitive data or communication with the API.

Please report only vulnerabilities that you can demonstrate safely and
in good faith. Do not access, modify, or delete data belonging to other
users.

## Out of Scope

The following are generally not considered security vulnerabilities
unless they demonstrate a concrete security impact:

-   Findings in unsupported or end-of-life third-party software without
    a demonstrated impact on Halakat.
-   Missing security headers or hardening recommendations without an
    exploitable weakness.
-   Self-inflicted issues requiring physical access to an unlocked
    device or control of the victim's account.
-   Social engineering, phishing, spam, or denial-of-service testing.
-   Automated scanner output without a reproducible security impact.

## Responsible Testing

When researching a potential issue:

-   Use your own account and data, and preferably a local or designated
    test environment.
-   Do not perform destructive testing, denial-of-service testing, or
    actions that could disrupt production.
-   Do not access, modify, retain, or disclose another person's data.
-   Do not commit proof-of-concept exploits, credentials, tokens, or
    private user data to the repository.
-   Stop testing and report the issue if you encounter data that does
    not belong to you.

## Secrets and Sensitive Data

Never commit passwords, access tokens, private keys, signing
credentials, production connection strings, or real user data. If a
secret is exposed, treat it as compromised: revoke or rotate it
immediately, remove it from active use, and review relevant access logs.
Removing a secret from the latest commit does not make an exposed secret
safe.

------------------------------------------------------------------------

This policy applies to the Halakat repository and its maintained
application and backend components.
