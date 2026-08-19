export const generateTaskDetails = async (req, res) => {
  try {
    const { prompt } = req.body;
    const cleanPrompt = (prompt || 'Optimize UI component performance').trim();

    // Smart AI generator heuristic
    const generatedTitle = `AI: ${cleanPrompt.replace(/^(create|build|design|implement|add|fix)\s+/i, '').replace(/\b\w/g, c => c.toUpperCase())}`;

    const subtasks = [
      { id: `ai_sub_1`, text: `Analyze requirement specs for ${cleanPrompt}`, completed: false },
      { id: `ai_sub_2`, text: `Build clean modular implementation`, completed: false },
      { id: `ai_sub_3`, text: `Write unit test coverage and conduct review`, completed: false }
    ];

    const description = `🤖 **AI Generated Overview**:
Implement and optimize the features required for **"${cleanPrompt}"**.
- Ensures high performance, clean modular structure, and 60FPS UI transitions.
- Integrates seamlessly with existing ZenSprint state management and real-time sockets.`;

    const priorities = ['Medium', 'High', 'Urgent'];
    const suggestedPriority = priorities[Math.floor(Math.random() * priorities.length)];

    res.json({
      success: true,
      title: generatedTitle,
      description,
      checklist: subtasks,
      priority: suggestedPriority,
      category: 'AI Feature',
      estimatedHours: 4
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const generateProjectSummary = async (req, res) => {
  try {
    const { projectTitle, taskCount, completedCount } = req.body;

    const completionRate = taskCount ? Math.round((completedCount / taskCount) * 100) : 75;

    const summary = `📊 **AI Executive Summary for ${projectTitle || 'Project'}**:
- **Sprint Health**: Velocity is tracking **${completionRate > 60 ? 'Ahead of Schedule 🚀' : 'On Track 🎯'}** with ${completionRate}% task completion rate.
- **Key Focus**: Outstanding high-priority backend socket integrations and AI copilot models.
- **Recommendation**: Shift member allocation to review queue to clear blocked pull requests before the upcoming milestone release.`;

    res.json({ success: true, summary, completionRate });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const generateProductivityInsights = async (req, res) => {
  try {
    const insights = [
      "🔥 **Peak Focus Detected**: Your velocity is highest between 10:00 AM and 2:00 PM. Schedule complex architecture tasks during this window.",
      "⚡ **Pomodoro Boost**: Completing 4 Pomodoro sessions today boosted your completion rate by +35%.",
      "🎯 **Overdue Risk Low**: Only 1 task is approaching its deadline in the next 24 hours."
    ];

    res.json({ success: true, insights });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
