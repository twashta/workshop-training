/* Anycubic's own settings for the Photon Mono 4, copied on 1 January 2027. Add a line here when you test another resin.
   [name, layer mm, exposure s, light off s, bottom exposure s, bottom layers]. Lift is 6 mm at 4 mm/s and retract 4 mm/s for all. */
const RESINS = [
  ['Standard Resin', .05, 2.8, 1, 30, 5], ['Standard Resin V2', .05, 2.8, 1, 30, 5], ['16K Standard Resin, orange red', .05, 2.5, .5, 60, 8], ['16K Standard Resin, other colours', .05, 2.5, .5, 45, 5],
  ['Water-Wash Resin 2.0', .05, 2.8, 1, 30, 5], ['Water-Wash ABS-Like Resin 3.0', .05, 2.8, 1, 30, 5], ['ABS-Like Resin 2.0', .05, 2.8, 1, 32, 5], ['ABS-Like Resin 3.0', .05, 2.8, 1, 30, 5], ['ABS-Like Resin Pro 2', .05, 2.8, 1, 30, 5],
  ['Tough Resin 2.0', .05, 2.8, 1, 30, 5], ['Tough Resin Ultra', .05, 2.8, 1, 30, 5], ['Plant-Based Resin 2.0', .05, 2.8, 1, 30, 5], ['14K Texture Resin', .05, 2.8, 1, 30, 5], ['DLP Craftsman Resin', .05, 2.8, 1, 30, 5], ['BJD Wear-Resistant Resin', .05, 2.5, .5, 35, 5],
  ['High Speed Resin 2.0', .1, 2.2, 1, 30, 5], ['High Clear Resin', .05, 4.5, 1, 30, 5]];

/* All the words of this page. Change a line here and the page and the search both change.
   t = title, s = one short line, do = numbered actions, more = extra text in the pop-up, pic = picture (assets/pics.js),
   facts = [[name, value]], link = [address, text], find = extra search words that nobody sees, hot = red. */
