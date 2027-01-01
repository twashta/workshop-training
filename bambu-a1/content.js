/* All the words of this page. Change a line here and the page and the search both change.
   t = title, s = one short line, do = numbered actions, more = extra text in the pop-up, pic = picture (assets/pics.js),
   facts = [[name, value]], link = [address, text], find = extra search words that nobody sees, only = 'lite' or 'box' AMS. */
course('bambu-a1', {
  line: 'Prints strong plastic parts, in up to four colours.',

  stop: { h: 'Before you switch it on', items: [
    { pic: 'serial', t: 'Early A1? It may be recalled', s: 'Check its number: sixth character A', more: 'Look at the sticker at the back. If the <b>sixth character</b> of the serial number is <b>A</b>, the printer was recalled in 2024. Its heatbed cable can short and spark. Do not use it. Contact Bambu Lab.', link: ['https://www.cpsc.gov/Recalls/2024/Bambu-Lab-Recalls-A1-3D-Printers-Due-to-Electric-Shock-and-Fire-Hazards', 'Recall notice'], find: 'recall recalled fire shock danger' },
    { pic: 'hot', t: 'The nozzle burns', s: '300 °C. Let it cool first', more: 'The nozzle reaches 300 °C and the bed 100 °C. Let them cool before you touch them.', find: 'hot burn temperature maximum' },
    { pic: 'bedmove', t: 'The bed moves fast', s: 'Keep hands and sleeves away', more: 'It slides out at the front and at the back. Keep hands, sleeves and cables out of its way.' },
    { pic: 'plastics', t: 'PLA, PETG and TPU only', s: 'No ABS, no ASA', more: 'ABS and ASA give off irritating fumes, and the A1 is open.' },
    { pic: 'nobox', t: 'Do not box it in', s: 'Bambu Lab advises against it', find: 'enclosure enclose cabinet cover tent' },
    { pic: 'air', t: 'Air the room', s: 'Do not sit right beside it', more: 'Hot plastic gives off very fine particles.', find: 'fumes smell ventilation window' },
  ] },

  views: [
    { id: 'setup', pic: 'dsetup', t: 'Set it up', ams: true, blocks: [
      { html: 'plan', h: 'Make room first', look: 'rows', items: [
        { t: 'Heavy, steady table', s: 'The A1 shakes as it prints', find: 'desk wobble vibration' },
        { t: '195 mm free behind, 90 mm in front', s: 'The bed moves out at both ends', more: 'If the bed hits a wall, a cable or a mug, the print is ruined. The heatbed cable also needs the space behind. In all, the printer needs 695 mm from front to back.', find: 'space clearance distance wall depth' },
        { t: 'AMS lite 50 mm to the right', s: 'Further away, feeding fails', only: 'lite', more: 'Further away, the tubes bend too much. Allow 620 mm of height for the tubes. Printer and AMS lite together are 680 mm wide.', find: 'space clearance distance height width' },
        { t: 'One gentle curve for the tube', s: 'From the AMS to the printer', only: 'box' },
        { t: '10 to 30 °C', s: 'Away from sun and water', find: 'room temperature' },
        { t: 'Empty box under the left end', s: 'The waste drops there', more: 'Put it on the floor or table, below the left end of the cross rail.', find: 'poop purge bin' },
      ] },
      { h: 'Put it together', look: 'steps', link: ['https://wiki.bambulab.com/en/a1/manual/unboxing-a1-combo', 'Bambu Lab’s assembly photos'], items: [
        { pic: 'lift', t: 'Lift it by the base', s: 'Never by the bed or the rail', more: 'Hold the plastic base, or the two uprights. The base is heavy, so work with a helper.', find: 'unbox carry move' },
        { pic: 'ties', t: 'Free the moving parts', s: 'Cut the ties, take out the foam', more: 'One tie is under the bed. More are around the toolhead. Also remove any stoppers screwed to the uprights.', find: 'unbox zip tie packaging' },
        { pic: 'frame', t: 'Join base and frame', s: 'Tilt it in, then 12 screws', more: 'Tilt the base about 45°, pass it through the frame and lower it. Slide the bed aside to reach all 12 screws.' },
        { pic: 'cablebox', t: 'Fit the cable box', s: 'Three plugs, matched by colour', more: 'Lay the printer on its back at the edge of the table. Slide the box up until the USB-C plug is fully in. Then join the three plugs by colour.' },
        { pic: 'wiper', t: 'Fit the purge wiper', s: 'Left end of the rail, one screw' },
        { pic: 'amslite', t: 'Build the AMS lite', s: 'Four screws, then the holders', only: 'lite', more: 'Fix it to its stand with four screws. Push on the spool holders, yellow to yellow and green to green.' },
        { pic: 'tubes', t: 'Connect the four tubes', s: 'Short: 1 and 2. Long: 3 and 4', only: 'lite', more: 'The numbers are the AMS ports. Push all four tubes firmly into the hub on the toolhead.', find: 'ptfe' },
        { pic: 'clip', t: 'Clip the tubes, plug in', s: 'Nothing may sag onto the bed', only: 'lite', more: 'Clip the cable and tubes together. Plug the 4-pin cable into either socket on the printer.' },
        { pic: 'hub', t: 'Fit the hub', s: 'On the motor cover, outlet up', only: 'box', more: 'Print the A1 hub bracket first. Snap it onto the motor cover of the cross rail. Then slide in the hub with its outlet facing up.' },
        { pic: 'amstype', t: 'Choose the AMS type', s: 'Settings, AMS Options, AMS Type', only: 'box', more: 'Unplug an AMS lite if there is one. Do this before you connect the new AMS.' },
        { pic: 'hubcables', t: 'Connect hub and AMS', s: 'Two tubes, two cables', only: 'box', more: 'One tube goes from the AMS to the hub, one from the hub to the toolhead. The 4-pin cable joins printer and hub. The 6-pin cable joins hub and AMS. Use the cable that came with your AMS.' },
        { pic: 'plateon', t: 'Plate on, power on', s: 'Peel off the films first', more: 'Peel the film off the screen, and off the bed if there is one. Lay the plate flat against its stops.' },
        { pic: 'wifi', t: 'Join Wi-Fi', s: '2.4 GHz only. Scan the code', more: 'The A1 can only join a 2.4 GHz network. Then scan the code on the screen with the Bambu Handy app.', find: 'account login network internet phone app' },
        { pic: 'calib', t: 'Let it calibrate', s: 'Humming and shaking is normal', more: 'It hums, shakes and taps the plate. Run this again whenever you move the printer.', find: 'noise' },
        { pic: 'slidebed', t: 'Slide the bed by hand', s: 'Power off, once, end to end', more: 'Push it gently. It can be stiff after shipping.' },
      ] },
      { h: 'Which AMS is it?', look: 'rows', items: [
        { t: 'AMS lite', s: 'An open stand with four spools', more: 'This is the one in the A1 Combo. One AMS lite fits each printer, so you get four colours.', find: 'combo' },
        { t: 'Box AMS', s: 'AMS, AMS 2 Pro or AMS HT', more: 'The A1 needs extra parts for these: the <b>A1 Series AMS Hub</b>, printer firmware <b>01.07.00.00</b> or newer, and Bambu Studio <b>2.3</b> or newer. You can join up to four units. They do not work together with an AMS lite.', find: 'requirements firmware version hub' },
        { t: 'Drying in the AMS', s: 'Only AMS 2 Pro and AMS HT', more: 'They can dry filament only when their own power supply is plugged in.', find: 'dry damp moisture' },
      ] },
    ], next: 'first' },

    { id: 'first', pic: 'dprint', t: 'First print', blocks: [
      { look: 'steps', items: [
        { pic: 'wash', t: 'Wash the plate', s: 'Warm water and dish soap', more: 'Dry it, and hold it by the edges. Skin oil stops plastic from sticking.', find: 'clean bed adhesion' },
        { pic: 'loadpla', t: 'Load PLA', s: 'Wait until the light is steady', more: 'While the slot light pulses, the AMS is still feeding. See <a href="#load">Load a spool</a>.' },
        { pic: 'pick', t: 'Pick a small model', s: 'On the screen: Print Files', more: 'Use a model that is already on the printer. That way you test the machine and not your settings.' },
        { pic: 'checks', t: 'Switch on both checks', s: 'Bed Leveling, Flow Calibration', more: 'On the screen they are called Bed Leveling and Dynamic Flow Calibration. Leave both on for every print.' },
        { pic: 'colours', t: 'Check the colours', s: 'Tap a slot to change it', more: 'The screen shows which slot prints each colour.' },
        { pic: 'first', t: 'Print, and watch', s: 'Lines flat, touching and stuck?', more: 'See the whole first layer go down. If the lines do not stick, stop and wash the plate again.', find: 'first layer' },
        { pic: 'bend', t: 'Let it cool, then bend', s: 'The part pops off', more: 'Take off the plate and bend it gently. Do not pull parts off a warm plate.', find: 'remove release' },
      ] },
    ], next: ['../bambu-studio/index.html#path', 'Print your own model'] },

    { id: 'load', pic: 'dspool', t: 'Load a spool', ams: true, tabs: true, blocks: [
      { h: 'Load', look: 'steps', items: [
        { pic: 'cutangle', t: 'Cut the tip at an angle', s: 'A clean point feeds best', find: 'load filament' },
        { pic: 'hang', t: 'Hang the spool', s: 'Filament comes off the bottom', only: 'lite', more: 'It should run straight into the feeder.', find: 'load filament direction' },
        { pic: 'pushin', t: 'Push it into the feeder', s: 'It pulls in 40 cm by itself', only: 'lite', find: 'load filament' },
        { pic: 'pushslot', t: 'Push it into the slot', s: 'Until the feeder grabs it', only: 'box', find: 'load filament' },
        { pic: 'chip', t: 'Not a Bambu spool?', s: 'Tap the slot, Edit, set type and colour', more: 'Bambu spools are recognised by a chip. With any other brand, the printer does not know how hot to go until you tell it.', find: 'other brand generic rfid third party' },
      ] },
      { h: 'Unload', look: 'steps', items: [
        { pic: 'unload', t: 'Tap the slot, then Unload', s: 'Also after a cancelled print', more: 'If you cancelled a print, you must unload yourself, or the filament stays in the toolhead.', find: 'remove change filament' },
        { pic: 'wind', t: 'Wind it in by hand', s: 'Turn the spool', more: 'If the filament is stuck, press the release button on the feeder.', find: 'remove filament' },
        { pic: 'park', t: 'Park the loose end', s: 'Push it into a hole in the spool', more: 'This one habit prevents most tangles.', find: 'tangle knot' },
        { pic: 'pulloff', t: 'Pull the spool off', s: 'With both hands', only: 'lite', more: 'Do not pull by one side.' },
      ] },
      { h: 'What the lights mean', look: 'cards', only: 'lite', items: [
        { pic: 'led1', t: 'White, running round', s: 'All four slots are empty', find: 'led light ams status' },
        { pic: 'led2', t: 'Steady white', s: 'Ready. You may take it out', find: 'led light ams status loaded' },
        { pic: 'led3', t: 'Pulsing white', s: 'Busy. Do not pull', more: 'It is feeding, or reading the chip.', find: 'led light ams status blinking' },
        { pic: 'led4', t: 'Two red flashes', s: 'Feeding failed', more: 'Feeding or pulling back did not work. See <a href="#fix">Fix a problem</a>.', find: 'led light ams status blinking error' },
        { pic: 'led5', t: 'Pulsing red', s: 'This slot is empty. Load it', more: 'The print needs this slot.', find: 'led light ams status blinking' },
        { pic: 'led6', t: 'All four red', s: 'Printer and AMS lost contact', more: 'Switch off, and push both ends of the 4-pin cable back in.', find: 'led light ams status error cable' },
      ] },
      { h: 'Good to know', look: 'cards', items: [
        { pic: 'lowheavy', t: 'Heavy spools go low', s: 'Slots 2 and 3', only: 'lite', more: 'The stand is steadier that way.' },
        { pic: 'spoolfit', t: 'Will my spool fit?', s: '40 to 68 mm wide', only: 'lite', more: 'The hole must be 53 to 58 mm.', find: 'size diameter' },
        { pic: 'backup', t: 'Never run out', s: 'Turn on AMS Filament Backup', more: 'A second spool of the same type and colour takes over when one runs out.', find: 'empty automatic refill' },
        { pic: 'outside', t: 'Print without the AMS', s: 'Use the outside spool holder', more: 'Choose the external spool when you send the print.' },
        { pic: 'bag', t: 'Keep it dry', s: 'Seal spools in a bag', only: 'lite', more: 'On the AMS lite the spools are open to the air.', find: 'moisture damp store storage' },
      ] },
    ], next: 'filament' },

    { id: 'filament', pic: 'dfilament', t: 'Pick a filament', ams: true, blocks: [
      { look: 'fil', hint: 'Nozzle and plate temperature. The mark shows if it may go in your AMS.', items: [
        { t: 'PLA', s: 'Start here', col: '#ffd21f', noz: 220, bed: 65, lite: 'yes', box: 'yes', more: 'For PLA Basic and Matte. It softens at about 50 °C, so it is not for a hot car.', find: 'basic matte easy' },
        { t: 'PLA Silk+', s: 'Shiny', col: '#e8b7ff', noz: 230, bed: 65, lite: 'yes', box: 'yes', more: 'For display parts.' },
        { t: 'PETG', s: 'Tougher than PLA', col: '#2f8dff', noz: '245', bed: 70, lite: 'yes', box: 'yes', more: '245 °C for PETG Basic, 240 °C for PETG HF. Tougher, and takes more heat than PLA. Dry it first.', find: 'basic hf strong heat' },
        { t: 'TPU for AMS', s: 'Firm rubber', col: '#7fe3ab', noz: 230, bed: 35, lite: 'yes', box: 'yes', more: 'A firmer rubber made for the AMS. Dry it first.', find: 'flexible soft bend' },
        { t: 'TPU 95A or softer', s: 'Soft rubber', col: '#12a15c', noz: 230, bed: 45, lite: 'no', box: 'no', more: 'Use the outside spool only. It jams in the AMS.', find: 'flexible bend' },
        { t: 'Support for PLA', s: 'Peels off cleanly', col: '#f8fbfc', noz: 220, bed: 65, lite: 'yes', box: 'yes', more: 'Use it only where support touches the part.' },
        { t: 'PVA', s: 'Dissolves in water', col: '#ffe9c9', noz: 240, bed: 65, lite: 'dry', box: 'dry', more: 'For support. Damp PVA goes soft and jams, so use it in the AMS only when it is dry.', find: 'soluble support' },
        { t: 'Bambu PLA-CF', s: 'Carbon fibre', col: '#54636d', noz: 230, bed: 65, lite: 'yes', box: 'yes', more: 'Needs a hardened steel nozzle. Use other brands from the outside spool.' },
        { t: 'PLA Wood', s: 'Brittle', col: '#a8703a', noz: 220, bed: 65, lite: 'no', box: 'yes', more: 'It snaps in the AMS lite.' },
        { t: 'PETG-CF', s: 'Carbon fibre', col: '#1b262d', noz: 255, bed: 70, lite: 'no', box: 'yes', more: 'Needs a hardened steel nozzle.' },
        { t: 'PLA Glow', s: 'Wears out the feeder', col: '#c8ff6b', noz: 220, bed: 65, lite: 'no', box: 'no', more: 'Needs a hardened steel nozzle. Use the outside spool.', find: 'dark' },
        { t: 'ABS, ASA, PC, nylon', s: 'Not on the A1', col: '#d3132a', lite: 'never', box: 'never', more: 'They warp and split without a warm, closed chamber. ABS and ASA fumes irritate.' },
      ] },
      { look: 'text', text: 'These are Bambu Studio’s presets for the A1, with a 0.4 mm nozzle and the textured plate. Dry any filament that pops, hisses or leaves strings.' },
    ], next: 'load' },

    { id: 'fix', pic: 'dfix', t: 'Fix a problem', note: 'Read the message on the screen first. Wear heat-proof gloves near a hot nozzle.', blocks: [
      { h: 'What do you see?', look: 'cards', items: [
        { pic: 'nostick', t: 'First layer does not stick', do: ['Wash the plate with dish soap. Alcohol only spreads the grease.', 'Turn on Bed Leveling.', 'In Bambu Studio, set the plate to Textured PEI.'], find: 'adhesion loose detached spaghetti print bed' },
        { pic: 'squash', t: 'First layer squashed or scraped', do: ['Run Auto Bed Leveling.', 'Check that the clip holding the nozzle is fully closed.', 'Still there? <a href="https://wiki.bambulab.com/en/a1-mini/troubleshooting/print-issues-troubleshooting">Tighten the four small screws</a> behind the heater.'], find: 'wavy rough nozzle scratches too low' },
        { pic: 'blob', t: 'Ball of plastic on the nozzle', do: ['Stop the print. Do not pull.', 'Heat the nozzle to soften the plastic.', 'Follow the <a href="https://wiki.bambulab.com/en/a1-mini/maintenance/hotend_blob">blob cleaning guide</a>.'], more: 'Next time, wash the plate and watch the first layer.', find: 'blob hotend lump' },
        { pic: 'noflow', t: 'Thin lines, or nothing comes out', do: ['Heat the nozzle to 250 °C for PLA, and push filament through from the Control page.', 'Still blocked? Use the pin from the box.', 'Then do a <a href="https://wiki.bambulab.com/en/a1-mini/troubleshooting/nozzle-clog#cold-pull-a1">cold pull</a>.'], find: 'clog clogged blocked under extrusion gaps' },
        { pic: 'warp', t: 'Corners lift off the plate', do: ['Wash the plate.', 'Add a brim.', 'Keep the printer out of draughts.'], find: 'warping curl bend' },
        { pic: 'shift', t: 'Layers shifted sideways', do: ['Clear the space. The bed hit something, or a part came loose.', 'Check the belts when the screen asks.'], find: 'layer shift offset' },
        { pic: 'strings', t: 'Strings, bubbles or popping', do: ['The filament is damp. Dry it.', 'Store it sealed.'], find: 'stringing hair moisture wet hiss sound' },
        { pic: 'wipermess', t: 'Waste piles up on the wiper', do: ['Switch off.', 'Clear it with tweezers.', 'Empty the waste box.'], find: 'poop purge' },
      ] },
      { h: 'What does it say?', look: 'cards', items: [
        { pic: 'notfed', t: '“Unable to feed filament into the extruder”', do: ['Look for a tangle.', 'Cut a clean end and load again.', 'Push both ends of the tube right in.', 'Look for a broken piece in the hub on the toolhead.'], find: 'message error ams load' },
        { pic: 'noflow', t: '“Failed to extrude the filament”', do: ['Treat it as a blocked nozzle first.', 'Only one slot fails? Clean the feeder gears in that slot.'], find: 'message error clog' },
        { pic: 'stuckin', t: '“Failed to pull out the filament from the toolhead”', do: ['Switch off.', 'Press the cutter lever, hold back the tension lever and pull the filament out by hand.', 'Look for a broken piece in the hub.'], find: 'message error stuck unload' },
        { pic: 'sharpbend', t: 'Says tangled, but is not', do: ['The tubes are bent too sharply.', 'Move the AMS closer and straighten them.'], find: 'tangle pause message' },
        { pic: 'noams', t: 'The AMS does not show', do: ['Check the 4-pin cable.', 'Open Settings, AMS Options, AMS Type.'], find: 'missing not detected' },
        { pic: 'noapp', t: 'Printer not in the app', do: ['Join a 2.4 GHz network.', 'Add the printer with the code under Account on its screen.'], find: 'offline wifi handy connect' },
      ] },
    ], next: 'care' },

    { id: 'care', pic: 'dcare', t: 'Look after it', note: 'Switch off and let it cool first.', blocks: [
      { look: 'cards', items: [
        { pic: 'careplate', when: 'Every print', t: 'Check plate and waste box', s: 'Clean plate, box not full' },
        { pic: 'carefan', when: 'Every week', t: 'Clean the two fans', s: 'Pick out dust and threads', more: 'Both are in the toolhead.' },
        { pic: 'oilrail', when: 'Every month', t: 'Oil the rails', s: 'Wipe, oil, slide end to end', more: 'Do the cross rail and the two bed rails. Wipe them first, then oil them and slide everything from end to end.', find: 'lubricate' },
        { pic: 'nozzle', when: 'Every month', t: 'Clean inside the nozzle', s: 'Wipe the heater, do a cold pull', more: 'Wipe the heater behind the nozzle with alcohol.', link: ['https://wiki.bambulab.com/en/a1-mini/troubleshooting/nozzle-clog#cold-pull-a1', 'How to do a cold pull'] },
        { pic: 'tubechange', when: 'Every 2 months', t: 'Change the white tubes', s: 'Sooner if scratched inside', find: 'ptfe' },
        { pic: 'greasez', when: 'Every 3 months', t: 'Grease the upright screws', s: 'And oil the belt pulleys', more: 'Grease the two upright screws. Put a drop of oil on the belt pulleys.', find: 'lubricate z axis lead screw' },
        { pic: 'cutter', when: 'Every 3 spools', t: 'Check the cutter blade', s: 'A blunt one spoils colour changes' },
        { pic: 'nozzle', when: 'Every 5 spools', t: 'Clean nozzle and feeding gear', s: 'Carbon fibre: every 2 spools' },
        { pic: 'belt', when: 'When it asks', t: 'Tighten a belt', s: 'The screen tells you which one', more: 'The printer measures the belts itself.' },
      ] },
      { h: 'Oil or grease?', look: 'cards', link: ['https://wiki.bambulab.com/en/a1/maintenance/basic-maintenance', 'Bambu Lab’s maintenance guide, with photos'], items: [
        { pic: 'oil', t: 'Oil', s: 'For the rails', more: 'Oil and grease both come in the box.' },
        { pic: 'greasetube', t: 'Grease', s: 'Upright screws. Never the cross rail', more: 'Oil and grease both come in the box.' },
      ] },
    ], next: 'fix' },

    { id: 'videos', pic: 'dvideo', t: 'Videos', blocks: [
      { look: 'videos', items: [
        { yt: 'VbFgPQ6pIfw', len: 368, t: 'Unboxing and assembly', s: 'Official. Keep it open while you build', by: 'Bambu Lab, 2025' },
        { yt: 'Pd6tnFklBk4', len: 868, t: 'Set up an A1 Combo, slowly', s: 'Someone explains each step', by: 'Micro Center, 2025', at: [[177, 'Assembly'], [480, 'Fitting the AMS'], [629, 'Setting up'], [787, 'First print']] },
        { yt: 'Gjr7RRh7-is', len: 3301, t: 'The long guide to the A1', s: 'From the box to saving filament', by: 'Embrace Making, 2024', at: [[227, 'Assembly'], [819, 'First print'], [2084, 'Flush into an object'], [2360, 'Fewer colour changes']] },
        { yt: 'N2UqfLzeI0I', len: 1453, t: '12 maintenance steps', s: 'The best-rated care video', by: 'The Edge of Tech, 2024' },
        { yt: 'USE-Q4Mz7-o', len: 541, t: 'Maintenance in nine minutes', s: 'The same job, shorter', by: 'Planet 3DP, 2025' },
        { yt: '-bYwgUPOIq8', len: 268, t: 'Clean a blob off the nozzle', s: 'Watch this before you touch it', by: 'Bambu Lab, 2024' },
        { yt: 'p4GwOSc-OFI', len: 241, t: 'Connect a box AMS', s: 'For AMS, AMS 2 Pro and AMS HT', by: 'Bambu Lab, 2025' },
      ] },
    ], next: 'first' },

    { id: 'studio', pic: 'dstudio', t: 'Print your own', go: '../bambu-studio/index.html' },

    { id: 'sources', t: 'Sources and limits', blocks: [
      { look: 'text', text: 'Written in our own words from these pages, read on 1 January 2027. The newest A1 firmware then was 01.09.00.00. The steps were not tried on our own printer yet. If the screen differs, follow the screen, then correct this page.' },
      { look: 'rows', items: [
        { t: 'Everything about the A1', s: 'Bambu Lab Wiki', go: 'https://wiki.bambulab.com/en/a1' },
        { t: 'Assembly with pictures', s: 'Bambu Lab Wiki', go: 'https://wiki.bambulab.com/en/a1/manual/unboxing-a1-combo' },
        { t: 'First print with the AMS lite', s: 'Bambu Lab Wiki', go: 'https://wiki.bambulab.com/en/a1/manual/first-print-with-ams-lite' },
        { t: 'A1 questions and answers', s: 'Bambu Lab Wiki', go: 'https://wiki.bambulab.com/en/a1/manual/faq' },
        { t: 'AMS lite manual', s: 'Bambu Lab Wiki', go: 'https://wiki.bambulab.com/en/ams-lite' },
        { t: 'Other AMS units on the A1', s: 'Bambu Lab Wiki', go: 'https://wiki.bambulab.com/en/a1/manual/ams-connection-guide' },
        { t: 'Filament guide', s: 'Bambu Lab Wiki', go: 'https://wiki.bambulab.com/en/general/filament-guide-material-table' },
        { t: 'US recall notice', s: 'Early A1 printers, 2024', go: 'https://www.cpsc.gov/Recalls/2024/Bambu-Lab-Recalls-A1-3D-Printers-Due-to-Electric-Shock-and-Fire-Hazards' },
        { t: 'Safe 3D printing', s: 'NIOSH guide', go: 'https://www.cdc.gov/niosh/docs/2024-103/' },
        { t: 'Bambu Lab Academy', s: 'A longer free course', go: 'https://bambulab.com/en/support/academy' },
      ] },
      { look: 'text', text: 'The temperatures come from Bambu Studio 2.8.2.' },
    ] },
  ],
});
