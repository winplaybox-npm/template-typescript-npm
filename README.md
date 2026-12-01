# my-package

[![CI](https://github.com/winplaybox-npm/my-package/actions/workflows/ci.yml/badge.svg)](https://github.com/winplaybox-npm/my-package/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/my-package.svg)](https://www.npmjs.com/package/my-package)

One-sentence description of what the package does and why it exists.

## Install

```sh
npm install my-package
```

## Usage

```ts
import { greet } from 'my-package';

greet('world'); // 'Hello, world!'
```

## API

Document every public function or type, its parameters, return value and errors.

## Development

```sh
npm install
npm run lint
npm run typescript
npm test
npm pack --dry-run
```

## Releasing

Update the version and `CHANGELOG.md`, then create a GitHub release `vX.Y.Z`. `publish.yml` publishes to npm with provenance through trusted publishing. A push to `main` that changes code also publishes a patch release.

## License

MIT
