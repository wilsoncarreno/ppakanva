using System.Data;
using System.Globalization;
using Kanban.Api.Data;
using Kanban.Api.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using OfficeOpenXml;
using QuestPDF.Fluent;
using QuestPDF.Helpers;
using QuestPDF.Infrastructure;

namespace Kanban.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class ExportController : ControllerBase
{
    private readonly AppDbContext _db;

    public ExportController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet("pdf")]
    public async Task<IActionResult> ExportPdf()
    {
        var tasks = await _db.Tasks.OrderBy(t => t.Status).ThenBy(t => t.CreatedAt).ToListAsync();

        var document = Document.Create(container =>
        {
            container.Page(page =>
            {
                page.Margin(20);
                page.Size(PageSizes.A4);
                page.PageColor(Colors.White);
                page.DefaultTextStyle(x => x.FontSize(10));

                page.Content().Column(col =>
                {
                    col.Item().AlignCenter().Text("Tablero Kanban - Tareas").FontSize(16).Bold();
                    col.Item().AlignRight().Text($"Generado: {DateTime.Now.ToString("g", CultureInfo.GetCultureInfo("es-ES"))}")
                        .FontSize(10);
                    col.Item().LineHorizontal(1);

                    col.Item().Table(table =>
                    {
                        table.ColumnsDefinition(columns =>
                        {
                            columns.ConstantColumn(40);
                            columns.RelativeColumn(2);
                            columns.RelativeColumn();
                            columns.ConstantColumn(80);
                        });

                        table.Header(header =>
                        {
                            header.Cell().Text("ID").Bold();
                            header.Cell().Text("Título").Bold();
                            header.Cell().Text("Estado").Bold();
                            header.Cell().Text("Creado").Bold();
                        });

                        foreach (var t in tasks)
                        {
                            table.Cell().Text(t.Id.ToString());
                            table.Cell().Text(t.Title);
                            table.Cell().Text(t.Status.ToString());
                            table.Cell().Text(t.CreatedAt.ToString("g", CultureInfo.GetCultureInfo("es-ES")));
                        }
                    });
                });
            });
        });

        var pdfBytes = document.GeneratePdf();
        return File(pdfBytes, "application/pdf", "kanban-tasks.pdf");
    }

    [HttpGet("excel")]
    public async Task<IActionResult> ExportExcel()
    {
        var tasks = await _db.Tasks.OrderBy(t => t.Status).ThenBy(t => t.CreatedAt).ToListAsync();

        ExcelPackage.LicenseContext = LicenseContext.NonCommercial;
        using var package = new ExcelPackage();
        var sheet = package.Workbook.Worksheets.Add("Tareas");

        sheet.Cells[1, 1].Value = "ID";
        sheet.Cells[1, 2].Value = "Título";
        sheet.Cells[1, 3].Value = "Descripción";
        sheet.Cells[1, 4].Value = "Estado";
        sheet.Cells[1, 5].Value = "Creado";

        var row = 2;
        foreach (var t in tasks)
        {
            sheet.Cells[row, 1].Value = t.Id;
            sheet.Cells[row, 2].Value = t.Title;
            sheet.Cells[row, 3].Value = t.Description;
            sheet.Cells[row, 4].Value = t.Status.ToString();
            sheet.Cells[row, 5].Value = t.CreatedAt.ToString("g", CultureInfo.GetCultureInfo("es-ES"));
            row++;
        }

        sheet.Cells[1, 1, row - 1, 5].AutoFitColumns();

        var bytes = package.GetAsByteArray();
        return File(bytes, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "kanban-tasks.xlsx");
    }
}

