/* All the words of the home page. Change a line here and the page and the search both change. */
course('home', {
  line: '',
  make: [
    { pic: 'hfilm', look: 'laser', t: 'Phone film or skin', s: 'Laser', go: 'cutmachine/index.html' },
    { pic: 'hbracket', look: 'a1', t: 'Bracket, box or holder', s: 'A1 printer', go: 'bambu-a1/index.html' },
    { pic: 'hcolours', look: 'a1', t: 'Something colourful', s: 'A1 with its AMS', go: 'bambu-a1/index.html#load' },
    { pic: 'hbend', look: 'a1', t: 'A part that bends', s: 'A1, with TPU', go: 'bambu-a1/index.html#filament' },
    { pic: 'hmini', look: 'photon', t: 'Tiny detail, miniatures', s: 'Photon resin printer', go: 'photon-mono-4/index.html' },
  ],

  stop: { h: 'Rules for every machine', items: [
    { pic: 'hlearn', t: 'Look at its red pictures', s: 'Every machine has six', more: 'Each machine’s page starts with red safety pictures. Look at them even if you skip the rest.', find: 'course training' },
    { pic: 'hplug', t: 'Know how to cut the power', s: 'Find the switch first', find: 'emergency off electricity' },
    { pic: 'hwatch', t: 'Stay for the start', s: 'Never leave the laser at all', more: 'Most failures show in the first minutes.', find: 'watch unattended' },
    { pic: 'xfan', t: 'Keep the air moving', s: 'For laser and resin above all', more: 'They need real ventilation, not just a big room.', find: 'fan window fumes' },
    { pic: 'hsmell', t: 'Smell, smoke, grinding?', s: 'Stop, switch off, tell someone', find: 'noise burning fire' },
    { pic: 'hnote', t: 'Write down what worked', s: 'In our settings', more: 'Add it to <a href="#ours">our settings</a>, so that the next person does not start from zero.', find: 'log' },
  ] },

  views: [
    { id: 'ours', art: 'hnote', t: 'Our settings', hint: 'What worked on our own machines.', find: 'team log list results', blocks: [{ html: 'ours' }] },
    { id: 'compare', art: 'dmono', t: 'A1 or Photon?', find: 'compare difference which printer', blocks: [
      { look: 'keys', plain: true, head: ['Bambu Lab A1', 'Photon Mono 4'], items: [
        { t: 'Makes parts from', k: ['Plastic on a spool', 'Liquid resin'], find: 'compare printers' },
        { t: 'Largest part', k: ['256 × 256 × 256 mm', '153 × 87 × 165 mm'], find: 'compare printers build volume size maximum' },
        { t: 'Usual layer', k: ['0.20 mm', '0.05 mm'], find: 'compare printers' },
        { t: 'Smallest dot', k: ['0.4 mm nozzle', '0.017 mm'], find: 'compare printers detail resolution' },
        { t: 'After printing', k: ['Cool, then lift off', 'Wash, dry, cure'], find: 'compare printers' },
        { t: 'Main danger', k: ['Hot nozzle, fast bed', 'Resin on skin, alcohol burns'], find: 'compare printers' },
        { t: 'Gloves', k: ['Only for a hot nozzle', 'Always, until it is cured'], find: 'compare printers' },
      ] },
    ] },
  ],
});
