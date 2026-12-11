# Scorpicor Labs

A workspace for investigating software repositories, understanding their
architecture and rebuilding selected projects from scratch.

## Approach

1. Explore the original repository and understand its purpose.
2. Document its structure and how the main components work together.
3. Plan the rebuild in small, understandable steps.
4. Implement and verify each piece before moving on.
5. Record what we learn and the decisions we make.

## Repository Structure

Each investigated repository gets its own project folder:

    projects/
      <project-name>/
        README.md
        notes/
        app/

- **README.md** — project overview, source references and setup instructions.
- **notes/** — investigation findings, architecture and implementation decisions.
- **app/** — our implementation, dependencies and tests.

Each project manages its own dependencies and development commands.

## Source References

Project notes record the original repository URL and reviewed commit so findings
can be traced to a specific version.

## Attribution

Original projects and dependencies retain their respective licences. Reused code
and assets must preserve the required attribution and licence notices.