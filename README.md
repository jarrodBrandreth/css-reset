# CSS Reset

A simple Node CLI tool that generates a CSS reset file for your project.

## Features

- Outputs a CSS [stylesheet](assets/index.css) with basic resets for browser consistency
- Prevents overwriting existing files unless `--force` is specified
- Easy to use via CLI

## Usage

This will generate the [index.css](assets/index.css) file in your current working directory.

### Run Directly from Github

**Step 1:** Navigate to the directory where you want the CSS reset file to be generated:

```sh
cd /path/to/your/project
```

**Step 2:**

```sh
npx github:jarrodBrandreth/generate-css-reset
```

**Overwrite Existing File**

To overwrite an existing `index.css` file, use the `--force` flag:

```sh
npx github:jarrodBrandreth/generate-css-reset --force
```

## License

ISC