course('photon-mono-4', {
  line: 'Prints very fine detail in liquid resin.',

  stop: { h: 'Liquid resin is a chemical', items: [
    { pic: 'rglove', t: 'Never touch resin', s: 'Nitrile gloves and glasses', more: 'Not latex gloves. Wear them from the bottle until the part is cured. Resin can cause a skin allergy.', find: 'protection ppe skin allergy' },
    { pic: 'rrinse', t: 'On skin or in an eye?', s: 'Rinse for 15 minutes', more: '<b>On your skin:</b> wash at once with soap and cool water for 15 minutes. <b>In your eye:</b> rinse for 15 minutes and get medical help.', find: 'first aid accident spill burn doctor resin' },
    { pic: 'xfan', t: 'Work in moving air', s: 'Fan to the outside. No food near', more: 'Use a separate room with a fan to the outside. Not an office, and nowhere near food.', find: 'fumes smell ventilation' },
    { pic: 'rfire', t: 'The washing alcohol burns', s: 'No flames, heaters or hair dryers', more: 'Keep it closed and far from flames, heaters and sparks. Never dry a wet part with a hair dryer or heat gun.', find: 'fire ipa isopropyl' },
    { pic: 'ruv', t: 'UV light harms eyes', s: 'Cover on. Do not look in', more: 'Keep the cover on. Do not look at the lit screen.' },
    { pic: 'rdrain', t: 'Nothing down the drain', s: 'Resin and alcohol are chemical waste', more: 'That includes dirty alcohol and rinse water. Keep them in closed, labelled containers and follow your local rules.', find: 'sink dispose disposal throw away' },
  ] },

  views: [
    { id: 'before', pic: 'kgloves', t: 'Get ready', blocks: [
      { h: 'Is it the Mono 4?', look: 'cards', items: [
        { pic: 'kname', t: 'Read the name on the front', s: 'This page is for the Mono 4, not the Ultra', facts: [['File', '<b>.pm4n</b> (Ultra: .pm4u)'], ['Send by', '<b>USB drive only</b> (Ultra: USB or Wi-Fi)'], ['Exposure, standard resin', '<b>2.8 s</b> (Ultra: 2.6 s)'], ['Lift', '<b>6 mm at 4 mm/s</b> (Ultra: 5 mm at 8 mm/s)']], more: 'They look alike, but their files and settings are different.', find: 'difference compare version model' },
      ] },
      { h: 'You need', look: 'cards', items: [
        { pic: 'kgloves', t: 'Gloves, glasses, apron', s: 'Nitrile gloves', more: 'The gloves in the box will not last long.' },
        { pic: 'kresin', t: '405 nm resin', s: 'Start with Standard Resin', more: 'Start with Anycubic Standard Resin, because its settings are known.', find: 'buy which wavelength' },
        { pic: 'kalcohol', t: 'Alcohol, 95% or more', s: 'For washing', more: 'Only water-wash resin can use water.', find: 'ipa isopropyl ethanol' },
        { pic: 'kwash', t: 'Wash and cure machine', s: 'Or two tubs and a UV lamp', more: 'Two lidded tubs and a 405 nm lamp also work.' },
        { pic: 'kmat', t: 'Mat, towels, scraper', s: 'And a filter and funnel', more: 'A silicone mat, paper towels, a plastic scraper, a filter and a funnel.' },
        { pic: 'kwaste', t: 'Waste tub', s: 'With a lid and a label' },
        { pic: 'kusb', t: 'Small USB drive', s: 'Under 32 GB, FAT32', find: 'format pendrive stick' },
      ] },
    ], next: 'level' },

    { id: 'level', pic: 'dlevel', t: 'Level the plate', hint: 'Most failed prints come from a crooked plate. Practise here first. The vat is off, and the screen protector is on.', blocks: [
      { html: 'trainer', h: 'Practise levelling', find: 'trainer level calibrate z=0 move z home enter paper screws crooked menu print system tools vat cleaning exposure status try without hints' },
      { h: 'The nine steps', fold: true, look: 'rows', num: true, items: [
        { t: 'Loosen the four screws on the plate' }, { t: 'Lay the levelling paper on the screen' }, { t: 'Open Tools' }, { t: 'Open Move Z' }, { t: 'Press the house', s: 'The plate comes down onto the paper' }, { t: 'Press the plate flat, tighten the screws', s: 'A little at a time' }, { t: 'Pull the paper', s: 'It should hardly move, left and right' }, { t: 'Press Z=0', s: 'This stores the height' }, { t: 'Press Enter', s: 'The plate goes up by itself' },
      ] },
      { h: 'Then test the light', look: 'cards', items: [
        { pic: 'plight', t: 'Test the light', s: 'Tools, Exposure, Next', do: ['Lay white paper on the bare screen.', 'Open Tools, Exposure, choose the first picture and press Next.', 'The same shape should light up evenly.'], more: 'Look at the paper from the side, never into the screen.', find: 'screen exposure test lcd dead pixels' },
      ] },
    ], next: 'slicer' },

    { id: 'slicer', pic: 'zsupports', t: 'Prepare a model', blocks: [
      { h: 'In Photon Workshop', look: 'steps', items: [
        { pic: 'zadd', t: 'Add the printer', s: 'Anycubic Photon Mono 4', more: 'Open Machine, Add printer. Choosing the wrong printer is the usual cause of a file error.' },
        { pic: 'zresin', t: 'Choose the resin', s: 'Compare its values with ours', more: 'See <a href="#resin">Resin settings</a>.' },
        { pic: 'ztilt', t: 'Import and tilt', s: 'Turn the part 10 to 45°', more: 'Flat parts pull hard on the film and stick to it.', find: 'angle orientation orient rotate' },
        { pic: 'zhollow', t: 'Hollow thick parts', s: '2 mm walls, two drain holes', more: 'Use walls of 2 mm or more, and punch two drain holes close to the plate. Without holes, trapped resin splits the part later.', find: 'suction cup save resin' },
        { pic: 'zsupports', t: 'Add supports', s: 'Start with Medium', more: 'Put them on the side that nobody sees.' },
        { pic: 'zislands', t: 'Slice, then check islands', s: 'Every red area needs support', more: 'Use Check Islands and drag through the layers. <b>Green:</b> held up. <b>Yellow:</b> overhang, look closer. <b>Red:</b> floating, add support.', find: 'floating overhang' },
        { pic: 'zsave', t: 'Save, then copy', s: 'Computer first, then USB', more: 'Save to the computer, copy to the USB drive and eject it. Use up to 15 plain letters or numbers for the name.', find: 'file name export' },
      ] },
      { h: 'Which slicer?', look: 'rows', items: [
        { t: 'Anycubic Photon Workshop', v: 'Start here', s: 'Free and official', more: 'Version 4.3, for Windows and Mac. It already knows the printer and the resins. Anycubic’s manual says to close the antivirus before you install. <b>Do not.</b> Download it only from the official page, and if the antivirus objects, stop and ask.', link: ['https://wiki.anycubic.com/en/software-and-app', 'Official download page'], find: 'software program install antivirus slicer' },
        { t: 'Lychee Slicer', v: 'Better supports', s: 'Free with adverts, or paid', more: 'It works with the Mono 4 since version 7.1. Its list calls the printer “Photon Mono M4”.', link: ['https://mango3d.io', 'mango3d.io'], find: 'software program slicer' },
        { t: 'UVtools', v: 'Checks files', s: 'Free, open source', more: 'Version 7.2 opens .pm4n files. It is not a slicer. It checks a finished file for islands and trapped resin, and can repair it.', link: ['https://github.com/sn4k3/UVtools', 'sn4k3/UVtools'], find: 'software program repair' },
        { t: 'CHITUBOX Basic', v: 'If you know it', s: 'Free. Users say it works', more: 'Check that it saves a .pm4n file.', link: ['https://www.chitubox.com', 'chitubox.com'], find: 'software program slicer' },
        { t: 'PrusaSlicer with UVtools', v: 'More steps', s: 'Free, open source', more: 'A profile for the Mono 4 is included. For people who prefer PrusaSlicer.', link: ['https://github.com/sn4k3/UVtools/wiki/Setup-PrusaSlicer', 'How to set it up'], find: 'software program' },
        { t: 'Encrust', v: 'Very new', s: 'Free, open source', more: 'Version 0.12 lists the Mono 4, but this is not yet proven. It is only three months old.', link: ['https://encrust.app', 'encrust.app'], find: 'software program slicer' },
      ] },
    ], next: 'print' },

    { id: 'print', pic: 'dmono', t: 'Print and finish', note: 'Gloves, glasses and fan on before you open the bottle.', blocks: [
      { look: 'steps', items: [
        { pic: 'pcopy', t: 'Copy the file', s: 'On the drive, not in a folder', more: 'Use <code>TEST.pm4n</code>, or your own file. Leave the drive in for the whole print.', find: 'usb' },
        { pic: 'pfilm', t: 'Gloves on, check the film', s: 'No holes, dents or cloudy spots', more: 'Gloves and glasses on first. Then look at the clear film in the vat.' },
        { pic: 'ppour', t: 'Fit the vat and pour', s: 'Stay below MAX, 390 ml', more: 'Tighten both knobs. Shake the bottle, then pour slowly.' },
        { pic: 'pcover', hot: true, t: 'Cover on, then print', s: 'Print, choose the file, play' },
        { pic: 'pcheck', t: 'Look after 15 minutes', s: 'Something should hang down', more: 'Look through the cover as the plate lifts.' },
        { pic: 'pdrip', t: 'Let it drip', s: 'Then take off the plate, level', more: 'Wait until no more resin drips.' },
        { pic: 'pscrape', t: 'Lift the part off', s: 'Blade pointing away from you', more: 'Use the scraper.' },
        { pic: 'pwash', t: 'Wash', s: '2 to 4 minutes', more: 'In alcohol of 95% or more. If it is still sticky, wash again in clean alcohol.', find: 'clean ipa' },
        { pic: 'pdry', t: 'Dry', s: '5 to 10 minutes, no sun', more: 'In air. Curing a wet part leaves white marks and cracks.' },
        { pic: 'psnap', t: 'Take off the supports', s: 'Easiest before curing', more: 'The part is still a little soft now.' , find: 'remove' },
        { pic: 'pcure', t: 'Cure it', s: 'Small 1 to 2 minutes, large 5 to 10', facts: [['Small', '1 to 2 min'], ['Medium', '3 to 5 min'], ['Large', '5 to 10 min']], more: 'Turn it half way. Too long makes it brittle.', find: 'uv lamp harden time' },
        { pic: 'pclean', t: 'Clean up', s: 'Wipe the plate, close every bottle', more: 'If the print failed, run <a href="#care/clean-the-vat">Vat Cleaning</a> before you print again.' },
      ] },
    ], next: 'care' },

    { id: 'resin', pic: 'kresin', t: 'Resin settings', hint: 'Anycubic’s numbers for the Mono 4. Type them into the slicer under Resin, Edit.', blocks: [
      { html: 'finder', h: 'Find your resin', look: 'quiet', find: 'layer thickness exposure off time bottom layers lift distance speed retract anti-alias temperature height print time', items: RESINS.map(([n, layer, exp, off, bexp, bl]) => ({ t: n, s: `${exp} s per layer`, pic: 'kresin', find: 'exposure settings', facts: [['Layer Thickness', layer + ' mm'], ['Normal Exposure Time', exp + ' s'], ['Off Time', off + ' s'], ['Bottom Exposure Time', bexp + ' s'], ['Bottom Layers', bl]] })) },
      { html: 'rerf', h: 'Another brand? Test it', find: 'exposure test r_e_r_f rerf unknown brand calibrate eight piece pieces small holes closed thin pins standing missing rename tap best' },
    ], next: 'slicer' },

    { id: 'fix', pic: 'dfix', t: 'Fix a problem', note: 'Change one thing at a time. Print TEST.pm4n to tell a printer fault from a model fault.', blocks: [
      { h: 'What do you see?', look: 'cards', items: [
        { pic: 'fnothing', t: 'Nothing on the plate', do: ['Run Vat Cleaning. The layer is stuck to the film.', '<a href="#level">Level again</a>.', 'Raise Bottom Exposure Time step by step.', 'Even <code>TEST.pm4n</code> fails? Anycubic suggests 80 s.'], find: 'empty stuck to film adhesion failed' },
        { pic: 'fbase', t: 'Only the base printed', do: ['Raise Normal Exposure Time a little.', 'Add more or thicker supports.'], find: 'supports broke fell' },
        { pic: 'fsplit', t: 'Layers split apart', do: ['Tighten the plate and the vat.', 'Replace a loose or worn film.', 'Lift more slowly.', 'Hollow parts need drain holes.'], find: 'delaminate crack' },
        { pic: 'flines', t: 'Lines at the same height', do: ['Clean and grease the upright screw.', 'Lower the lift speed.'], find: 'z banding stripes' },
        { pic: 'fholes', t: 'Small holes closed', do: ['There is too much light. Lower Normal Exposure Time.', 'Filter the resin. Hard bits may be floating in it.'], find: 'overexposed bits floating vat' },
        { pic: 'ftear', t: 'Supports tear the surface', do: ['Lower the exposure a little.', 'Make the support tips thinner and less deep.'], find: 'marks pits' },
        { pic: 'fwhite', t: 'White marks after curing', do: ['The alcohol was weak or dirty, or the part was still wet.', 'Use 95% or more, and dry it fully.'], find: 'chalk powder residue' },
        { pic: 'fsticky', t: 'Sticky after curing', do: ['Gloves on.', 'Wash again in clean alcohol.', 'Dry it, then cure longer.'], find: 'tacky soft wet' },
        { pic: 'fcold', t: 'It fails only in winter', do: ['Warm the room and the bottle to 20 to 25 °C.'], find: 'cold temperature' },
        { pic: 'fdark', t: 'Dark screen or fine lines', do: ['Update the firmware from <a href="https://wiki.anycubic.com/en/resin-3d-printer/photon-mono-4">Anycubic’s Mono 4 page</a>.', 'Set Z=0 again afterwards.'], more: 'For a dark screen, or fine upright lines on parts.', find: 'vertical lcd' },
        { pic: 'fcrash', hot: true, t: 'Plate does not stop', do: ['Switch off at once, before it hits the screen.', 'Follow the <a href="https://wiki.anycubic.com/en/resin-3d-printer/photon-mono-4/z-axis-limit-switch-not-working-properly-guide">limit switch guide</a>.'], find: 'crash bottom z axis' },
      ] },
      { h: 'What does it say?', look: 'cards', items: [
        { pic: 'fformat', t: '“File format error!”', do: ['The slicer was set to another printer.', 'Choose the Photon Mono 4 and slice again.', 'The file must end in .pm4n.'], find: 'message' },
        { pic: 'fopen', t: '“Failed to open file!”', do: ['The copy is damaged. Copy it again.', 'Eject the drive before you pull it out.'], find: 'message usb corrupt' },
        { pic: 'fusbout', t: '“U disk has been removed!”', do: ['The drive came loose during the print.', 'Stop, push it in and start again.'], find: 'message usb stick' },
        { pic: 'fnodrive', t: 'It does not see the drive', do: ['Use a smaller drive, formatted as FAT32.', 'Keep files out of folders, with short plain names.'], find: 'usb stick not found recognise' },
      ] },
    ], next: 'care' },

    { id: 'care', pic: 'dcare', t: 'Look after it', blocks: [
      { look: 'cards', items: [
        { pic: 'cwipe', when: 'Every print', t: 'Wipe the plate', s: 'And look at the screen protector', more: 'Use alcohol. If resin has hardened on the screen protector, replace the protector.' },
        { pic: 'cvat', when: 'After a failure', t: 'Clean the vat', s: 'Tools, Vat Cleaning, 30 s', do: ['Take off the plate.', 'Open Tools, Vat Cleaning, 30 s. It hardens a thin sheet that picks up every loose bit.', 'Peel it off with the plastic scraper, never with metal.'], find: 'failed print stuck bits' },
        { pic: 'cfilter', when: '2 days off', t: 'Empty the vat', s: 'Filter the resin back', more: 'Filter it back into its bottle and close it. Keep it dark and cool. Never pour used resin into a fresh bottle.', find: 'store storage leave' },
        { pic: 'calcohol', when: '30 parts', t: 'Change the alcohol', s: 'After about 30 parts', more: 'Let the old alcohol settle overnight and pour off the clear part to reuse. Harden the sludge in sunlight before you bin it.', find: 'ipa dirty' },
        { pic: 'cgrease', when: '3 months', t: 'Grease the upright screw', s: 'No oil, alcohol or water', more: 'Wipe it with a dry, lint-free cloth and add a little grease. Oil runs down into the motor.', find: 'z axis lubricate' },
        { pic: 'cfilm', when: 'When it asks', t: 'Fit a new film', s: '16 screws, 2.5 mm key', more: 'Do it when Status says “To be replaced”. Then press reset on the Status page.', link: ['https://wiki.anycubic.com/en/resin-3d-printer/photon-mono-4/release-film-replacement', 'Pictures of every step'], find: 'fep acf release replace' },
        { pic: 'chole', when: 'Any hole', hot: true, t: 'Stop using the vat', s: 'At the first hole or cut in the film', more: 'Resin that leaks through hardens on the screen and ruins it.', find: 'leak' },
      ] },
    ], next: 'print' },

    { id: 'videos', pic: 'dvideo', t: 'Videos and links', tabs: true, blocks: [
      { h: 'Videos', look: 'videos', items: [
        { yt: 'EAvjDbHV7Zg', len: 125, t: 'Unboxing and installation', s: 'Official, your exact printer', by: 'Anycubic Support, 2024' },
        { yt: 'gOSkxIWb46M', len: 67, t: 'Levelling', s: 'The real thing, in one minute', by: 'Anycubic Support, 2024' },
        { yt: 'N61FqgOEwYE', len: 926, t: '8 dangers of resin printing', s: 'Watch before you open a bottle', by: 'MiniWarGaming, 2024', find: 'safety' },
        { yt: 'ywAq5R4s3gw', len: 1315, t: 'Resin printing for beginners', s: 'Best first video', by: 'VogMan, 2024' },
        { yt: 'UU6tWhV010M', len: 1429, t: 'Resin printing step by step', s: 'Older, but very clear', by: 'Teaching Tech, 2022' },
        { yt: 'ni2owF2E21M', len: 658, t: 'Photon Mono 4 review', s: 'What 10K really changes', by: 'FauxHammer, 2024' },
        { yt: '_i8aBBy1XwQ', len: 1420, t: 'Lychee Slicer in 20 minutes', s: 'The current version', by: 'Lychee, 2026' },
        { yt: 'wRuX5p-A4So', len: 406, t: 'From Photon Workshop to Lychee', s: 'When you outgrow the first one', by: 'Lychee, 2026' },
      ] },
      { h: 'Manuals', look: 'rows', items: [
        { t: 'Photon Mono 4 wiki', s: 'Manuals, firmware, test files, repairs', go: 'https://wiki.anycubic.com/en/resin-3d-printer/photon-mono-4' },
        { t: 'User manual', s: 'English, 22 pages', go: 'https://wiki.anycubic.com/mono4/Photon%20Mono%204-EN-V0.0.5.pdf', find: 'pdf' },
        { t: 'Photon Workshop manual', s: '37 pages, for version 3', go: 'https://wiki.anycubic.com/mono4/anycubic_photon_workshop-en-v0.2.0-a.pdf', find: 'pdf slicer' },
        { t: 'Resin settings table', s: 'Check it when you buy a new resin', go: 'https://store.anycubic.com/blogs/news/resin-settings-for-anycubic-3d-printers' },
        { t: 'Resin safety data sheets', s: 'Print yours and keep it in the room', go: 'https://store.anycubic.com/pages/resin-user-manual', find: 'sds msds manuals' },
      ] },
      { h: 'Open source tools', look: 'rows', items: [
        { t: 'sn4k3/UVtools', s: 'Checks, repairs and converts sliced files', go: 'https://github.com/sn4k3/UVtools', find: 'github repository repo' },
        { t: 'vvvlladimir/Encrust', s: 'New slicer that checks every layer', go: 'https://github.com/vvvlladimir/Encrust', find: 'github repository repo browser' },
        { t: 'Ainstraf/pcb-expose-dist', s: 'Makes circuit boards from Gerber files. In Russian', go: 'https://github.com/Ainstraf/pcb-expose-dist', find: 'github repository repo pcb' },
        { t: 'BleakyTex/Anycubic-PW0-Converter', s: 'Turns Gerber, SVG and PNG into exposure files', go: 'https://github.com/BleakyTex/Anycubic-PW0-Converter', find: 'github repository repo pcb' },
        { t: 'altLab/photon-resin-calibration', s: 'How to read an exposure test. For the first Photon', go: 'https://github.com/altLab/photon-resin-calibration', find: 'github repository repo' },
        { t: 'Photonsters/anycubic-photon-docs', s: 'Community archive for the first Photon', go: 'https://github.com/Photonsters/anycubic-photon-docs', find: 'github repository repo' },
        { t: 'connorslade/mslicer', s: 'Fast slicer. Cannot save for this printer yet', go: 'https://github.com/connorslade/mslicer', find: 'github repository repo' },
      ] },
    ], next: 'print' },

    { id: 'sources', t: 'Sources and limits', blocks: [
      { look: 'text', text: 'Written in our own words from Anycubic’s user manual (version 0.0.5), the Mono 4 wiki and the Photon Workshop guides, read on 1 January 2027. Nothing was tried on our own printer yet. If the screen differs, follow the manual, then correct this page.' },
      { look: 'rows', items: [
        { t: 'Where Anycubic disagrees with itself', s: 'Retract speed and print area', more: 'The manual gives a retract speed of 6 mm/s, its newer table 4 mm/s. We use the slower one. One page gives the print area as 143 × 89 mm, but 9024 × 5120 dots of 0.017 mm make 153 × 87 mm.' },
        { t: 'Rinse water', s: 'We follow the stricter rule', more: 'Anycubic says that rinse water may go down the drain once its resin has been hardened and filtered out. We follow the stricter university rule.' },
        { t: 'Print time', s: 'Worked out from the settings', more: 'Real prints take a few minutes more.' },
        { t: 'Not from Anycubic', s: 'General good practice', more: 'The 15-minute check, 2 mm walls, two drain holes, taking supports off before curing, and not mixing used resin with fresh.' },
        { t: 'Washing guide', s: 'Anycubic', go: 'https://wiki.anycubic.com/en/resin-3d-printer/common/wash-models' },
        { t: 'Curing guide', s: 'Anycubic', go: 'https://store.anycubic.com/blogs/3d-printing-guides/how-long-to-cure-resin-prints' },
        { t: 'Safe 3D printing', s: 'NIOSH guide', go: 'https://www.cdc.gov/niosh/docs/2024-103/' },
        { t: 'Resin printing safety', s: 'Toronto Metropolitan University', go: 'https://www.torontomu.ca/content/dam/facilities-management-development/environmental-health-safety/docs/sla-printing-safety.pdf' },
        { t: 'Resin printing fact sheet', s: 'Michigan State University', go: 'https://ehs.msu.edu/_assets/docs/chem/sla-fact-sheet.pdf' },
      ] },
    ] },
  ],
});
