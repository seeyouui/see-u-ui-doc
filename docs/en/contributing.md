---
layout: doc
outline: deep
title: Contribution Guide
titleTemplate: SeeYouUI - Contribution Guide
description: SeeYouUI Component Library Contribution Guide
iframeSrc: /pages/index/index
---

# Contribution Guide

> Thank you for your interest in contributing to SeeYouUI. Please take a few minutes to read through this guide before submitting an Issue or a Pull Request.

## Branch Management

Create a working branch from `main` in each affected repository and open a pull request against `main`. Link related pull requests and include your verification steps.

## New Features

Describe the problem and the proposed API in an issue. For a new component, include a working example, tests, and documentation in both languages.

## About Bugs

Include the platform, SeeYouUI version or Git commit, reproduction steps, and the expected and actual results. A small reproducible example makes it easier to test a fix.

## First-time Contribution

If you are not yet sure how to submit a Pull Request on GitHub, you can read the following article to learn: [How to Gracefully Contribute Code on GitHub](https://gmhlovedm.github.io/blog/2-github-pr/en)

## Our Development Workflow

Edit components in [see-u-ui](https://github.com/seeyouui/see-u-ui) under `uni_modules/see-u-ui`. The CLI’s `src` and the npm builder’s `upstream` are Git submodules. Each gitlink records a specific source commit. After pulling an update, run `pnpm run prepare` in that repository to check for local changes and verify the pinned revision.

For a fresh checkout, run these commands from the parent directory.

```sh
git clone --recurse-submodules https://github.com/seeyouui/see-u-ui-cli.git
git clone --recurse-submodules https://github.com/seeyouui/see-u-ui-npm.git

cd see-u-ui-cli
pnpm install --frozen-lockfile
pnpm build:h5
pnpm build:mp-weixin

cd ../see-u-ui-npm
pnpm install --frozen-lockfile
pnpm build
pnpm pack
```

The npm build generates `src` from the pinned source and writes bundles and declarations to `dist`. `pnpm pack` creates a local archive. Publishing to npm or the DCloud marketplace is a separate release step.

- In [see-u-ui-project](https://github.com/seeyouui/see-u-ui-project), run `npm ci` to install the published version from the lockfile.
- In [see-u-ui-doc](https://github.com/seeyouui/see-u-ui-doc), run `pnpm install --frozen-lockfile` and `pnpm docs:build`.
- Check out [see-u-ui-mcp](https://github.com/seeyouui/see-u-ui-mcp) next to `see-u-ui`. After regenerating the source registry, run `pnpm install --frozen-lockfile`, `pnpm sync` and `pnpm test` in the MCP repository.

## Local Checks

Before opening a PR, run these checks from the root of the [see-u-ui](https://github.com/seeyouui/see-u-ui) repository. CI also runs them on every PR:

```bash
pnpm install --frozen-lockfile
pnpm lint:check     # ESLint
pnpm format:check   # Prettier
pnpm typecheck      # vue-tsc (uni_modules/see-u-ui library)
pnpm typecheck:all  # pages and tests
pnpm test:run       # unit tests (H5 conditional-compilation branch)
pnpm test:mp        # WeChat mini-program branch tests (tests/mp)
pnpm ai:check       # after changing component props / meta, make sure registry / web-types / llms artifacts are regenerated
```

When changing a component API, update its metadata and both language versions of the docs. Run `pnpm ai:gen` in the source repository before `pnpm ai:check`, inspect the generated changes and sync the MCP registry.

## Join the Community

If your contribution level is significant and you wish to participate in maintenance work alongside the SeeYouUI team, you can [apply to become a community collaborator](mailto:GmhLovEDM@gmail.com).

You can also learn about the current main collaborators in [About Us](./about.md).
