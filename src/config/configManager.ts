import * as vscode from "vscode";
import { EXTENSION_NAMESPACE } from "../constants";
import { ExtensionConfig } from "../types";

export class ConfigManager {
  public getConfig(): ExtensionConfig {
    const config = vscode.workspace.getConfiguration(EXTENSION_NAMESPACE);

    return {
      enable: config.get<boolean>("enable", true),
      enableHover: config.get<boolean>("enableHover", true),
      hoverOnlyInClassAttribute: config.get<boolean>(
        "hoverOnlyInClassAttribute",
        true
      ),
      filterDuplicateClasses: config.get<boolean>(
        "filterDuplicateClasses",
        true
      ),
      customClasses: this.sanitizeStringArray(
        config.get<string[]>("customClasses", [])
      ),
      additionalLanguages: this.sanitizeStringArray(
        config.get<string[]>("additionalLanguages", [])
      ),
    };
  }

  public onConfigChanged(
    listener: (config: ExtensionConfig) => void
  ): vscode.Disposable {
    return vscode.workspace.onDidChangeConfiguration((event) => {
      if (event.affectsConfiguration(EXTENSION_NAMESPACE)) {
        listener(this.getConfig());
      }
    });
  }

  private sanitizeStringArray(values: unknown): string[] {
    if (!Array.isArray(values)) {
      return [];
    }

    return values
      .filter((item): item is string => typeof item === "string")
      .map((item) => item.trim())
      .filter((item) => item.length > 0);
  }
}
