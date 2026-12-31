# Cortex MIDI Dropper

**[Open Cortex MIDI Dropper](https://cortex-midi-dropper.netlify.app)**

Change presets, scenes and effects on your Neural DSP Cortex from your DAW timeline, without programming MIDI by hand.

Find the change you want, drag it onto a MIDI track at the bar where it should happen, and your device follows along when the song plays. It works for **Quad Cortex**, **Quad Cortex mini** and **Nano Cortex**, for recording, reamping or running a live set from a DAW.

## Why use it

Changing a preset on a Quad Cortex takes three MIDI messages in the right order. Neural DSP offers a pack of ready-made MIDI clips for this, but it holds more than 7,000 files in nested folders. This page puts the same clips in one searchable place, so you can find one in seconds.

## What you can do

- **Click** a clip to download it, then drag it from your browser's downloads list onto a DAW track. Some DAWs may also take it **straight** from the page.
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

The whole page is one file, and it also works without internet.

1. Open [the site](https://cortex-midi-dropper.netlify.app/#local-copy) and go to **Local copy**. In Chrome or Brave, drag the page file to your desktop. In any browser, click it to download it.
2. Double-click the saved file to open it in your browser.
3. Try dragging a clip straight from the page onto a track in your DAW. Whether that works depends on your browser and DAW. With Logic it works in the Claude app's browser, but not in Brave.
4. If no clip appears on your track, click the clip instead and drag it from the downloads list.

A local copy doesn't update itself. Download it again to get a newer version.

## Browser support

Clicking to download works in any modern browser. Dragging the finished file from the downloads list has been tested with Logic on a Mac. Dragging straight from the page uses `DownloadURL`, which only Chromium browsers support, and the DAW has to accept it too. From Chrome or Brave into Logic on a Mac it does not work: the drop is accepted, but the browser's download fails ("Something went wrong") and no clip appears. In the Claude app's browser it does work.

The likely reason, based on Chromium's source: Chrome first writes a dropped file under a temporary name, runs its safety check and only then renames it, so Logic finds an unfinished file. Electron apps, such as Claude, write straight to the final file. The page can't change this: `data:`, `blob:` and `https:` addresses all fail the same way. The play buttons need a browser with the Web MIDI API.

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
