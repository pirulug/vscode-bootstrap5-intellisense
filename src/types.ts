export interface ExtensionConfig {
  enable: boolean;
  enableHover: boolean;
  hoverOnlyInClassAttribute: boolean;
  filterDuplicateClasses: boolean;
  customClasses: string[];
  additionalLanguages: string[];
}

export interface ClassContextResult {
  currentWord: string;
  usedClasses: Set<string>;
}

export interface BootstrapClassMetadata {
  category: string;
  description: string;
  docsUrl: string;
  colorHex?: string;
}

export interface ClassDataFile {
  classes?: string[];
}
