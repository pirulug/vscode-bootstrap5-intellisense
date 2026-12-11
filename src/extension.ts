import * as vscode from "vscode";
import { ConfigManager } from "./config/configManager";
import {
  COMPLETION_TRIGGER_CHARACTERS,
  DEFAULT_LANGUAGES,
} from "./constants";
import { ClassRepository } from "./data/classRepository";
import { BootstrapCompletionProvider } from "./providers/completionProvider";
import { BootstrapHoverProvider } from "./providers/hoverProvider";
import { ExtensionConfig } from "./types";

/**
 * Bootstrap 5 IntelliSense Extension entry point.
 */
export function activate(context: vscode.ExtensionContext): void {
  const configManager = new ConfigManager();
  let currentConfig: ExtensionConfig = configManager.getConfig();

  let repository: ClassRepository;
  try {
    repository = ClassRepository.fromExtensionPath(
      context.extensionPath,
      currentConfig.customClasses
    );
  } catch (error) {
    console.error("Error loading Bootstrap 5 classes.json:", error);
    return;
  }

  const getConfig = (): ExtensionConfig => currentConfig;
  const completionProvider = new BootstrapCompletionProvider(
    repository,
    getConfig
  );
  const hoverProvider = new BootstrapHoverProvider(repository, getConfig);

  let providerDisposables: vscode.Disposable[] = [];

  const registerProviders = (config: ExtensionConfig): void => {
    providerDisposables.forEach((disposable) => disposable.dispose());
    providerDisposables = [];

    if (!config.enable) {
      return;
    }

    const selector = Array.from(
      new Set([...DEFAULT_LANGUAGES, ...config.additionalLanguages])
    );

    providerDisposables.push(
      vscode.languages.registerCompletionItemProvider(
        selector,
        completionProvider,
        ...COMPLETION_TRIGGER_CHARACTERS
      )
    );

    if (config.enableHover) {
      providerDisposables.push(
        vscode.languages.registerHoverProvider(selector, hoverProvider)
      );
    }
  };

  registerProviders(currentConfig);

  const configListener = configManager.onConfigChanged((updatedConfig) => {
    currentConfig = updatedConfig;
    repository.setCustomClasses(updatedConfig.customClasses);
    completionProvider.rebuildCache();
    registerProviders(updatedConfig);
  });

  context.subscriptions.push(
    configListener,
    new vscode.Disposable(() => {
      providerDisposables.forEach((disposable) => disposable.dispose());
      providerDisposables = [];
    })
  );
}

export function deactivate(): void {
  // Disposables are cleaned up automatically via context.subscriptions
}
