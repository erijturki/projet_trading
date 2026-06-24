# TimDesk Staff app

Frontend app for the timDesk Staff App.
Created by **Erij Turki**.

## Installation

Make sure you have [Node.js](https://nodejs.org/).
Use the package manager [Yarn](https://yarnpkg.com/) to install packages.

```bash
yarn install
yarn dev
```

Your app should now be running on [localhost:3000](http://localhost:3000).

### ENV Variables

| Variable name           | Description                                                |
| ----------------------- | ---------------------------------------------------------- |
| NEXT_PUBLIC_PUBLIC_URL  | Public website URL for sitemap.xml                         |
| NEXT_PUBLIC_GQL_API_URL | GraphQL API URL                                            |
| ANALYZE                 | True if you want withBundleAnalyzer to analyze bundle size |
| SENTRY_DSN              | Sentry DSN                                                 |

#### What other .env files can be used?

.env: Default
.env.staging for Staging environment
.env.production for Production environment

_In general the fine name is .env.[$environment]_

## Deploy

Deployment is done manually.
After a git pull on the server, devOps need to execute this set of commands

```bash
docker build . -t timdesk-staff-app
docker image prune -f
```

## Authors

**Erij Turki** - erijturki432 [at] gmail.com

## License

Private code owned by **Erij Turki**
