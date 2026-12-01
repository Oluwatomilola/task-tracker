# Task tracker redesign

The client uses a light, neutral layout with a plain “Task tracker” title, all-task summary cards, a single-row add form, filter pills, and a task table.

The table shows task, priority, due date, status, and actions. Tasks can be edited in place, completed or reopened, and deleted after confirming. Summary counts always include all tasks; filters only affect the rows displayed.

The color palette is defined as CSS variables at the top of `client/src/App.css`. The interface uses Inter with system sans-serif fallbacks.
