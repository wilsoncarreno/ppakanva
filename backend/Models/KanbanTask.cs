namespace Kanban.Api.Models;

public class KanbanTask
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public KanbanStatus Status { get; set; } = KanbanStatus.Pending;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

