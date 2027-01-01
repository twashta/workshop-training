/* Settings reference.
   [label on screen, plain meaning, factory value or '', advice, flag]
   flag: fire = the beam comes on, trap = the English label misleads, leave = do not change without your supplier.
   Factory values come from moshi.ini inside the installer. */
window.SETTINGS = {
  'Phone template window': [
    ['BranfModel, Search', 'Finds a phone template by brand and model.', '', 'Put a space between words to narrow the list, for example: samsung a54 back.'],
    ['Download', 'Opens Data Update, which fetches templates from the maker\'s server.', '', 'DownAll the first time. DownNew after that. You need the user code from your supplier.'],
    ['ServerOption', 'Address and login of the template server.', 'Already filled in', 'If downloads fail, ask your supplier before you edit anything here.', 'leave'],
    ['Output (large)', 'Cuts the selected template now.', '', 'Close the lid and switch the fan on first.', 'fire'],
    ['Output (beside X and Y)', 'Only moves the head to X and Y. The Chinese button says "Position".', '', 'Two buttons share one name. Check which one you are on, every time.', 'trap'],
    ['Option', 'Opens the output window with every power, speed and position setting.', '', 'Use it when you want to trace the frame with Fixed.'],
    ['Veiw', 'Shows a larger preview.', '', ''],
    ['Rotate 90 deg', 'Turns the template on its side.', '', 'Handy for film that is wider than it is tall.'],
    ['Import', 'Loads .MMD template files and lets you add text or a picture.', '', ''],
    ['Operation: Turn off', 'Shuts down the whole computer.', '', 'It does not switch the laser off.', 'trap'],
    ['Operation: Exit, Edit window', 'Exit closes the program. Edit window opens the drawing editor.', '', ''],
    ['Display, Start-up', 'Display shows this window whenever the program starts. Start-up launches the program with Windows.', '', ''],
    ['PanFace, PanModel', 'Tablet mode, with bigger touch buttons.', '', 'Two names for the same thing.', 'trap']
  ],
  'Power and speed': [
    ['Cut, Cut(mm)', 'Head speed while cutting, in mm per second.', '25 mm/s', 'Slower means more heat and a deeper cut.'],
    ['Power2, Cut%', 'Laser power while cutting.', '20%', 'Raise it in steps of 5 on scrap film.'],
    ['Engrave, Carve(cm)', 'Head speed while engraving, in cm per second.', '25 cm/s', 'The unit is cm. 25 cm/s is 250 mm/s.', 'trap'],
    ['Power1, Carve%', 'Laser power while engraving.', '16%', 'Lower it if the film melts through.'],
    ['Normal, Normal(mm)', 'Travel speed between cuts, with the beam off.', '200 mm/s', 'Lower it if the machine shakes or loses position.', 'trap'],
    ['Test', 'Fires the beam for about one second at the power beside it.', '', 'Lid closed, scrap under the head.', 'fire'],
    ['LaserType', 'CO2 or Fiber.', 'CO2', 'Must match the laser in your machine.', 'leave'],
    ['PWM', 'How fast the power signal is pulsed.', '20', 'Set by the maker to suit the laser supply.', 'leave'],
    ['Early, Later', 'Switches the beam on a little before, or off a little after, each line.', '0', 'Raise it slightly if lines start or end short.'],
    ['Min, Max', 'Lowest and highest power for jobs that vary the power.', '0', ''],
    ['LaserOptimoze, OptimizeLaser', 'Laser optimisation. The files do not say more.', '', 'Leave as supplied.'],
    ['SetAcceleration', 'How sharply the head speeds up and slows down.', 'Set by maker', 'Too high makes corners wavy.', 'leave']
  ],
  'Cutting': [
    ['OutputType: Outline', 'Cuts along the lines.', '', 'Use this for every phone film.'],
    ['OutputType: Engrave', 'Scans back and forth and burns filled areas.', '', 'Choosing it by mistake burns the whole shape.'],
    ['UseObjectDefault', 'Each object follows its own Engrave or Cut choice.', 'Off', 'Turn it on to engrave and cut in one job.'],
    ['Engrave+Cut, Cut, Engrave', 'Which of those objects to run.', 'Engrave+Cut', ''],
    ['RouteOptimize', 'Takes the shortest path between shapes.', 'On', 'Leave on.'],
    ['FirstDoInside', 'Cuts holes before the outer edge.', 'On', 'Leave on. A piece that is already free can move.'],
    ['Closed', 'Runs a little past the start point so the shape closes.', 'Off', 'Turn on if pieces hang by a thread at one spot.'],
    ['Overlap', 'How far neighbouring passes overlap.', '', ''],
    ['GetOutlineType', 'Only is fast and works for drawn shapes. All also traces pictures and is slower.', 'Only (fast)', 'Choose All for an imported photo or logo.'],
    ['CutSmooth, SetSmooth', 'Smooths traced curves.', '', 'Raise it if curves look jagged.'],
    ['Streamline', 'Removes surplus points from a line.', '', 'Useful on imported drawings that cut in tiny jerks.']
  ],
  'Engraving': [
    ['Distance', 'Gap between engraving lines.', '3 lines', '1 is finest and slowest.'],
    ['EngraveType', 'Scan direction: LeftTo, RightTo, TopTo or BottomTo.', 'TopTo', ''],
    ['Bidirectional, Correction', 'Engraves on the way out and on the way back. Correction lines the two up.', '', 'If vertical edges look doubled, adjust Correction or turn it off.'],
    ['Versa, Normal', 'Versa is mirrored text. Normal is readable text.', 'Normal', 'Use Versa for stamps, or for film seen from behind.', 'trap'],
    ['Convex, Concave', 'The English labels are swapped. "Convex" sinks the text in. "Concave" leaves it raised.', '', 'Test on scrap first.', 'trap'],
    ['Shape, AddSize', 'Shape of the border round the job, and how far it extends past the design.', 'Rectangle', ''],
    ['GrayLayer', 'Number of depth levels for relief engraving.', 'Off (3)', ''],
    ['Bevel, Range', 'Slopes the edges by varying the power between two limits.', 'Off (2 mm, 35 to 70%)', 'Mainly for rubber stamps.'],
    ['EngraveAddLength', 'Extra run at each end so the head turns round outside the design.', '', 'Raise it if the edges burn darker.'],
    ['BackLine', 'Adds a background pattern.', 'Off', 'The Chinese label means "ground pattern".', 'trap'],
    ['ProcessImage', 'Turns a photo into dots: Floyd-Steinberg, 1bit, Gray, White/Black or CirclePoint.', '', 'Floyd-Steinberg suits most photos.']
  ],
  'Position': [
    ['X, Y', 'Distance from the zero corner, in mm.', '20, 10', ''],
    ['LeftTop to Center', 'Which corner of the design sits on X and Y.', 'LeftTop', 'Pick the corner that you line the film up with.'],
    ['Fixed', 'Traces the outer frame of the job on the machine.', '', 'Keep the lid closed. The files do not say whether your machine uses a faint beam for this.', 'trap'],
    ['FixedAdd', 'Makes the traced frame slightly larger than the job.', '0.1 mm', 'Set 1 or 2 mm to see your margin.'],
    ['Move, O2', 'Sends the head to X and Y.', '', ''],
    ['O1', 'Sends the head to zero.', '', ''],
    ['Arrows, Step', 'Nudge the position. Step sets how far each press goes.', '0.5 mm in the editor', ''],
    ['Save, Positions', 'Store a position under a name, and manage the list.', '', 'Save one for each film size that you use.'],
    ['Width => Height', 'Resizes the job as it is sent, without changing the drawing.', '', 'Leave alone for phone templates. They are already true size.'],
    ['FreeMotor', 'Releases the motors so you can push the head by hand.', '', 'The machine no longer knows where the head is. Press O1 afterwards.'],
    ['Compeleted', 'After the job: Reset goes home, MotorFree releases the motors, ToPosition returns to X and Y.', 'ToPosition', 'Reset is handy if you want the head out of the way when you change film.']
  ],
  'Repeat jobs': [
    ['Loop, Times', 'Runs the same job again.', 'Off, 1', ''],
    ['WaitForClick, Interval', 'Waits for your click, or for a set time, between repeats.', 'Off, 5', 'Always tick WaitForClick if you change film by hand.'],
    ['OutputList', 'Repeats the job in a grid: number and gap across (X) and down (Y).', 'Off', 'Check that the whole grid fits on the sheet.'],
    ['SetText, MoreText', 'Changes a piece of text on every repeat, such as a serial number.', '', ''],
    ['CreateTask', 'Saves the job to the TaskManager list as a .JH file.', '', 'Good for a daily batch.'],
    ['Again', 'Sends the last job again. Green settings can be edited and red ones are locked.', '', ''],
    ['Keepout', 'Finishes a job that a power cut interrupted.', '', 'Only if the film has not moved at all.', 'trap']
  ],
  'Machine setup': [
    ['WorkSize', 'Usable bed area.', '300 × 200 mm', 'Never larger than your real bed, or the head hits the frame.', 'leave'],
    ['Resolution: Length, Pulse', 'Motor pulses for each 25.4 mm of travel.', '2000', 'Change only to correct wrong sizes. See the guide.', 'leave'],
    ['X ResetToLeft, Y ResetToUp', 'Which corner the head goes to for zero.', 'Left, Up', 'If the head runs into the wrong end, power off and ask your supplier.', 'leave'],
    ['XYExchange, Mirror', 'Swaps the two axes, or flips the job.', 'XYExchange off', 'Only if everything comes out rotated or flipped.', 'leave'],
    ['SetMotor, Microstep, Power', 'Motor driver settings.', 'Set by maker', 'Wrong values can overheat a motor.', 'leave'],
    ['ReadOptionFromDevice', 'Loads the settings stored in the machine\'s own board.', '', 'Say Yes when the program offers this on the first connection.'],
    ['SaveOptionToFile', 'Backs up all settings on the computer.', '', 'Do this on day one, before you change anything.'],
    ['SaveOptionToDevice', 'Overwrites the settings stored in the machine.', '', 'Back up to a file first.', 'leave'],
    ['Clear', 'Resets the settings for every colour to default.', '', 'There is no undo.', 'trap'],
    ['Data 16BIT', 'Compresses the data. This limits the job to 800 mm at 2000 DPI.', 'On', 'No effect on a 300 mm bed.'],
    ['Use MS10105 v3.x or 4.0', 'For control boards older than version 4.1.', '', 'Read the number printed on your board.', 'leave'],
    ['UseSafeDevice', 'Turns on the protection device input, if one is fitted.', '', 'If your machine has a lid switch, ask your supplier how it is wired.'],
    ['AxisRotate, OutputUnit', 'For a rotary attachment that turns cups and pens.', 'Off', 'Leave off for flat film.']
  ],
  'Camera': [
    ['SynchronousVideo', 'Shows the camera picture while you work.', 'Off', 'Only for machines with a camera.'],
    ['VideoWindow', 'Puts the picture in its own window.', 'Off', ''],
    ['VideoCorrection 1, 2, 3', 'Lines the camera up with the laser: (1) enable, (2) output a cross, (3) correct automatically.', '', 'Do the three in order. Step 2 marks the film.', 'fire']
  ]
};
