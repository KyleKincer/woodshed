Woodshed 2.10.0 lets you throw a tempo map away and start from one tempo.

- **Edit · Map: Set one tempo….** Beat detection pins every beat it hears, so a map it got wrong meant unpinning hundreds of pins one at a time. Set one tempo… replaces them all with one steady tempo in one step. Select a bar line you trust, then type the tempo and time signature. The form starts at the tempo that best fits the current map. The line you selected becomes a downbeat, section labels move to the nearest bar, and Undo puts the old map back. It's in the inspector's Tempo section and in the toolbar's ⋯ menu.

Woodshed 2.9.0 finishes Edit · Chart and starts on Edit · Map.

- **Edit · Map: the tools are in the toolbar.** Tap along, Preview, Detect beats and Find a chart… used to be the last section of the inspector, about two screens down. They now sit at the right end of the toolbar. The ⋯ button beside them has Calibrate tap timing… and Snap taps to drum hits. A song with no sections offers Suggest sections in the empty sections lane.
- **Edit · Map: the waveforms fill the window.** The stem rows share the height the window has, up to 220 px each, in place of four short rows over an empty half.
- **Edit · Map: a status bar.** It shows the cursor's bar, beat and time. Messages such as "Beat grid found · Undo" show there too. They used to appear at the bottom of the inspector, where you had to scroll to see them.
- **Edit · Map: a shorter inspector.** The bar, Go to, Section label, Tempo and Pin now fit a laptop screen without scrolling. Meter is folded under them, with the bar's meter in its heading. Click it or press E to open it.
- **Edit · Map: the song strip shows on mapped songs.** The strip under the lanes was 0 px tall on any song with bars, so it never appeared. It now shows the whole song with a bracket around the part you've zoomed into.
- **Edit · Map: detected tempo maps are readable.** A detected map pins every bar, and at full zoom the pins ran together into a solid band. Pins closer than 16 px are now small dots. Zoom in and they are diamonds again.
- **Edit · Chart: Properties and Listen.** The dropdowns are gone. Roll, Sticking, Voice and Listen to are rows of buttons, the articulations have their glyphs, and the sliders show a percentage. With one note selected, the panel names it and where it is.
- **Edit · Chart on a phone.** The kit pads are two rows of six, on three pages you swipe between. The first page is the core kit and Skip. The music gets two more lines of room.

Woodshed 2.8.0 rebuilds Edit · Chart around the whole song.

- **The whole song on one sheet.** The score used to show 16 bars at a time, with arrows to page through the rest. Now every bar is on one sheet that scrolls, headed with the song's title like printed music. The sheet keeps the cursor on screen as you move, and an edit or Undo leaves it where it was.
- **Getting around.** A strip under the toolbar shows every section, each as wide as its share of the song. Click one to go there. While the song is stopped the cue moves too, so Space plays from that section. The strip also marks the bars on screen, your cursor and the playhead. [ and ] jump to the previous and next section, ⌘Home and ⌘End (Ctrl on Windows and Linux) go to the first and last bar, and Page Up and Page Down scroll.
- **It follows the song.** While the song plays, the sheet scrolls a line at a time to keep the playing bar near the top. Scroll it yourself and it stops following. Press Follow in the status bar, or Play again, to catch up.
- **Zoom.** − and + in the status bar size the notes from 60% to 200%, and each device remembers its own. Pinching on a trackpad does the same, as does scrolling with Ctrl or ⌘ held.
- **A toolbar you can read.** The step buttons are note glyphs, quarter to 64th, in place of "1/4" and "1/16". Accent, Heavy accent, Ghost note, Flam, Drag, Roll and sticking (R, L) sit beside them. They used to be a tab away, in Properties. They change the selected notes, or the next note you write when nothing is selected.
- **Status bar.** One line under the sheet shows the cursor's bar and beat, the piece you're writing and what the editor last said. Click the bar and beat for a Go to menu. Score · Lanes and zoom are at its right end.
- **Kit pads show the notation.** Each pad draws its notehead where it sits on the staff. Ride is a cross on the top line, Snare a dot in the third space.
- **Line breaks.** Edit ▾ → New line here starts a line of the chart at the cursor's bar. These are the line breaks the Stage already draws, so the editor and the Stage now break lines in the same places.
- After you click a toolbar button, a section or a kit pad with the mouse, the keys go back to the score, so the next drum letter writes a note.
- Undo and Redo are in the bar at the top only. The toolbar's copies, the "Bars 1–16 ‹ ›" pager and the View ▾ menu are gone.

