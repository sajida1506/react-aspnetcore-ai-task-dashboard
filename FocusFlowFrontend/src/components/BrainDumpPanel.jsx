import { Sparkles, Trash2 } from "lucide-react";

function BrainDumpPanel({
    brainDump,
    setBrainDump,
    generateTasks,
    clearBrainDump,
    isGenerating
}) {
    return (
        <div className="arcade-panel panel-padding section-spacing">
            <div className="arcade-header-decoration">
                <div className="arcade-pixel-dot"></div>
                <h2 className="retro-text-accent text-large">
                    Brain Dump Zone
                </h2>
                <div className="arcade-pixel-dot"></div>
            </div>

            <textarea
                value={brainDump}
                onChange={(e) => setBrainDump(e.target.value)}
                placeholder="Type all your thoughts here..."
                className="brain-textarea-large"
            />

            <div className="row-gap" style={{ marginTop: "1rem" }}>
                <button
                    onClick={generateTasks}
                    disabled={!brainDump.trim() || isGenerating}
                    className="arcade-button flex-grow row-center"
                >
                    <Sparkles className="icon-md" />
                    {isGenerating ? "Generating..." : "Generate Tasks"}
                </button>

                <button
                    onClick={clearBrainDump}
                    className="arcade-button-secondary"
                >
                    <Trash2 className="icon-md" />
                </button>
            </div>
        </div>
    );
}

export default BrainDumpPanel;