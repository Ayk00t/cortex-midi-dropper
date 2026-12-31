# Cortex MIDI Dropper

**[Open Cortex MIDI Dropper](https://cortex-midi-dropper.netlify.app)**

Change presets, scenes and effects on your Neural DSP Cortex from your DAW timeline, without programming MIDI by hand.

Find the change you want, drag it onto a MIDI track at the bar where it should happen, and your device follows along when the song plays. It works for **Quad Cortex**, **Quad Cortex mini** and **Nano Cortex**, for recording, reamping or running a live set from a DAW.

## Why use it

Changing a preset on a Quad Cortex takes three MIDI messages in the right order. Neural DSP offers a pack of ready-made MIDI clips for this, but it holds more than 7,000 files in nested folders. This page puts the same clips in one searchable place, so you can find one in seconds.

## What you can do

- **Click** a clip to download it, then drag it from your browser's downloads list onto a DAW track. With a [local copy](#keep-a-local-copy) you can **drag** clips straight from the page.
- **Try** a change on a connected device with the play button before you place it.
- **Search** by slot, name or command, such as `12C`, `scene b` or `plexi`.
- **Control** more than presets: scenes, footswitches, expression sweeps, tuner, tempo, grid blocks and Looper X on the Quad Cortex models, and slot bypass, expression, tuner and tempo on Nano Cortex.

## Getting started

1. Connect your device to your computer by USB.
2. In your DAW, create a MIDI track and send it to your device. Set the track's MIDI channel to the channel your device receives on.
3. Open the page, choose your device and click a clip. Drag it from your browser's downloads list onto the track.
4. Press play. The change happens when the playhead reaches the clip.

If a preset needs to be ready on the downbeat, place its clip a beat early so it has time to load.

## Keep a local copy

Save the page to your computer to drag clips straight into your DAW, without the downloads list. It's one file, and it also works without internet.

1. Open [the site](https://cortex-midi-dropper.netlify.app/#local-copy) and go to **Local copy**. In Chrome or Brave, drag the page file to your desktop. In any browser, click it to download it.
2. Double-click the saved file to open it in Chrome or Brave.
3. Drag a clip from the page onto a track in your DAW.

A local copy doesn't update itself. Download it again to get a newer version.

## Browser support

| | Drag from the page | Click, then drag from the downloads list |
| --- | --- | --- |
| Local copy in Chrome or Brave | Works | Works |
| Website in Chrome or Brave | No clip appears in Logic | Works |
| Website or local copy in Safari or Firefox | Not supported | Should work |

These results are from Logic on a Mac. Other DAWs haven't been tested yet. Dragging from the page uses `DownloadURL`, which only Chromium browsers support. The play buttons need a browser with the Web MIDI API.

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
