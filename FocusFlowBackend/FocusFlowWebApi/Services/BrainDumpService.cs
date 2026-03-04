using FocusFlowMVC.Models;
using OllamaSharp;

namespace FocusFlowMVC.Services
{
    public class BrainDumpService : IBrainDumpService
    {
        public async Task<List<SuggestedTaskDto>> GenerateTasksAsync(string content)
        {
            if (string.IsNullOrWhiteSpace(content)) return new List<SuggestedTaskDto>();

            var uri = new Uri("http://localhost:11434");
            var ollama = new OllamaApiClient(uri);
            ollama.SelectedModel = "llama3.2"; // Ensure you've run 'ollama pull llama3.2'

            string prompt = $"Break this ADHD brain dump into a list of short, actionable tasks. " +
                                $"Prioritize most important tasks(5 or less tasks). " +
                                $"Return only the tasks, one per line, starting with a dash. " +
                                $"Text: {content}";

            var response = "";
            await foreach (var stream in ollama.GenerateAsync(prompt))
            {
                response += stream.Response;
            }

            // Parse the AI response into your DTOs
            return response.Split('\n')
                .Where(line => line.Contains("-"))
                .Select(line => new SuggestedTaskDto
                {
                    Title = line.Trim('-', ' ', '*')
                })
                .Where(t => t.Title.Length > 3)
                .ToList();
        }

        public async Task<List<SuggestedTaskDto>> BreakDownComplexTaskAsync(string taskTitle)
        {
            var ollama = new OllamaApiClient(new Uri("http://localhost:11434"));
            ollama.SelectedModel = "llama3.2";

            // This prompt helps bypass executive dysfunction by making steps "too small to fail"
            string prompt = $@"
                    The task is: '{taskTitle}'. 
                    Break this down into 3-5 tiny, low-effort micro-steps for someone with ADHD. 
                    Start each step with a dash (-). 
                    Do not include an introduction.";

            var response = "";
            await foreach (var stream in ollama.GenerateAsync(prompt))
            {
                response += stream.Response;
            }

            return response.Split('\n')
                .Where(line => line.Contains("-"))
                .Select(line => new SuggestedTaskDto
                {
                    Title = line.Trim('-', ' ', '*')
                })
                .Where(t => t.Title.Length > 3)
                .ToList();
        }
    }
}