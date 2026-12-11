import * as assert from "assert";
import * as path from "path";
import { getClassMetadata } from "../data/classMetadata";
import { getColorHex } from "../data/colorPalette";
import { ClassRepository } from "../data/classRepository";
import {
  extractClassContext,
  isInsideClassAttribute,
} from "../utils/classContext";

suite("Bootstrap 5 IntelliSense Unit Tests", () => {
  suite("classContext", () => {
    test("detects standard HTML double-quoted class attribute", () => {
      const ctx = extractClassContext('<div class="d-flex justify-');
      assert.ok(ctx);
      assert.strictEqual(ctx.currentWord, "justify-");
      assert.ok(ctx.usedClasses.has("d-flex"));
      assert.strictEqual(ctx.usedClasses.has("justify-"), false);
    });

    test("detects trailing space inside class attribute", () => {
      const ctx = extractClassContext('<div class="row g-3 ');
      assert.ok(ctx);
      assert.strictEqual(ctx.currentWord, "");
      assert.ok(ctx.usedClasses.has("row"));
      assert.ok(ctx.usedClasses.has("g-3"));
    });

    test("detects React className with single quotes", () => {
      const ctx = extractClassContext("<button className='btn btn-pr");
      assert.ok(ctx);
      assert.strictEqual(ctx.currentWord, "btn-pr");
      assert.ok(ctx.usedClasses.has("btn"));
    });

    test("detects multi-line class attributes", () => {
      const text = `<div class="container\n  d-flex\n  align-`;
      const ctx = extractClassContext(text);
      assert.ok(ctx);
      assert.strictEqual(ctx.currentWord, "align-");
      assert.ok(ctx.usedClasses.has("container"));
      assert.ok(ctx.usedClasses.has("d-flex"));
    });

    test("detects PHP escaped quotes inside strings", () => {
      const ctx = extractClassContext('echo "<div class=\\"alert alert-');
      assert.ok(ctx);
      assert.strictEqual(ctx.currentWord, "alert-");
      assert.ok(ctx.usedClasses.has("alert"));
    });

    test("detects JSX template literal className", () => {
      const ctx = extractClassContext(
        "<div className={`card ${isDark ? 'bg-dark' : ''} shadow-"
      );
      assert.ok(ctx);
      assert.strictEqual(ctx.currentWord, "shadow-");
      assert.ok(ctx.usedClasses.has("card"));
    });

    test("does not trigger inside raw JS expression in template literal", () => {
      const ctx = extractClassContext("<div className={`card ${isDark");
      assert.strictEqual(ctx, undefined);
    });

    test("detects quoted string inside template literal expression", () => {
      const ctx = extractClassContext(
        "<div className={`card ${isDark ? 'bg-da"
      );
      assert.ok(ctx);
      assert.strictEqual(ctx.currentWord, "bg-da");
      assert.ok(ctx.usedClasses.has("card"));
    });

    test("detects clsx / classNames / cn helpers", () => {
      const ctx = extractClassContext('const c = clsx("btn", "btn-out');
      assert.ok(ctx);
      assert.strictEqual(ctx.currentWord, "btn-out");
    });

    test("returns undefined outside class attributes", () => {
      assert.strictEqual(
        extractClassContext('<div id="container" data-name="row'),
        undefined
      );
      assert.strictEqual(
        isInsideClassAttribute('const row = "active'),
        false
      );
    });

    test("isInsideClassAttribute returns true before hovered class word", () => {
      assert.strictEqual(
        isInsideClassAttribute('<div class="d-flex '),
        true
      );
    });
  });

  suite("colorPalette", () => {
    test("resolves core semantic colors", () => {
      assert.strictEqual(getColorHex("bg-primary"), "#0d6efd");
      assert.strictEqual(getColorHex("text-danger"), "#dc3545");
      assert.strictEqual(getColorHex("btn-outline-success"), "#198754");
      assert.strictEqual(getColorHex("text-bg-dark"), "#212529");
    });

    test("resolves Bootstrap 5.3 subtle and emphasis colors", () => {
      assert.strictEqual(getColorHex("bg-primary-subtle"), "#cfe2ff");
      assert.strictEqual(getColorHex("text-success-emphasis"), "#0a3622");
      assert.strictEqual(getColorHex("text-body-secondary"), "#6c757d");
    });

    test("returns undefined for non-color classes", () => {
      assert.strictEqual(getColorHex("d-flex"), undefined);
      assert.strictEqual(getColorHex("col-md-6"), undefined);
      assert.strictEqual(getColorHex("btn-lg"), undefined);
      assert.strictEqual(getColorHex("modal-body"), undefined);
    });
  });

  suite("classMetadata", () => {
    test("returns accurate category, description, and docs URL", () => {
      const btn = getClassMetadata("btn-primary");
      assert.strictEqual(btn.category, "Components");
      assert.strictEqual(btn.colorHex, "#0d6efd");
      assert.ok(btn.docsUrl.includes("/components/buttons/"));

      const paddingEnd = getClassMetadata("pe-3");
      assert.strictEqual(paddingEnd.category, "Utilities");
      assert.ok(paddingEnd.docsUrl.includes("/utilities/spacing/"));

      const pointerEvents = getClassMetadata("pe-none");
      assert.strictEqual(pointerEvents.category, "Utilities");
      assert.ok(pointerEvents.docsUrl.includes("/utilities/interactions/"));
    });
  });

  suite("ClassRepository", () => {
    test("loads classes.json from workspace root", () => {
      const repoRoot = path.resolve(__dirname, "..", "..");
      const repo = ClassRepository.fromExtensionPath(repoRoot, [
        "custom-card",
        "btn",
      ]);

      assert.ok(repo.count > 1000);
      assert.strictEqual(repo.hasClass("btn"), true);
      assert.strictEqual(repo.isCustomClass("btn"), false);
      assert.strictEqual(repo.hasClass("custom-card"), true);
      assert.strictEqual(repo.isCustomClass("custom-card"), true);
    });

    test("updates custom classes dynamically", () => {
      const repo = new ClassRepository(["btn", "row", "btn"]);
      assert.strictEqual(repo.count, 2);

      repo.setCustomClasses(["my-brand-bg"]);
      assert.strictEqual(repo.count, 3);
      assert.strictEqual(repo.isCustomClass("my-brand-bg"), true);

      repo.setCustomClasses([]);
      assert.strictEqual(repo.count, 2);
      assert.strictEqual(repo.hasClass("my-brand-bg"), false);
    });
  });
});
