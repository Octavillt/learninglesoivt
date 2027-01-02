import { LEVEL_GROUPS, openLevels } from "../constants/levels";

export default function LevelNav({ groupId, levelId, now, onSelectGroup, onSelectLevel }) {
  const group = LEVEL_GROUPS.find(item => item.id === groupId);
  const modules = group?.study ? openLevels(groupId, now) : [];

  return (
    <div className="level-nav">
      <div className="level-nav-row level-nav-groups" role="group" aria-label="Niveles">
        {LEVEL_GROUPS.map(item => (
          <button
            key={item.id}
            type="button"
            className="level-nav-button"
            aria-pressed={item.id === groupId}
            onClick={() => onSelectGroup(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {modules.length > 0 && (
        <div className="level-nav-row level-nav-modules" role="group" aria-label={`Módulos de ${group.label}`}>
          {modules.map(item => (
            <button
              key={item.id}
              type="button"
              className="level-nav-button"
              aria-pressed={item.id === levelId}
              onClick={() => onSelectLevel(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
