---
status: implemented
title: To-Do App
---

## Overview
A clean, modern to-do application where users can add tasks, mark them as complete, and delete them. Tasks persist in the browser so they survive page refreshes.

## Steps

1. **Scaffold the project foundation**
   - Create `/app/package.json` with React 19, Vite, TypeScript, and Tailwind CSS v4 dependencies (`react`, `react-dom`, `typescript`, `vite`, `@vitejs/plugin-react`, `@tailwindcss/vite`, `tailwindcss`).
   - Create `/app/tsconfig.json` with strict mode enabled and the `@/` path alias pointing to `src/`.
   - Create `/app/vite.config.ts` with the React plugin and Tailwind CSS v4 Vite plugin, plus the `@/` resolve alias.
   - Create `/app/index.html` as the Vite entry HTML file.
   - Expected outcome: The project has all configuration files needed to build and run.

2. **Create the global stylesheet and app entry point**
   - Create `/app/src/styles/global.css` starting with `@import "tailwindcss";` and add a minimal custom theme (e.g. a subtle background color for the page body).
   - Create `/app/src/main.tsx` that imports the global CSS and renders the root App component.
   - Expected outcome: The app boots with Tailwind CSS v4 available globally.

3. **Define the shared Todo type**
   - Create `/app/src/types/todo.ts` exporting a `Todo` interface with fields: `id` (string), `text` (string), `completed` (boolean), and `createdAt` (number timestamp).
   - Expected outcome: A single shared type used across all components and hooks.

4. **Create a custom hook for todo logic and local-storage persistence**
   - Create `/app/src/hooks/useTodos.ts` that manages the todo list state.
   - The hook should support: adding a todo, toggling a todo's completed status, deleting a todo, and clearing all completed todos.
   - On load, read saved todos from `localStorage`. On every change, write the updated list back to `localStorage`.
   - Expected outcome: All todo business logic lives in one reusable hook with automatic browser persistence.

5. **Build the TodoInput component**
   - Create `/app/src/components/TodoInput.tsx` — a text input with an "Add" button.
   - Pressing Enter or clicking the button adds the task (if the input is not empty) and clears the field.
   - Style with Tailwind: rounded input, accent-colored button, focus ring.
   - Expected outcome: Users see an input bar at the top to type and submit new tasks.

6. **Build the TodoItem component**
   - Create `/app/src/components/TodoItem.tsx` — displays a single task with a checkbox, the task text, and a delete button.
   - Clicking the checkbox toggles completion; completed tasks show a line-through style and muted text.
   - The delete button appears on hover with a subtle animation.
   - Expected outcome: Each task is a clearly styled row with intuitive interactions.

7. **Build the TodoList component**
   - Create `/app/src/components/TodoList.tsx` — renders all `TodoItem` components in a vertical list.
   - Show a friendly empty-state message when there are no tasks (e.g. "No tasks yet — add one above!").
   - Expected outcome: The task list area displays all current todos or a helpful placeholder.

8. **Build the TodoFooter component**
   - Create `/app/src/components/TodoFooter.tsx` — shows a count of remaining (incomplete) tasks and a "Clear completed" button when completed tasks exist.
   - Expected outcome: Users see at a glance how many tasks are left and can bulk-remove finished ones.

9. **Assemble everything in the App component**
   - Create `/app/src/App.tsx` that uses the `useTodos` hook and composes `TodoInput`, `TodoList`, and `TodoFooter` inside a centered card layout.
   - Add a title heading ("To-Do") at the top of the card.
   - Style the overall layout: centered on the page, max-width container, soft shadow, rounded corners, comfortable padding.
   - Expected outcome: A polished, fully functional to-do app visible on screen — users can add, complete, delete, and clear tasks, and everything is saved automatically.