Woodshed 2.7.1 fixes Export in Woodshed for desktop.

- **Export saves again.** After you chose where to save the ZIP, Export stopped with "Failed to execute 'createWritable'… not allowed". Woodshed for desktop now lets Export write the file you picked, and only that file.

Woodshed 2.7.0 is a pass over every screen on phones, iPads and laptops: nothing cut off, nothing on top of anything else.

- **The Stage on a phone.** The controls used to run off the right edge, so speed, count-in and the mix were out of reach. On a phone they're now two rows: speed and mix above, Again, Play, Loop and Count-in below. The readouts are two rows too: the section and what's next beside the bar and beat, with the loop, the mix and the speed under them. Nothing is cut to "In…" any more.
- **A phone on its side.** Held sideways, the Stage gave the music about 90 px. The readouts, song strip and controls now slim down on a short screen, so a whole line of the chart shows.
- **Edit on a phone.** The Map, Chart and Details tabs no longer sit on top of Done and the song's title. On a phone the bar keeps Done, the tabs, Undo and Redo; "Saved" stays quiet unless something needs you. In Chart, the toolbar is one row you swipe sideways (it used to wrap to five rows and leave the score a sliver), and all 28 kit pads show their whole names.
- **Library on a phone.** The search field folds into a magnifier and opens across the top bar when you tap it, instead of being squeezed to a sliver. The Continue card puts Resume and your spots across the card's full width. Setlist rows give the song title the room.
- **Add a song on a phone.** The link field gets a whole line (the placeholder used to read "Paste a l"), with Paste under it. Choose files…, which only works in Woodshed for desktop, no longer shows as a dead button on phones and iPads.
- **Sheets.** The Mix sheet's pads and buttons fit a phone's width instead of running off the edge. A choice that wraps onto two lines (Count-in in Click & count-in, Apply to in the Map inspector) shows as a card rather than a two-line pill, and no option's name is clipped by its border any more.
- **Smaller fixes.** In Edit · Chart, the name of the piece you're writing sits under the staff on a small label, no longer on top of section names. The Map inspector's jump buttons read "Change" with proper icons instead of tiny ⏮ ⏭ characters, and "Bar ›" has one arrow, not two. Six of Edit · Map's commands (First bar, Last bar, the previous and next change, Go to typed bar, Ramp to next pin) showed a blank space where their icon belongs in menus and the command palette; they have their icons now. Edit's transport fits an iPad in portrait without scrolling sideways. Welcome's instrument chips go two to a row on a phone, so "Drums · Primary" fits.

Woodshed 2.6.0 makes the playthrough video fit every screen and gets YouTube's clutter out of the way.

- **No more subtitles or YouTube pop-ups.** YouTube's automatic captions ("[music]") are turned off, and its title bar, logo and pause overlays are cropped out of the picture.
- **Controls on the video.** Sound on/off and a ⋯ menu sit on the video itself: Line up…, Mirror, Reset zoom, Show all angles, Layout and Hide video. With a mouse they appear when you point at the video; on a touch screen they stay, small.
- **Put it where you want it.** Choose Beside the music, Above the music or Floating from the ⋯ menu or the Playthrough video sheet. Drag the edge between the video and the music to resize it, from a narrow column up to more than half the screen. A floating video sits in a corner over the music; drag it to another corner and resize it from its inner corner. Each device remembers its own layout and sizes. On a phone, the video above the music now uses the full width.
- **Zoom in on the hands.** Scroll or pinch on the video to zoom in up to 3×, drag to look around, and double-click to reset. Mirror flips the picture. Both are remembered for each video on each device.
- **Angles.** With two or more videos, switch from the chips on the video or the thumbnails under it, or press ⇧Y. Show all angles plays every angle at once, in step.
- **Finding a video.** "Add a playthrough video…" in the ⋯ menu opens a search already filled in with the song's name. In Woodshed for desktop, the results appear right there: press Add, and the video is added and lined up with the recording automatically. In the browser, Search on YouTube opens YouTube's results; copy a video's link and paste it in.
- Press Y to show or hide the video.

