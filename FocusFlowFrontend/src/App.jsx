import { useState } from "react";
import Header from "./components/Header.jsx";
import BrainDumpPanel from "./components/BrainDumpPanel.jsx";
import StatsPanel from "./components/StatsPanel.jsx";
import SuggestedTasks from "./components/SuggestedTasks.jsx";
import SavedTasks from "./components/SavedTasks.jsx";

function App() {

  const [brainDump, setBrainDump] = useState("");
  const [suggestedTasks, setSuggestedTasks] = useState([]);
  const [savedTasks, setSavedTasks] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);

  // Generate Tasks
  const generateTasks = async () => {
    if (!brainDump.trim()) return;

    setIsGenerating(true);

    try {
      const response = await fetch(
        "http://localhost:5018/api/braindump/generate", // <-- Update with your actual API endpoint
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            content: brainDump
          })
        }
      );

      if (!response.ok) {
        throw new Error("API failed");
      }

      const data = await response.json();

      // Ensure every task has id + text
      const formattedTasks = data.map((task, index) => ({
        id: task.id ?? Date.now() + index,
        text: task.text ?? task.title ?? task
      }));

      setSuggestedTasks(formattedTasks);

    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  // Clear Brain Dump
  const clearBrainDump = () => {
    setBrainDump("");
    setSuggestedTasks([]);
  };

  // Save Task (matches layout usage: saveTask(task.id))
  const saveTask = (id) => {
    const taskToSave = suggestedTasks.find(t => t.id === id);
    if (!taskToSave) return;

    setSavedTasks(prev => [...prev, taskToSave]);
    setSuggestedTasks(prev => prev.filter(t => t.id !== id));
  };

  // Delete Saved Task
  const deleteTask = (id) => {
    setSavedTasks(prev => prev.filter(t => t.id !== id));
  };

  return (
    <>
      <div className="page-wrapper retro-bg-pattern">

        <Header />

        {/* MAIN GRID */}
        <div className="main-grid">
          {/* LEFT COLUMN */}
          <div>
            <BrainDumpPanel
              brainDump={brainDump}
              setBrainDump={setBrainDump}
              generateTasks={generateTasks}
              clearBrainDump={clearBrainDump}
              isGenerating={isGenerating}
            />

            <StatsPanel
              brainDump={brainDump}
              suggestedTasks={suggestedTasks}
              savedTasks={savedTasks}
            />
          </div>
          {/* LEFT COLUMN END */}

          {/* RIGHT COLUMN */}
          <div>
            <SuggestedTasks
              suggestedTasks={suggestedTasks}
              saveTask={saveTask}
              isGenerating={isGenerating}
            />

            {/* Saved Tasks */}
            <SavedTasks
              savedTasks={savedTasks}
              deleteTask={deleteTask}
            />
            {/* SAVED TASKS END */}

          </div>
          {/* RIGHT COLUMN END */}
        </div>
        {/* MAIN GRID END */}
      </div>
    </>

  );
}

export default App;