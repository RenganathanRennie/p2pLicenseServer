using LicenseAPI.Repository;
using p2pLicenseServer.Repos;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container
builder.Services.AddControllers();

// ? Register your repositories and helper classes
builder.Services.AddScoped<DbHelper>();
builder.Services.AddScoped<LicenseRepos>();
// (optional) � if you later add these, register them too:
// builder.Services.AddScoped<UserRepos>();
// builder.Services.AddScoped<AppRepos>();
// builder.Services.AddScoped<ValidationRepos>();

// Swagger/OpenAPI setup
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll",
        builder =>
        {
            builder
                .AllowAnyOrigin()    // allow any origin
                .AllowAnyMethod()    // allow any HTTP method
                .AllowAnyHeader();   // allow any header
        });
});
var app = builder.Build();
app.UseCors("AllowAll");

// Configure the HTTP request pipeline
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseAuthorization();

app.MapControllers();

app.Run();
