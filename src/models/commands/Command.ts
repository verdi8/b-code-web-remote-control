/**
 * Interface representing a command that can be converted to a command line string.
 */
export interface Command {

  /**
   * Converts the command to its command line string representation.
   * @returns The command line string.
   */
  toCommandLine(): string;
}
