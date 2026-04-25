# Folder Structure Templates

Use these as starting points based on the user's stack. Adapt as needed.

---

## Python (general / library)
```
<project>/
├── src/
│   └── <package>/
│       └── __init__.py
├── tests/
│   └── __init__.py
├── docs/
├── scripts/
├── README.md
├── .gitignore
├── .editorconfig
├── pyproject.toml        # or setup.py / setup.cfg
├── requirements.txt
└── requirements-dev.txt
```

## Python (FastAPI / web service)
```
<project>/
├── app/
│   ├── api/
│   │   └── routes/
│   ├── core/
│   ├── models/
│   ├── services/
│   └── main.py
├── tests/
├── scripts/
├── Dockerfile
├── docker-compose.yml
├── README.md
├── .gitignore
└── requirements.txt
```

## Node.js / JavaScript (general)
```
<project>/
├── src/
│   ├── index.js
│   └── lib/
├── tests/
├── scripts/
├── README.md
├── .gitignore
├── .editorconfig
├── package.json
└── .nvmrc
```

## TypeScript (Node / backend)
```
<project>/
├── src/
│   ├── index.ts
│   ├── lib/
│   └── types/
├── tests/
├── dist/           # gitignored
├── scripts/
├── README.md
├── .gitignore
├── .editorconfig
├── tsconfig.json
└── package.json
```

## React / Frontend
```
<project>/
├── public/
├── src/
│   ├── components/
│   ├── pages/
│   ├── hooks/
│   ├── utils/
│   ├── styles/
│   └── main.tsx
├── tests/
├── README.md
├── .gitignore
├── .editorconfig
├── index.html
├── vite.config.ts    # or next.config.js
└── package.json
```

## Go
```
<project>/
├── cmd/
│   └── <app>/
│       └── main.go
├── internal/
│   ├── handlers/
│   ├── models/
│   └── services/
├── pkg/
├── tests/
├── scripts/
├── README.md
├── .gitignore
├── .editorconfig
└── go.mod
```

## Rust
```
<project>/
├── src/
│   ├── main.rs       # or lib.rs for a library
│   └── lib.rs
├── tests/
├── benches/
├── examples/
├── README.md
├── .gitignore
├── .editorconfig
└── Cargo.toml
```

## C# / .NET
> C# / .NET has multiple project types. See `references/dotnet-preset.md` for all templates
> (Console, ASP.NET Core Web API, Class Library). Ask the user which type they need before scaffolding.

## Unity
> Unity projects already have their own structure. Do not scaffold a full project.
> See `references/unity-preset.md` for the full Unity setup guide — folder creation,
> .gitignore, and CODEBASE.md additions.

## Generic / Mixed / Unknown
```
<project>/
├── src/
├── tests/
├── docs/
├── scripts/
├── README.md
├── .gitignore
└── .editorconfig
```