Woodshed 2.5.0 plays a playthrough video beside the chart, in time with the song.

- **Playthrough video.** On the Stage, choose ⋯ → Playthrough video… and paste a YouTube link to a drum cam or playthrough of the song. The video plays muted beside the chart on a laptop, or above it on an iPad, and follows everything you do: play, pause, jumps, loops and speed. At 70% the video plays at 70% too, so you can watch the drummer's hands on the bar you're stuck on.
- **Lining it up.** Woodshed for desktop can line it up for you: Line up automatically listens to the video's sound and finds where the recording starts in it. You can also type where the song starts in the video (or paste a link with a start time, like ?t=14), then nudge it by 10 ms, 100 ms or 1 s while it plays.
- **Angles.** Add more than one video (an overhead cam and a front cam, say) and switch between them under the video. Each device remembers which one you were watching.
- The video is muted by default because your stems are the sound. Turn up Video sound in the sheet to hear it. ✕ under the video hides it on this device, and ⋯ → Show video brings it back.
- Videos are saved with the song, so they show on all your devices and on links you share. Woodshed uses YouTube's privacy-enhanced player and never downloads the video itself. A video whose owner doesn't allow playback in other apps says so and offers Open on YouTube.

Woodshed 2.4.0 adds songs from stems you already have.

- **Stems of one song.** Choose or drop several audio files in Add a song and choose "Stems of one song" instead of "Separate songs". Woodshed picks this for you when the file names look like stems. Each file gets a role, guessed from its name: Full mix, Drums, Bass, Vocals, Guitar, Keys, Other or Leave out. Change any of them, and give the song its title.
- **Some stems.** With a full mix, Woodshed splits the mix as usual and uses your stems instead of its own, so your drum stem is the drums you hear. If you have a guitar or keys stem, the mix is split into 6 stems so it has a place.
- **All stems.** Without a full mix, nothing is split: your stems are the song, as they are. Files that are the same stem (drums_1 to drums_4 in a Clone Hero pack) are mixed into one. Finding bars and sections still works, from your stems mixed together.
- **Drop a folder.** Drop a stem pack's folder (Clone Hero, Rock Band or a folder of DAW bounces) onto the Library or the Add sheet, and its audio files are added. The folder's name becomes the song's title.
- A song added only from your own stems can't be re-split, because there's no mix to split.

Woodshed 2.3.0 makes busy drum charts easier to read, and lets you lay a chart out your way.

- **Lines that fit the notes.** The Stage's chart used to squeeze a busy part into four bars a line on a laptop (two on an iPad), so the notes ran into each other. Now each line holds as many bars as their notes fit: a groove gets three or four bars a line, and a dense fill gets the room it needs. Notes are also spaced a little more evenly.
- **Chart layout.** On the Stage, choose ⋯ → Chart layout… (or search for it in the command palette) to pick the bars per line (Auto, or 1 to 6), the spacing (Tight, Normal or Roomy), the size, and Together or Hands & feet notation. Reset layout goes back to Auto and Normal. These choices belong to the device, so your iPad and laptop can differ.
- **New line here.** Right-click a bar on the chart (or press and hold it on an iPad) and choose New line here to start a new line at that bar, for example at the start of each verse. Line breaks are saved with the song's drum chart, so they show on all your devices. Choose the item again to remove a break, or remove all of them with Clear line breaks in Chart layout.

Woodshed 2.2.1 keeps an imported chart's tempo as written.

