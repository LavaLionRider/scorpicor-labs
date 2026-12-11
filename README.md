# Scorpicor Labs

A place to investigate software repositories and rebuild selected ideas one step
at a time. Each project keeps its source references, learning notes and independent
implementation together.

## Projects

| Project | What we are learning | Current step |
| --- | --- | --- |
| [Tessl Carnival](projects/tessl-carnival/README.md) | Game interfaces, registries, canvas applications and agent development workflows | 1: game contract and registry |

```text
projects/
  <project-name>/
    README.md       Source, scope and progress
    notes/          Investigation, decisions and step walkthroughs
    app/            Implementation, dependencies and tests
```

Projects have separate package files and lockfiles. Run their commands from the
project's `app/` directory. This repository does not yet use npm workspaces.

Start with the [carnival project](projects/tessl-carnival/README.md).
