# printsrv — README

## Overview

This repository hosts the printsrv service. This README describes a simple test scenario: run the development watcher (`dev:watch`) and exercise the running service using a PowerShell client script `.\clientSampleCall-1.ps1`.

## Prerequisites

- Node.js (v14+ recommended) and npm installed
- PowerShell (Windows / PowerShell Core)
- Project dependencies installed:
  - From project root: `npm install`

## Start the service (dev watch)

1. Open a terminal at the project root (where package.json lives).
2. Install deps if not already:
   ```
   npm install
   ```
3. Start the dev watch mode:
   ```
   npm run dev:watch
   ```
   This should start the service and rebuild/restart automatically on source changes. Note the port or URL printed to the console (commonly http://localhost:3000 or as configured).

## Execute the test client (PowerShell)

1. Open PowerShell in the project root (or the directory containing `clientSampleCall-1.ps1`).
2. If execution policy prevents running the script, run PowerShell with execution policy bypass for the single command:
   ```
   powershell -ExecutionPolicy Bypass -File .\clientSampleCall-1.ps1
   ```
   Or from an interactive PowerShell session:
   ```
   Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
   .\clientSampleCall-1.ps1
   ```
3. The script should perform one or more calls against the running printsrv service and print the response(s) to the terminal.

## Expected results

- `npm run dev:watch` logs indicate the server is listening (port/URL).
- The PowerShell script prints HTTP response status and payload (for example, a JSON result or success message).
- No unhandled exceptions in the service logs.
