import {Command} from "commander";
import readline from "readline"


async function askPermission(
    toolName: string,
    args: Record<string,unknown>,
    toolUi?: // ToolUi *********************************************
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
