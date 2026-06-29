import { Editor } from "./Editor.js";

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

export class EditorValidator {
  validateEditor(editor: Editor): ValidationResult {
    const errors: string[] = [];

    if (!editor.getId()) {
      errors.push("Editor ID is required");
    }

    if (!editor.getProjectPath()) {
      errors.push("Editor project path is required");
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  validateEditorId(id: string): ValidationResult {
    const errors: string[] = [];

    if (!id || id.trim().length === 0) {
      errors.push("Editor ID cannot be empty");
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  validateProjectPath(path: string): ValidationResult {
    const errors: string[] = [];

    if (!path || path.trim().length === 0) {
      errors.push("Project path cannot be empty");
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }
}
