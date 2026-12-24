# Development

## Develop the template

To create an app from the published template, use the [quick start](../README.md#create-your-own-app). The steps below generate one from a local checkout.

### Prepare a local snapshot

Clone the repository and open a terminal in it.

```sh
git clone https://github.com/vanam-san/wails-template-vue-tailwind.git
cd wails-template-vue-tailwind
```

Then run the block for your shell. It copies the source files, without `.git/` or ignored files, to `wails-starter-workspace/template-ts` beside the repository. If that workspace exists, change its name in the first command. Keep the terminal open, because later steps use its path variables.

**Windows PowerShell**

```powershell
$ProjectRoot = Join-Path (Resolve-Path ..).Path 'wails-starter-workspace'
$TemplateSource = Join-Path $ProjectRoot 'template-ts'
New-Item -ItemType Directory -Path $TemplateSource -Force | Out-Null
git -c core.quotepath=false ls-files --cached --others --exclude-standard | Sort-Object -Unique | ForEach-Object {
    $destination = Join-Path $TemplateSource $_
    New-Item -ItemType Directory -Path (Split-Path -Parent $destination) -Force | Out-Null
    Copy-Item -LiteralPath $_ -Destination $destination
}
```

**macOS or Linux shell**

```sh
ProjectRoot="$(cd .. && pwd)/wails-starter-workspace"
TemplateSource="$ProjectRoot/template-ts"
mkdir -p "$TemplateSource"
git ls-files -z --cached --others --exclude-standard | tar -cf - --null -T - | tar -xf - -C "$TemplateSource"
```

### Run with Docker

1. Install and start [Docker with Compose](https://docs.docker.com/get-docker/). On Windows, use Linux container mode. On Linux, if your user or group ID is not 1000, run `export LOCAL_UID="$(id -u)" LOCAL_GID="$(id -g)"` before building so the container can write to your workspace.
2. Build the development image and generate the app. The first build can take a few minutes.

   ```sh
   cd "$TemplateSource"
   docker compose build
   docker run --rm --mount "type=bind,source=$TemplateSource,target=/template-ts,readonly" --mount "type=bind,source=$ProjectRoot,target=/projects" wails-vue-toolchain wails3 init -d /projects -n WailsVueStarter -t /template-ts -mod example.org/wails/starter -productname "Wails Vue Starter"
   ```

3. Start the generated app.

   ```sh
   cd "$ProjectRoot/WailsVueStarter"
   docker compose up --build
   ```

4. Open the [desktop viewer](http://127.0.0.1:6080/vnc.html?autoconnect=1&resize=scale), enter a name, and select **Greet from Go**. Edits to `WailsVueStarter` on your host appear in the window. Press Ctrl+C to stop, or run `docker compose down` from the app folder.

### Run natively from a local checkout

1. Install [Go](https://go.dev/dl/) 1.26 or newer, [Bun](https://bun.sh/docs/installation) 1.4.5, [Node.js](https://nodejs.org/en/download) 24 or 26 LTS for the frontend tools, and the [Wails platform dependencies](https://v3.wails.io/getting-started/installation/). Windows uses WebView2, macOS uses Xcode Command Line Tools, and Linux uses GTK4 and WebKitGTK 6.0.
2. Install the Wails CLI.

   ```sh
   go install github.com/wailsapp/wails/v3/cmd/wails3@v3.1.0
   ```

   If your terminal cannot find `wails3`, use the block for your shell to add Go's executable directory for this session.

   **Windows PowerShell**

   ```powershell
   $GoBin = go env GOBIN
   if (-not $GoBin) { $GoBin = Join-Path (go env GOPATH) 'bin' }
   $env:Path = "$GoBin;$env:Path"
   ```

   **macOS or Linux shell**

   ```sh
   GoBin="$(go env GOBIN)"
   if [ -z "$GoBin" ]; then GoBin="$(go env GOPATH)/bin"; fi
   export PATH="$GoBin:$PATH"
   ```

   Check the platform setup before generating the app.

   ```sh
   wails3 doctor
   ```

3. In the same terminal, generate and start the app.

   ```sh
   cd "$ProjectRoot"
   wails3 init -n WailsVueStarter -t "$TemplateSource" -mod example.org/wails/starter -productname "Wails Vue Starter"
   cd WailsVueStarter
   wails3 dev
   ```

   The first run installs dependencies and generates bindings. Press Ctrl+C to stop.

Replace `example.org/wails/starter` with your own Go module path when starting a real app.

## Checks

From the generated app root:

```sh
wails3 generate bindings -ts
cd frontend
bun install --frozen-lockfile
bun run format:check
bun run typecheck
bun run lint
bun run test
bun run build
cd ..
go test ./...
go vet ./...
```

Build the frontend before testing Go, because Go embeds its output. To fix formatting, use `gofmt -w` for Go and `bun run format` in `frontend/`.

In Docker, prefix app-root commands with `docker compose run --rm dev` and frontend commands with `docker compose run --rm --workdir /workspace/frontend dev`. Stop the development session before running a build.

## Extend the app

Put screens in `frontend/src/views/`, shared UI in `frontend/src/components/`, and stateful logic in composables. Use `<script setup lang="ts">` with typed props and emits.

To call new Go code, add a public method to the service or register another service in `main.go`. Run `wails3 generate bindings -ts` in the app root, then call the method through a wrapper in `frontend/src/services/`. If you change the module name in `go.mod`, update the wrapper imports to match.

To add a shadcn-vue component, run this command from `frontend/`:

```sh
bunx shadcn-vue@2.9.0 add dialog
```

The app builds with a local copy of the shadcn-vue stylesheet, so you only need the CLI to add components. Keep the local stylesheet import if the CLI rewrites it, and remove any hosted font import it adds so the app works offline. Review the source and lockfile changes before committing.
