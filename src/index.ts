import { Command } from "commander";
import { registerToolCommands } from "./commands/tool.js";

export default function register(program: Command): void {
  registerToolCommands(program);
}
