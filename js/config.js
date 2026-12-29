// lookoutlogs.com settings. This is the only file that needs editing on release days.
window.LOOKOUT = {
  // Google Apps Script web app URL for The Line and the updates list (see website/apps-script/).
  // While empty, the forms say the line isn't connected yet.
  endpoint: 'https://script.google.com/macros/s/AKfycbxeGbPWP_p8EniHQcz3TFcDIep6f2Rbnd-0Q_gqgXK5F_DlCNbIrAsDHi4ckH9rkmCBCA/exec',

  // True once the trailer is live (it is, as of Nov 16). Switches on the Listen links.
  trailerLive: true,
  listen: {
    apple: 'https://podcasts.apple.com/us/podcast/the-lookout-logs/id6835473708',
    spotify: 'https://open.spotify.com/show/77rCG0Si7nOSZPJNFklJ8K',
    rss: 'https://feeds.buzzsprout.com/2665496.rss'
  },

  // How many stops have aired. Lights the route map and the Logs index. 4 as of Dec 28 (Mount St. Helens).
  aired: 4,

  // The route, north to south. `log` is the entry page, published on release day and never before.
  // `date` is the release day (Sundays from stop 2). Only the next unaired stop shows its date.
  stops: [
    { n: 1,  name: 'Mount Baker',      lat: 48.777, lon: -121.813, log: 'logs/01-mount-baker.html', date: 'December 7' },
    { n: 2,  name: 'Glacier Peak',     lat: 48.112, lon: -121.113, log: 'logs/02-glacier-peak.html', date: 'December 13' },
    { n: 3,  name: 'Mount Rainier',    lat: 46.853, lon: -121.760, log: 'logs/03-mount-rainier.html', date: 'December 20' },
    { n: 4,  name: 'Mount St. Helens', lat: 46.191, lon: -122.195, log: 'logs/04-mount-st-helens.html', date: 'December 28' },
    { n: 5,  name: 'Mount Adams',      lat: 46.202, lon: -121.490, date: 'January 3' },
    { n: 6,  name: 'Mount Hood',       lat: 45.373, lon: -121.696, date: 'January 10' },
    { n: 7,  name: 'Mount Jefferson',  lat: 44.674, lon: -121.800, date: 'January 17' },
    { n: 8,  name: 'The Three Sisters', lat: 44.150, lon: -121.770, date: 'January 24' },
    { n: 9,  name: 'Mount Bachelor',   lat: 43.979, lon: -121.688, date: 'January 31' },
    { n: 10, name: 'Crater Lake',      lat: 42.945, lon: -122.110, date: 'February 7' }
  ]
};
