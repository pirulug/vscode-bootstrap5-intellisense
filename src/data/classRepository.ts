import * as fs from "fs";
import * as path from "path";
import { ClassDataFile } from "../types";

/**
 * Loads, caches, and manages Bootstrap 5 built-in and user-configured custom classes.
 */
export class ClassRepository {
  private readonly builtInClasses: string[];
  private readonly builtInSet: Set<string>;
  private customSet: Set<string> = new Set();
  private allClasses: string[] = [];
  private allClassesSet: Set<string> = new Set();

  constructor(builtInClasses: string[], customClasses: string[] = []) {
    const uniqueBuiltIn = Array.from(
      new Set(
        builtInClasses
          .map((cls) => cls.trim())
          .filter((cls) => cls.length > 0)
      )
    ).sort();

    this.builtInClasses = uniqueBuiltIn;
    this.builtInSet = new Set(uniqueBuiltIn);
    this.setCustomClasses(customClasses);
  }

  public static fromExtensionPath(
    extensionPath: string,
    customClasses: string[] = []
  ): ClassRepository {
    const jsonPath = path.join(extensionPath, "classes.json");
    const rawContent = fs.readFileSync(jsonPath, "utf-8");
    const parsed = JSON.parse(rawContent) as ClassDataFile;
    const classes = Array.isArray(parsed.classes) ? parsed.classes : [];
    return new ClassRepository(classes, customClasses);
  }

  public setCustomClasses(customClasses: string[]): void {
    const sanitizedCustom = customClasses
      .map((cls) => cls.trim())
      .filter((cls) => cls.length > 0 && !this.builtInSet.has(cls));

    this.customSet = new Set(sanitizedCustom);
    this.allClasses = [...this.builtInClasses, ...Array.from(this.customSet)].sort();
    this.allClassesSet = new Set(this.allClasses);
  }

  public getAllClasses(): readonly string[] {
    return this.allClasses;
  }

  public hasClass(className: string): boolean {
    return this.allClassesSet.has(className);
  }

  public isCustomClass(className: string): boolean {
    return this.customSet.has(className);
  }

  public get count(): number {
    return this.allClasses.length;
  }
}
