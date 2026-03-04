import { Trash2, Save } from "lucide-react";

function SavedTasks({ savedTasks, deleteTask }) {
    return (
        <div className="arcade-panel-dark panel-padding-small-top">
            <div className="arcade-header-decoration">
                <div className="arcade-pixel-dot"></div>
                <h2 className="text-large row-center" style={{
                    fontFamily: 'Fredoka, sans-serif',
                    fontWeight: 600,
                    color: 'var(--retro-light)'
                }}>
                    <Save className="icon-md" />
                    Saved Tasks
                </h2>
                <div className="arcade-pixel-dot"></div>
            </div>

            <div className="scroll-area arcade-scrollbar">

                {savedTasks.length === 0 ? (
                    <div className="text-center" style={{ padding: "4rem 0" }}>
                        <div className="text-large" style={{
                            color: 'var(--retro-muted)',
                            fontFamily: 'Fredoka, sans-serif',
                            fontWeight: 500
                        }}>💾 No saved tasks</div>
                    </div>
                ) : (
                    savedTasks.map((task) => (
                        <div
                            key={task.id}
                            className="arcade-task-card panel-padding row-between"
                        >
                            <p className="text-small leading-relaxed retro-text-primary flex-grow">
                                {task.text}
                            </p>

                            <button
                                onClick={() => deleteTask(task.id)}
                                className="arcade-button-danger no-shrink"
                            >
                                <Trash2 className="icon-sm" />
                            </button>
                        </div>
                    ))
                )}

            </div>
        </div>
    );
}

export default SavedTasks;