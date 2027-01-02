import { useEffect, useId, useRef, useState } from "react";
import { LEVEL_GROUPS, openLevels } from "../constants/levels";

export default function LevelMenu({ level, now, onSelect }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return undefined;

    function closeOnEscape(event) {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus({ preventScroll: true });
    }

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  function handleBlur(event) {
    // Safari no enfoca los botones al tocarlos: un relatedTarget nulo no
    // significa que el foco haya salido del menú.
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
      setOpen(false);
    }
  }

  function selectModule(item) {
    setOpen(false);
    onSelect(item);
    buttonRef.current?.focus({ preventScroll: true });
  }

  return (
    <div className="level-menu" ref={rootRef} onBlur={handleBlur}>
      <button
        ref={buttonRef}
        type="button"
        className="level-menu-button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`Menú de módulos, ${level.label}`}
        onClick={() => setOpen(value => !value)}
      >
        <span className="level-menu-icon" aria-hidden="true">☰</span> {level.label}
      </button>
      {open && (
        <>
          <div className="level-menu-backdrop" onClick={() => setOpen(false)} />
          <nav id={panelId} className="level-menu-panel" aria-label="Módulos">
            {LEVEL_GROUPS.map(group => {
              const modules = openLevels(group.id, now);
              return (
                <div className="level-menu-group" key={group.id} role="group" aria-label={group.label}>
                  <p className="level-menu-title" aria-hidden="true">{group.label}</p>
                  {modules.length > 0 ? (
                    <div className="level-menu-grid">
                      {modules.map(item => (
                        <button
                          key={item.id}
                          type="button"
                          className="level-menu-item"
                          aria-label={group.study ? item.label : undefined}
                          aria-current={item.id === level.id ? "page" : undefined}
                          onClick={() => selectModule(item)}
                        >
                          {group.study ? item.label.slice(group.label.length).trim() : item.label}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="level-menu-empty"><span aria-hidden="true">🚧</span> En preparación</p>
                  )}
                </div>
              );
            })}
          </nav>
        </>
      )}
    </div>
  );
}
