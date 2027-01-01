/* All the words of this page. Change a line here and the page and the search both change.
   t = title, s = one short line, do = numbered actions, more = extra text in the pop-up, pic = picture (assets/pics.js),
   link = [address, text], find = extra search words that nobody sees, hot = red.
   Settings also have v = factory value, tip = advice, top = show under "Most used", and flag:
   fire = the beam comes on, trap = the English label misleads, leave = do not change without your supplier.
   Factory values come from moshi.ini inside the installer. */
course('cutmachine', {
  line: 'Cuts phone films and skins. On your computer it is called BestServices.',

  stop: { h: 'Before the beam comes on', items: [
    { pic: 'xlid', t: 'Lid closed', s: 'The beam is invisible', more: 'It can burn your eyes before you blink.', find: 'eyes cover open' },
    { pic: 'xfan', t: 'Fan on', s: 'Vented outside', more: 'Leave it running after the cut until the smoke has gone.', find: 'fumes smoke extractor ventilation' },
    { pic: 'xpvc', t: 'No PVC, no vinyl', s: 'Toxic gas', more: 'It releases hydrogen chloride gas. Many textured back skins are vinyl, so get the seller’s answer in writing.', find: 'chlorine material poison skins' },
    { pic: 'xstay', t: 'Never leave it alone', s: 'Fire extinguisher within reach', find: 'fire unattended' },
    { pic: 'xwater', t: 'Glass tube? Check the water', s: 'Cooling water must flow first', more: 'If your machine has a glass laser tube, check that the cooling water is flowing first.', find: 'chiller pump cooling' },
    { pic: 'xstop', t: 'Know the emergency stop', s: 'The red button. Test it once', more: 'Press it once with the laser idle, so that you know it works.', find: 'red button' },
  ] },

  views: [
    { id: 'practice', pic: 'dpractise', t: 'Practise safely', slim: true, blocks: [
      { html: 'simulator', look: 'quiet', h: 'Simulator', bare: true, find: 'simulator practise practice training try', items: [
        { t: 'Your first cut', pic: 'dpractise', s: 'Lesson 1: templates, film, cut', find: 'lesson simulator' }, { t: 'Power and speed', pic: 'dpractise', s: 'Lesson 2: thicker film', find: 'lesson simulator' }, { t: 'Place the job', pic: 'dpractise', s: 'Lesson 3: aim before you cut', find: 'lesson simulator' },
        { t: 'Draw your own shape', pic: 'dpractise', s: 'Lesson 4: a card with a hole', find: 'lesson simulator' }, { t: 'Engrave, then cut', pic: 'dpractise', s: 'Lesson 5: burn a word first', find: 'lesson simulator' }, { t: 'When it goes wrong', pic: 'dpractise', s: 'Lesson 6: a flame', find: 'lesson simulator fire' } ] },
      { h: 'About this simulator', fold: true, look: 'text', text: 'The labels are your program’s own, spelling mistakes included. The editor and output windows follow the screenshots in the developer’s 2014 manual. No screenshot of the template window was available, so its buttons and names are right, but their places may differ on your screen. Closed, RouteOptimize, Bidirectional, CreateTask and most menu items explain themselves here but change nothing. The machine is a general model running at four times real speed. Its films are invented, and its results are for learning only.' },
    ], next: 'first' },

    { id: 'first', pic: 'dcut', t: 'First real cut', blocks: [
      { look: 'steps', items: [
        { pic: 'lon', t: 'Machine on, program open', s: 'Start BestServices', more: 'Use a Windows computer kept only for the laser (<a href="#safe">why</a>). If the program offers to load options from the device, say Yes. That brings in the settings stored in your machine.', find: 'start' },
        { pic: 'ldown', t: 'Get the phone templates', s: 'Download, then DownAll', more: 'You need internet and the user code from your supplier.' },
        { pic: 'lpick', t: 'Pick the phone', s: 'Front, back or lens film', more: 'Search for the brand and model, then click the film that you want.' },
        { pic: 'lload', t: 'Lay the film flat', s: 'Same corner every time' },
        { pic: 'lnums', t: 'Check four numbers', s: '25, 20%, 20 and 10', facts: [['Cut speed', '25 mm/s'], ['Cut power', '20%'], ['X', '20'], ['Y', '10']], more: 'These are the factory values.' },
        { pic: 'lfan', t: 'Fan on, lid closed', s: 'In that order, every time' },
        { pic: 'ltrace', t: 'Trace the frame', s: 'Press Option, then Fixed', more: 'The frame must land fully on the film.', find: 'aim position' },
        { pic: 'lout', hot: true, t: 'Press Output', s: 'It fires. Stay beside it', more: 'The output window has only one Output button, and it fires the laser.' },
        { pic: 'lwait', t: 'Wait, then lift it out', s: 'Let the fan clear the smoke', more: 'Give the fan time before you open the lid.' },
        { pic: 'lnote', t: 'Write down what worked', s: 'Film, power and speed', more: 'Next time you skip the testing. Add it to <a href="../index.html#ours">our settings</a>.' },
      ] },
      { h: 'Two buttons are called Output', look: 'cards', items: [
        { pic: 'lbig', hot: true, t: 'The large one fires', s: 'At the bottom of the window', more: 'It cuts the template that you selected.', find: 'output button' },
        { pic: 'lsmall', t: 'The small one only moves', s: 'Beside X and Y', more: 'In Chinese it says “Position”. The template window was translated carelessly.', find: 'output button position' },
      ] },
    ], next: 'power' },

    { id: 'settings', pic: 'dtune', t: 'All settings', tabs: true, hint: 'Look for the label on your screen. Tap it to see what it does.', blocks: [
      { h: 'Most used', look: 'rows', from: 'top' },
      { h: 'Phone templates', look: 'rows', items: [
        { t: 'BranfModel, Search', s: 'Find a phone', more: 'Finds a phone template by brand and model.', tip: 'Put a space between words to narrow the list, for example: samsung a54 back.' },
        { t: 'Download', s: 'Get the templates', more: 'Opens Data Update, which fetches templates from the maker’s server.', tip: 'DownAll the first time. DownNew after that. You need the user code from your supplier.' },
        { t: 'ServerOption', s: 'Template server', v: 'Already filled in', more: 'Address and login of the template server.', tip: 'If downloads fail, ask your supplier before you edit anything here.', flag: 'leave' },
        { t: 'Output (large)', s: 'Cuts now', more: 'Cuts the selected template now.', tip: 'Close the lid and switch the fan on first.', flag: 'fire', top: true },
        { t: 'Output (beside X and Y)', s: 'Only moves the head', more: 'Only moves the head to X and Y. The Chinese button says "Position".', tip: 'Two buttons share one name. Check which one you are on, every time.', flag: 'trap', top: true },
        { t: 'Option', s: 'Power, speed and position window', more: 'Opens the output window with every power, speed and position setting.', tip: 'Use it when you want to trace the frame with Fixed.' },
        { t: 'Veiw', s: 'Bigger preview', more: 'Shows a larger preview.' },
        { t: 'Rotate 90 deg', s: 'Turn the template', more: 'Turns the template on its side.', tip: 'Handy for film that is wider than it is tall.' },
        { t: 'Import', s: 'Load a template file', more: 'Loads .MMD template files and lets you add text or a picture.' },
        { t: 'Operation: Turn off', s: 'Shuts down the computer', more: 'Shuts down the whole computer.', tip: 'It does not switch the laser off.', flag: 'trap', find: 'shutdown' },
        { t: 'Operation: Exit, Edit window', s: 'Close, or open the editor', more: 'Exit closes the program. Edit window opens the drawing editor.' },
        { t: 'Display, Start-up', s: 'What opens at start', more: 'Display shows this window whenever the program starts. Start-up launches the program with Windows.' },
        { t: 'PanFace, PanModel', s: 'Tablet mode', more: 'Tablet mode, with bigger touch buttons.', tip: 'Two names for the same thing.', flag: 'trap' },
      ] },
      { h: 'Power and speed', look: 'rows', items: [
        { t: 'Cut, Cut(mm)', s: 'Cutting speed', v: '25 mm/s', more: 'Head speed while cutting, in mm per second.', tip: 'Slower means more heat and a deeper cut.', top: true, find: 'slow fast cut speed' },
        { t: 'Power2, Cut%', s: 'Cutting power', v: '20%', more: 'Laser power while cutting.', tip: 'Raise it in steps of 5 on scrap film.', top: true, find: 'cut power strength burn' },
        { t: 'Engrave, Carve(cm)', s: 'Engraving speed', v: '25 cm/s', more: 'Head speed while engraving, in cm per second.', tip: 'The unit is cm. 25 cm/s is 250 mm/s.', flag: 'trap', top: true },
        { t: 'Power1, Carve%', s: 'Engraving power', v: '16%', more: 'Laser power while engraving.', tip: 'Lower it if the film melts through.', top: true },
        { t: 'Normal, Normal(mm)', s: 'Travel speed', v: '200 mm/s', more: 'Travel speed between cuts, with the beam off.', tip: 'Lower it if the machine shakes or loses position.', flag: 'trap' },
        { t: 'Test', s: 'Fires for one second', more: 'Fires the beam for about one second at the power beside it.', tip: 'Lid closed, scrap under the head.', flag: 'fire', find: 'laser pulse' },
        { t: 'LaserType', s: 'Type of laser', v: 'CO2', more: 'CO2 or Fiber.', tip: 'Must match the laser in your machine.', flag: 'leave' },
        { t: 'PWM', s: 'Power pulse', v: '20', more: 'How fast the power signal is pulsed.', tip: 'Set by the maker to suit the laser supply.', flag: 'leave' },
        { t: 'Early, Later', s: 'When the beam starts and stops', v: '0', more: 'Switches the beam on a little before, or off a little after, each line.', tip: 'Raise it slightly if lines start or end short.' },
        { t: 'Min, Max', s: 'Lowest and highest power', v: '0', more: 'Lowest and highest power for jobs that vary the power.' },
        { t: 'LaserOptimoze, OptimizeLaser', s: 'Laser optimisation', more: 'Laser optimisation. The files do not say more.', tip: 'Leave as supplied.' },
        { t: 'SetAcceleration', s: 'How sharply it speeds up', v: 'Set by maker', more: 'How sharply the head speeds up and slows down.', tip: 'Too high makes corners wavy.', flag: 'leave' },
      ] },
      { h: 'Cutting', look: 'rows', items: [
        { t: 'OutputType: Outline', s: 'Cut along the lines', more: 'Cuts along the lines.', tip: 'Use this for every phone film.' },
        { t: 'OutputType: Engrave', s: 'Burn filled areas', more: 'Scans back and forth and burns filled areas.', tip: 'Choosing it by mistake burns the whole shape.' },
        { t: 'UseObjectDefault', s: 'Each object keeps its own choice', v: 'Off', more: 'Each object follows its own Engrave or Cut choice.', tip: 'Turn it on to engrave and cut in one job.' },
        { t: 'Engrave+Cut, Cut, Engrave', s: 'Which objects to run', v: 'Engrave+Cut', more: 'Which of those objects to run.' },
        { t: 'RouteOptimize', s: 'Shortest path', v: 'On', more: 'Takes the shortest path between shapes.', tip: 'Leave on.' },
        { t: 'FirstDoInside', s: 'Holes before the edge', v: 'On', more: 'Cuts holes before the outer edge.', tip: 'Leave on. A piece that is already free can move.', top: true },
        { t: 'Closed', s: 'Close the last gap', v: 'Off', more: 'Runs a little past the start point so the shape closes.', tip: 'Turn on if pieces hang by a thread at one spot.', top: true, find: 'hang gap point' },
        { t: 'Overlap', s: 'Overlap of passes', more: 'How far neighbouring passes overlap.' },
        { t: 'GetOutlineType', s: 'What to trace', v: 'Only (fast)', more: 'Only is fast and works for drawn shapes. All also traces pictures and is slower.', tip: 'Choose All for an imported photo or logo.' },
        { t: 'CutSmooth, SetSmooth', s: 'Smoother curves', more: 'Smooths traced curves.', tip: 'Raise it if curves look jagged.' },
        { t: 'Streamline', s: 'Remove extra points', more: 'Removes surplus points from a line.', tip: 'Useful on imported drawings that cut in tiny jerks.' },
      ] },
      { h: 'Engraving', look: 'rows', items: [
        { t: 'Distance', s: 'Gap between lines', v: '3 lines', more: 'Gap between engraving lines.', tip: '1 is finest and slowest.', find: 'quality resolution dpi' },
        { t: 'EngraveType', s: 'Scan direction', v: 'TopTo', more: 'Scan direction: LeftTo, RightTo, TopTo or BottomTo.' },
        { t: 'Bidirectional, Correction', s: 'Engrave both ways', more: 'Engraves on the way out and on the way back. Correction lines the two up.', tip: 'If vertical edges look doubled, adjust Correction or turn it off.', find: 'doubled edges ghost' },
        { t: 'Versa, Normal', s: 'Mirrored or readable text', v: 'Normal', more: 'Versa is mirrored text. Normal is readable text.', tip: 'Use Versa for stamps, or for film seen from behind.', flag: 'trap', find: 'mirror backwards flip stamp' },
        { t: 'Convex, Concave', s: 'Sunk or raised text', more: 'The English labels are swapped. "Convex" sinks the text in. "Concave" leaves it raised.', tip: 'Test on scrap first.', flag: 'trap' },
        { t: 'Shape, AddSize', s: 'Border round the job', v: 'Rectangle', more: 'Shape of the border round the job, and how far it extends past the design.' },
        { t: 'GrayLayer', s: 'Depth levels', v: 'Off (3)', more: 'Number of depth levels for relief engraving.' },
        { t: 'Bevel, Range', s: 'Sloped edges', v: 'Off (2 mm, 35 to 70%)', more: 'Slopes the edges by varying the power between two limits.', tip: 'Mainly for rubber stamps.' },
        { t: 'EngraveAddLength', s: 'Extra run at each end', more: 'Extra run at each end so the head turns round outside the design.', tip: 'Raise it if the edges burn darker.' },
        { t: 'BackLine', s: 'Background pattern', v: 'Off', more: 'Adds a background pattern.', tip: 'The Chinese label means "ground pattern".', flag: 'trap' },
        { t: 'ProcessImage', s: 'Turn a photo into dots', more: 'Turns a photo into dots: Floyd-Steinberg, 1bit, Gray, White/Black or CirclePoint.', tip: 'Floyd-Steinberg suits most photos.', find: 'picture image logo' },
      ] },
      { h: 'Position', look: 'rows', items: [
        { t: 'X, Y', s: 'Where the job sits', v: '20, 10', more: 'Distance from the zero corner, in mm.', top: true },
        { t: 'LeftTop to Center', s: 'Reference corner', v: 'LeftTop', more: 'Which corner of the design sits on X and Y.', tip: 'Pick the corner that you line the film up with.' },
        { t: 'Fixed', s: 'Trace the frame', more: 'Traces the outer frame of the job on the machine.', tip: 'Keep the lid closed. The files do not say whether your machine uses a faint beam for this.', flag: 'trap', top: true, find: 'frame aim position preview' },
        { t: 'FixedAdd', s: 'Margin round the frame', v: '0.1 mm', more: 'Makes the traced frame slightly larger than the job.', tip: 'Set 1 or 2 mm to see your margin.' },
        { t: 'Move, O2', s: 'Go to X and Y', more: 'Sends the head to X and Y.' },
        { t: 'O1', s: 'Go to zero', more: 'Sends the head to zero.' },
        { t: 'Arrows, Step', s: 'Nudge the position', v: '0.5 mm in the editor', more: 'Nudge the position. Step sets how far each press goes.' },
        { t: 'Save, Positions', s: 'Store a position', more: 'Store a position under a name, and manage the list.', tip: 'Save one for each film size that you use.' },
        { t: 'Width => Height', s: 'Resize the job', more: 'Resizes the job as it is sent, without changing the drawing.', tip: 'Leave alone for phone templates. They are already true size.' },
        { t: 'FreeMotor', s: 'Push the head by hand', more: 'Releases the motors so you can push the head by hand.', tip: 'The machine no longer knows where the head is. Press O1 afterwards.', find: 'unlock release' },
        { t: 'Compeleted', s: 'What happens after the job', v: 'ToPosition', more: 'After the job: Reset goes home, MotorFree releases the motors, ToPosition returns to X and Y.', tip: 'Reset is handy if you want the head out of the way when you change film.' },
      ] },
      { h: 'Repeat jobs', look: 'rows', items: [
        { t: 'Loop, Times', s: 'Run it again', v: 'Off, 1', more: 'Runs the same job again.', top: true },
        { t: 'WaitForClick, Interval', s: 'Pause between repeats', v: 'Off, 5', more: 'Waits for your click, or for a set time, between repeats.', tip: 'Always tick WaitForClick if you change film by hand.', top: true },
        { t: 'OutputList', s: 'Grid of copies', v: 'Off', more: 'Repeats the job in a grid: number and gap across (X) and down (Y).', tip: 'Check that the whole grid fits on the sheet.', find: 'many array tile' },
        { t: 'SetText, MoreText', s: 'New text on each copy', more: 'Changes a piece of text on every repeat, such as a serial number.', find: 'serial number' },
        { t: 'CreateTask', s: 'Save a job for later', more: 'Saves the job to the TaskManager list as a .JH file.', tip: 'Good for a daily batch.' },
        { t: 'Again', s: 'Send the last job again', more: 'Sends the last job again. Green settings can be edited and red ones are locked.' },
        { t: 'Keepout', s: 'Go on after a power cut', more: 'Finishes a job that a power cut interrupted.', tip: 'Only if the film has not moved at all.', flag: 'trap', find: 'power failure blackout resume' },
      ] },
      { h: 'Machine setup', look: 'rows', items: [
        { t: 'WorkSize', s: 'Size of the bed', v: '300 × 200 mm', more: 'Usable bed area.', tip: 'Never larger than your real bed, or the head hits the frame.', flag: 'leave' },
        { t: 'Resolution: Length, Pulse', s: 'Correct a wrong size', v: '2000', more: 'Motor pulses for each 25.4 mm of travel.', tip: 'Change only to correct wrong sizes. See the guide.', flag: 'leave', find: 'wrong size scale calibrate oval' },
        { t: 'X ResetToLeft, Y ResetToUp', s: 'Zero corner', v: 'Left, Up', more: 'Which corner the head goes to for zero.', tip: 'If the head runs into the wrong end, power off and ask your supplier.', flag: 'leave' },
        { t: 'XYExchange, Mirror', s: 'Swap or flip the job', v: 'XYExchange off', more: 'Swaps the two axes, or flips the job.', tip: 'Only if everything comes out rotated or flipped.', flag: 'leave', find: 'mirror rotated upside down' },
        { t: 'SetMotor, Microstep, Power', s: 'Motor driver', v: 'Set by maker', more: 'Motor driver settings.', tip: 'Wrong values can overheat a motor.', flag: 'leave' },
        { t: 'ReadOptionFromDevice', s: 'Load settings from the machine', more: 'Loads the settings stored in the machine’s own board.', tip: 'Say Yes when the program offers this on the first connection.' },
        { t: 'SaveOptionToFile', s: 'Back up all settings', more: 'Backs up all settings on the computer.', tip: 'Do this on day one, before you change anything.', top: true, find: 'backup' },
        { t: 'SaveOptionToDevice', s: 'Overwrite the machine’s settings', more: 'Overwrites the settings stored in the machine.', tip: 'Back up to a file first.', flag: 'leave' },
        { t: 'Clear', s: 'Reset all settings', more: 'Resets the settings for every colour to default.', tip: 'There is no undo.', flag: 'trap' },
        { t: 'Data 16BIT', s: 'Compress the data', v: 'On', more: 'Compresses the data. This limits the job to 800 mm at 2000 DPI.', tip: 'No effect on a 300 mm bed.' },
        { t: 'Use MS10105 v3.x or 4.0', s: 'Old control boards', more: 'For control boards older than version 4.1.', tip: 'Read the number printed on your board.', flag: 'leave' },
        { t: 'UseSafeDevice', s: 'Lid switch input', more: 'Turns on the protection device input, if one is fitted.', tip: 'If your machine has a lid switch, ask your supplier how it is wired.' },
        { t: 'AxisRotate, OutputUnit', s: 'Rotary attachment', v: 'Off', more: 'For a rotary attachment that turns cups and pens.', tip: 'Leave off for flat film.' },
      ] },
      { h: 'Camera', look: 'rows', items: [
        { t: 'SynchronousVideo', s: 'Camera picture', v: 'Off', more: 'Shows the camera picture while you work.', tip: 'Only for machines with a camera.' },
        { t: 'VideoWindow', s: 'Camera in its own window', v: 'Off', more: 'Puts the picture in its own window.' },
        { t: 'VideoCorrection 1, 2, 3', s: 'Line up camera and laser', more: 'Lines the camera up with the laser: (1) enable, (2) output a cross, (3) correct automatically.', tip: 'Do the three in order. Step 2 marks the film.', flag: 'fire' },
      ] },
    ], next: 'practice' },

    { id: 'power', pic: 'igauge', t: 'Power and speed', hint: 'Cut nine small squares on scrap. Pick the coolest one that lifts out cleanly.', blocks: [
      { html: 'heat', h: 'Heat in the film', find: 'test grid power speed heat burn cut through scrap' },
      { h: 'How does the edge look?', look: 'cards', items: [
        { pic: 'lthrough', t: 'Still joined', s: 'More power, or less speed', find: 'not cut through' },
        { pic: 'lhang', t: 'Lifts out cleanly', s: 'Add about 5% power', more: 'The extra allows for dust on the lens.' },
        { pic: 'hsmell', t: 'Brown, sticky or melted', s: 'Less power, or more speed', find: 'burnt scorched' },
      ] },
      { h: 'Why it works', look: 'rows', items: [
        { t: 'Heat = power ÷ speed', s: 'Double the power, double the heat', more: 'Halving the speed also doubles the heat in each millimetre.' },
        { t: 'Film on a backing sheet', s: 'Cut the film, keep the backing', more: 'Many phone films sit on a backing sheet. If you want the film cut but the backing whole, choose the setting that only just cuts the film.', find: 'kiss cut' },
      ] },
    ], next: 'jobs' },

    { id: 'jobs', pic: 'jgrid', t: 'Place, draw, repeat', tabs: true, blocks: [
      { h: 'Place the job', look: 'steps', items: [
        { pic: 'jtape', t: 'Tape two edges', s: 'Every sheet goes in the same place' },
        { pic: 'jcorner', t: 'Choose LeftTop', s: 'This corner sits on X and Y', more: 'X and Y are measured in mm from the zero corner, top left by default. The bed is set to 300 × 200 mm.', find: 'reference zero' },
        { pic: 'jmargin', t: 'Press Fixed', s: 'It traces the frame', more: 'Set FixedAdd to 2 mm to see the margin as well.' },
        { pic: 'jnudge', t: 'Nudge with the arrows', s: 'Step sets the distance' },
        { pic: 'jsave', t: 'Press Save', s: 'Give the position a name' },
      ] },
      { h: 'Draw or import', look: 'cards', items: [
        { pic: 'jdraw', t: 'Draw a shape', s: 'Press Edit window', more: 'Click a tool and drag on the page. Finish a polyline or curve with a right click.' },
        { pic: 'jimport', t: 'Import a file', s: 'AI, DXF, PLT, JPG, BMP and more', more: 'AI (version 8), DXF (R12 to R14), PLT, BMP, JPG, EMF and WMF. For DXF, choose “mm (uint 1=1 mm)”. The program saves its own drawings as .MDR and templates as .MMD.', find: 'format open' },
        { pic: 'joutline', t: 'Cut a picture', s: 'GetOutline turns it into lines', more: 'Then press the pen button with the red line to open the output window.', find: 'photo logo trace image' },
        { pic: 'jselect', t: 'Cut one object only', s: 'Select it first', more: 'With nothing selected, the whole page is sent.' },
      ] },
      { h: 'Engrave and cut', look: 'steps', items: [
        { pic: 'jkinds', t: 'Engrave or Cut?', s: 'Choose for each object', more: 'Select the object. In ObjectProperties, choose <b>Engrave</b> for text and logos and <b>Cut</b> for the outline.' },
        { pic: 'jtick', t: 'Tick UseObjectDefault', s: 'In the output window' },
        { pic: 'lout', hot: true, t: 'Press Output', s: 'Leave the list on Engrave+Cut', more: 'If you send jobs from CorelDRAW, red lines are the cut lines and must be the lowest layer. The program suggests 300 to 500 DPI for engraving.', find: 'coreldraw dpi' },
      ] },
      { h: 'Many pieces', look: 'cards', items: [
        { pic: 'jloop', t: 'New sheet each time', s: 'Loop, Times, WaitForClick', more: 'Tick Loop, set Times, and tick WaitForClick.' },
        { pic: 'jgrid', t: 'Many on one sheet', s: 'OutputList', more: 'Tick OutputList and set the number and gap across and down.' },
        { pic: 'jqueue', t: 'Different jobs', s: 'CreateTask, then TaskManager', more: 'Press CreateTask for each one, then run them from TaskManager.' },
        { pic: 'jserial', t: 'Numbered pieces', s: 'MoreText and SetText', more: 'List the texts in MoreText and tick SetText.', find: 'serial number' },
      ] },
      { h: 'Wrong size?', look: 'cards', items: [
        { pic: 'jsize', t: 'Correct a wrong size', s: 'Change the pulses in Option', facts: [['New pulses', 'old pulses × length you asked for ÷ length you measured'], ['Example', '2000 × 100 ÷ 102 = 1961']], more: 'If a 100 mm line comes out at another length, the pulse setting is off. It is in Option, under Resolution. Do X and Y separately, and back up your settings first.', find: 'calibrate scale resolution' },
      ] },
    ], next: 'fix' },

    { id: 'fix', pic: 'dfix', t: 'Fix a problem', blocks: [
      { h: 'What do you see?', look: 'cards', items: [
        { pic: 'lthrough', t: 'Does not cut through', do: ['Raise the power by 5%, or slow down.', 'Did it work before? Clean the lens.'], find: 'not cutting deep joined' },
        { pic: 'lside', t: 'Cuts on one side only', do: ['The bed is not level, or the film is not flat.', 'The beam is only sharp at one height.'], find: 'focus uneven' },
        { pic: 'lhang', t: 'Pieces hang by one point', do: ['Turn on Closed.'], find: 'thread gap' },
        { pic: 'lnobeam', t: 'It moves but does not cut', do: ['Check that Cut% is above 0.', 'Check that the cooling water is flowing and the lid switch is closed.', 'Clean the lens.'], find: 'no laser beam power head' },
        { pic: 'lmirror', t: 'Text is mirrored', do: ['Change Versa to Normal.', 'Is the whole job flipped? Look at Mirror.'], find: 'backwards reversed' },
        { pic: 'ldouble', t: 'Edges look doubled', do: ['Adjust Correction, or turn Bidirectional off.'], find: 'engraved ghost blurry' },
        { pic: 'loval', t: 'Circles come out oval', do: ['X and Y pulses do not match.', 'See <a href="#jobs/correct-a-wrong-size">Correct a wrong size</a>.'] },
        { pic: 'lempty', t: 'The template list is empty', do: ['Press Download, then DownAll.'], more: 'The installer contains no templates.', find: 'no phones' },
      ] },
      { h: 'What does it say?', look: 'cards', items: [
        { pic: 'luser', t: '“Input user name must!”', do: ['Type the user code from your supplier into User.'], find: 'message login' },
        { pic: 'lnet', t: '“Network unavailable”', do: ['Check the internet.', 'Check whether a firewall blocks the program.', 'Call your supplier.'], find: 'message connection' },
        { pic: 'lusb', t: '“USB connect fail times”', do: ['Check the machine’s earth (ground) wire first.', 'Try another USB port and a short, good cable.'], find: 'message connection' },
        { pic: 'lclosed', t: '“Machine Closed”', do: ['The computer cannot see the machine.', 'Check power, cable and driver.', 'Restart the program.'], find: 'message status offline' },
        { pic: 'lbusy', t: '“System error or machine busy!”', do: ['Wait for Idle, or press Stop.', 'If it stays, close the program and switch the machine off for ten seconds.', 'Start again.'], find: 'message' },
        { pic: 'lresume', t: '“Check last unfinished task, whether to continue running?”', do: ['Yes, only if the film has not moved.', 'Otherwise No.'], find: 'message resume' },
        { pic: 'ldxf', t: '“-file is not DXF (R11) files!”', do: ['Save the drawing again as the oldest DXF version offered, R12 or R11.'], find: 'message import' },
        { pic: 'lmdr', t: 'An .MDR file does not open', do: ['Use File, Open inside BestServices.'], more: 'Double-clicking does nothing, because the installer links these files to a program that it does not include.' },
      ] },
    ], next: 'practice' },

    { id: 'safe', pic: 'vdef', t: 'Install it safely', tabs: true, blocks: [
      { h: 'Protect your computer', look: 'cards', items: [
        { pic: 'vpc', t: 'Use a separate computer', s: 'Windows, only for the laser', more: 'No banking, email, WhatsApp or saved passwords on it. The program asks for full administrator rights every time it starts.', find: 'virus safe pc' },
        { pic: 'vdef', t: 'Keep Defender on', s: 'Make no exceptions', more: 'If Microsoft Defender blocks a file, do not make an exception. Ask your supplier for a clean, signed copy.', find: 'antivirus virus' },
        { pic: 'vnet', t: 'Stay offline', s: 'Online only to download templates', more: 'Then disconnect that computer from the internet.' },
        { pic: 'vprint', t: 'Check the fingerprint', s: 'Is your copy the original?', more: 'Ask your supplier to confirm this SHA-256 fingerprint: <code>68df9065b080dda7c34dab70e36e057afb692b8e3b84e89c5ebbea8e89a65689</code>', find: 'hash checksum sha256' },
      ] },
      { h: 'Install', look: 'steps', items: [
        { pic: 'icopy', t: 'Copy and scan', s: 'Right-click, scan with Defender', more: 'You have one Windows installer, <b>bestservices_nolimit20240427.exe</b> (20 MB). It does not run on a Mac. Copy it to the laser’s own computer, right-click it and choose “Scan with Microsoft Defender”. Windows may say that the publisher is unknown, because the file is not signed.', find: 'setup' },
        { pic: 'irun', t: 'Run it', s: 'Next, accept, keep the folder', more: 'Keep the folder <b>C:\\bestservices</b>. The licence text may look like nonsense, because it is Chinese.' },
        { pic: 'iusb', t: 'Connect the machine', s: 'By USB, then switch it on' },
        { pic: 'iopen', t: 'Open BestServices', s: 'On the desktop' },
        { pic: 'iyes', t: 'Say Yes to the question', s: 'It copies the maker’s settings', more: 'It asks “Are you load option from device?”. Yes copies the maker’s settings out of your machine.' },
        { pic: 'jsave', t: 'Back up the settings', s: 'SaveOptionToFile, in the editor', more: 'Keep that file safe. It is your way back if a setting goes wrong.' },
        { pic: 'ldown', t: 'Get the templates', s: 'Download, then DownAll', more: 'The installer contains no phone templates at all, so the list stays empty until you do this.' },
      ] },
      { h: 'Ask your supplier', look: 'cards', items: [
        { pic: 'icode', t: 'Your user code', s: 'And any registration codes', find: 'login password' },
        { pic: 'iusb', t: 'The USB driver', s: 'If Windows does not see the machine' },
        { pic: 'igauge', t: 'Power and speed', s: 'For each film they sell' },
        { pic: 'inopvc', t: 'Proof: no PVC', s: 'In writing, for each film' },
      ] },
      { h: 'Virus check', look: 'rows', hint: 'No virus was confirmed in this installer, but it cannot be called safe either.', items: [
        { t: 'mmd12.exe', s: 'The main program', v: 'Unknown', more: 'It is locked, so nobody can look inside, and VirusTotal has never seen it.', find: 'virus malware' },
        { t: 'usbx.dll', s: 'Talks to the machine over USB', v: 'Unclear', more: '<a href="https://www.virustotal.com/gui/file/01363ff6d8fb67c42c47313efffe67b2f8adb53f70b8283501487dfbc7270765">10 of 71 scanners</a> flag it with generic names, and one rule matched a banking trojan in 2021. Microsoft, Kaspersky, ESET and Bitdefender found nothing in October 2023. Part of the file is scrambled.', find: 'virus malware trojan' },
        { t: 'Moshidelay.exe', s: 'Opens a program after a delay', v: '3 of 71 flag it', more: '<a href="https://www.virustotal.com/gui/file/f31d62ebb8c9b05e445c8ae5a948ec950ac33cd58d6364b14451f95673de8426">3 of 71 scanners</a> flag it. Its main routine waits, then opens the program that it is given. Nothing harmful was found in it.', find: 'virus malware' },
        { t: 'libmySQL.dll', s: 'Connects to the developer’s server', v: '0 of 71', find: 'virus malware' },
        { t: 'ntwdblib.dll', s: 'Microsoft database file', v: 'Genuine', more: '<a href="https://www.virustotal.com/gui/file/5b4df68fec7bd8cb4713e4418a327e79667ca0af7a4721ad65df82e407e651f0">Genuine and unchanged</a>.', find: 'virus malware' },
        { t: 'uninstal.exe', s: 'Removes the program', v: '0 of 72', find: 'virus malware uninstall' },
        { t: 'How we checked', s: '1 January 2027. Nothing was run', more: 'We read the files and looked up their fingerprints on VirusTotal. The program was not run. The installer itself only copies files and adds shortcuts, an uninstall entry and file links. It does not set anything to start with Windows.', find: 'virus malware' },
      ] },
    ], next: 'practice' },

    { id: 'keys', pic: 'dctrl', t: 'Shortcuts', blocks: [
      { look: 'keys', items: [
        { t: 'New page', k: ['Ctrl N'] }, { t: 'Open', k: ['Ctrl O'] }, { t: 'Save', k: ['Ctrl S'] }, { t: 'Import', k: ['Ctrl I'] }, { t: 'Export', k: ['Ctrl E'] },
        { t: 'Undo', k: ['Ctrl Z'] }, { t: 'Redo', k: ['Ctrl Shift Z'] }, { t: 'Cut', k: ['Ctrl X'] }, { t: 'Copy', k: ['Ctrl C'] }, { t: 'Paste', k: ['Ctrl V'] },
        { t: 'Select all on this layer', k: ['Ctrl A'] }, { t: 'Delete the object', k: ['Delete'] }, { t: 'Zoom', k: ['Alt + wheel'] }, { t: 'Scroll', k: ['Wheel'], find: 'up down' }, { t: 'Scroll sideways', k: ['Ctrl + wheel'], find: 'left right' },
        { t: 'Select several objects', k: ['Shift + click'] }, { t: 'Select inside a group', k: ['Ctrl + click'] }, { t: 'Exit', k: ['Ctrl Q'], find: 'quit close' },
      ] },
    ], next: 'first' },

    /* the video: at = second where the part starts */
    { id: 'film', art: 'dvideo', t: 'The video in words', blocks: [
      { look: 'rows', items: [
        { t: 'Start', at: 0, more: 'Welcome. This is a quick tour of Cutmachine, your laser cutting software. On your computer it is called BestServices. You will choose a phone template, place it on the film, set the power and speed, and cut it safely.', art: 'dvideo', find: 'video film chapter' },
        { t: 'Safety first', at: 14.63, more: 'The beam is invisible and can burn your eyes, so keep the lid closed. Keep the fan on, to pull the fumes out. Never cut PVC or vinyl. It gives off toxic gas. Never leave it running alone, and keep a fire extinguisher close. Also, run this program on a computer that you use only for the laser. The guide explains why.', art: 'dvideo', find: 'video film chapter' },
        { t: 'Get the phone templates', at: 36.53, more: 'Open BestServices. At first, the phone list is empty. Press Download. This needs the internet, and the user code from your supplier. Press DownAll, say Yes, and wait. Now open a brand, and pick the film that you want to cut.', art: 'dvideo', find: 'video film chapter' },
        { t: 'Two buttons called Output', at: 53.83, more: 'Be careful here. Two buttons are called Output. The small one, beside X and Y, only moves the laser head. The large one fires the laser. If you remember one thing, remember this.', art: 'dvideo', find: 'video film chapter' },
        { t: 'Your first cut', at: 67.73, more: 'Let’s cut. Switch on the machine, then the fan. Lay the film flat in the corner, and close the lid. Now press the large Output button. It cuts the holes first and the outer edge last, so that the piece cannot slip. Let the smoke clear. Then open the lid, and lift the piece out.', art: 'dvideo', find: 'video film chapter' },
        { t: 'Power and speed', at: 86.27, more: 'Two numbers decide how well it cuts: power and speed. If the film is not cut through, raise the power or lower the speed. If the edge is burnt, do the opposite. Here is the same shape with too little heat, the right heat, and too much. Test on scrap film. Change one number at a time, and write down what works.', art: 'dvideo', find: 'video film chapter' },
        { t: 'Aim before you cut', at: 106.7, more: 'Press Option to open the full output window. X moves the job left and right. Y moves it up and down. Fixed traces a frame, to show where the cut will land. Here, it misses the film. So change X and Y, and press Fixed again. When it fits, press Save, to use the same position next time.', art: 'dvideo', find: 'video film chapter' },
        { t: 'The settings you will use', at: 127.33, more: 'These are the settings that you will use most. Cut and Power2 are the speed and power for cutting. Engrave and Power1 do the same for engraving. Distance is the gap between engraving lines. 1 is the finest, and the slowest. Outline cuts along the lines. Engrave burns the filled areas. In NormalOption, keep FirstDoInside on, so that holes are cut before the edge. If pieces hang by one point, tick Closed. To repeat a job, tick Loop. Tick WaitForClick too, so that you have time to change the film.', art: 'dvideo', find: 'video film chapter' },
        { t: 'Draw your own shape', at: 162, more: 'You can also draw your own shape. Press Edit window. Drag a rectangle, round its corners, and add a hole. Add some text, and set it to Engrave. Open the output window, and tick UseObjectDefault. Press Output. The text is engraved first, and the shape is cut last.', art: 'dvideo', find: 'video film chapter' },
        { t: 'Labels that mislead', at: 182.43, more: 'Some labels do not mean what they say. Test is not a practice run. It fires the beam for about a second. Convex and Concave are swapped. Convex sinks the text in. Leave the Machine settings alone, unless your supplier is helping you. And Turn off shuts down the computer, not the laser.', art: 'dvideo', find: 'video film chapter' },
        { t: 'If something goes wrong', at: 202.93, more: 'If you see a flame, hit the red emergency stop at once. Keep the lid closed, because opening it feeds the flame with air. If it keeps burning, use a fire extinguisher. Find the cause before you start again.', art: 'dvideo', find: 'video film chapter' },
        { t: 'Now practise', at: 216.83, more: 'Now it’s your turn. Open Practice, and follow the six lessons. Nothing that you press there can break.', art: 'dvideo', find: 'video film chapter' },
      ] },
    ] },
    { id: 'sources', t: 'Sources and limits', blocks: [
      { look: 'rows', items: [
        { t: 'Your installer', s: 'Read, never run', more: 'It was unpacked and read, but not run. All labels come from its English file, meanings were checked against its Chinese file, and factory values come from moshi.ini. The main program is version 23.8.10.232 by Moshisoft. Its code is locked, so nothing was read from inside it.' },
        { t: 'Not checked', s: 'The real program and machine', more: 'Where they differ from this course, trust your supplier’s instructions. Practice results do not carry over to real film. Test on scrap first.' },
        { t: 'MoshiDraw manual, 2014', s: 'The developer’s own, in English', go: 'https://www-optica.inaoep.mx/~carlost/carlost/corte_laser/Moshidraw_EN.pdf', more: 'For window layouts, shortcuts and file types. Your version is newer, so some details may have changed.' },
        { t: 'Laser cutter safety', s: 'MIT', go: 'https://ehs.mit.edu/?p=385' },
        { t: 'Prohibited materials', s: 'Emory University', go: 'https://ats.emory.edu/_includes/documents/Emory%20TechLab%20Prohibited%20Laser%20Cutter%20Materials.pdf', more: 'It also warns about sticky-backed films. The water and emergency stop advice is general good practice.' },
        { t: 'The voice in the video', s: 'Kokoro, Apache 2.0', go: 'https://huggingface.co/hexgrad/Kokoro-82M', more: 'A free computer voice.' },
      ] },
    ] },
  ],
});