- Importing a chart now only finds where its bar 1 starts in your recording. The tempo stays exactly as the tab writes it: no more re-timed bars, no tempo pins in the map and no follow switch. The line under Align says where bar 1 landed (a negative time when the recording cuts into the intro) and how many hits line up. Hear the start, Hear the end and the offset buttons fine-tune it.

Woodshed 2.2.0 lines an imported tab or chart up with your recording.

- **Import a chart from a file…** is one command wherever you are: the Stage's ⋯ menu, the command palette, the empty chart, Edit · Chart's Part ▾ and the desktop File menu. You can also drop a Guitar Pro, MIDI or Clone Hero file onto the song.
- **Lined up for you.** The chart keeps its own bars. Woodshed matches its drum hits against your recording's drum stem to find where bar 1 starts and how fast the recording really is, so a tab marked 115 BPM for a take at 114.7 no longer drifts by the end. If the recording speeds up or slows down, the bars follow it. Woodshed shows where bar 1 landed and how many hits line up, and Hear the start and Hear the end play the two places where a misaligned chart shows first. The offset nudges and Line up with the cue are still there for fine-tuning.
- **Fixed:** "Drum part from file…" placed a tab's notes on the song's own detected bars, so a detected pickup or a wrong tempo shifted every note across the bar lines. Importing now uses the chart's own bars, and it can replace a chart that doesn't fit your old map: "Replace the drum chart?" asks first, and Undo brings the old chart back. Your section names stay with the music, on the bar that starts at the same moment.

Woodshed 2.1.0 exports songs to other apps and turns your phone into a remote.

- **Export song.** On the Stage, choose ⋯ → Export song… (or Export… on a Library card) to save one ZIP with every stem as a WAV, a backing track without your part, the tempo map as MIDI, and the drum chart as MIDI and as a Guitar Pro file. Pick which stems to include, or choose Original files for smaller downloads. In a DAW, put the WAVs at the start of the session and import the tempo map: bars, the click and the grid follow the recording. When a song's bar 1 doesn't start at 0:00, the files begin with whole count-in bars and the WAVs with matching silence, so everything still lines up. A README in the ZIP explains the timing.
- **Phone remote.** Open Woodshed on your phone, signed in to the same account, and a bar appears in the Library whenever a song is open on your computer or iPad. Tap Remote to play, pause, start again, change sections and bars, loop the section, change speed, and turn count-in, the click and your part on and off, while you see the section, bar and speed. There's no pairing: any device signed in to your account can be the remote. Stage ⋯ → Phone remote… shows a QR code to open it the first time, and Settings → Pedals & keys can turn remote control off on a device.
- **Dialogs open in the middle of the window again.** In 2.0, the website and the desktop app applied some styles in the wrong order, so dialogs sat in the top-left corner. The same fault made a few details look slightly wrong: the Library list's header row, pinned songs, setlist covers, the key caps on buttons, and the export progress line in Settings → Plan. All of these now look as designed.

Woodshed 2.0.1 makes it easy to replace or clear a drum chart.

- Importing drums into a song that already has a chart now asks "Replace the drum chart?" and shows both note counts, instead of refusing. Replace chart swaps it in, and Undo brings the old chart back. This works from Edit · Chart → Part ▾ → Drum part from file… and from Find a chart's Use map + drum chart.
- Part ▾ → Clear drum chart… removes every note and reviewed mark in one undoable step. The tempo map, meters and sections stay.
- Press ⌘A (Ctrl+A) to select the bar, and again to select the whole part. Shift+→/← and Shift-click select a range of bars with their notes. Delete or Backspace removes them. Edit ▾ has Select all bars and Delete selected notes.

Woodshed 2.0.0 is a redesign built around practising: one Stage you can read from the drum throne, a Library built to pick up where you left off, and editing kept out of the way until you ask for it.

