/* All the words of this page. Change a line here and the page and the search both change.
   t = title, s = one short line, do = numbered actions, more = extra text in the pop-up, pic = picture (assets/pics.js),
   facts = [[name, value]], link = [address, text], find = extra search words that nobody sees. */
course('bambu-studio', {
  line: 'Find a model, slice it into layers, send it to the A1.',

  views: [
    { id: 'path', pic: 'dpath', t: 'From idea to print', blocks: [
      { look: 'steps', items: [
        { pic: 'sfind', t: 'Find a model', s: 'Open Online Models', more: 'In Bambu Studio, Online Models is MakerWorld inside the program.', find: 'download search makerworld' },
        { pic: 'sprofile', t: 'Check the print profile', s: 'For the A1? Needs an AMS?', more: 'Read the stars, the photos and the print time.' },
        { pic: 'sopen', t: 'Open it in Bambu Studio', s: 'Its settings come with it', more: 'An STL file brings only the shape.', find: '3mf stl import' },
        { pic: 'sboxes', t: 'Check three boxes', s: 'Printer, plate, filament', facts: [['Printer', 'Bambu Lab A1, 0.4 nozzle'], ['Plate', 'Textured PEI'], ['Filament', 'Press the sync button to copy the AMS']], more: 'They are in the left panel.' },
        { pic: 'sslice', t: 'Press Slice plate', s: 'Drag the slider, look for gaps', more: 'Drag the slider on the right from bottom to top. Nothing should start in mid-air.', find: 'preview' },
        { pic: 'ssend', t: 'Press Print plate', s: 'Match each colour to its slot', more: 'Leave Bed Leveling and Flow Dynamics Calibration on.', find: 'send' },
        { pic: 'scam', t: 'Watch the first layer', s: 'On the Device page', more: 'The Device page shows the camera, and has the pause and stop buttons.' },
      ] },
    ], next: 'goals' },

    { id: 'goals', pic: 'dtune', t: 'Change a setting', hint: 'What do you want? Start from the preset 0.20mm Standard and change one thing at a time.', blocks: [
      { look: 'goals', items: [
        { pic: 'gstrong', t: 'Stronger part', set: 'Wall loops', from: '2', to: '4', tab: 'Strength', more: 'Or choose the preset 0.20mm Strength, with 6 walls and 25% infill.', find: 'strong strength tough' },
        { pic: 'gsmooth', t: 'Smoother curves', set: 'Layer height preset', from: '0.20', to: '0.12 mm', tab: 'Process list', more: 'If only one area is curved, use Variable layer height instead.', find: 'quality detail fine steps' },
        { pic: 'gsides', t: 'Cleaner sides', set: 'High Quality preset', from: '200', to: '60 mm/s', tab: 'Process list', more: 'The outer wall prints more slowly.', find: 'surface quality outer wall speed' },
        { pic: 'gseam', t: 'Hide the seam', set: 'Seam position', from: 'Aligned', to: 'Back', tab: 'Quality', more: 'Then turn the part so that its back faces away.', find: 'line scar zits' },
        { pic: 'gtop', t: 'Smooth flat top', set: 'Ironing type', from: 'No ironing', to: 'Top surfaces', tab: 'Quality', more: 'It takes longer.', find: 'ironing iron surface' },
        { pic: 'gdips', t: 'No dips in the top', set: 'Top shell layers', from: '5', to: '7', tab: 'Strength', find: 'pillowing holes gaps' },
        { pic: 'gfast', t: 'Faster print', set: 'Layer height preset', from: '0.20', to: '0.28 mm', tab: 'Process list', find: 'speed quick time draft' },
        { pic: 'gbrim', t: 'Hold a tall part down', set: 'Brim type', from: 'Auto', to: 'Outer brim only', tab: 'Others', more: 'Make it 5 to 8 mm wide. It also helps small parts.', find: 'adhesion small falls over tip' },
        { pic: 'gsup', t: 'Less support to remove', set: 'On build plate only', from: 'Off', to: 'On', tab: 'Support', more: 'Support then never stands on the part itself.' },
        { pic: 'gunder', t: 'Clean underside', set: 'Support/raft interface', from: '', to: 'Support for PLA', tab: 'Support', more: 'Also set Top Z distance from 0.2 to 0.', find: 'supports surface bottom' },
        { pic: 'gmagnet', t: 'Drop in a magnet or nut', set: 'Add Pause', from: '', to: 'At the layer where the hole closes', tab: 'Preview', more: 'Right-click the layer slider at the height where the hole closes.', find: 'insert embed pause' },
      ] },
    ], next: 'try' },

    { id: 'try', art: 'dslicer', t: 'Try the live slicer', go: '#', find: 'live slicer demo simulator layer height outer inner wall walls solid infill support preview play knob time weight grip plate sag slope mac' },

    { id: 'course', pic: 'dcourse', t: 'Mini course', hint: '26 short lessons from Bambu Lab. Tap one for the main points and the video.', blocks: [
      { h: 'Get ready', look: 'lessons', items: [
        { yt: '8TQCRVS72Us', len: 176, t: 'Tour of the program', b: ['Left panel: printer, plate, filament and settings.', 'Top bar: move, rotate, scale, cut and paint.', 'The order is always the same: prepare, slice, preview, print.'] },
        { yt: 'AdHUVQiVeDI', len: 108, t: 'Sign in and choose the printer', b: ['Use the same account as the printer.', 'Choose the plate that is really on the printer. The wrong one makes parts come loose.'], find: 'login' },
        { yt: 'LDrCjCPYbhE', len: 108, t: 'Bring in a model', b: ['3MF keeps colours and settings. STL is only the shape. STEP comes from CAD.', 'Drag the file onto the plate. Then use Lay on face and Arrange.'], find: 'import open file' },
      ] },
      { h: 'Prepare the model', look: 'lessons', items: [
        { yt: '3MYKsbd7k0c', len: 102, t: 'Overhangs and big models', b: ['Slopes of up to 45° from upright usually print without support.', 'Too big for the plate? Split it with the Cut tool and join it later.'] },
        { yt: 'KcMBajgOzS0', len: 115, t: 'Which way up', b: ['Turn it, slice it, compare time and weight. Repeat until it is lowest.', 'Fine detail looks best on upright sides, not on top.'], find: 'orientation orient' },
        { yt: '4W4vczKsiX8', len: 82, t: 'Match the filament', b: ['The sync button copies what is in the AMS.', 'For other brands, start from the Generic preset of the same type.'] },
        { yt: 'lQ4ySwPQeY4', len: 103, t: 'Paint a model', b: ['The fill tool colours whole surfaces and does most of the work.', 'Ten copies need the same number of colour changes as one.'], find: 'colour multicolour' },
        { yt: '3tft_Ahkd_w', len: 72, t: 'Use more than one plate', b: ['Put each colour on its own plate, then glue the parts.', 'Plates in one colour need no changes: faster, and no waste.'] },
      ] },
      { h: 'Choose settings', look: 'lessons', items: [
        { yt: 'ZH9xqdQYXsI', len: 98, t: 'Layer height and seams', b: ['Not sure? Use 0.16 or 0.20 mm.', 'The seam is where each loop starts. Put it at the back or on a corner.'] },
        { yt: 'FRLympzHsWY', len: 103, t: 'Walls and infill', b: ['More wall loops make a part stronger and more watertight.', '15% infill is enough for most parts.'], find: 'strong density' },
        { yt: '1QJ2UKDamzc', len: 116, t: 'Support', b: ['Tree support uses less plastic and comes off more easily.', 'Threshold angle is 30°. A larger number adds more support.'] },
        { yt: 'EHZtnnQLtGs', len: 128, t: 'Brim, vase and prime tower', b: ['A brim is a thin skirt joined to the part. It stops small and tall parts from coming loose.', 'Leave the prime tower on for colour prints.'] },
      ] },
      { h: 'Print', look: 'lessons', items: [
        { yt: 'DWna4Mwjs5c', len: 91, t: 'Read the preview', b: ['Each colour is a type of line, as in the live slicer.', 'Check time and weight before you commit.'] },
        { yt: 'pnd1CZ-Dp34', len: 92, t: 'Send the print', b: ['Check which slot feeds each colour.', 'To print from the outside spool, choose it here instead of an AMS slot.'] },
        { yt: 'SZCWxYeMZro', len: 109, t: 'While it prints', b: ['The Device page shows the camera, pause and stop.', 'One failed part on a full plate? Skip it and let the rest finish.'] },
      ] },
      { h: 'Extra tricks', look: 'lessons', items: [
        { yt: '64XqrvvzS_c', len: 90, t: 'Paint support', b: ['Left-click adds support, right-click blocks it.', 'Add a support enforcer to steady a tall, thin part.'] },
        { yt: 'QxUfxbDBaLg', len: 76, t: 'Neater painting', b: ['Fill with edge detection on, then off for what is left.', 'Gap fill cleans the joins.'] },
        { yt: 'JKcnYxyKlWw', len: 76, t: 'Paint the seam', b: ['Paint the seam where nobody looks.', 'Fuzzy skin hides small faults.'], find: 'hide' },
        { yt: 'ASToRrp07ZE', len: 93, t: 'Variable layer height', b: ['Thin layers on the curves, thick layers on straight sides.'] },
        { yt: 'NfGk_Q3wDLA', len: 90, t: 'Modifiers', b: ['Change settings in one area only, such as more infill around a screw hole.'] },
        { yt: 'DF02C93pSRo', len: 63, t: 'Settings for one part', b: ['Switch from Global to Objects, then select the part.'] },
        { yt: 'nl02lc_EE2o', len: 62, t: 'How many walls', b: ['1 or 2 for display, 3 or 4 for normal use, 5 or more for strength.'] },
        { yt: 'y6IbY-Fp9bM', len: 82, t: 'Which infill', b: ['Grid or honeycomb for display.', 'Gyroid or cubic for parts under load.'], find: 'pattern' },
        { yt: 'BOn04D-kG7o', len: 73, t: 'Skirt, brim or raft', b: ['Skirt starts the flow, brim holds the edge, raft lifts the whole part.'] },
        { yt: 'HgwyAYLVvks', len: 64, t: 'Mesh boolean', b: ['Join two shapes, or cut one with the other.'] },
        { yt: 'xPiv3Vmz2AU', len: 68, t: 'Assembly view', b: ['See how a STEP model fits together, and pull it apart.'] },
      ] },
    ], next: 'fix' },

    { id: 'makerworld', pic: 'sfind', t: 'MakerWorld tips', blocks: [
      { h: 'Choose a model that works', look: 'cards', items: [
        { pic: 'mfilter', t: 'Filter for your printer', s: 'Then pick real photos and good stars', more: 'One model can have several profiles.' },
        { pic: 'mlow', t: 'Read the low ratings', s: 'They tell you what goes wrong', find: 'reviews comments' },
        { pic: 'mread', t: 'Read the description', s: 'Magnets? Screws? Special settings?' },
        { pic: 'mplates', t: 'No AMS?', s: 'Find one colour per plate', more: 'Look for a profile that puts each colour on its own plate.', find: 'without' },
      ] },
      { h: 'Do more', look: 'cards', items: [
        { pic: 'mlab', t: 'MakerLab', s: 'Keychains, signs, organisers, puzzles', more: 'It builds them from a picture or a few numbers. You need no CAD.', find: 'design create custom text logo' },
        { pic: 'mcoll', t: 'Collections', s: 'Keep what you print again', more: 'Make one for the workshop.', find: 'save favourite folder' },
        { pic: 'mphone', t: 'Print from a phone', s: 'Bambu Handy, for finished profiles', more: 'It is not for changing settings.', find: 'app mobile' },
        { pic: 'mlicence', hot: true, t: 'Selling prints?', s: 'You need a commercial licence', more: 'Models are free for <b>personal</b> use. To sell prints, you need the designer’s commercial licence. Many designers sell one as a <a href="https://blog.bambulab.com/empowering-our-creators-with-new-commercial-license-membership">monthly membership</a>. Check the licence on the model page before you quote a customer, and keep a copy of it.', find: 'sell commercial business customer money legal copyright' },
      ] },
    ], next: 'path' },

    { id: 'waste', pic: 'dwaste', t: 'Waste less colour', hint: 'Each colour change pushes out some filament.', blocks: [
      { html: 'calc', h: 'How much will it waste?', find: 'calculator colour change purge flush gram copies waste' },
      { h: 'Four ways to waste less', look: 'cards', items: [
        { pic: 'wflat', t: 'Lay it on its side', s: 'Fewer layers, fewer changes', more: 'In one Bambu Lab example this saved almost 80% of the changes. If the colours already sit one above the other, leave it upright.' },
        { pic: 'wthick', t: 'Thicker layers', s: '0.20 to 0.28 mm saves a quarter', more: 'Fewer layers mean fewer colour changes.' },
        { pic: 'winfill', t: 'Hide it inside', s: 'Turn on Flush into objects’ infill', more: 'It is on the Others tab. Use it when the part has dark or thick walls.' },
        { pic: 'wmult', t: 'Flush a little less', s: 'Flushing volumes, multiplier 0.9', more: 'Try it on a test part first.' },
      ] },
    ], next: 'goals' },

    { id: 'fix', pic: 'dfix', t: 'Fix a problem', blocks: [
      { look: 'cards', items: [
        { pic: 'boff', t: 'Printer missing or offline', do: ['Switch it on and check its Wi-Fi.', 'Sign in to Bambu Studio with the account that the printer uses.'], find: 'connect network' },
        { pic: 'bwrong', t: 'File is for another printer', do: ['Choose Bambu Lab A1 in the Printer list.', 'Slice again and check the preview.'], find: 'makerworld profile x1 p1' },
        { pic: 'bqmark', t: 'An AMS slot shows “?”', do: ['The spool has no chip.', 'Set its type and colour on the Device page.'], find: 'question mark unknown' },
        { pic: 'ssend', t: 'The colours are wrong', do: ['Press the sync button next to Filament.', 'Check each slot again in the Print plate window.'] },
        { pic: 'bfloat', t: '“Floating regions” warning', do: ['Part of the model starts in mid-air.', 'Turn it over, or enable support.'], find: 'cantilever overhang message' },
        { pic: 'bplate', t: '“Bed temperature” or plate error', do: ['The chosen plate does not suit the filament.', 'For the A1, choose Textured PEI Plate.'], find: 'message type' },
        { pic: 'bedge', t: 'Slicing is not possible', do: ['A part is over the edge of the plate.', 'Press <kbd>A</kbd> to arrange.'], find: 'outside boundary slice button grey' },
        { pic: 'bplugin', t: '“Failed to get network plugin”', do: ['Close every Bambu Studio window.', 'Check the internet.', 'Follow <a href="https://wiki.bambulab.com/en/software/bambu-studio/failed-to-get-network-plugin">Bambu Lab’s steps</a>.'], find: 'message error' },
        { pic: 'dsetup', t: 'Good model, poor print', do: ['That is the printer, not the program.', 'See <a href="../bambu-a1/index.html#fix">A1 problems</a>.'] },
      ] },
    ], next: 'goals' },

    { id: 'videos', pic: 'dvideo', t: 'Best videos', tabs: true, blocks: [
      { h: 'Start here', look: 'videos', items: [
        { yt: 'Tc6xLuijLBg', len: 1461, t: 'The only tutorial you need', s: 'Best first video. Made with an A1', by: '3D Print Dood, 2025', at: [[155, 'MakerWorld'], [600, 'Resize'], [975, 'Support'], [1260, 'AMS colours'], [1380, 'Send']] },
        { yt: 'nFRblzA0zdQ', len: 2389, t: 'Bambu Studio basics, updated', s: 'Best for the current version', by: 'The 3D Print Zone, December 2026', at: [[113, 'MakerWorld'], [491, 'Filament and AMS'], [1136, 'Preview'], [1262, 'Strength'], [1506, 'Support'], [2222, 'Send']] },
        { yt: '1xwXTOfEuQE', len: 4242, t: 'The complete tutorial', s: 'Explains why each setting exists', by: 'Planet 3DP, 2024', more: 'Some screens have changed since.', at: [[754, 'Toolbar'], [1357, 'How slicing works'], [1877, 'All settings'], [3984, 'Device page']] },
      ] },
      { h: 'One topic', look: 'videos', items: [
        { yt: 'VtpOu0Mh_Is', len: 947, t: '10 tips for A1 beginners', s: 'The best-liked video here', by: 'Lukas Engstrom, 2025' },
        { yt: 'd9D-GwkoJ_w', len: 972, t: '10 settings to know', s: 'When to change each one', by: 'ItsMeaDMaDe, 2026', at: [[130, 'Walls'], [306, 'Infill'], [450, 'Support'], [684, 'Temperature']] },
        { yt: 'dhQ1ZQDUT30', len: 591, t: '5 settings for smoother prints', s: 'For surface quality', by: 'Planet 3DP, 2025' },
        { yt: 'iPpbWlqdSAg', len: 852, t: 'Multi-colour printing', s: 'Colour work with the AMS', by: 'The 3D Print Zone, 2026' },
        { yt: 'yqZUSNsubB8', len: 354, t: 'Support that comes off easily', s: 'Six minutes that save sanding', by: 'Kennedy DIY, 2025' },
        { yt: 'Tf5_wo26Zdw', len: 766, t: '5 hidden MakerWorld features', s: 'Profiles, points and collections', by: 'Navy Viking, 2026', at: [[88, 'Profiles'], [217, 'Open in Bambu Studio'], [526, 'Collections']] },
      ] },
      { h: 'Playlists', look: 'rows', items: [
        { t: 'Bambu Studio Tutorial', s: '29 short official videos, Bambu Lab', go: 'https://www.youtube.com/playlist?list=PLFUVS59deIm2mawl3Zjk1XI9yp7H7955J', find: 'playlist', more: 'The mini course uses 26 of them.' },
        { t: 'Bambu Slicer Tutorials', s: '25 long lessons, ItsMeaDMaDe. Take the 2026 ones', go: 'https://www.youtube.com/playlist?list=PLv65CP2QM2rGiBuViRXCO928NxHxQHxnc', find: 'playlist' },
        { t: 'Bambu Studio Tutorials', s: '54 small tricks, Planet 3DP', go: 'https://www.youtube.com/playlist?list=PL8yhibMPQ_mQ8qeC6oF8CUEXJhWWp9cfC', find: 'playlist text magnets smooth tops' },
        { t: 'Tips for Better 3D Prints', s: '18 videos on MakerLab, seams and warping', go: 'https://www.youtube.com/playlist?list=PLFUVS59deIm1C_kDHfrF1pt4ENeg14dvs', find: 'playlist' },
      ] },
    ], next: 'course' },

    { id: 'keys', pic: 'dkeys', t: 'Shortcuts', blocks: [
      { look: 'keys', head: ['Mac', 'Windows'], items: [
        { t: 'Slice the plate', k: ['⌘ R', 'Ctrl R'] },
        { t: 'Print the plate', k: ['⌘ ⇧ G', 'Ctrl Shift G'] },
        { t: 'Bring in a model', k: ['⌘ I', 'Ctrl I'], find: 'import' },
        { t: 'Undo', k: ['⌘ Z', 'Ctrl Z'] },
        { t: 'Lay a face on the plate', k: ['F', 'F'] },
        { t: 'Arrange everything', k: ['A', 'A'] },
        { t: 'Move', k: ['M', 'M'] }, { t: 'Rotate', k: ['R', 'R'], find: 'turn' }, { t: 'Scale', k: ['S', 'S'], find: 'resize size' }, { t: 'Cut', k: ['C', 'C'], find: 'split' },
        { t: 'Give the part filament 1 to 9', k: ['1 – 9', '1 – 9'], find: 'colour' },
        { t: 'Turn the view', k: ['Left drag', 'Left drag'] }, { t: 'Slide the view', k: ['Right drag', 'Right drag'], find: 'pan' }, { t: 'Zoom', k: ['Wheel', 'Wheel'] },
      ] },
    ], next: 'path' },

    { id: 'sources', t: 'Sources and limits', blocks: [
      { look: 'rows', items: [
        { t: 'The live slicer uses real numbers', s: '288 slices with Bambu Studio 2.8.2', more: 'We sliced this drawer knob 288 times with Bambu Studio 2.8.2 and its A1 presets in PLA Basic, once for each choice. Times and weights are its results. In the drawing, layers are six times too thick.' },
        { t: 'How we chose the videos', s: 'Views, likes and age, 1 January 2027', more: 'YouTube hides dislikes, so there is no true rating. We compared views, likes per 100 views and age. The program changes often, so a recent video beats an older favourite.' },
        { t: 'The mini course', s: 'From the official videos', more: 'Written in our own words after reading the transcript of each official video. The series has 29 parts. These are the 26 that teach the program.' },
        { t: 'Version', s: 'Bambu Studio 2.8.2', more: 'The newest version on 1 January 2027 was 2.9.2, so small details may have moved.' },
        { t: 'The waste calculator', s: 'A guide only', more: 'It uses one Bambu Lab example: 153 changes flushed 83 g. Dark to light needs more, light to dark less. Bambu Studio shows the real figure after slicing.' },
        { t: 'Bambu Studio wiki', s: 'Every setting, by Bambu Lab', go: 'https://wiki.bambulab.com/en/studio-handy' },
        { t: 'Support', s: 'Bambu Lab Wiki', go: 'https://wiki.bambulab.com/en/software/bambu-studio/support' },
        { t: 'Seams', s: 'Bambu Lab Wiki', go: 'https://wiki.bambulab.com/en/software/bambu-studio/Seam' },
        { t: 'Colour printing', s: 'Bambu Lab Wiki', go: 'https://wiki.bambulab.com/en/software/bambu-studio/multi-color-printing' },
        { t: 'Less waste', s: 'Bambu Lab Wiki', go: 'https://wiki.bambulab.com/en/software/bambu-studio/reduce-wasting-during-filament-change' },
        { t: 'MakerWorld guides', s: 'Bambu Lab Wiki', go: 'https://wiki.bambulab.com/en/makerworld' },
      ] },
    ] },
  ],
});
