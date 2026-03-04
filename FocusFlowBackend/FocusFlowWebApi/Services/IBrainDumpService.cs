using FocusFlowMVC.Models;

namespace FocusFlowMVC.Services
{
    public interface IBrainDumpService
    {
        Task<List<SuggestedTaskDto>> GenerateTasksAsync(string content);

        Task<List<SuggestedTaskDto>> BreakDownComplexTaskAsync(string taskTitle);
    }
}