- **The Stage.** Opening a song shows the music full size with large readouts for the section, the next section, bar and beat, beat lamps, speed, loop and mix. On a laptop they sit in a right-hand rail; on an iPad in portrait they sit in a band above the music, with a dock of controls at the bottom. The Stage is always dark and uses the Atkinson Hyperlegible typeface. Distance (Near, Stand, Kit) scales the readouts and the chart for how far away you are.
- **Practise without fiddling.** Space plays from your loop or cue, Enter starts again with a count-in, and Shift+Space pauses. Loop a section with L, change speed with , and . (25–150%), take your own part out of the mix with M, and turn count-in on with C. Count-in can run before every loop pass. The speed trainer steps the tempo up each time round the loop.
- **Touches that don't wreck a take.** While a song plays, a stray tap never moves the playhead; tap the pill that appears to jump there. Leaving the song while it plays needs a press-and-hold.
- **The song strip.** Every section is a segment under the music. Tap one to go there (while playing, it jumps on the next downbeat), double-tap to loop it, and long-press for more.
- **Three ways to see a song.** Chart shows the drum part, following the recording. Road map shows a page of bars with each stem's waveform, your muted part hatched in. Songs without a bar grid show honest seconds instead of made-up bar numbers, with Tap the beat and Get bars one tap away. Stems shows every track with mute, solo and levels. V switches between them.
- **Spots, markers and resume.** Save a loop with its speed as a spot (B) and come back to it from the Library or the Spots list (J). Every song reopens exactly where you left it: cue, loop, speed, mix and view.
- **The Library.** Continue opens on the songs you practised last, with their loop and speed and a Resume button. Pinned songs and setlists sit underneath. Songs show their processing progress and plain-sentence errors on their own cards, and the Jobs popover shows every job. Sort, group by album or artist, filter, and select several songs to edit, pin, re-split or delete together.
- **Adding songs.** One box takes a link or a search. Woodshed shows the matching recordings, picks stems for the instrument you play, and adds the song to the front of the Library.
- **Editing.** Edit opens three tabs, Map, Chart and Details, with your song still loaded. Edit · Map has every tempo-map edit as a visible control, and Find a chart no longer freezes the app. Edit · Chart is the drum transcriber with menus for every command and a pad bank on iPad. Edit · Details saves each field as you leave it.
- **Everything else.** A command palette (Ctrl/⌘ K), a generated shortcut sheet (?), foot pedals (Settings → Pedals & keys, including MIDI pedals), a new Settings page, sharing with a read-only Shared Stage, and an Electron menu generated from the same commands.
- Practice settings, spots and sections from 1.x carry over automatically. Update Woodshed on every device you use: 1.x apps cannot see practice changes made in 2.0.

Woodshed 1.9.0 rebuilds drum notation so it reads like Guitar Pro and Songsterr, and adds a drum chart for rehearsing.

- Practice opens to a drum Chart when a song has a drum part. The playing bar is highlighted with a beat cursor, and the chart scrolls to keep it near the top. Scroll by hand to look ahead; press Follow to return. Choose Tracks to see the stems; your choice is remembered on this device.
- Section chips jump to Intro, Verse, Chorus and so on. Loop section loops the section that is playing. Tap a bar to play from it, and drag across bars to loop them. On an iPad, long-press the first bar and tap the last. Size, Together or Hands / feet notation, and Mute drums are one tap away. The chart fits two dense bars per line on an iPad in portrait and three on a laptop.
- Notation is engraved the way Guitar Pro writes it: one bracketed tuplet per beat, beaming by beat, rests that show the beat, accents, ghost notes, flams, drags, rolls and sticking. Choose Together (one rhythm, like Songsterr) or Hands / feet (hands stems up, feet stems down).
- The kit now has 27 pieces, matching Guitar Pro: china, splash, two crashes and their chokes, half-open hi-hat, ride edge, bell and choke, cowbell, five toms, rimshot, cross-stick, kick and pedal hi-hat.
- Transcribe writes notes where they fall; Woodshed works out how they are written. Choose a step (1–7, / for triplets and other tuplets), press drum keys to write at the cursor and R to skip a step. Double-click the staff to write the drum on that line. Drum lanes show only the pieces in use, aligned with the waveform. Tuplet on this beat… covers quarter-note triplets and other rhythms that span beats.
- Guitar Pro drum imports keep their articulations, accents, ghosts, flams, drags, rolls, tuplets and section names, and ties no longer become extra hits. MIDI and chart imports keep china and splash, and a played performance snaps to the simplest rhythm per beat.
- Existing drum parts open and are upgraded automatically. Once 1.9.0 saves a drum part, earlier versions of Woodshed can no longer open it, and they cannot overwrite it. Update Woodshed on every device you use.

