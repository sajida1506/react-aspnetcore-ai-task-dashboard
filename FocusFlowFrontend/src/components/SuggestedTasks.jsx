import { TaskCard } from "./TaskCard";

function SuggestedTasks({
    suggestedTasks,
    saveTask,
    isGenerating
}) {
    return (
        <div className="arcade-panel-dark section-spacing panel-padding-small-top">
            <div className="arcade-header-decoration">
                <div className="arcade-pixel-dot"></div>
                <h2 className="text-large" style={{
                    fontFamily: 'Fredoka, sans-serif',
                    fontWeight: 600,
                    color: 'var(--retro-light)'
                }}>✨ Suggested Tasks</h2>
                <div className="arcade-pixel-dot"></div>
            </div>

            <div className="scroll-area arcade-scrollbar">

                {suggestedTasks.length === 0 ? (
                    <div className="text-center" style={{ padding: "4rem 0" }}>
                        <div className="arcade-blink text-large" style={{
                            color: 'var(--retro-muted)',
                            fontFamily: 'Fredoka, sans-serif',
                            fontWeight: 500
                        }}>
                            {isGenerating ? "🎮 Processing..." : "🎯 No tasks yet"}
                        </div>
                    </div>
                ) : (
                    suggestedTasks.map((task) => (
                        <TaskCard
                            key={task.id}
                            task={task.text}
                            onSave={() => saveTask(task.id)}
                        />
                    ))
                )}

            </div>
        </div>
    );
}

export default SuggestedTasks;