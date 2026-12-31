# Contributing to HyperDesk

Bug reports, fixes and small improvements are welcome. English and Korean are both fine.
For a new feature or a large change, please open an issue first so we can agree on the approach.

## Reporting a bug

[Open an issue](https://github.com/qetqet910/HyperDesk/issues) with:

- HyperDesk and Windows versions
- Session type: RDP, Hyper-V console or Horizon
- Monitor setup and display scaling, if a window is misplaced, cropped or black
- Steps to reproduce, and a screenshot if it helps

Remove host names, IP addresses and user names before posting screenshots or logs.

## Setup

You need Windows 10 or 11, [Rust](https://www.rust-lang.org/tools/install) 1.80+ with the MSVC build
tools, [Node.js](https://nodejs.org/) LTS and the
[WebView2 Runtime](https://developer.microsoft.com/en-us/microsoft-edge/webview2/).

```bash
npm install
npm run tauri dev   # full app with hot reload
npm run dev         # UI only, in a browser at localhost:1420 with mock data
```

`npm run dev` is enough for most UI work and needs neither Hyper-V nor a remote host.

Quit any other running HyperDesk first, including from the tray. Only one instance can run, so the dev build
would exit and bring the existing window forward.

## Where things are

| Path | What it holds |
|---|---|
| `src/components/` | React UI. `MultiView.tsx` and `SwallowSlot.tsx` handle sessions |
| `src/lib/tauri-api.ts` | Every call from the UI to Rust, plus the browser mocks |
| `src/locales/` | English and Korean strings |
| `src-tauri/src/commands.rs` | Tauri commands: Hyper-V, connections, host discovery, system stats |
| `src-tauri/src/swallow.rs` | Attaching and positioning session windows, keyboard hook |
| `src-tauri/src/hosts.rs` | Saved hosts and how they merge with discovered ones |

[CLAUDE.md](CLAUDE.md) is the detailed engineering log. It is long and mostly in Korean, so search it
rather than reading it through. Do search it before changing `swallow.rs`: much of the code that looks
odd there works around a specific Win32 problem, and the log says which one.

## Making a change

- **New Tauri command:** add the handler in `commands.rs`, register it in `lib.rs`, and add a typed
  wrapper in `tauri-api.ts`.
- **UI text:** add the key to both `en.ts` and `ko.ts`.
- **Colors:** use the existing CSS variables and check the dark, light and retro themes.
- **PowerShell:** pass every string that goes into a script through `ps_escape()`.
- **Security settings:** don't loosen the CSP, lower the RDP `authentication level`, or require admin
  rights in the manifest.
- **Network:** HyperDesk makes no internet requests. Please keep it that way.
- **Dependencies:** avoid new ones where possible. If you add or remove one, update
  `THIRD-PARTY-NOTICES.md` and `LicenseModal.tsx`.

## Testing

```bash
npm run build       # type check and bundle; the Rust build needs the dist folder it creates
npm test
cd src-tauri
cargo test --lib
```

The same checks run on every pull request. They can't cover real session windows, so if you touch
connecting, switching, resizing or full screen, also try it with a real session and say in the pull
request which session types you tested.

Debug builds log to `%TEMP%\hyperdesk-swallow.log`, the first place to look when a session window
misbehaves.

## Pull requests

- Branch from `develop` and open the pull request against it.
- Keep each pull request to one change, and explain what was wrong and why this fixes it.
- Add a test for logic that can be tested without a real session.
- Include before and after screenshots for UI changes.
- Commit messages follow `type(scope): summary`, for example `fix(swallow): ...`.
- Leave version numbers alone; they are bumped at release time.

Contributions are released under the [MIT License](LICENSE).
