using Hango.Api.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(options =>
{
    options.SwaggerDoc("v1", new Microsoft.OpenApi.Models.OpenApiInfo
    {
        Title = "HANGO Core Web API (C# ASP.NET Core)",
        Version = "v1",
        Description = "Backend REST API lõi cho nền tảng học tiếng Hàn thông minh HANGO kết nối SQL Server (HangoDatasetDB)."
    });
});

builder.Services.AddSingleton<SqlServerService>();
builder.Services.AddSingleton<SrsAlgorithmService>();

builder.Services.AddCors(options =>
{
    options.AddPolicy("HangoFrontend", policy =>
    {
        policy.WithOrigins("http://localhost:3000", "http://127.0.0.1:3000")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

app.UseSwagger();
app.UseSwaggerUI(c =>
{
    c.SwaggerEndpoint("/swagger/v1/swagger.json", "HANGO Core API v1");
});

app.UseCors("HangoFrontend");
app.MapControllers();

app.Run("http://127.0.0.1:5080");
