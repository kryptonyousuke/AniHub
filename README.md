
<h1 align="center">
    <img src="public/AniHub.svg" style="width: 100px; margin-inline: auto; position: absolute; top: -110px; left: calc(50% - 50px);">
    <p style="margin-top: 120px; font-size: 2rem; font-weight: bold;">AniHub (Alpha)</p>
    <p style="font-size: 2rem; font-weight: bold;">YOUR streaming app.</p>
    <div align="center">
        <img src="https://img.shields.io/github/last-commit/kryptonyousuke/Anihub?style=for-the-badge&logo=git&color=red">
        <img src="https://img.shields.io/github/stars/kryptonyousuke/AniHub?style=for-the-badge&logo=starship&labelColor=941fd3&color=white">
        <img src="https://img.shields.io/badge/license-ISC-blue.svg?style=for-the-badge&logo=mdbook&logoColor=ffffff&labelColor=1fd37f&color=grey">
        <img alt="GitHub commits since latest release" src="https://img.shields.io/github/commits-since/kryptonyousuke/AniHub/latest?include_prereleases&style=for-the-badge&logo=google-calendar">
    </div>
    <img src="public/anihub_banner.svg" alt="anihub banner"/>
</h1>


## Introduction
**Anihub** is an open-source streaming platform engineered to end the chaos of content fragmentation. Currently, consuming anime and manga means jumping between disparate ecosystems, dealing with inconsistent libraries, and juggling multiple interfaces.

This project solves this by unifying your entire media library into a single, fluid, and high-performance interface. Powered by an open plugin system, it allows the community to aggregate any source seamlessly. Anyone can develop and distribute plugins, ensuring that your content is always just a click away.

![anihub screenshot](screenshots/2026-11-29-184517_hyprshot.png)


## Why am I making this?
70% for personal use. If I stop pushing commits sometimes, this means that I just stopped to watch anime for some reason.
Even when I'm not coding here, feel free to send any PRs you want — I will review and merge it. 


## Plugin System (WIP)

AniHub does not provide any content by default.

All anime and manga sources are delivered through external plugins.
Plugins basically can communicate with AniHub through stdout/stdin/stderr, this is how VSCode extensions works too.
Theorically, you can choose any programming language, but AniHub needs to know how to execute them.

The only language currently supported is python.
> [!WARNING]
> Plugins are responsible for content sources, legality and ads delivery. AniHub does not host or distribute any media content.



## Features

- **Anime Streaming**: Does support modern streaming protocols, such as HLS and DASH + simple video files.
- **Manga Reader**: We have a simple manga reader (still under development, but it works).
- **Plugin Support**: currently supports only python plugins (under development, but works). Future versions will support JS/TS and compiled binaries.


# How to build

## Install the pnpm package.

On linux distros that have apt:
```bash
    sudo apt install pnpm -y
```
For Arch based distros:
```bash
    sudo pacman -S pnpm --noconfirm
```
You can install pnpm on windows following the instructions from the official website [here.](https://pnpm.io/installation)

## Build the project
Clone this repository:
```bash
    git clone https://github.com/kryptonyousuke/AniHub
    cd AniHub
```

And run:
```bash
    pnpm install # install the projects dependencies
    pnpm exec electron-rebuild -f -w better-sqlite3 # electron does use its own node version, we need to rebuild native node addons.
    pnpm run build # builds the project
```

This will make the correct build for your system.
If you want to build for a specific system:
```bash
    # Windows build (portable & installer): 
    pnpm run build --win
    
    # Linux build (AppImage, deb, pacman, .tar.gz, .tar.xz, rpm, flatpak):
    pnpm run build --linux
    
    # Specific format:
    pnpm run build --linux flatpak
```


# Testing
If you don't want to compile the entire project, you can just test it in a electron instance by running:
```bash
    pnpm run dev
```

# For developers

## Architecture Overview

AniHub is composed of three main layers:

- **Renderer (React + Vite)**  
  Responsible for UI, navigation, video playback and manga reader.

- **Electron (Main + Preload)**  
  Handles native APIs, filesystem access and plugin execution.

- **Plugins (External)**  
  Providers written in Python (currently) that fetch metadata and streaming sources.

## Planned features

### Home features:

- [ ] Random banner

### Settings features:

- [ ] Detailed usage metrics;
- [ ] Discord Rich Presence;
- [ ] Plugins needs a json to describe themselves;
- [ ] Player tweaks;
- [ ] General usage and sensitive content tweaks.

### Anime features
- [x] History;
- [x] Favorite.

### Manga features:
- [x] History
- [x] Favorite;
- [ ] Pages counter;
- [ ] Optional season/chapter division (delegated by the plugin);
- [ ] Number of favorites/likes.


## Roadmap (Alpha)

- [x] HLS / DASH playback;
- [x] Manga reader (basic);
- [x] Python plugin execution;
- [ ] JS/TS plugins;
- [ ] Better error handling;
- [x] Navigation history;
- [x] Internal database;
- [x] Basic plugin manager.
- [ ] All planned features were implemented;

## Roadmap (Beta)
- [ ] UI polish;
- [ ] All needed icons were added;
- [ ] Entire internal plugin management (plugin import + communication) is complete;
- [ ] Design is responsive enough;
- [ ] Plugin API documentation.

## Roadmap (Release Candidate)

- [ ] 100% lazy loading based.