Woodshed 1.8.0 imports Guitar Pro scores directly.

- In Tempo map → Find / import, choose a `.gp3`, `.gp4`, `.gp5`, `.gpx` or `.gp` file. Its tempo changes, meter changes, pickups, repeats and alternate endings become editable Woodshed timing. Use the existing offset controls to line it up with your recording.
- A percussion part can seed an editable drum draft through Use map & import drums. Guitar parts provide timing without inventing drum notes; existing written drum parts stay protected.
- Timing follows the score's tempo. Backing-track audio sync points are not applied, and gradual tempo transitions need review. Check the beginning and end against your recording. Free-time bars and meters Woodshed cannot represent report an error.
- Files stay on your device. The Guitar Pro reader loads only when needed. Bounded container checks cover GPX compression and modern Guitar Pro ZIP files, including files written by Guitar Pro itself.

Woodshed 1.7.0 adds tempo-map discovery, alignment, and drum-draft imports.

- In Tempo map, choose Find / import to search Chorus Encore and the human-annotated Harmonix Set. Import Chorus SNG or ZIP downloads directly, or select a MIDI, Clone Hero chart, or beat-timestamp file. Guitar Pro and Songsterr users can export MIDI first.
- Try another candidate without losing your map. Each candidate keeps its own offset while the view is open. Move the entire grid earlier or later by 10 or 100 ms, type an offset, or align the first downbeat to the waveform cursor. Cancel restores your map; Keep map saves ordinary editable timing.
- Audition against the recording with Play / pause. Check near the beginning and end: an offset fixes a constant mismatch; timing drift needs another version or pin corrections. Different recording lengths are called out.
- MIDI percussion, Rock Band drum tracks, and supported chart drum lanes can seed a drum transcription. Use map & import drums opens an editable, unreviewed draft in Transcribe. The preview reports kit approximations, skipped hits, and rhythmic rounding. Existing written drum parts are never overwritten by this import. Guitar-only charts supply timing without inventing drum notes.
- Tempo changes, meter changes, compound meters, and negative intro offsets retain their musical timing. Beat-only sources provide timing, not invented drum notes. Unsupported file formats and timing features report an error instead of silently flattening them.

Woodshed 1.6.2 fixes repeated background saving in drum transcription.

- Saving a drum part now stops after the server acknowledges its content, including parts loaded from another device or recovered after an interrupted save.
- Unchanged tempo-map updates and practice settings no longer trigger redundant saves.
- The server stops unchanged notation saves from older apps before reading the full part again. If an older app shows a connection warning after saving, update Woodshed. Its saved part and local draft are retained.

Woodshed 1.6.1 redesigns the tempo map so it's easier to read and to use.

- A tempo lane above your stems shows bar numbers, meter changes, section labels and a tempo curve. Steady stretches are flat steps and ramps are slopes. A stretch that disagrees with the stretches on both sides turns amber, which usually means a miscounted bar.
- In the lane, drag a pin's handle to move it, hover to see its bar and time, and double-click to pin or unpin a line.
- The selected bar is highlighted across the lane and the stems, and pinned beats are drawn solid through the waveform. The edit cursor is hidden while you map, so there's one less line to tell apart.
- An inspector shows the bar, meter, tempo and pin at the selection. Pin, Tap along and Edit bar are one click away, with their keys printed on them. Less common tools are under More. The hints change with what you're doing, and ? shows every key.
- Change a meter without moving any beats. When the beats around a bar are pinned (a tap-along or detected map), ↑/↓ and Edit bar keep every beat where it is and slide the later bar lines. When only downbeats are pinned, those bar lines stay and the beats between them re-spread. Edit bar lets you pick either one.
- Edit bar works in place with labelled fields. Hidden fields can no longer block Apply.
- Beat detection can be started from the tempo map and reports its progress there.
- A song you haven't mapped yet opens with a one-line how-to, and its placeholder tempo is no longer shown as a pin.

