# MMXXVI

Two presentations and a quiz round made for a social gathering

## Running locally

Dependencies: Ruby, Node.js, and fswatch

- `npm install` installs the local server
- `script/build` renders the views into the `build` directory
- `script/server` builds the site, serves it at <http://localhost:8080>, and
  rebuilds it when files change

## Image processing

Images are resized, stripped of metadata (including location data), and
dithered to 12 colours with ImageMagick before being added to `assets/images`:

```sh
magick path/to/original.jpeg \
  -auto-orient \
  -strip \
  -resize '1000x1000>' \
  -dither FloydSteinberg \
  -colors 12 \
  assets/images/name.png
```
