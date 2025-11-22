import { Command } from "commander";

export function registerToolCommands(program: Command) {
  // Only register the 'tool' group, do not add any subcommands here.
  program.command("tool").description("Tool related commands");
}
