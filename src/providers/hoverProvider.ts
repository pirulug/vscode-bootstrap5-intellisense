import * as vscode from "vscode";
import { MAX_CONTEXT_LOOKBACK_LINES } from "../constants";
import { getClassMetadata } from "../data/classMetadata";
import { ClassRepository } from "../data/classRepository";
import { ExtensionConfig } from "../types";
import { isInsideClassAttribute } from "../utils/classContext";

/**
 * Context-aware Hover Provider for Bootstrap 5 classes.
 */
export class BootstrapHoverProvider implements vscode.HoverProvider {
  constructor(
    private readonly repository: ClassRepository,
    private getConfig: () => ExtensionConfig
  ) {}

  public provideHover(
    document: vscode.TextDocument,
    position: vscode.Position
  ): vscode.Hover | undefined {
    const config = this.getConfig();
    if (!config.enable || !config.enableHover) {
      return undefined;
    }

    const range = document.getWordRangeAtPosition(position, /[-\w]+/);
    if (!range) {
      return undefined;
    }

    const word = document.getText(range);
    if (!this.repository.hasClass(word)) {
      return undefined;
    }

    if (config.hoverOnlyInClassAttribute) {
      const startLine = Math.max(0, range.start.line - MAX_CONTEXT_LOOKBACK_LINES);
      const beforeWord = document.getText(
        new vscode.Range(startLine, 0, range.start.line, range.start.character)
      );
      if (!isInsideClassAttribute(beforeWord)) {
        return undefined;
      }
    }

    const isCustom = this.repository.isCustomClass(word);
    const metadata = getClassMetadata(word);

    const lines: string[] = [`### Bootstrap 5: \`${word}\``];

    if (isCustom) {
      lines.push("*Custom class*");
    } else {
      lines.push(`**${metadata.category}** — ${metadata.description}`);
    }

    if (metadata.colorHex) {
      lines.push(`Color: \`${metadata.colorHex}\``);
    }

    if (!isCustom) {
      lines.push(`[Bootstrap 5.3 Documentation](${metadata.docsUrl})`);
    }

    const markdown = new vscode.MarkdownString(lines.join("\n\n"));
    markdown.isTrusted = true;

    return new vscode.Hover(markdown, range);
  }
}
