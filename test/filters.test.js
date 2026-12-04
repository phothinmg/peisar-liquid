const { describe, it } = require("node:test");
const assert = require("assert");
const { PeisarLiquid, parseYaml } = require("./peisar_liquid");
const path = require("path");
const fs = require("fs");

/**
 * @typedef LiquidFilterTest
 * @property {string} name
 * @property {string} template
 * @property {Record<string,any>} environment
 * @property {string} expected
 * @property {number} complexity
 * @property {string} hint
 */

/**
 * @typedef FilterResult
 * @property {string} name
 * @property {string} template
 * @property {string} expected
 * @property {number} complexity
 * @property {string} hint
 * @property {string} [error]
 */

/**
 *
 * @param {string} file
 * @returns {LiquidFilterTest[]}
 */
function getSpec(file) {
  const filePath = path.resolve(__dirname, `../${file}`);
  const txt = fs.readFileSync(filePath, "utf8");
  return parseYaml(txt);
}
/**
 *
 * @param {string} file
 * @param {string} content
 */
function write_json(file, content) {
  const filePath = path.resolve(__dirname, `../${file}`);
  fs.writeFileSync(filePath, JSON.stringify(content, null, 2));
}

describe("Tests for liquid filters", () => {
  it("Test for basic filter", async () => {
    const passed = [];
    const failed = [];
    const specs = getSpec("specs/filters-spec/basic.yml");
    const liquid = new PeisarLiquid("LoaderFirst");
    for (const spec of specs) {
      /**
       * @type {FilterResult}
       */
      let obj = {
        name: spec.name,
        template: spec.template,
        expected: spec.expected,
        complexity: spec.complexity,
        hint: spec.hint,
      };
      try {
        const actual = await liquid.render(spec.template, spec.environment);
        if (spec.expected === actual) {
          passed.push(obj);
          assert.deepEqual(spec.expected, actual);
        } else {
          failed.push(obj);
          assert.notDeepEqual(spec.expected, actual);
        }
      } catch (error) {
        assert.ok(error instanceof Error, "Expected render to throw an Error");
        obj.error = error.message;
        failed.push(obj);
      }
    }
    if (passed.length > 0) {
      write_json("results/node-js/filters_base_passed.json", passed);
    }
    if (failed.length > 0) {
      write_json("results/node-js/filters_base_failed.json", failed);
    }
  });
  it("Test for longer filter", async () => {
    const passed = [];
    const failed = [];
    const specs = getSpec("specs/filters-spec/longer.yml");
    const liquid = new PeisarLiquid("LoaderFirst");
    for (const spec of specs) {
      /**
       * @type {FilterResult}
       */
      let obj = {
        name: spec.name,
        template: spec.template,
        expected: spec.expected,
        complexity: spec.complexity,
        hint: spec.hint,
      };
      try {
        const actual = await liquid.render(spec.template, spec.environment);
        if (spec.expected === actual) {
          passed.push(obj);
          assert.deepEqual(spec.expected, actual);
        } else {
          failed.push(obj);
          assert.notDeepEqual(spec.expected, actual);
        }
      } catch (error) {
        assert.ok(error instanceof Error, "Expected render to throw an Error");
        obj.error = error.message;
        failed.push(obj);
      }
    }
    if (passed.length > 0) {
      write_json("results/node-js/filters_longer_passed.json", passed);
    }
    if (failed.length > 0) {
      write_json("results/node-js/filters_longer_failed.json", failed);
    }
  });
  it("Test for Null or Empty filter", async () => {
    const passed = [];
    const failed = [];
    const specs = getSpec("specs/filters-spec/nil_empty.yml");
    const liquid = new PeisarLiquid("LoaderFirst");
    for (const spec of specs) {
      /**
       * @type {FilterResult}
       */
      let obj = {
        name: spec.name,
        template: spec.template,
        expected: spec.expected,
        complexity: spec.complexity,
        hint: spec.hint,
      };
      try {
        const actual = await liquid.render(spec.template, spec.environment);
        if (spec.expected === actual) {
          passed.push(obj);
          assert.deepEqual(spec.expected, actual);
        } else {
          failed.push(obj);
          assert.notDeepEqual(spec.expected, actual);
        }
      } catch (error) {
        assert.ok(error instanceof Error, "Expected render to throw an Error");
        obj.error = error.message;
        failed.push(obj);
      }
    }
    if (passed.length > 0) {
      write_json("results/node-js/filters_nil_empty_passed.json", passed);
    }
    if (failed.length > 0) {
      write_json("results/node-js/filters_nil_empty_failed.json", failed);
    }
  });
  it("Test for mixed filter", async () => {
    const passed = [];
    const failed = [];
    const specs = getSpec("specs/filters-spec/mixed.yml");
    const liquid = new PeisarLiquid("LoaderFirst");
    for (const spec of specs) {
      /**
       * @type {FilterResult}
       */
      let obj = {
        name: spec.name,
        template: spec.template,
        expected: spec.expected,
        complexity: spec.complexity,
        hint: spec.hint,
      };
      try {
        const actual = await liquid.render(spec.template, spec.environment);
        if (spec.expected === actual) {
          passed.push(obj);
          assert.deepEqual(spec.expected, actual);
        } else {
          failed.push(obj);
          assert.notDeepEqual(spec.expected, actual);
        }
      } catch (error) {
        assert.ok(error instanceof Error, "Expected render to throw an Error");
        obj.error = error.message;
        failed.push(obj);
      }
    }
    if (passed.length > 0) {
      write_json("results/node-js/filters_mixed_passed.json", passed);
    }
    if (failed.length > 0) {
      write_json("results/node-js/filters_mixed_failed.json", failed);
    }
  });
  it("Test for date filter 1", async () => {
    const passed = [];
    const failed = [];
    const specs = getSpec("specs/date_filter.yml");
    const liquid = new PeisarLiquid("LoaderFirst");
    for (const spec of specs) {
      /**
       * @type {FilterResult}
       */
      let obj = {
        name: spec.name,
        template: spec.template,
        expected: spec.expected,
        complexity: spec.complexity,
        hint: spec.hint,
      };
      try {
        const actual = await liquid.render(spec.template, {});
        if (spec.expected === actual) {
          passed.push(obj);
          assert.deepEqual(spec.expected, actual);
        } else {
          failed.push(obj);
          assert.notDeepEqual(spec.expected, actual);
        }
      } catch (error) {
        assert.ok(error instanceof Error, "Expected render to throw an Error");
        obj.error = error.message;
        failed.push(obj);
      }
    }
    if (passed.length > 0) {
      write_json("results/node-js/date_filters_passed.json", passed);
    }
    if (failed.length > 0) {
      write_json("results/node-js/date_filters_failed.json", failed);
    }
  });
  it("Test for date filter 2", async () => {
    const passed = [];
    const failed = [];
    const specs = getSpec("specs/date_filter_2.yml");
    const liquid = new PeisarLiquid("LoaderFirst");
    for (const spec of specs) {
      /**
       * @type {FilterResult}
       */
      let obj = {
        name: spec.name,
        template: spec.template,
        expected: spec.expected_pattern,
        complexity: spec.complexity,
        hint: spec.hint,
      };
      try {
        const actual = await liquid.render(spec.template, {});
        if (spec.expected_pattern === actual) {
          passed.push(obj);
          assert.deepEqual(spec.expected_pattern, actual);
        } else {
          failed.push(obj);
          assert.notDeepEqual(spec.expected_pattern, actual);
        }
      } catch (error) {
        assert.ok(error instanceof Error, "Expected render to throw an Error");
        obj.error = error.message;
        failed.push(obj);
      }
    }
    if (passed.length > 0) {
      write_json("results/node-js/date_filters_passed_2.json", passed);
    }
    if (failed.length > 0) {
      write_json("results/node-js/date_filters_failed_2.json", failed);
    }
  });
});
