# StudyAccompagnator

StudyAccompagnator is an all-in-one productivity workspace designed specifically for students to organize themselves, stay focused, and learn more efficiently. It combines the core utilities every student needs into one seamless, single-page application.

## 🚀 Features

- **Dynamic Dashboard**: Get an overview of your day, active focus timer, and recent task statistics.
- **Kanban Task Board**: Effortlessly manage your workflow with a drag-and-drop task board (To Do, In Progress, Done). Tag tasks by subject and set deadlines.
- **Interactive Calendar**: Automatically synchronizes with your tasks. Every task with a deadline appears as a color-coded dot on the corresponding day. Click any day to see a detailed popup of your schedule.
- **Advanced Focus Timer**: A beautiful, animated SVG Pomodoro timer. Switch between Focus and Break modes, customize durations by simply typing the time, and enjoy a pleasant, Web-Audio generated chime when the time is up.
- **Mind Map Studio (Beta)**: Sync your course documents to let our system automatically generate a connected knowledge graph for faster revision.
- **Intelligent Assistant**: A built-in floating chatbot that you can talk to naturally. Ask it to start the timer, add a task, or navigate to a specific tab.
- **Customizable Experience**: Personalize your workspace with a custom display name and beautiful color themes (Indigo, Emerald, Rose, Violet).

## 🛠️ Technology Stack

- **Frontend**: Vanilla HTML, CSS (Glassmorphism UI), and TypeScript.
- **Build Tool**: Vite for fast hot-reloading and optimized production builds.
- **Deployment**: Dockerized for seamless setup and execution anywhere.

## 🏃‍♂️ How to Run

You can run the application easily using Docker Compose:

```bash
docker-compose up -d --build
```

Then, open your browser and navigate to `http://localhost:5173`.

## 🎨 Design Philosophy

StudyAccompagnator is built with a premium "Glassmorphism" aesthetic. The goal is to provide a UI that feels deeply integrated, responsive, and alive, reducing the friction students often feel when trying to get organized. All navigation and state updates happen instantly without page reloads.
