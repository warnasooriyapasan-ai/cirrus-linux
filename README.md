<div align="center">
    <img src="package/cirrus-logo.png"
        title="Cirrus" alt="Cirrus logo" width="120" />
    <h1>Cirrus for Linux</h1>
    <p>
        Linux builds, packaging, and release automation for the
        <a href="https://github.com/warnasooriyapasan-ai/cirrus">Cirrus Browser</a>.
    </p>
</div>

## About Cirrus

**Cirrus** is an open-source, macOS Safari-inspired Linux browser forked from [Helium](https://github.com/imputnet/helium). It keeps Helium's fast, private, de-Googled Chromium foundation and polishes the Linux desktop experience out of the box:

- **Safari-inspired Pill UI**: Full-pill address bar, circular inner URL badges, rounded pill horizontal & vertical tabs (`16px` / `14px`), and rounded omnibox popup (`16px`).
- **Native C++ macOS Traffic-Light Window Controls**: Drawn directly in Chromium Views/Skia (`FrameCaptionButton`) — crisp at 1x/2x HiDPI, works in Light & Dark themes, fades smoothly in Frameless mode, and requires zero GTK3 theme hacks.
- **Thoughtful First-Launch Defaults**: Dynamic tab layout, Frameless auto-hide mode, Minimal short URL, Centered address bar, and visible app menu button.
- **Bundled macOS-inspired Start Page**: Ships with a lightweight MV3 Start Page (set `CIRRUS_NO_START_PAGE=1` or install any New Tab Page extension like [Bonjourr](https://bonjourr.fr/) to replace it).
- **Separate Identity**: Installs as `cirrus` (`/opt/cirrus`, `~/.config/cirrus`, `cirrus://`), so it runs cleanly side-by-side with Helium, Firefox, or Chromium.

## Downloads

Download the latest `x86_64` / `amd64` release from **[GitHub Releases](https://github.com/warnasooriyapasan-ai/cirrus-linux/releases/latest)**:

### Debian / Ubuntu / Cutefish (`.deb`)
```bash
sudo apt install ./cirrus-browser_*_amd64.deb
```

### AppImage (Any Linux Distro)
```bash
chmod +x cirrus-*-x86_64.AppImage
./cirrus-*-x86_64.AppImage
```

### Portable Tarball (`.tar.xz`)
```bash
tar -xf cirrus-*-x86_64_linux.tar.xz
cd cirrus-*-x86_64_linux
./cirrus-wrapper
```

## Reporting Issues

Please report Cirrus bugs, UI issues, and Linux packaging feedback in **[this repository's Issues](https://github.com/warnasooriyapasan-ai/cirrus-linux/issues)**. Do not report Cirrus issues to upstream Helium maintainers.

## Building Locally

To compile Cirrus inside a Debian Trixie Docker environment:

```bash
./scripts/docker-build.sh
MAKE_DEB=1 ./package/docker-package.sh
```

Output `.deb`, `.AppImage`, and `.tar.xz` files will be placed under `build/release/`.

## Credits

- **[Helium (`imputnet/helium` & `imputnet/helium-linux`)](https://github.com/imputnet/helium)** — Cirrus is directly forked from Helium and builds upon its privacy defaults, Dynamic/Frameless layouts, and Docker packaging architecture.
- **[ungoogled-chromium](https://github.com/ungoogled-software/ungoogled-chromium)** — Foundational de-Googling patches and tooling.
- **[The Chromium Project](https://www.chromium.org/)** — Underlying browser engine.

## License

All Cirrus-specific code, patches, packaging, and modifications to Helium are licensed under **GPL-3.0**. See [LICENSE](LICENSE).

Unmodified code imported from upstream projects retains its original license (including [BSD 3-Clause](LICENSE.ungoogled_chromium) for ungoogled-chromium).
