# 🇮🇱 עזרא — Ezra AI Civics Tutor

> AI-powered tutor helping Israeli high school students prepare for the Civics Matriculation Exam (בגרות באזרחות)

## ✨ Features

- 💬 **Chat Interface** — WhatsApp-style Hebrew RTL chat with AI tutor
- 📖 **5 Learning Modes** — Concepts, Scenarios, Position Writing, Exam Simulation, Material Review
- 🎨 **11 Personas** — Hipstory-style avatars of Israeli historical figures
- 📎 **File Upload** — Upload PDFs and images for analysis
- 📚 **Study Studio** — Flashcards, presentations, and podcasts (Premium)
- 🌙 **5 Visual Themes** — Day, warm, green, night, sunset

## 🚀 Quick Start

```bash
# Clone
git clone https://github.com/[your-org]/ezra.git
cd ezra

# Install
npm install

# Configure
cp .env.example .env.local
# Edit .env.local and add your ANTHROPIC_API_KEY

# Run
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — the app is mobile-first, use Chrome DevTools device emulator.

## 📁 Project Structure

```
ezra/
├── app/                    # Next.js App Router
│   ├── layout.js           # Root layout (RTL, fonts)
│   ├── page.js             # Main page
│   ├── globals.css         # Tailwind + animations
│   └── api/chat/route.js   # Anthropic API handler
├── components/
│   └── ChatBox.jsx         # Main chat component
├── public/avatars/         # Hipstory avatar images
├── docs/                   # Project documentation
├── tests/                  # Test suites
├── project_index.md        # Architecture overview (start here!)
└── PROJECT_MASTER_BLUEPRINT.md  # Full project management doc
```

## 📖 Documentation

New to the project? Read these in order:
1. `project_index.md` — Architecture overview & tech stack
2. `docs/features/chat_interface.md` — How the chat works
3. `docs/features/zkh_grading_logic.md` — The Z.K.H answer structure
4. `PROJECT_MASTER_BLUEPRINT.md` — Full project plan

## 🤝 Contributing

See [CONTRIBUTING.md](docs/operations/CONTRIBUTING.md) for guidelines.

## 📝 License

Proprietary — All rights reserved.

## 👥 Team

Built with ❤️ for Israeli students.
