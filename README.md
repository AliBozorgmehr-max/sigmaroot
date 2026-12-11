<div align="center">

# 🛡️ SigmaRoot

🌳 **A guided, question-by-question builder for [Sigma](https://github.com/SigmaHQ/sigma) detection rules.**

Answer simple questions in your browser and get a clean, valid Sigma YAML rule with live preview. ⚡

👨‍💻 Built by **Ali Bozorgmehr** for the **SocRoot** community · ✈️ Telegram: [@Socroot](https://t.me/Socroot)

</div>

---

## 🎯 Why SigmaRoot?

Writing Sigma rules by hand means remembering field names, modifier chains, YAML quoting rules and the spec's required keys. SigmaRoot walks you through every part of a rule step by step, validates as you type, and shows the finished YAML next to the form at all times.

- 🔒 **No install, no backend, no tracking.** One self-contained HTML file. Everything runs in your browser and nothing leaves your machine.
- 📴 **Works offline.** No CDN, no external requests.
- 🆓 **Nothing is mandatory.** Skip any field you want. Missing required items are flagged, never blocking.

## ✨ Features

| Area | What you get |
|---|---|
| 🧭 **Guided wizard** | 6 steps: Identity → Links & Tags → Log Source → Detection → Context → Review & Export |
| 📋 **Full metadata coverage** | `title`, `id`, `name`, `status`, `description`, `license`, `references`, `author`, `date`, `modified`, `tags`, `related`, `taxonomy`, `logsource` (incl. `definition`), `detection`, `fields`, `falsepositives`, `level`, `scope`, plus custom attributes |
| 🔍 **Detection builder** | Named selections, field matching or keyword lists, per-field transform (`windash`, `base64`, `base64offset`, `utf16le`, `wide`, `cased`, `expand`), match type (`contains`, `startswith`, `endswith`, `re`, `cidr`, `exists`, `lt`, `lte`, `gt`, `gte`, `fieldref`), and `all` |
| 🧩 **Condition helper** | Clickable selection names and operators, one-click auto-build, live validation of parentheses, unknown selections and `1 of x_*` / `all of them` patterns |
| 💡 **Smart suggestions** | Autocomplete for products, categories, services, common fields and MITRE ATT&CK tags (free text always allowed) |
| ✅ **Validation** | Required-field errors and best-practice warnings: UUID v4, `YYYY-MM-DD` dates, tag format, 256-char title limit, duplicate selection names and more |
| 📝 **Safe YAML output** | Automatic quoting and escaping for special characters, booleans, numbers, multi-line descriptions and Windows paths |
| 📦 **Export** | Copy to clipboard or download as `.yml` |
| 🎨 **UX** | Light and dark themes, responsive layout, mobile friendly |

## 🚀 Quick start

### 📂 Option 1: just open it

Download `index.html` and double-click it. That's it.

### 🟢 Option 2: Node.js (no `npm install` needed)

```bash
node server.js                  # http://127.0.0.1:8080
PORT=9090 node server.js        # custom port
HOST=0.0.0.0 node server.js     # share on your local network
```

### 🐍 Option 3: Python

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

### 🐳 Option 4: Docker

```bash
docker build -t sigmaroot .
docker run -p 8080:80 sigmaroot
# open http://localhost:8080
```

## 📖 How to use

1. 🪪 **Identity**: title, UUID, name, status, level, description, author, dates.
2. 🏷️ **Links & Tags**: references, ATT&CK tags, related rules, taxonomy.
3. 🗂️ **Log Source**: product, category, service (at least one is required by the spec).
4. 🔎 **Detection**: add selections and fields, then write or auto-build the condition.
5. 🧠 **Context**: fields to display, false positives, scope, custom attributes.
6. 🏁 **Review & Export**: check the validation list, then copy or download the rule.

Use **Load example** in the header to see a complete rule, and **Reset** to start over.

### 💬 Detection tips

- Fields inside one selection are combined with **AND**.
- Multiple values for one field are combined with **OR**; tick **all** to require every value.
- Enter one value per line. Wildcards `*` and `?` are supported.
- Type `null` to match an empty field. For `exists`, use `true` or `false`.
- Using the same field and modifier twice in one selection merges the values (OR). Create a separate selection if you need AND.

## 🧪 Example output

```yaml
title: Suspicious Encoded PowerShell Command
id: '345a36fe-2592-45e6-ab03-227c3601d411'
name: proc_creation_win_susp_encoded_ps
status: experimental
description: 'Detects PowerShell launched with an encoded command, commonly used to hide payloads.'
license: DRL 1.1
references:
  - https://attack.mitre.org/techniques/T1059/001/
author: Sigma Builder
date: 2026-12-11
tags:
  - attack.execution
  - attack.t1059.001
logsource:
  category: process_creation
  product: windows
detection:
  selection_img:
    Image|endswith:
      - \powershell.exe
      - \pwsh.exe
    CommandLine|windash|contains:
      - '-enc'
      - '-EncodedCommand'
  filter_main_admin:
    ParentImage|endswith: \ccmexec.exe
  condition: selection_img and not filter_main_admin
fields:
  - CommandLine
  - ParentImage
  - User
falsepositives:
  - Software deployment tools
  - Administrative scripts
level: medium
```

## 🗃️ Project structure

```
sigmaroot/
├── index.html    # the entire app (HTML + CSS + JS + logo, self-contained)
├── server.js     # optional zero-dependency Node.js static server
├── Dockerfile    # optional nginx-based container
└── README.md
```

## ⚠️ Known limitations

- Leading and trailing whitespace in values is trimmed.
- Correlation rules and aggregation conditions (for example `count()`) are not supported yet.
- Importing an existing Sigma YAML file is not supported yet.
- The tool checks structure and common mistakes; it does not replace converting and testing the rule against real logs with tools such as [sigma-cli](https://github.com/SigmaHQ/sigma-cli) / pySigma.

## 🗺️ Roadmap

- [ ] Import existing Sigma YAML
- [ ] Correlation rules
- [ ] Rule templates and presets (process creation, registry, network, cloud)
- [ ] Direct conversion previews for common SIEMs
- [ ] Multi-document YAML export

## 🤝 Contributing

Issues and pull requests are welcome. ⭐ If SigmaRoot helps you, a star on the repo means a lot! Keep the project dependency-free and self-contained.

## 🙌 Credits

Created with ❤️ by **Ali Bozorgmehr** for **SocRoot**.
📣 Join the channel on Telegram: **[@Socroot](https://t.me/Socroot)**

Sigma is an open standard maintained by the [SigmaHQ](https://github.com/SigmaHQ/sigma) community. SigmaRoot is an independent project and is not affiliated with SigmaHQ.

