using Microsoft.EntityFrameworkCore;
using AuthAPI.Data;
using AuthAPI.Models;
using System.Security.Cryptography;
using System.Text;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Add CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

// Add DbContext with SQLite
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite("Data Source=auth.db"));

var app = builder.Build();

// Create database if it doesn't exist
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.EnsureCreated();
}

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("AllowAll");
// app.UseHttpsRedirection(); // Commented out for development

// Helper method to hash passwords
string HashPassword(string password)
{
    using var sha256 = SHA256.Create();
    var hashedBytes = sha256.ComputeHash(Encoding.UTF8.GetBytes(password));
    return Convert.ToBase64String(hashedBytes);
}

// Signup endpoint
app.MapPost("/api/auth/signup", async (SignupRequest request, AppDbContext db) =>
{
    // Validate input
    if (string.IsNullOrWhiteSpace(request.Username) || 
        string.IsNullOrWhiteSpace(request.Email) || 
        string.IsNullOrWhiteSpace(request.Password))
    {
        return Results.BadRequest(new { message = "All fields are required" });
    }

    // Check if user already exists
    if (await db.Users.AnyAsync(u => u.Email == request.Email))
    {
        return Results.BadRequest(new { message = "Email already exists" });
    }

    if (await db.Users.AnyAsync(u => u.Username == request.Username))
    {
        return Results.BadRequest(new { message = "Username already exists" });
    }

    // Create new user
    var user = new User
    {
        Username = request.Username,
        Email = request.Email,
        PasswordHash = HashPassword(request.Password),
        CreatedAt = DateTime.UtcNow
    };

    db.Users.Add(user);
    await db.SaveChangesAsync();

    return Results.Ok(new { message = "User registered successfully", userId = user.Id });
})
.WithName("Signup")
.WithOpenApi();

// Login endpoint
app.MapPost("/api/auth/login", async (LoginRequest request, AppDbContext db) =>
{
    // Validate input
    if (string.IsNullOrWhiteSpace(request.Email) || string.IsNullOrWhiteSpace(request.Password))
    {
        return Results.BadRequest(new { message = "Email and password are required" });
    }

    // Find user
    var user = await db.Users.FirstOrDefaultAsync(u => u.Email == request.Email);
    if (user == null)
    {
        return Results.Unauthorized();
    }

    // Verify password
    var hashedPassword = HashPassword(request.Password);
    if (user.PasswordHash != hashedPassword)
    {
        return Results.Unauthorized();
    }

    return Results.Ok(new 
    { 
        message = "Login successful", 
        user = new 
        { 
            id = user.Id, 
            username = user.Username, 
            email = user.Email 
        } 
    });
})
.WithName("Login")
.WithOpenApi();

app.Run();
