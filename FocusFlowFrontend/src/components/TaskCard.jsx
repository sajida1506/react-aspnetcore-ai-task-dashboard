import { Zap } from "lucide-react";

export function TaskCard({ task, onSave, isSaved }) {
    return (
        <div className="arcade-task-card">
            <p className="taskcard-text">
                {task}
            </p>

            {!isSaved && (
                <button
                    onClick={onSave}
                    className="arcade-button taskcard-button"
                >
                    <Zap className="taskcard-icon" />
                    Save Task
                </button>
            )}
        </div>
    );
}