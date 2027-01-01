import {Command} from "commander";
import readline from "readline"


async function askPermission(
    toolName: string,
    args: Record<string,unknown>,
    toolUi?: // ToolUi **********************************
): Promise<boolean> {
    const rl = readline.createInterface({
        input: process.stdin,
        output:process.stdout,
    });
    const action = formatToolAction(toolName,args);
    toolUi?.onNotice?.({
        label:'approval',
        message:'this command needs your approval',
        tone: 'amber',
    });
    return new Promise((resolve)=>{
        rl.question(`\n Allow ${action}? [y/N]`,(answer)=>{
            rl.close();
            resolve(answer.trim().toLocaleLowerCase() === 'y');
        });
    });
}

const KNOWN_TOOLS = [
  'bash',
  'file_write',
  'read_file',
  'grep_search',
  'find_files',
  'git',
  'create_a_subagent',
  'plan_maker',
  'skill_maker',
  'tool_output_read',
];