Woodshed 1.6.0 adds a keyboard-driven tempo map for lining the beat grid up with any recording, whether or not it was played to a click.

- Press Shift+M, or choose Tempo map in the transport, to map the song. ←/→ moves bar by bar and Shift+←/→ beat by beat. The playhead follows the selection, and Cmd+←/→ jumps between pins and meter changes. Type a bar number and press Enter to jump to it.
- Pin bars instead of hunting for a BPM. Stop on a downbeat and press D, or press T for a beat. Tempo between pins is worked out exactly, to hundredths of a BPM. For a song played to a click, pin bar 1 and one late downbeat and you're done. If the bar number is off, Alt+←/→ renumbers the pin and the tempo re-solves.
- Tap along with songs that weren't played to a click. Play and tap T on every beat (D on downbeats keeps the bar count in sync). Each tap pins the next beat. Taps are corrected for audio latency and snap to the nearest hit in the drum stem. You can also calibrate how early or late you tap. A whole tapping pass undoes in one step.
- Fix meters without moving anything. ↑/↓ adds or removes a beat from the bar until the next meter change; Shift limits it to one bar. E edits the meter, beat grouping (such as 2+2+3), pickup length, section label and open-ended tempo. Pinned bars never move. A miscounted bar shows up as a stretch with an odd tempo.
- Ramps. R turns the stretch between two pins into a gradual tempo change for accelerandos and ritardandos.
- P loops the bars around the selection with the click. ,/. nudges the selected bar line by 10 ms (1 ms with Shift) while you listen, and ←/→ steps the loop through the song. Cmd+Z undoes any change.
- The metronome, count-in, beat grid, snapping, bar readout and drum transcription all share this one map. Fixing the map fixes the drum part's timing too. Map edits that would strand written notes are refused, and Transcribe's bar and alignment commands open the tempo map.
- Detected beats now feed the tempo map, so they can be refined with the same keys. Compound and odd meters click their felt pulse: dotted quarters in 6/8, 2+2+3 in 7/8.
- Existing songs keep their clicks exactly where they were, including drum parts' timing. Shared songs include the full tempo map.

Woodshed 1.5.1 speeds up local audio processing.

- Uses Apple GPU acceleration on supported Macs and NVIDIA CUDA on supported Windows/Linux PCs. If the accelerator cannot process a track, Woodshed retries on CPU.
- Uses more available CPU cores instead of the previous four-thread limit. Keeps your chosen separation model and quality settings.
- Encodes stem files concurrently and avoids loading PyTorch twice before separation.
- Shows the active processor during separation and records local runtime diagnostics for troubleshooting.
- NVIDIA acceleration downloads a separate runtime on first use, then reuses it. CPU processing works without that download. Macs use their built-in GPU support.
- Includes the drum transcription workspace and note-entry improvements already available on the web.

Woodshed 1.5.0 adds song sharing.

- Choose Share in the player or Share song from a library card to create an unlisted link. Anyone with the link can listen and practice in their browser; signing in lets them add the song to their library.
- Shared songs include their audio stems, artwork, song metadata, tempo maps, time signatures, downbeats and beat corrections, loop, playback speed, mixer, grid, and count-in settings. Private notes, personal tags, account details, and original file paths stay private.
- Add to library creates an independent copy without processing the audio again. Your copy and practice settings remain yours if the sender changes or deletes the original or stops sharing. Copies count toward your cloud storage.
- Stop sharing disables the link. Creating another link produces a new address. Existing saved copies are retained.
- Duplicate saves, interrupted copies, unavailable audio, and storage limits are handled without creating partial library entries. Signing in returns you to the shared song and finishes the requested save.

