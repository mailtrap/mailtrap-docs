# Mailtrap Documentation

Official documentation for [Mailtrap](https://mailtrap.io) — Email Delivery Platform for individuals and businesses to test, send, and control email infrastructure in one place.

**Live docs:** [docs.mailtrap.io](https://docs.mailtrap.io)

## Repository Structure

This repository contains three documentation spaces:

| Directory | Description |
|-----------|-------------|
| `documentation/` | Product documentation — setup guides, features, email sending, sandbox testing |
| `api-docs/` | API reference — endpoints, SDKs, authentication, code examples |
| `guides-and-tips/` | How-to guides — DNS setup, integrations, migration guides |

## Technology

Documentation is built with [GitBook](https://www.gitbook.com/) and synced via GitBook's GitHub integration.

## Contributing

We welcome contributions to improve our documentation.

### Making Changes

1. Fork this repository
2. Create a branch for your changes
3. Make your edits following the formatting guidelines below
4. Submit a pull request

### Formatting Guidelines

- Use YAML frontmatter for page titles and descriptions
- Follow GitBook markdown syntax for special blocks (hints, tabs, code)
- Place images in the `.gitbook/assets/` directory within the relevant space
- Update `SUMMARY.md` when adding new pages

### Local Preview

Changes are previewed through GitBook's integration. For immediate feedback, you can view rendered markdown in any markdown editor.

## Resources

- [Mailtrap Website](https://mailtrap.io)
- [Mailtrap Blog](https://mailtrap.io/blog)
- [API Documentation](https://docs.mailtrap.io/api-docs)

## License

This documentation is licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

## EU API docs

`api-docs-eu/` is the Developers space for accounts in the EU region. It is generated from `api-docs/`: EU hosts,
the `-eu` OpenAPI specs, links to `/developers/eu`, and only the code examples that name the API host (cURL). Edit
`api-docs/` only, then regenerate and commit the result:

```bash
node scripts/build-eu-api-docs.mjs
```

CI fails a pull request when `api-docs-eu/` does not match the generator's output. Pushes to `main` that skip a pull
request, such as edits made in the GitBook editor, get `api-docs-eu/` regenerated and committed by CI instead, so edits
made in the EU space itself are overwritten.
