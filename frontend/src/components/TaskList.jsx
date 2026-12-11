import { useState, useEffect, useRef } from 'react';
import TaskItem from './TaskItem';
import '../styles/TaskList.css';

const SLIDE_TIME = 2300;

function TaskList({ tasks, isEditing, onToggle, onEdit, onDelete }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(0);

  const count = tasks.length;
  // current keeps counting up/down forever, active is the real index in the list
  const active = count ? ((current % count) + count) % count : 0;

  useEffect(() => {
    if (paused || isEditing || count < 2) return;
    const timer = setInterval(() => {
      setCurrent(c => c + 1);
    }, SLIDE_TIME);
    return () => clearInterval(timer);
  }, [paused, isEditing, count, current]);

  function move(step) {
    setCurrent(c => c + step);
  }

  // lap = how many times the list has looped around for this card.
  // offset = distance from the center card (0 = center, -1 left, 1 right...)
  function getPosition(index) {
    const lap = Math.round((index - current) / count);
    const offset = index - current - lap * count;
    return { lap, offset };
  }

  function handleTouchStart(e) {
  touchStartX.current = e.touches[0].clientX;
}

// swipe left = next task, swipe right = previous task
function handleTouchEnd(e) {
  const startX = touchStartX.current;
  const endX = e.changedTouches[0].clientX;
  const distance = endX - startX;

  // ignore tiny movements so a tap doesn't count as a swipe
  if (Math.abs(distance) < 40) return;

  if (distance < 0) {
    move(1);
  } else {
    move(-1);
  }
}

  if (count === 0) {
    return <p className="carousel-empty">No tasks here. Add one above to get started.</p>;
  }

  return (
    <div className="carousel">
      <div
        className="carousel-stage"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {tasks.map((task, i) => {
          const { lap, offset } = count === 1 ? { lap: 0, offset: 0 } : getPosition(i);
          // only render what is visible
          if (Math.abs(offset) > 2) return null;

          let position = 'center';
          if (offset !== 0) position = Math.abs(offset) === 1 ? 'side' : 'hidden';

          return (
            <div
              // key only changes when the card wraps around the loop,
              // so it fades in on the other side instead of flying across
              key={`${task.id}-${lap}`}
              className={`carousel-card ${position}`}
              style={{ '--offset': offset }}
              onClick={() => {
                if (offset !== 0) move(offset);
              }}
            >
              <TaskItem task={task} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
            </div>
          );
        })}
      </div>

      {count > 1 ? (
        <div className="carousel-controls">
          <button onClick={() => move(-1)} aria-label="Previous">‹</button>
          {isEditing ? (<span className="carousel-count">Editing…</span>) : (
                        <button onClick={() => setPaused(!paused)}>
                          {paused ? 'Play' : 'Pause'}</button>)}
          <button onClick={() => move(1)} aria-label="Next">›</button>
          <span className="carousel-count">{active + 1} / {count}</span>
        </div>
      ) : null}
    </div>
  );
}

export default TaskList;
