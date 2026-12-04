export type PeisarLiquidPlugin = (liquid:PeisarLiquid) => void;
/**
 * Which binding artifact the generated loader actually loaded: `'native'` for
 * a native addon, otherwise the `platformArchABI` of the WASI flavor. Every
 * flavor napi-rs can build is listed, because `NAPI_RS_NATIVE_LIBRARY_PATH`
 * can point the loader at a WASI artifact this package does not build itself.
 */
export declare const __napiBindingTarget: 'native' | 'wasm32-wasi' | 'wasm32-wasip1'

/**
 * A Liquid renderer that can be extended with JavaScript callbacks.
 *
 * Create an engine, optionally register custom behavior or partial sources,
 * then call [`render`](PeisarLiquid::render) with a template and JSON context.
 */
export declare class PeisarLiquid {
  /**
   * Creates an engine with the standard Liquid filters and tags.
   *
   * # Arguments
   *
   * * `include_priority` - Determines whether the partial loader or the
   *   filesystem is checked first when both are configured. Defaults to
   *   `LoaderFirst`.
   */
  constructor(includePriority?: "LoaderFirst" | "FileSystemFirst")
  /**
   * Registers a JavaScript callback as a Liquid filter.
   *
   * The callback receives the input value followed by an array of
   * positional arguments, and may return a value or a promise resolving to
   * a value. Registering the filter invalidates the parser and template
   * cache.
   *
   * # Arguments
   *
   * * `this` - Engine reference returned for chaining.
   * * `name` - Name used to invoke the filter in a Liquid template.
   * * `callback` - Function that transforms the input value.
   *
   * # Errors
   *
   * Returns an error if the callback cannot be converted to a
   * thread-safe function.
   */
  registerFilter(name: string, callback: (input:any,args:any[]) => Promise<any>): PeisarLiquid
  /**
   * Registers a JavaScript callback as a Liquid tag.
   *
   * The callback receives an array of evaluated tag arguments and may
   * return a string or a promise resolving to one. Registering the tag
   * invalidates the parser and template cache.
   *
   * # Arguments
   *
   * * `this` - Engine reference returned for chaining.
   * * `name` - Tag name used in Liquid templates.
   * * `callback` - Function that produces the tag's rendered output.
   *
   * # Errors
   *
   * Returns an error if the callback cannot be converted to a
   * thread-safe function.
   */
  registerTag(name: string, callback: (args:any[]) => Promise<string> | string): PeisarLiquid
  /**
   * Registers a JavaScript callback as a Liquid block.
   *
   * The callback receives the rendered block body and an array of evaluated
   * arguments, and may return a string or a promise resolving to one. The
   * closing tag is named `end{name}`. Registering the block invalidates the
   * parser and template cache.
   *
   * # Arguments
   *
   * * `this` - Engine reference returned for chaining.
   * * `name` - Opening block tag name.
   * * `callback` - Function that transforms the rendered body.
   *
   * # Errors
   *
   * Returns an error if the callback cannot be converted to a
   * thread-safe function.
   */
  registerBlock(name: string, callback: (body:string,args:any[]) => Promise<string> | string): PeisarLiquid
  /**
   * Sets the directory used to load partial templates from the filesystem.
   *
   * Partial names are resolved relative to this directory. If a custom
   * partial loader is also registered, the configured include priority
   * determines which source is tried first. This invalidates the parser and
   * template cache.
   *
   * # Arguments
   *
   * * `this` - Engine reference returned for chaining.
   * * `dir` - Filesystem directory containing partial templates.
   */
  setPartialsDir(dir: string): PeisarLiquid
  /**
   * Sets the directory used to load layout templates from the filesystem.
   *
   * Layout names are resolved relative to this directory. If a custom
   * layout loader is also registered, the layout priority determines which
   * source is tried first.
   *
   * # Arguments
   *
   * * `this` - Engine reference returned for chaining.
   * * `dir` - Filesystem directory containing layout templates.
   */
  setLayoutsDir(dir: string): PeisarLiquid
  /**
   * Sets the extensions tried when resolving layouts without an extension.
   *
   * Leading dots are removed from each extension. The default order is
   * `liquid`, then `html`. An empty list leaves no fallback extension.
   *
   * # Arguments
   *
   * * `this` - Engine reference returned for chaining.
   * * `extensions` - Extensions to try, in priority order.
   */
  setLayoutExtensions(extensions: Array<string>): PeisarLiquid
  /**
   * Sets the extensions tried when resolving partials without an extension.
   *
   * Leading dots are removed from each extension. The default order is
   * `liquid`, then `html`. Changing the extensions invalidates the parser
   * and template cache.
   *
   * # Arguments
   *
   * * `this` - Engine reference returned for chaining.
   * * `extensions` - Extensions to try, in priority order.
   */
  setPartialExtensions(extensions: Array<string>): PeisarLiquid
  /**
   * Registers a JavaScript callback to load partial templates.
   *
   * The callback receives a partial name and may resolve to the partial's
   * source text or `None` if it is not available. If a filesystem directory
   * is also configured, the include priority determines which source is
   * tried first. Registering the loader invalidates the parser and template
   * cache.
   *
   * # Arguments
   *
   * * `this` - Engine reference returned for chaining.
   * * `callback` - Async function that looks up partial source by name.
   *
   * # Errors
   *
   * Returns an error if the callback cannot be converted to a
   * thread-safe function.
   */
  registerPartialLoader(callback: (name:string) => Promise<string> | null | undefined): PeisarLiquid
  /**
   * Registers a JavaScript callback to load layout templates.
   *
   * The callback receives a layout name and may resolve to the layout's
   * source text or `None` if it is not available. If a filesystem directory
   * is also configured, the layout priority determines which source is
   * tried first.
   *
   * # Arguments
   *
   * * `this` - Engine reference returned for chaining.
   * * `callback` - Async function that looks up layout source by name.
   *
   * # Errors
   *
   * Returns an error if the callback cannot be converted to a
   * thread-safe function.
   */
  registerLayoutLoader(callback: (name:string) => Promise<string> | null | undefined): PeisarLiquid
  /**
   * Sets whether the loader or filesystem is tried first for layouts.
   *
   * The default is `LoaderFirst`.
   *
   * # Arguments
   *
   * * `this` - Engine reference returned for chaining.
   * * `priority` - Source to check first when both are configured.
   */
  setLayoutPriority(priority: "LoaderFirst" | "FileSystemFirst"): PeisarLiquid
  /**
   * Sets whether the loader or filesystem is tried first for partials.
   *
   * The default is `LoaderFirst`.
   *
   * # Arguments
   *
   * * `this` - Engine reference returned for chaining.
   * * `priority` - Source to check first when both are configured.
   */
  setPartialPriority(priority: "LoaderFirst" | "FileSystemFirst"): PeisarLiquid
  /**
   * Applies a plugin function to this engine and returns the engine.
   *
   * The plugin receives a reference to this engine and can register filters,
   * tags, blocks, or partial sources on it.
   *
   * # Arguments
   *
   * * `env` - JavaScript environment used to clone the engine reference.
   * * `this` - Engine reference passed to the plugin and returned afterward.
   * * `plugin` - Function that configures the engine.
   *
   * # Errors
   *
   * Returns an error if the engine reference cannot be cloned or the plugin
   * call fails.
   */
  use(plugin: PeisarLiquidPlugin): PeisarLiquid
  /**
   * Renders a Liquid template using the supplied JSON context.
   *
   * The parser is built lazily and reused until registrations change.
   * Parsed templates are cached by template source. Rendering runs on a
   * blocking worker thread.
   *
   * # Arguments
   *
   * * `template_str` - Liquid template source.
   * * `context` - JSON object providing the template's variables.
   *
   * # Errors
   *
   * Returns an error if the parser or template cannot be built, the context
   * cannot be converted, rendering fails, a synchronization lock is
   * poisoned, or the worker thread panics.
   */
  render(templateStr: string, context: Record<string,any>): Promise<string>
}

/**
 * Extracts YAML front matter or a leading `{% layout %}` tag from a template.
 *
 * If neither format is present, the complete source is returned as the body
 * with an empty front matter object.
 */
export declare function frontMatter(source: string): ParsedFrontmatter

/** File extensions supported when resolving templates from the filesystem. */
export declare const enum LiquidExtension {
  /** The `html` extension. */
  Html = 'Html',
  /** The `liquid` extension. */
  Liquid = 'Liquid',
}

/** Parsed front matter and the remaining template body. */
export interface ParsedFrontmatter {
  /** Layout name extracted from the front matter or leading layout tag. */
  layout?: string
  /** Template source with front matter or the layout tag removed. */
  body: string
  /** YAML front matter fields, excluding the `layout` field. */
  frontMatter: any
}

/** Parses YAML text and returns the result as a JavaScript-compatible value. */
export declare function parseYaml(yaml: string): any

/** Ordering used when resolving partial or layout template sources. */
export declare const enum SourcePriority {
  /** Check the custom JS partial loader first, then fall back to disk. */
  LoaderFirst = 'LoaderFirst',
  /** Check the local file system directory first, then fall back to the JS loader. */
  FileSystemFirst = 'FileSystemFirst',
}
