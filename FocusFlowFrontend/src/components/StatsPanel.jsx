function StatsPanel({ brainDump, suggestedTasks, savedTasks }) {
    return (
        <div className="arcade-panel panel-padding">
            <div className="main-grid" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
                <div className="arcade-stat text-center">
                    <div className="text-xs">CHARS</div>
                    <div className="text-xxl">{brainDump.length}</div>
                </div>

                <div className="arcade-stat text-center">
                    <div className="text-xs">SUGGESTED</div>
                    <div className="text-xxl">{suggestedTasks.length}</div>
                </div>

                <div className="arcade-stat text-center">
                    <div className="text-xs">SAVED</div>
                    <div className="text-xxl">{savedTasks.length}</div>
                </div>
            </div>
        </div>
    );
}

export default StatsPanel;