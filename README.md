# QC MIDI Dropper

A web page for dragging MIDI changes for Quad Cortex, Quad Cortex mini and Nano Cortex straight into a DAW. Pick a preset, scene or other command and drop it on a MIDI track.

- **Drag** a clip onto a track, or **click** it to download the `.mid` file.
- **Press play** on a clip to send it to a connected device before you place it.
- **Search** by slot, name or command, such as `12C`, `scene b` or `plexi`.

## Browser support

Dragging out of the page uses `DownloadURL`, a Chromium feature, so use Brave, Chrome or another Chromium browser. It has been tested with Brave and Logic on a Mac. Firefox can download clips but not drag them. The play buttons need a browser with the Web MIDI API.

## How it works

Everything is in `public/index.html`, with no dependencies and no build step. The first script holds the command list and writes each MIDI file in the browser. The second script is the page itself.

## Development

Open `public/index.html` in a browser. After changing the command list or the MIDI writer, run the check that compares all 7,110 clips with fingerprints of the Neural DSP pack:

    node test/clips.test.mjs

## Hosting

Netlify serves the `public` folder, as set in `netlify.toml`. Leave the build command empty.

## License

[MIT](LICENSE). It covers the code in this repository, not Neural DSP's product or preset names.

This is an independent project, not made or endorsed by Neural DSP.
