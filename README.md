# Task Manager

A task manager app using React and Express. Tasks are shown in a carousel and stored in memory on the server.

## Requirements

- Node.js 18 or newer (I used Node 26)
- npm

## Backend setup

```
cd backend
npm install
npm start
```

Runs on http://localhost:4000.

## Frontend setup

When backend is running:

```
cd frontend
npm install
npm start
```

Runs on http://localhost:3000.

Note: data is kept in memory, so restarting the backend resets the tasks to the two sample ones which are very important btw.

## API

Base URL: `http://localhost:4000/api/tasks`

### Task model

```js
{
  id: number,
  title: string,
  description: string,
  completed: boolean,
  createdAt: Date,
  priority: 'low' | 'medium' | 'high',
  dueDate: string | null   // 'YYYY-MM-DD'
}
```

### Endpoints

| Method | Path | Description | Success |
|---|---|---|---|
| GET | `/api/tasks` | Get all tasks | 200 |
| POST | `/api/tasks` | Create a task | 201 |
| PUT | `/api/tasks/:id` | Update a task | 200 |
| DELETE | `/api/tasks/:id` | Delete a task | 204 |
| PATCH | `/api/tasks/:id/toggle` | Toggle completed | 200 |

**POST /api/tasks**

```json
{ "title": "Write README", "description": "optional", "priority": "low", "dueDate": "2026-12-20" }
```

Only `title` is required. `priority` defaults to `medium`, `dueDate` to `null`.

**PUT /api/tasks/:id**

Send only the fields you want to change. `{ "dueDate": null }` removes the due date.

```json
{ "title": "New title", "priority": "high" }
```

### Errors

Errors come back as `{ "error": "message" }`.

| Status | When |
|---|---|
| 400 | Missing title, wrong priority/completed type, bad due date, invalid JSON |
| 404 | Task id doesn't exist, or unknown route |
| 500 | Anything unexpected |

## Design decisions

**Carousel**

- Built with plain React and CSS transforms.
- Each card gets an `offset` (distance from the center card) and is positioned with `translateX(offset * step)`. The center card is full size, the ones next to it are smaller and faded.
- Only cards within 2 positions of the center are rendered, so a long list stays fast.
- The index keeps counting up instead of wrapping back to 0. Each card works out which "lap" of the loop it is on, and the React key includes that lap. That way the card wraps from one end to the other, and every other card slides normally.
- Autoplay every few seconds, pauses on hover and while editing a task. Arrows, click on a side card, and swipe on mobile also works.
- Handles 0 tasks (empty message) and 1 task (no controls, no loop).

**Filters and due dates**

- Instead of three filter buttons, there are two dropdowns: status (all / pending / completed) and priority. And 1 checkbox for overdue tasks They combine, so you can show e.g. only pending high priority tasks.
- Changing a filter resets the carousel to the first card.
- Tasks can have an optional due date. If it has passed and the task isn't done, the card turns red and shows "Overdue". A task due today isn't overdue yet.
- Due dates are stored as `YYYY-MM-DD` strings so they can be compared directly, and shown as `DD-MM-YYYY` cause im not a psycho.

**Other**

- The frontend uses Vite instead of Create React App, since CRA is deprecated.
- Plain CSS only, no frameworks.
- Delete asks for confirmation with `window.confirm`.
- App icon is a dinosaur.

## Time spent

| Part | Time | Notes |
|---|---|---|
| Backend | ~40 min | Nothing interesting here |
| Frontend | ~2 h | Including research for trasform translateX |
| Styling | ~40 min | Separated carousel css and regular css for readabillity |
| Testing, debugging & setup | ~20 min | I have a new computer and had to install some dependencis (didnt even had homebrew!) |
| Writing this readme file | ~20 min | Harder than it looks & researching conventions for the API part |
