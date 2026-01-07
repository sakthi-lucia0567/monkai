## 🏷️ Nested Tags Tree — React + TypeScript Frontend Assignment

A modern, interactive React + TypeScript web application implementing a **Nested Tags Tree** UI with recursive components, inline editing, collapsible nodes, and JSON export functionality.

---

### 🚀 Live Demo
👉 [Monk ai Live URL](https://monkai-seven.vercel.app)

---

### 🧩 Features

✅ Recursive **Tag Tree Rendering** — unlimited nesting
✅ Each node supports:

* **Collapsing / Expanding** with visual toggle
* **Inline name editing** (click name, press `Enter` to save)
* **Editable data field** synced with state
* **Add Child** button (auto converts data → children)
* **Export JSON** view reflecting all changes live
  ✅ **Reset** restores the tree and export view
  ✅ **TypeScript + TailwindCSS + Vitest** setup
  ✅ Responsive, accessible, and clean UI

---

### 📂 Project Structure

```
nested-tags-app/
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.nose.json
├── vite.config.ts
├── postcss.config.cjs
├── tailwind.config.cjs
├── src/
│   ├── App.tsx                # Main app logic
│   ├── main.tsx               # React entry point
│   ├── index.css              # Tailwind + base styles
└── README.md
```

---

### ⚙️ Tech Stack

| Category       | Tech                                                                           |
| -------------- | ------------------------------------------------------------------------------ |
| **Framework**  | [React 18](https://react.dev)                                                  |
| **Language**   | [TypeScript](https://www.typescriptlang.org/)                                  |
| **Bundler**    | [Vite](https://vitejs.dev)                                                     |
| **Styling**    | [Tailwind CSS](https://tailwindcss.com/)                                       |
| **Deployment** | Vercel                                              |

---

### ⚡ Quick Start

#### 1️⃣ Clone the repo

```bash
git clone https://github.com/<your-username>/nested-tags-app.git
cd nested-tags-app
```

#### 2️⃣ Install dependencies

```bash
npm install
```

#### 3️⃣ Run development server

```bash
npm run dev
```

Now open [http://localhost:5173](http://localhost:5173) 🎉

---

### 🧠 Core Concepts Explained

#### 🔁 Recursive Component Design

The app uses a single **`TagView`** component that renders itself for every child node.
This enables infinite nesting without code duplication.

#### 🧩 Data Structure

```ts
{
  name: string;
  data?: string;
  children?: TagNode[];
}
```

* A node has **either** a `data` string **or** `children` — not both.
* Adding a child replaces a data field with a children array.

#### ⚙️ State Management

* The root tree object is stored in React state.
* All updates (`data`, `name`, add child, collapse) use a functional update pattern.
* `Export` button uses a recursive `prune()` helper to remove UI-only fields.

#### 💾 Export Logic

`JSON.stringify(prune(tree), null, 2)` ensures clean output with only:

```json
{
  "name": "root",
  "children": [
    { "name": "child1", "children": [...] },
    { "name": "child2", "data": "c2 World" }
  ]
}
```

---

### 🎨 UI / UX Details

* **Tailwind CSS** handles styling with responsive, utility-first design.
* Each tag header is colored **blue** for hierarchy visibility.
* The collapse button toggles between **>** and **v** icons, with hover effects.
* The UI has padding, rounded corners, and smooth transitions.

---

### 🚢 Deployment

You can deploy to any static host. Example for **Vercel**:

```bash
npm run build
npx vercel deploy --prod
```

Or add a **GitHub Actions workflow** for automatic deployment to Vercel/Netlify.

---

### 🧰 Commands Summary

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start dev server         |
| `npm run build`   | Build production bundle  |
| `npm run preview` | Preview production build |

This project is licensed under the [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
