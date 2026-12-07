import * as vscode from 'vscode';
import { describeDefaultBuildCommand } from './command';
import { getExtensionConfig } from './config';
import { summarizeErrorFilesForMenu } from './errorFiles';

export type MenuAction =
  | { type: 'fullBuild' }
  | { type: 'fullWatch' }
  | { type: 'buildErrorFiles' }
  | { type: 'watchErrorFiles' }
  | { type: 'abort' }
  | { type: 'help' };

interface MenuPickItem extends vscode.QuickPickItem {
  action: MenuAction;
}

export async function showBuildRunnerMenu(): Promise<MenuAction | undefined> {
  const config = getExtensionConfig();
  const runner = config.commandRunner;
  const errorSummary = summarizeErrorFilesForMenu();

  const items: MenuPickItem[] = [
    {
      label: 'Full project build',
      description: describeDefaultBuildCommand(),
      action: { type: 'fullBuild' },
    },
    {
      label: 'Full project watch',
      description: `${runner} watch`,
      action: { type: 'fullWatch' },
    },
    {
      label: 'Build for error files',
      description: errorSummary,
      action: { type: 'buildErrorFiles' },
    },
    {
      label: 'Watch for error files',
      description: errorSummary,
      action: { type: 'watchErrorFiles' },
    },
    {
      label: 'Abort',
      description: 'Stop build_runner and free related processes',
      action: { type: 'abort' },
    },
    {
      label: 'Help',
      description: 'Usage, version, and settings',
      action: { type: 'help' },
    },
  ];

  const picked = await vscode.window.showQuickPick(items, {
    title: 'Build Runner Helper',
    placeHolder: 'Choose an action',
    matchOnDescription: true,
  });

  return picked?.action;
}
