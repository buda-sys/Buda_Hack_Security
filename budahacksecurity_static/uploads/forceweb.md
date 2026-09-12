### Introduction

**ForceWeb** is an advanced web login brute-forcer built to test the strength of authentication systems during authorized penetration testing engagements. It sends fully customizable POST request templates against a target login form and works through wordlist-based credential attempts.

---

### Key feature: intelligent failure detection

Most brute-forcers rely on a fixed string match to decide whether a login attempt failed. ForceWeb instead analyzes the server's response patterns to reliably tell failed attempts apart from a successful login — which makes it adaptable across different web apps and login flows without manual tuning for every single target.

---

### Repository

The source code is public on GitHub: [github.com/buda-sys/forceweb](https://github.com/buda-sys/forceweb)

### Status

Stable and usable for real engagements. Documentation and usage examples are still being expanded.

> More details on setup, flags and real-world usage examples coming soon.
