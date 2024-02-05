# Timsoft support website

Public interface of the **Timsoft support website** project.
Created by **Tekru Technologies** (Tunisia).

## Installation

Make sure you have [Node.js](https://nodejs.org/).
Use the package manager [Yarn](https://yarnpkg.com/) to install Portal frontend.

```bash
yarn install
yarn dev
```

Your app should now be running on [localhost:3000](http://localhost:3000).

### GraphQL

This interface interacts with the [WP Graphql](https://www.wpgraphql.com/)

### ENV Variables

| Variable name     | Description                                                |
| ----------------- | ---------------------------------------------------------- |
| SITE_URL          | Public website URL for sitemap.xml                         |
| ANALYZE           | True if you want withBundleAnalyzer to analyze bundle size |
| MAILCHIMP_API_KEY | Send in Blue API Key                                       |
| MAILCHIMP_LIST_ID | List id for new subscribers                                |
| MYSQL_HOST        | MySQL host for leads insertion                             |
| MYSQL_USER        | MySQL user for leads insertion                             |
| MYSQL_PASSWORD    | MySQL password for leads insertion                         |
| MYSQL_DB          | MySQL db for leads insertion                               |

#### What other .env files can be used?

.env: Default
.env.staging for Staging environment
.env.production for Production environment

_In general the fine name is .env.[$environment]_

## Deploy on Tekru

Deployment is done manually on the Tekru servers.
After a git pull on the server, devOps need to execute this set of commands

```bash
docker build . -t oigc-website
docker image prune -f
```

## Authors

**Mohamed Kharrat** - kharrat.m [at] tekru.net

## License

Private code owned by **Tekru Technologies Inc**
