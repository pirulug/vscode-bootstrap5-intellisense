import * as vscode from "vscode";
import { MAX_CONTEXT_LOOKBACK_LINES } from "../constants";
import { getClassMetadata } from "../data/classMetadata";
import { ClassRepository } from "../data/classRepository";
import { ExtensionConfig } from "../types";
import { extractClassContext } from "../utils/classContext";

/**
 * Completion Item Provider for Bootstrap 5 classes with cached items
 * and duplicate-class filtering.
 */
export class BootstrapCompletionProvider
  implements vscode.CompletionItemProvider
{
  private cachedItems: vscode.CompletionItem[] = [];

  constructor(
    private readonly repository: ClassRepository,
    private getConfig: () => ExtensionConfig
  ) {
    this.rebuildCache();
  }

  public rebuildCache(): void {
    this.cachedItems = this.repository
      .getAllClasses()
      .map((className) => this.createCompletionItem(className));
  }

  public provideCompletionItems(
    document: vscode.TextDocument,
    position: vscode.Position
  ): vscode.CompletionItem[] | undefined {
    const config = this.getConfig();
    if (!config.enable) {
      return undefined;
    }

    const textBeforeCursor = this.getTextBeforeCursor(document, position);
    const context = extractClassContext(textBeforeCursor);
    if (!context) {
      return undefined;
    }

    const start = position.translate(0, -context.currentWord.length);
    const replaceRange = new vscode.Range(start, position);

    const results: vscode.CompletionItem[] = [];
    for (const item of this.cachedItems) {
      const label = typeof item.label === "string" ? item.label : item.label.label;
      if (config.filterDuplicateClasses && context.usedClasses.has(label)) {
        continue;
      }

      item.range = replaceRange;
      results.push(item);
    }

    return results;
  }

  private getTextBeforeCursor(
    document: vscode.TextDocument,
    position: vscode.Position
  ): string {
    const startLine = Math.max(0, position.line - MAX_CONTEXT_LOOKBACK_LINES);
    const range = new vscode.Range(startLine, 0, position.line, position.character);
    return document.getText(range);
  }

  private createCompletionItem(className: string): vscode.CompletionItem {
    const item = new vscode.CompletionItem(className);
    const isCustom = this.repository.isCustomClass(className);
    const metadata = getClassMetadata(className);

    if (metadata.colorHex) {
      item.kind = vscode.CompletionItemKind.Color;
      item.detail = `${metadata.colorHex} (${metadata.category})`;
      item.documentation = new vscode.MarkdownString(
        `Bootstrap 5 Color: **${className}**\n\nHex: \`${metadata.colorHex}\`\n\n${metadata.description}`
      );
    } else if (isCustom) {
      item.kind = vscode.CompletionItemKind.Property;
      item.detail = "Bootstrap 5 Custom Class";
      item.documentation = new vscode.MarkdownString(
        `Custom class configured in \`bootstrap5Intellisense.customClasses\`.`
      );
    } else {
      item.kind = vscode.CompletionItemKind.Keyword;
      item.detail = `Bootstrap 5 · ${metadata.category}`;
      item.documentation = new vscode.MarkdownString(metadata.description);
    }

    item.insertText = className;
    return item;
  }
}