Woodshed 1.4.5 adds system-aware dark mode, a repeatable practice transport, and a stable startup.

- Appearance follows your system by default and updates when the system changes. Choose System, Light, or Dark in Settings, on sign-in, or on the download page. Choices are remembered on the current device. Waveforms, loading states, dialogs, and native desktop windows follow the same appearance.
- The edit cursor is separate from the moving playback head. Click a waveform to select your start. Space plays or stops; stopping returns to that start by default. Enter or the Pause button pauses and resumes in place, without repeating count-in. Settings also offers “Stay at playback position.”
- A dashed edit cursor and Start readout keep the selected position visible. Repeated playback, loop changes, seeks, rate changes, and canceled count-ins preserve the intended start.
- Startup keeps the library skeleton in place while restoring the session and receiving the first library and job snapshots. Restored sessions skip sign-in, and the app no longer flashes an empty library. Independent startup reads run together, artwork loads without blocking song controls or replacing keyboard focus, and slow or failed connections offer retry.

Woodshed 1.4.4 refreshes the app icon and desktop download experience.

- A new cobalt-blue and ivory W icon matches Woodshed’s current styling across the desktop app, browser tab, and saved web shortcuts.
- The download page detects macOS, Windows, and Linux and offers the matching installer directly. All supported installers, including the Mac ZIP, appear on the Woodshed site with file sizes and version details.
- Phones and tablets open the web player by default, with desktop downloads available on the same page. Mac downloads clearly require Apple Silicon.
- Downloads follow the current published release, with a saved set of verified installers available if the release lookup is temporarily unavailable.

Includes the navigation, count-in, and keyboard improvements from 1.4.3:

- macOS releases now support Apple Silicon (arm64) only. Windows and Linux builds continue.
- Panning stops cleanly at either song boundary without changing zoom. Horizontal trackpad gestures retain their direction through momentum, and wheel units are normalized across devices.
- Manual timeline scrolling pauses Follow so the playhead cannot pull the view back. Use Follow or start playback again to resume it. Overview edge resizing keeps the opposite edge fixed.
- Count-in length is customizable from 1–16 bars or beats and works independently of the regular metronome. Audible pre-roll optionally plays the song leading up to the start point; it is off by default. Missing audio before the beginning of a song stays silent while the full count-in completes.
- Count-in clicks and playback share the audio clock at every speed. Space or Pause cancels immediately and returns to the intended start point. Seeking or changing playback settings cancels an active count-in. Settings are saved even when leaving the song immediately.
- Mouse-clicked checkboxes, sliders, selectors, and buttons no longer capture the next Space press. Text entry, dialogs, and Tab-focused controls retain their normal keyboard behavior. Holding Space cannot repeatedly toggle playback.

Includes the playback and loading improvements from 1.4.2:

- Plays the original audio without time-stretch processing at 1.00×. Disabling Keep pitch also uses native varispeed playback.
- Keeps stems phase-coherent when preserving pitch at other speeds by processing all channels together. Switching back to normal speed silences the processed tail so it cannot overlap the original audio.
- Keeps the playhead and metronome aligned through loop changes, seeks, pauses, and speed changes. Disabling a loop continues from the current song position rather than accumulated loop time.
- Double-clicking the speed slider restores 1.00×. Keep pitch is enabled by default, with a remembered toggle beside Speed.
- Shows the current bar, total bars, and beat beside the playback time, following the detected beat grid or manual tempo map.
- Keeps the song layout steady while audio loads, with waveform skeletons, progress inside the track panel, and retry on failure. Removes the stray page-shifting spinner.

Existing desktop users can select **Check for Updates** from Settings or the Woodshed menu.

Choose `.dmg` for macOS on Apple Silicon (arm64), `.exe` for Windows, or `.AppImage` for Linux. Windows is unsigned. Make the Linux AppImage executable before opening it. Processing model weights download on first use.
