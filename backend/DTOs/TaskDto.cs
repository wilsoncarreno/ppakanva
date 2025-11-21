using Kanban.Api.Models;

namespace Kanban.Api.DTOs;

public class TaskDto
{
    public int? Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public KanbanStatus Status { get; set; } = KanbanStatus.Pending;
}

