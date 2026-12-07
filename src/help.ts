import * as vscode from 'vscode';
import { describeDefaultBuildCommand } from './command';
import { commandRunnerLabel, getExtensionConfig } from './config';

export function showHelp(context: vscode.ExtensionContext): void {
  const config = getExtensionConfig();
  const runner = commandRunnerLabel(config.commandRunner);

  const pkg = context.extension.packageJSON as {
    displayName?: string;
    version?: string;
    publisher?: string;
    description?: string;
    author?: { name?: string } | string;
  };

  const developer =
    typeof pkg.author === 'string'
      ? pkg.author
      : pkg.author?.name ?? pkg.publisher ?? 'unknown';

  void vscode.window.showInformationMessage(
    pkg.displayName ?? 'Build Runner Helper',
    {
      modal: true,
      detail: [
        pkg.description ?? '',
        '',
        `Version ${pkg.version ?? 'unknown'}`,
        `Developer: ${developer}`,
        'Compatible with VS Code 1.85+ and forks (Cursor, VSCodium, etc.).',
        '',
        'Full project build',
        `  ${describeDefaultBuildCommand()}`,
        '',
        'Full project watch',
        `  ${runner} watch (runs until stopped)`,
        '',
        'Build for error files',
        '  Dart files with Errors in Problems → scoped build with --build-filter per directory.',
        '',
        'Watch for error files',
        '  Same scoped filters, but watch mode (runs until stopped).',
        '',
        'Abort',
        '  Stop build_runner, close the Build Runner terminal, and clear leftover build_runner processes.',
        '',
        'Settings (search "Build Runner Helper"):',
        '  commandRunner — fvm | flutter-pub | dart-run',
        '  deleteConflictingOutputs, extraArgs, libDirectory, errorFilterMappings, …',
        '',
        'Requires: Flutter/Dart project with pubspec.yaml and build_runner.',
      ].join('\n'),
    },
  );
}
