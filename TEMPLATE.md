# Using this template

This repository is the winplaybox-npm template for **TypeScript / npm** packages. Create a new repository from it under the `winplaybox-npm` organization:

```sh
gh repo create winplaybox-npm/<repo> --public --template winplaybox-npm/template-typescript-npm
```

The publish workflow does nothing in the template itself. It only runs once the repository is created from the template.

## Checklist

1. Check the package name is free: `npm view <name>` must return 404. If the name is taken, use the `@winplaybox/` scope.
2. Replace every `my-package` / `myPackage` placeholder: `grep -rn "my-package\|myPackage" .`
   Files: `package.json`, `README.md`, `src/index.ts`, `test/index.test.ts`.
3. Write the README description, usage and API sections, and the first `CHANGELOG.md` entry.
4. Replace the example code and tests with the real package.
5. Enable vulnerability alerts and private vulnerability reporting:
   `gh api -X PUT repos/winplaybox-npm/<repo>/vulnerability-alerts` and
   `gh api -X PUT repos/winplaybox-npm/<repo>/private-vulnerability-reporting`
6. Set the repo description, topics and homepage (the registry page).
1. Push `main`. The first publish must be done once by hand (`npm publish --access public --provenance=false`), because npm only allows a trusted publisher on an existing package.
2. On npmjs.com add the trusted publisher: GitHub Actions, organization `winplaybox-npm`, repository `<repo>`, workflow `publish.yml`.
Delete this file once the checklist is done.
