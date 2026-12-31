<div align="center">
  <img src="src/assets/logo.png" width="80" height="80" alt="HyperDesk logo" />
  <h1>HyperDesk</h1>
  <p>Hyper-V consoles, RDP sessions and Horizon desktops in one window.<br />Switch between them with <code>Alt+1</code>–<code>4</code>.</p>

  [![Microsoft Store](https://img.shields.io/badge/Microsoft%20Store-Install-0078D6?style=flat-square)](https://apps.microsoft.com/detail/9NPVXL622ZQQ)
  [![Release](https://img.shields.io/github/v/release/qetqet910/HyperDesk?style=flat-square)](https://github.com/qetqet910/HyperDesk/releases)
  [![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

  **English** · [한국어](README.ko.md)

https://github.com/user-attachments/assets/d6d40144-e953-4745-80d1-d9f6fb0d7b3f
</div>

HyperDesk is a Windows app that keeps up to four remote sessions open and shows one at a
time, full size. Switching doesn't reconnect or reload anything; the other sessions keep
running in the background.

The sessions are the real client windows (`mstsc.exe`, `vmconnect.exe` and the Omnissa
Horizon Client) attached to HyperDesk, not a re-implemented protocol. Clipboard sharing and
your saved Windows credentials work as they normally do.

## Install

**[Get HyperDesk from the Microsoft Store](https://apps.microsoft.com/detail/9NPVXL622ZQQ)**

- Windows 10 or 11 with the [WebView2 Runtime](https://developer.microsoft.com/en-us/microsoft-edge/webview2/)
  (included with Windows 11)
- To manage VMs: Hyper-V enabled, and your account in the local **Hyper-V Administrators** group
- For Horizon sessions: the Omnissa Horizon Client

HyperDesk itself runs without admin rights. Some [releases](https://github.com/qetqet910/HyperDesk/releases)
also carry a Store-signed `.msixbundle` for manual installs.

## Features

- **VM control:** start, stop, save and pause VMs, change memory and CPU count, create new VMs
- **Snapshots:** create, restore and delete
- **Remote assets:** RDP history and Horizon servers are found automatically; add your own hosts,
  memos and tags
- **Monitoring:** VM and host resource usage, host reachability, virtual switches, Hyper-V event log
- **Command palette:** search, navigate, or type an address to connect
- **`rdp://` links:** open them directly in a slot
- **Full screen:** give the session the whole display
- **Appearance:** dark, light and Windows 9x themes, in English and Korean

<div align="center">
  <img width="960" alt="HyperDesk tour: dashboard, virtual machines, remote assets, snapshots and the command palette" src="docs/demo-en.gif" />
</div>

## Keyboard shortcuts

| Keys | Action |
|---|---|
| `Alt+1` – `Alt+4` | Switch session, even while one has focus |
| `Ctrl+K` | Command palette |
| `Ctrl+B` | Collapse or expand the sidebar |
| `F11` | Full screen (Multi-View) |
| `Esc` | Leave full screen |

## Privacy

No telemetry, no accounts, no internet requests, and no stored passwords. HyperDesk works on
air-gapped networks. [PRIVACY.md](PRIVACY.md) lists everything it reads, stores and connects to.

## Troubleshooting

<details>
<summary>VMs don't appear, or Start/Stop fails with a permission error</summary>

Your account needs to be in the local **Hyper-V Administrators** group. Copy the command shown on
the dashboard, run it once in PowerShell opened as administrator, then restart the PC. Locking the
screen or restarting the app is not enough.
</details>

<details>
<summary>A Hyper-V slot says the console is open as administrator</summary>

A console opened from Hyper-V Manager runs elevated and can't be moved into HyperDesk. Close that
console window and connect again.
</details>

<details>
<summary><code>Alt+1</code>–<code>4</code> stops working</summary>

Look for a leftover `hyperdesk.exe` in Task Manager. An old instance holds the shortcuts; end it
and restart HyperDesk.
</details>

<details>
<summary>An <code>rdp://</code> link opens a "can't reach localhost" page</summary>

The link is registered to a development build. Remove the `rdp://` registration in that build's
Settings, then open the link again and pick the installed HyperDesk.
</details>

<details>
<summary>RDP looks blurry</summary>

The Remote Desktop client can't change resolution during a session, so the picture is scaled to fit
the window. In full screen it is shown at its own resolution.
</details>

<details>
<summary>A slot stays black</summary>

Disconnect the slot with its X button and connect again. If it keeps happening, please
[open an issue](https://github.com/qetqet910/HyperDesk/issues).
</details>

## Development

Built with [Tauri v2](https://tauri.app/), Rust, React 19 and TypeScript.

```bash
npm install
npm run tauri dev
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for requirements, tests and how to send a change.

## License

[MIT](LICENSE). See [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) for third-party components.

HyperDesk is not affiliated with Microsoft or Omnissa. Product names are trademarks of their
respective owners.
