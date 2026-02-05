# Jit - Journal It

<div align="center">

A powerful, privacy-first journaling application with both CLI and desktop interfaces. Capture your thoughts, track your progress, and maintain your personal journal with ease.

[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D16.0.0-brightgreen)](https://nodejs.org/)
[![Electron](https://img.shields.io/badge/Electron-39.2.7-47848F?logo=electron&logoColor=white)](https://www.electronjs.org/)

</div>

---

## 📋 Table of Contents

- [Features](#-features)
- [Architecture](#-architecture)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Usage](#-usage)
  - [CLI Commands](#cli-commands)
  - [Desktop Application](#desktop-application)
- [Development](#-development)
- [Project Structure](#-project-structure)
- [Technologies](#-technologies)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### 🔐 Privacy & Security
- **Local Storage First**: All entries stored locally using SQLite
- **Encryption Support**: Built-in encryption capabilities for sensitive entries
- **Offline-First**: Works completely offline, no cloud dependencies

### 💻 Dual Interface
- **CLI Tool**: Fast, keyboard-driven interface for quick entries
- **Desktop App**: Beautiful Electron-based GUI with timeline view
- **Cross-Platform**: Works on Windows, macOS, and Linux

### 📝 Journaling Features
- Create, edit, and delete journal entries
- Full-text search across all entries
- Timeline view with date organization
- Export entries in various formats
- Statistics and insights on your journaling habits
- Tag and categorize entries

### 🎨 Modern UI/UX
- React-based interface with Tailwind CSS
- Dark mode support
- Responsive design
- Real-time sync status indicators

---

## 🏗️ Architecture

Jit is built as a monorepo with two main applications:

```
jit/
├── app/
│   ├── cli/          # Command-line interface
│   └── ui/           # Electron desktop application
├── packages/         # Shared utilities
└── package.json      # Workspace root
```

Both applications share:
- **Database Layer**: `better-sqlite3` for consistent data storage
- **Validators**: Common validation logic
- **Utilities**: Date/time conversion and formatting

---

## 🔧 Prerequisites

Before installing Jit, ensure you have:

- **Node.js**: >= 16.0.0
- **npm**: >= 7.0.0 (for workspace support)
- **Git**: For cloning the repository

### Platform-Specific Requirements

**Windows:**
- Windows Build Tools (for native module compilation)
- Visual C++ Build Tools

**macOS:**
- Xcode Command Line Tools

**Linux:**
- `build-essential` package
- Python 3

---

## 📦 Installation

### Option 1: Install from Source

```bash
# Clone the repository
git clone https://github.com/yourusername/jit.git
cd jit

# Install dependencies
npm install

# Link CLI globally (optional)
cd app/cli
npm link
```

### Option 2: Install CLI Only

```bash
npm install -g jit
```

---

## 🚀 Usage

### CLI Commands

#### Create a Journal Entry

```bash
# Quick entry
jit commit "Today was a great day!"

# Open in default editor for longer entries
jit commit -e
```

#### View Entries

```bash
# View specific entry by ID
jit view <id>

# List all entries
jit list

# List entries with pagination
jit list --limit 10

# Open entry in default editor
jit open <id>
```

#### Search & Filter

```bash
# Search entries
jit search "keyword"

# Search with context
jit search "keyword" --context 2
```

#### Manage Entries

```bash
# Edit an entry
jit edit <id>

# Delete an entry
jit delete <id>

# Delete with confirmation skip
jit delete <id> --force
```

#### Export & Statistics

```bash
# Export all entries
jit export

# Export to specific format
jit export --format json
jit export --format markdown

# View statistics
jit stats

# Detailed statistics
jit stats --detailed
```

#### Configuration

```bash
# View current configuration
jit config

# Configure settings
jit config --set editor=vim
jit config --set encryption=true
```

### Desktop Application

```bash
# Navigate to UI directory
cd app/ui

# Start development mode
npm start

# This will:
# 1. Start Vite dev server (port 5173)
# 2. Launch Electron window
```

#### Desktop Features

- **Timeline View**: Chronological display of all entries
- **Quick Entry**: Floating action button for rapid entry creation
- **Search Bar**: Real-time search with highlighting
- **Settings Panel**: Configure preferences and view storage info
- **Entry Editor**: Rich text editing with auto-save
- **Sync Status**: Visual indicator of database sync state

---

## 🛠️ Development

### Setup Development Environment

```bash
# Install all dependencies
npm install

# Install CLI dependencies
cd app/cli
npm install

# Install UI dependencies
cd ../ui
npm install

# Rebuild native modules for Electron
npm run rebuild
```

### Running in Development

#### CLI Development

```bash
cd app/cli
node bin/index.js <command>
```

#### UI Development

```bash
cd app/ui

# Run with hot reload
npm run dev

# In another terminal, run Electron
npm run electron

# Or run both concurrently
npm start
```

### Building for Production

```bash
# Build desktop app
cd app/ui
npm run build

# Package for distribution
npm run package
```

### Code Quality

```bash
# Run linter
cd app/ui
npm run lint

# Fix linting issues
npm run lint -- --fix
```

---

## 📁 Project Structure

```
jit/
├── app/
│   ├── cli/                    # Command-line interface
│   │   ├── bin/
│   │   │   └── index.js        # CLI entry point
│   │   ├── commands/           # CLI command handlers
│   │   │   ├── commit.js       # Create entries
│   │   │   ├── view.js         # View entries
│   │   │   ├── list.js         # List entries
│   │   │   ├── search.js       # Search functionality
│   │   │   ├── edit.js         # Edit entries
│   │   │   ├── delete.js       # Delete entries
│   │   │   ├── export.js       # Export entries
│   │   │   ├── stats.js        # Statistics
│   │   │   ├── config.js       # Configuration
│   │   │   ├── open.js         # Open in editor
│   │   │   └── login.js        # Authentication
│   │   └── db/
│   │       └── db.js           # Database setup
│   │
│   └── ui/                     # Desktop application
│       ├── electron/           # Electron main process
│       │   ├── main.js         # Application lifecycle
│       │   ├── preload.js      # IPC bridge
│       │   └── preload.cjs     # CommonJS preload
│       └── src/                # React application
│           ├── App.jsx         # Main component
│           ├── main.jsx        # React entry
│           ├── index.css       # Global styles
│           └── components/
│               ├── Sidebar.jsx          # Navigation
│               ├── TimelineView.jsx     # Entry timeline
│               ├── EntryEditor.jsx      # Entry editing
│               ├── JournalEntry.jsx     # Entry display
│               └── SettingsView.jsx     # Settings panel
│
├── packages/                   # Shared packages
│   ├── jitDb.js               # Database utilities
│   ├── validators.js          # Validation logic
│   └── convertLocalTime.js    # Time utilities
│
├── package.json               # Workspace configuration
└── README.md                  # This file
```

---

## 🔧 Technologies

### Core Technologies

| Component | Technology | Version |
|-----------|-----------|---------|
| **Desktop Runtime** | Electron | 39.2.7 |
| **Frontend Framework** | React | 19.2.0 |
| **Build Tool** | Vite | 7.2.4 |
| **Database** | better-sqlite3 | 12.6.2 |
| **CLI Framework** | Commander.js | 14.0.2 |
| **Styling** | Tailwind CSS | 4.1.18 |

### Development Tools

- **Language**: JavaScript (ES6+)
- **Module System**: ESM (UI) / CommonJS (CLI)
- **Bundler**: Vite with SWC
- **Linter**: ESLint 9
- **Process Manager**: Concurrently
- **Native Rebuilding**: @electron/rebuild

### Key Dependencies

```json
{
  "react": "^19.2.0",
  "electron": "^39.2.7",
  "better-sqlite3": "^12.6.2",
  "commander": "^14.0.2",
  "inquirer": "^8.2.7",
  "lucide-react": "^0.562.0",
  "tailwindcss": "^4.1.18"
}
```

---

## 🤝 Contributing

We welcome contributions! Here's how you can help:

### Reporting Bugs

1. Check if the issue already exists
2. Include detailed reproduction steps
3. Provide system information (OS, Node version)
4. Include error logs if applicable

### Suggesting Features

1. Open an issue with the `enhancement` label
2. Clearly describe the feature and its benefits
3. Provide mockups or examples if possible

### Pull Requests

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow existing code style
- Write descriptive commit messages
- Add tests for new features
- Update documentation as needed
- Ensure all tests pass before submitting

---

## 📄 License

This project is licensed under the **ISC License**.

```
Copyright (c) 2026 Jit Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
```

---

## 🙏 Acknowledgments

- Built with [Electron](https://www.electronjs.org/)
- UI powered by [React](https://react.dev/)
- Icons from [Lucide](https://lucide.dev/)
- Database by [better-sqlite3](https://github.com/WiseLibs/better-sqlite3)

---

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/yourusername/jit/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/jit/discussions)
- **Email**: support@jitjournal.com

---

<div align="center">

**Made with ❤️ by developers who journal**

[⬆ Back to Top](#jit---journal-it)

</div>
