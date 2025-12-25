import { Command } from './Command';

/**
 * Represents an action command with a specific code.
 * Implements the Command interface.
 */
export class ActionCommand implements Command {
  code: number;

  /**
   * Constructs an ActionCommand with the given code.
   * @param code The integer code representing the action.
   */
  constructor(code: number) {
    this.code = code;
  }

  /**
   * Converts the action command to its command line string representation.
   * @returns The command line string in the format "A <code>".
   */
  toCommandLine(): string {
    return `A ${this.code}`;
  }
}
