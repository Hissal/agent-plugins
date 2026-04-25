# C# / .NET Preset

Use this reference when the user selects C# or .NET as their stack.

---

## Step 0 — Ask the Project Type

Before scaffolding, ask:

> "What type of .NET project is this?"
> - Console app / CLI tool
> - ASP.NET Core Web API
> - Class library / NuGet package

Then use the matching template below.

---

## .gitignore

Run this in the project root instead of maintaining a manual template — it generates the official up-to-date .gitignore for .NET:

```bash
dotnet new gitignore
```

---

## Project Types

---

### Console App / CLI Tool

```
<project>/
├── src/
│   └── <ProjectName>/
│       ├── <ProjectName>.csproj
│       ├── Program.cs
│       └── Commands/
├── tests/
│   └── <ProjectName>.Tests/
│       ├── <ProjectName>.Tests.csproj
│       └── ProgramTests.cs
├── <ProjectName>.sln
├── README.md
├── .gitignore
├── .editorconfig
└── global.json             # pin .NET SDK version
```

**`global.json`**
```json
{
  "sdk": {
    "version": "8.0.0",
    "rollForward": "latestMinor"
  }
}
```

---

### ASP.NET Core Web API

```
<project>/
├── src/
│   └── <ProjectName>.Api/
│       ├── <ProjectName>.Api.csproj
│       ├── Program.cs
│       ├── Controllers/
│       ├── Models/
│       ├── Services/
│       ├── Middleware/
│       ├── appsettings.json
│       └── appsettings.Development.json   # gitignored
├── tests/
│   ├── <ProjectName>.UnitTests/
│   │   └── <ProjectName>.UnitTests.csproj
│   └── <ProjectName>.IntegrationTests/
│       └── <ProjectName>.IntegrationTests.csproj
├── <ProjectName>.sln
├── README.md
├── .gitignore
├── .editorconfig
├── global.json
└── Dockerfile              # optional
```

**`appsettings.json`** (committed — no secrets)
```json
{
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  },
  "AllowedHosts": "*"
}
```

---

### Class Library / NuGet Package

```
<project>/
├── src/
│   └── <LibraryName>/
│       ├── <LibraryName>.csproj
│       └── <LibraryName>.cs
├── tests/
│   └── <LibraryName>.Tests/
│       ├── <LibraryName>.Tests.csproj
│       └── <LibraryName>Tests.cs
├── samples/                # optional usage examples
│   └── <LibraryName>.Sample/
│       └── <LibraryName>.Sample.csproj
├── <LibraryName>.sln
├── README.md
├── CHANGELOG.md
├── .gitignore
├── .editorconfig
├── global.json
└── Directory.Build.props   # shared MSBuild props across all projects
```

**`Directory.Build.props`** (shared package metadata)
```xml
<Project>
  <PropertyGroup>
    <Authors>TODO</Authors>
    <Company>TODO</Company>
    <PackageLicenseExpression>MIT</PackageLicenseExpression>
    <RepositoryUrl>TODO</RepositoryUrl>
    <Nullable>enable</Nullable>
    <ImplicitUsings>enable</ImplicitUsings>
    <TreatWarningsAsErrors>true</TreatWarningsAsErrors>
  </PropertyGroup>
</Project>
```

---

## .editorconfig (C#-specific additions)

Append these rules to the standard `.editorconfig`:

```ini
[*.cs]
indent_size = 4
csharp_new_line_before_open_brace = all
csharp_indent_labels = one_less_than_current
csharp_prefer_braces = true:warning
dotnet_sort_system_directives_first = true
dotnet_separate_import_directive_groups = false
```

---

## CODEBASE.md — C# / .NET Section

Add under `## Stack`:

```markdown
**Runtime:** .NET 8 (see `global.json`)
**Language:** C# 12
**Test framework:** xUnit
**Key conventions:** nullable reference types enabled, implicit usings enabled, warnings as errors
```
