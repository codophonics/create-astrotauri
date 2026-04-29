# @codophonics/create-astrotauri

Scaffold a new Astro + Tailwind + Tauri desktop app from the [`codophonics/astrotauri-template`](https://github.com/codophonics/astrotauri-template) template.

## Usage

```sh
npm create @codophonics/astrotauri my-app
# or
npx @codophonics/create-astrotauri my-app
```

You'll be prompted for the display title, bundle identifier, description, and an optional git remote. Any of these can be supplied as flags to skip the prompts:

```sh
npx @codophonics/create-astrotauri my-app \
  --title "My App" \
  --identifier com.example.myapp \
  --description "A neat little app." \
  --repo git@github.com:me/my-app.git
```

The CLI will:

1. Download the template into `./<project-name>/`.
2. Apply your project values across `package.json`, `Cargo.toml`, `tauri.conf.json`, the page template, and the README.
3. Run `git init`, make an initial commit, and add `origin` if you provided a remote.

It does **not** run `npm install` — pick your package manager and run it yourself:

```sh
cd my-app
npm install
npm run tauri:dev
```

## Requirements

- Node.js >= 20
- Git
- Rust toolchain (for running the generated app via Tauri)

## License

MIT
