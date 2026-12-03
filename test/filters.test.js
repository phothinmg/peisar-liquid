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
      write_json("specs/results/node-js/filters/passed/base.json", passed);
    }
    if (failed.length > 0) {
      write_json("specs/results/node-js/filters/failed/base.json", failed);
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
      write_json("specs/results/node-js/filters/passed/longer.json", passed);
    }
    if (failed.length > 0) {
      write_json("specs/results/node-js/filters/failed/longer.json", failed);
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
      write_json("specs/results/node-js/filters/passed/nil_empty.json", passed);
    }
    if (failed.length > 0) {
      write_json("specs/results/node-js/filters/failed/nil_empty.json", failed);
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
      write_json("specs/results/node-js/filters/passed/mixed.json", passed);
    }
    if (failed.length > 0) {
      write_json("specs/results/node-js/filters/failed/mixed.json", failed);
    }
  });
});
