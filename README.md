# HAS-Website
Official website source code for Hilmi Abu Sham – portfolio, projects, and professional profile.

## Development

Install dependencies from the committed npm lockfile:

```sh
npm ci
npm start
```

## Quality checks

```sh
npm test -- --watchAll=false
npm run check-data
npm run build
```

## Project documentation

- [Design system](DESIGN_SYSTEM.md)
- [Quick start](QUICK_START.md)
- [Testing guide](TESTING_GUIDE.md)
- [Security hardening](SECURITY_HARDENING_GUIDE.md)
- [Performance guide](PERFORMANCE_GUIDE.md)

## Configuration

Use environment templates as references only. Do not commit real credentials. The existing tracked public build flag in `.env` is preserved; use ignored local files for machine-specific overrides. Client-side variables are not suitable for server credentials.
