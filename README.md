# Debugger Demos

This repository contains debugging examples and demonstrations for learning how to effectively use debuggers in development.

## Table of Contents
- [VS Code Debugger Guide](#vs-code-debugger-guide)
  - [Setting Up the Debugger](#setting-up-the-debugger)
  - [Debugging Configuration](#debugging-configuration)
  - [Using Breakpoints and Debug Controls](#using-breakpoints-and-debug-controls)
  - [Advanced Debugging Features](#advanced-debugging-features)
  - [Tips and Troubleshooting](#tips-and-troubleshooting)

---

## VS Code Debugger Guide

Visual Studio Code provides a powerful built-in debugger that supports multiple programming languages. This guide covers everything you need to know to effectively debug your code in VS Code.

### Setting Up the Debugger

#### Prerequisites
1. **Install VS Code**: Download from [code.visualstudio.com](https://code.visualstudio.com/)
2. **Install Language Extensions**: Depending on your programming language:
   - **JavaScript/TypeScript**: Built-in support, no extension needed
   - **Python**: Install the Python extension by Microsoft
   - **Java**: Install the Extension Pack for Java
   - **C/C++**: Install the C/C++ extension by Microsoft
   - **Go**: Install the Go extension
   - **Rust**: Install the rust-analyzer extension

#### Initial Setup
1. Open your project folder in VS Code (`File > Open Folder`)
2. Navigate to the Run and Debug view:
   - Click the Run and Debug icon in the Activity Bar (left sidebar)
   - Or use keyboard shortcut: `Ctrl+Shift+D` (Windows/Linux) or `Cmd+Shift+D` (Mac)
3. Click "create a launch.json file" link if no configuration exists
4. Select your environment/language from the dropdown

### Debugging Configuration

The `launch.json` file contains debugging configurations for your project. It's located in the `.vscode` folder of your workspace.

### Using Breakpoints and Debug Controls

#### Setting Breakpoints

##### Standard Breakpoints
- **Click in the gutter**: Click to the left of a line number to set a red breakpoint
- **Keyboard shortcut**: Press `F9` with cursor on the desired line
- **Remove breakpoint**: Click the red dot again or press `F9` on the line

##### Conditional Breakpoints
1. Right-click in the gutter next to a line number
2. Select "Add Conditional Breakpoint..."
3. Choose condition type:
   - **Expression**: Break when expression is true (e.g., `count > 10`)
   - **Hit Count**: Break after hitting N times (e.g., `5` to break on 5th hit)
   - **Log Message**: Log to console without stopping (e.g., `"Count is {count}"`)

##### Inline Breakpoints
- Set breakpoints within a single line (useful for one-liners or chained methods)
- `Shift+F9` or right-click on the specific expression

##### Function Breakpoints
1. Go to the BREAKPOINTS section in the Debug sidebar
2. Click the + button and select "Add Function Breakpoint"
3. Enter the function name (e.g., `myFunction` or `MyClass.myMethod`)

#### Debug Controls

Once debugging starts, use these controls in the Debug toolbar:

##### Primary Controls
- **Continue / Pause** (`F5`): Resume execution until next breakpoint / Pause running code
- **Step Over** (`F10`): Execute current line and move to next line
- **Step Into** (`F11`): Step into function calls on current line
- **Step Out** (`Shift+F11`): Complete current function and return to caller
- **Restart** (`Ctrl+Shift+F5` / `Cmd+Shift+F5`): Restart debugging session
- **Stop** (`Shift+F5`): End debugging session

#### Debug Console

The Debug Console allows you to:
- Evaluate expressions in the current scope
- Execute code while paused at a breakpoint
- View console output from your application
- Access with `Ctrl+Shift+Y` (Windows/Linux) or `Cmd+Shift+Y` (Mac)

Example uses:
```javascript
// While paused at a breakpoint, type in Debug Console:
myVariable
myObject.property
myArray.length
calculateSum(5, 10)
console.log(JSON.stringify(complexObject, null, 2))
```

#### Variables Panel

The Variables panel shows:
- **Locals**: Variables in the current scope
- **Globals**: Global variables (language-dependent)
- **Closure**: Variables from outer scopes (for languages with closures)

Features:
- Expand objects/arrays to inspect properties
- Right-click to:
  - Set Value: Modify variable values during debugging
  - Copy Value: Copy to clipboard
  - Add to Watch: Monitor specific variables

#### Watch Expressions

Monitor specific variables or expressions:
1. Click + in the WATCH section
2. Enter variable name or expression
3. Values update automatically as you step through code

Examples:
- `myArray.length`
- `user.name + " " + user.email`
- `Math.sqrt(x*x + y*y)`
- `typeof myVariable`

#### Call Stack

Shows the execution path to current breakpoint:
- Click any frame to navigate to that code location
- View variables at each level of the stack
- Useful for understanding how you reached the current point

### Tips and Troubleshooting

#### Best Practices

1. **Start Simple**: Begin with basic breakpoints before using advanced features
2. **Use Conditional Breakpoints**: Avoid stopping at every iteration in loops
3. **Leverage Logpoints**: Add temporary logging without code changes
4. **Watch Key Variables**: Add important variables to Watch panel for constant monitoring
5. **Use Debug Console**: Test fixes and explore objects while paused
6. **Clean Up Breakpoints**: Remove unnecessary breakpoints to avoid confusion
7. **Save Configurations**: Store useful launch.json configs for different scenarios

#### Common Issues and Solutions

##### Breakpoints Not Hit
**Problem**: Breakpoints appear grayed out or are never hit
**Solutions**:
- Ensure source maps are properly configured for transpiled code
- Check that file paths in launch.json match actual file locations
- Verify the code is actually being executed
- For web apps, ensure browser cache is cleared
- Check `justMyCode` setting - set to `false` to debug library code

##### Cannot Find Module
**Problem**: Debugger can't find Node.js modules
**Solutions**:
- Set correct `cwd` in launch.json
- Use `${workspaceFolder}` variable for paths
- Check NODE_PATH environment variable
- Ensure node_modules are installed

##### Debugger Immediately Exits
**Problem**: Debug session starts and immediately stops
**Solutions**:
- Add `"stopOnEntry": true` to pause at program start
- Check for syntax errors in the code
- Verify the entry point file exists
- For tests, ensure test files match the pattern

##### Variables Show as Undefined
**Problem**: Variables appear undefined in debugger when they shouldn't be
**Solutions**:
- Source maps might be outdated - rebuild the project
- Variable might be optimized away - disable optimizations
- Ensure you're in the correct scope
- For async code, ensure promises are resolved

##### Slow Debugging Performance
**Problem**: Debugging is noticeably slow
**Solutions**:
- Disable unnecessary breakpoints
- Use `skipFiles` to skip node_modules or library code
- Reduce watch expressions complexity
- Close unnecessary debug panels
- Increase timeout values for network operations

#### Keyboard Shortcuts Reference

| Action | Windows/Linux | Mac |
|--------|--------------|-----|
| Toggle Breakpoint | F9 | F9 |
| Start/Continue Debugging | F5 | F5 |
| Stop Debugging | Shift+F5 | Shift+F5 |
| Restart Debugging | Ctrl+Shift+F5 | Cmd+Shift+F5 |
| Step Over | F10 | F10 |
| Step Into | F11 | F11 |
| Step Out | Shift+F11 | Shift+F11 |
| Open Debug View | Ctrl+Shift+D | Cmd+Shift+D |
| Open Debug Console | Ctrl+Shift+Y | Cmd+Shift+Y |

#### Resources and Further Learning

- **Official Documentation**: [VS Code Debugging Guide](https://code.visualstudio.com/docs/editor/debugging)
- **Language-Specific Guides**:
  - [Node.js Debugging](https://code.visualstudio.com/docs/nodejs/nodejs-debugging)
- **Video Tutorials**: Search "VS Code debugging" on YouTube for visual guides
- **Extension Marketplace**: Browse debugging extensions for specific frameworks
- **Community**: VS Code GitHub issues and Stack Overflow for troubleshooting

---

By mastering these debugging features, you'll be able to efficiently identify and fix issues in your code, significantly improving your development workflow and code quality.