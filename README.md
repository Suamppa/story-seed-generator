# Story Seed Generator

This little project is a simple story seed/prompt generator I made to help me get started with a "write x every y" type of challenge. I made it a point to keep the project structure as barebones as possible, avoiding things like massive frameworks and dependency hell.

The project was kickstarted by AI but the rest is all me. Hence the wordings in some places where I haven't made adjustments yet.

## Building for production

To create a minified, publish-ready version in the `dist` directory:

```bash
./build.sh
```

This creates optimized files without Node.js dependencies:
- Inlines JSON data into JavaScript
- Minifies CSS and JavaScript
- Removes ES6 module imports for broader compatibility
- Output is ready for deployment from the `dist` directory

## Running locally

### Development (with source files)

```bash
npx http-server [path/to/project-root] -o [path/to/project-root]/src
```

### Production build

```bash
./build.sh
npx http-server [path/to/project-root] -o [path/to/project-root]/dist
```
