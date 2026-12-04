<div align="center">
  <img src="https://peisar.suseejs.org/peisar.svg" width="128" height="128" alt="Peisar" />
  <h1>Peisar Liquid</h1>
  <p>A Rust-backed Liquid template engine for Node.js</p>
</div>

Peisar Liquid provides JavaScript and TypeScript bindings for
[liquid-rust](https://github.com/cobalt-org/liquid-rust). It includes the
standard Liquid filters and tags, with APIs for custom filters, tags, blocks,
partials, and layouts.

## Installation

```sh
npm install peisar-liquid
```

## Quick start

```js
import { PeisarLiquid } from "peisar-liquid";

const liquid = new PeisarLiquid();
const html = await liquid.render("Hello, {{ name }}!", { name: "world" });

console.log(html); // Hello, world!
```

`render` accepts a Liquid template string and a JSON-compatible context object,
and returns a promise that resolves to the rendered string. Parsing and render
errors are reported as rejected promises.

## Custom filters, tags, and blocks

Register JavaScript callbacks to add custom Liquid behavior. Registration
methods return the engine, so they can be chained.

```js
const liquid = new PeisarLiquid();

liquid
  .registerFilter("shout", async (input) => String(input).toUpperCase())
  .registerTag("greeting", () => "Hello from a custom tag!")
  .registerBlock("surround", (body, args) => `${args[0]}${body}${args[0]}`);

const output = await liquid.render(
  '{% greeting %} {% surround "[" %}text{% endsurround %} {{ "hello" | shout }}',
  {},
);
```

Filter callbacks receive `(input, args)` and return a promise resolving to a
value. Tag callbacks receive evaluated positional arguments and return a
string or promise. Block callbacks receive `(renderedBody, args)` and return a
string or promise; a block named `surround` uses `{% endsurround %}` as its
closing tag.

## Partials and layouts

Partials can be loaded from a directory, a JavaScript callback, or both. The
default file extensions are `.liquid` and `.html`, in that order. Include a
partial in a template with Liquid's `include` tag:

```js
const liquid = new PeisarLiquid()
  .registerPartialLoader(async (name) => {
    if (name === "welcome") return "Welcome, {{ name }}!";
    return null;
  });

const output = await liquid.render(
  '{% include "welcome" %}',
  { name: "Ada" },
);
```

Use `setPartialsDir(dir)` for filesystem partials. Layout templates can be
configured similarly with `setLayoutsDir(dir)` or `registerLayoutLoader(fn)`.
Templates may select a layout using YAML front matter:

```liquid
---
layout: default
title: Home
---
<h1>{{ page.title }}</h1>
```

Front-matter properties are available under `page` while rendering. Layouts
and partials can use either a filesystem directory, an asynchronous loader, or
both. When both sources are configured, `LoaderFirst` (the default) and
`FileSystemFirst` determine which is checked first. Layout and partial search
priorities can also be set independently with `setLayoutPriority` and
`setPartialPriority`.

## YAML and front matter helpers

The package also exports helpers for working with YAML and template metadata:

```js
import { frontMatter, parseYaml } from "@peisar/peisar-liquid";

const values = parseYaml("name: Ada\n");
const parsed = frontMatter("---\nlayout: default\ntitle: Home\n---\n<h1>Hi</h1>");

console.log(values.name); // Ada
console.log(parsed.layout); // default
console.log(parsed.frontMatter.title); // Home
console.log(parsed.body); // <h1>Hi</h1>
```

`frontMatter(source)` supports YAML front matter and a leading
`{% layout "name" %}` tag. If neither is present, it returns the original
source as `body`, no layout, and an empty `frontMatter` object.

## API overview

- `new PeisarLiquid(includePriority?)` — create a renderer. The optional
  priority is `"LoaderFirst"` or `"FileSystemFirst"`.
- `render(template, context)` — render a template asynchronously.
- `registerFilter(name, callback)`, `registerTag(name, callback)`, and
  `registerBlock(name, callback)` — register JavaScript-backed Liquid
  extensions.
- `registerPartialLoader(callback)` and `registerLayoutLoader(callback)` —
  register asynchronous source loaders. Return `null` or `undefined` when a
  name is not handled.
- `setPartialsDir(dir)` and `setLayoutsDir(dir)` — set filesystem source
  directories.
- `setPartialExtensions(extensions)` and `setLayoutExtensions(extensions)` —
  configure extensions tried for names without an extension.
- `setPartialPriority(priority)` and `setLayoutPriority(priority)` — configure
  source lookup order.
- `use(plugin)` — apply a plugin function that configures the renderer.
- `parseYaml(yaml)` and `frontMatter(source)` — parse YAML or extract template
  metadata.

TypeScript declarations are included with the package.

## Development

This repository contains the Rust library and its Node.js bindings.

```sh
cargo test
npm test
```

`npm test` builds the Node.js native addon before running its tests. The
project uses [N-API-RS](https://napi.rs/) to build native bindings for the
platforms listed in [`napi.config.json`](./napi.config.json).

## License

Apache-2.0. See [LICENSE](./LICENSE).
