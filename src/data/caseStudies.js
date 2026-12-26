// Case study pages, one per project (address: /work/<slug>/).
// Everything here comes from the "About" documents in docs/ (kept private).
//
// Each section can use any of these blocks, shown in this order:
//   paragraphs: ['...']                       plain text
//   cards:      [{ title, text }]             small grid of cards
//   steps:      [{ title, text }]             numbered steps
//   note:       { title, text }               highlighted callout
//   table:      { columns: [...], rows: [[...]] }
//   list:       ['...']                       bullet list
//
// This file is also read by scripts/postbuild.mjs, so keep it free of imports.

export const caseStudies = {
  devradar: {
    kicker: 'Learning system · Web app',
    summary:
      'The system I use to learn frontend engineering in public. It turns a two-year curriculum into daily work, records what I have proven, and feeds that evidence into my video channel.',
    seoDescription:
      'Case study: Clovert Dev Radar, a React 19 learning and publishing system with 99 topics, evidence tracking, an on-device Thumbnail Studio and offline support.',
    facts: [
      { label: 'Role', value: 'Creator: design, engineering and content' },
      { label: 'Started', value: '20 November 2026' },
      { label: 'Status', value: 'Live as a public, read-only site' },
      { label: 'Platform', value: 'Installable web app, works offline' },
    ],
    stats: [
      { value: '99', label: 'curriculum topics' },
      { value: '8', label: 'learning domains' },
      { value: '17', label: 'workspace sections' },
      { value: '23', label: 'official news feeds' },
    ],
    sections: [
      {
        id: 'problem',
        heading: 'The problem',
        paragraphs: [
          'Most tutorial channels teach frameworks first, repeat industry hype and treat AI output as the answer. I wanted the opposite: a way of working where nothing is claimed until it has been studied, built and checked.',
          'Dev Radar is that system. It is built for one learner-creator first: me.',
        ],
      },
      {
        id: 'principles',
        heading: 'Three rules, three rings',
        paragraphs: [
          'The three rings of the logo are the three rules every topic, project and video has to follow.',
        ],
        cards: [
          {
            title: 'Understand the technology',
            text: 'Fundamentals before frameworks. HTML, CSS and JavaScript first, then one framework at a time, studied from specs, MDN and web.dev.',
          },
          {
            title: 'Challenge the output',
            text: 'AI is a collaborator, not an authority. Generated code and news are drafts to question and verify, and every industry update gets one maturity label from an official source.',
          },
          {
            title: 'Engineer the experience',
            text: 'Interfaces people can actually use: accessible, responsive, fast and honest about their limits.',
          },
        ],
      },
      {
        id: 'features',
        heading: 'What is inside',
        paragraphs: [
          'Work runs in two-week cycles: study, build, record evidence, publish, review. The app is grouped the same way.',
        ],
        table: {
          columns: ['Area', 'What I do there'],
          rows: [
            [
              'Command',
              'Dashboard, weekly planner and streak: live progress and this week’s blocks',
            ],
            [
              'Learn',
              '8 domains and 99 topics, assessments, 184 checked resources and 21 creators',
            ],
            [
              'Build',
              'The flagship project, AI experiments and a register of knowledge gaps with target dates',
            ],
            [
              'Radar',
              'News from 23 official feeds, each kept item labelled from “announced” to “widely supported”',
            ],
            [
              'Publish',
              'Video briefs (hook, shoot plan, thumbnail idea), production and scheduling',
            ],
            ['Review', 'Monthly and quarterly reviews, pre-filled with the period’s facts'],
          ],
        },
        note: {
          title: 'Thumbnail Studio',
          text: 'Takes a video from brief to finished thumbnail for YouTube, Facebook, Instagram, TikTok and Twitch. Face detection, person cutout, upscaling, an attention map and colour-vision checks all run on the device. No image generation and no API keys.',
        },
      },
      {
        id: 'how-it-works',
        heading: 'How it works',
        steps: [
          {
            title: 'Plain files',
            text: 'Every topic, resource, gap, video and experiment is a Markdown file in git, editable in any editor or Obsidian.',
          },
          {
            title: 'Validate and build',
            text: 'Node scripts check every record against the rules and turn them into data for the app.',
          },
          {
            title: 'React app',
            text: 'Vite, React 19 and Tailwind 4 render the workspace. Locally, a small dev-server API writes edits back to the files.',
          },
          {
            title: 'Static deploy',
            text: 'The public Netlify build is read-only. Personal progress stays in the browser, with backup and restore.',
          },
        ],
      },
      {
        id: 'decisions',
        heading: 'Key decisions',
        cards: [
          {
            title: 'Platform independent',
            text: 'Records are plain files, so nothing is locked inside the app.',
          },
          {
            title: 'Low bandwidth, offline',
            text: 'Feeds are fetched at build time, fonts and models are self-hosted, and a service worker caches the app.',
          },
          {
            title: 'Free first',
            text: 'No API keys or paid services. Machine learning runs on the device.',
          },
          {
            title: 'Checked',
            text: 'A validator enforces the record rules, tests cover the business rules, and a browser audit checks layout and WCAG 2.2 AA on every page.',
          },
        ],
      },
      {
        id: 'next',
        heading: 'What is next',
        list: [
          'Register clovert.dev and move the app to a subdomain',
          'Test on a real Galaxy Z Fold 5',
          'Decide on the remaining Thumbnail Studio extras',
          'Add a Content Security Policy to the site headers',
        ],
      },
    ],
  },

  taxica: {
    kicker: 'Cab booking · Website',
    summary:
      'A cab booking website for Mile 17, Buea and the surrounding area in Cameroon. Riders book from their phone, set their own pick-up and drop-off on a live map, and get the nearest available driver or choose one themselves.',
    seoDescription:
      'Case study: Taxica, a cab booking website for Buea, Cameroon, with a live map, nearest-driver matching, a Driver Portal and a mobile-first booking flow.',
    facts: [
      { label: 'Role', value: 'Designer & developer' },
      { label: 'Started', value: '13 February 2025' },
      { label: 'Status', value: 'Front end complete, backend planned' },
      { label: 'Platform', value: 'Mobile-first website' },
    ],
    stats: [
      { value: '4', label: 'steps to book a ride' },
      { value: '19', label: 'required driver profile items' },
      { value: '15 km', label: 'nearest-driver radius' },
      { value: '390 px', label: 'designed up from' },
    ],
    sections: [
      {
        id: 'who',
        heading: 'Who it is for',
        cards: [
          {
            title: 'Riders',
            text: 'Book a ride in four steps from any phone, follow the driver on a map, and manage bookings, cancellations and payments.',
          },
          {
            title: 'Drivers',
            text: 'Taxica’s own drivers. Each completes a Driver Portal profile, then goes online to be matched with riders nearby.',
          },
          {
            title: 'The Taxica team',
            text: 'Runs the service: verifies drivers, sets the FCFA rates and handles support.',
          },
        ],
      },
      {
        id: 'booking',
        heading: 'How a booking works',
        steps: [
          {
            title: 'Trip',
            text: 'Set pick-up and drop-off by searching, tapping the map or using the phone’s location, then pick the date, time, package and passengers. “Ride now” fills in ten minutes from now.',
          },
          {
            title: 'Route',
            text: 'The map draws the trip, shows the distance and says how many drivers are available for that time.',
          },
          {
            title: 'Driver',
            text: 'Taxica assigns the nearest available driver and re-checks at confirmation. Riders can choose from the list instead.',
          },
          {
            title: 'Confirm',
            text: 'Review the summary and choose Mobile Money, debit or credit card. The payment is recorded as pending; nothing is charged yet.',
          },
        ],
        note: {
          title: 'Matching rule',
          text: 'For a ride in the next 30 minutes, a driver must be online and within 15 km of the pick-up. For a later ride, the driver must be working that day and time. Available drivers come first, nearest first.',
        },
      },
      {
        id: 'driver-portal',
        heading: 'The Driver Portal',
        paragraphs: [
          'Every driver is a real person and must complete their profile before they can go online. A progress bar tracks 19 required items, and “Go online” stays locked until all of them are filled in and verified.',
        ],
        table: {
          columns: ['Part', 'What the driver provides'],
          rows: [
            [
              'Personal',
              'Name, Cameroon phone number, e-mail, date of birth (18+), gender and photo',
            ],
            ['Licence', 'Number, expiry date (not expired) and a photo of the licence'],
            ['Vehicle', 'Make and model, plate, colour, seats and a photo'],
            ['Work', 'Areas or routes, working days, start and end time'],
            ['Declaration', 'Confirmation that the details are true and may be checked'],
          ],
        },
      },
      {
        id: 'built',
        heading: 'What I built',
        list: [
          'Home, services, taxis and rates, with FCFA prices',
          'The four-step Book A Ride flow on a live map',
          'Driver directory with area and availability filters, sorted by distance, and a profile page for each driver',
          'Driver Portal and driver registration',
          'Rider account: profile, bookings, two-tap cancel and payment history',
          'Contact, blog and team pages and a styled “page not found”',
          'Every form checks its input and explains what to fix, with visible keyboard focus and screen-reader labels',
        ],
      },
      {
        id: 'live-vs-simulated',
        heading: 'What is live and what is simulated',
        paragraphs: [
          'The front end is complete, but there is no backend yet. I kept the site honest about which parts stand in for the real thing.',
        ],
        table: {
          columns: ['Feature', 'Today', 'Needs'],
          rows: [
            [
              'Map, address search, routes',
              'Live with OpenStreetMap',
              'A production map provider at scale',
            ],
            ['Bookings and payment history', 'Saved in the rider’s browser', 'A bookings API'],
            ['Driver availability and positions', 'Demo mode', 'A driver app sending GPS'],
            ['Payments', 'Method recorded, nothing charged', 'A payment provider'],
            ['Contact, newsletter, login', 'Checked, not sent', 'A backend or form service'],
          ],
        },
      },
      {
        id: 'stack',
        heading: 'How it is built',
        cards: [
          {
            title: 'Eleventy 3',
            text: 'One shared header, footer and layout, so a menu change updates every page.',
          },
          { title: 'No framework', text: 'Plain HTML, CSS and JavaScript.' },
          {
            title: 'Maps',
            text: 'Leaflet 1.9.4 with OpenStreetMap tiles and Nominatim address search.',
          },
          { title: 'Hosting', text: 'Netlify, building from the project’s GitHub repository.' },
        ],
      },
      {
        id: 'next',
        heading: 'Before launch',
        list: [
          'Build the backend: accounts, bookings, driver verification, live tracking, payments and SMS',
          'Confirm the FCFA rates and how fares are calculated',
          'Choose payment providers and set the cancellation policy',
          'Turn off demo mode so only verified drivers can be booked',
        ],
      },
    ],
  },

  weavonix: {
    kicker: 'Online store concept · Website',
    summary:
      'A concept project: an online store I designed and built for Weavonix Textile, an imagined household and institutional textiles brand set in Molyko, Buea. It sells towels, bath linens, robes, rugs and bed linens, and takes orders through WhatsApp instead of online payment.',
    seoDescription:
      'Case study: Weavonix Textile, a 21-page concept online store with filters, cart, WhatsApp checkout, a delivery map and a no-code product dashboard.',
    facts: [
      { label: 'Role', value: 'Designer & developer' },
      { label: 'Started', value: '28 November 2024' },
      { label: 'Status', value: 'Concept project, ready to host' },
      { label: 'Platform', value: 'Static website, no build step' },
    ],
    stats: [
      { value: '21', label: 'pages' },
      { value: '19', label: 'products' },
      { value: '11', label: 'categories' },
      { value: '0', label: 'servers needed' },
    ],
    sections: [
      {
        id: 'who',
        heading: 'Who it is for',
        cards: [
          {
            title: 'Customers',
            text: 'Households, hotels, clinics, gyms and other buyers in Cameroon who browse, build a cart and send an order.',
          },
          {
            title: 'The store admin',
            text: 'Edits products and prices in the Store Dashboard and publishes by replacing one file, without writing code.',
          },
          {
            title: 'Developers',
            text: 'Can extend a plain HTML, CSS and JavaScript codebase with no build step.',
          },
        ],
      },
      {
        id: 'features',
        heading: 'What the site does',
        table: {
          columns: ['Area', 'What it does'],
          rows: [
            [
              'Shop',
              'Search, category and type filters, price and name sorting, quick view and shareable filter links',
            ],
            [
              'Ordering',
              'Cart and wishlist saved in the browser; checkout builds the full order and opens WhatsApp',
            ],
            [
              'Delivery',
              'Pick-up and drop-off by typed place or map tap, with a live fee estimate of 500 to 8 000 FCFA',
            ],
            ['Company', 'Home, story and mission, sustainability, markets, FAQs and blog'],
            ['Contact', 'A validated form sent by WhatsApp or email'],
            [
              'Owner tools',
              'Add, edit, duplicate and delete products, upload photos and export a new products file',
            ],
          ],
        },
      },
      {
        id: 'how-it-works',
        heading: 'How it works',
        steps: [
          {
            title: 'Static pages',
            text: 'Each page is one HTML file. A shared script injects the header and footer.',
          },
          {
            title: 'Shared scripts',
            text: 'A store script handles cart, wishlist and prices; each page then loads its own script.',
          },
          {
            title: 'Data as files',
            text: 'Products, categories and delivery fees are plain JavaScript files. Visitor state stays in the browser.',
          },
          {
            title: 'Orders by WhatsApp',
            text: 'An order leaves the site only as a WhatsApp message the customer sends. Payment is arranged there.',
          },
        ],
      },
      {
        id: 'decisions',
        heading: 'Key decisions',
        cards: [
          {
            title: 'Works anywhere',
            text: 'No framework, no build step and no fetch calls, so the site even runs by double-clicking index.html, offline included.',
          },
          {
            title: 'WhatsApp, not card payments',
            text: 'Customers send the order by WhatsApp and arrange payment there, so the store can open without a payment provider.',
          },
          {
            title: 'Admin-friendly',
            text: 'The dashboard lets whoever runs the store manage products without touching code.',
          },
          {
            title: 'Nothing invented',
            text: 'Missing prices show “Price on request” and missing content shows a visible placeholder, never made-up details.',
          },
        ],
      },
      {
        id: 'quality',
        heading: 'Quality and accessibility',
        list: [
          'Every link leads to a real page, and every page is linked from somewhere',
          'Keyboard navigation with visible focus and a skip link',
          'No animation when the visitor turns on reduced motion',
          'Security headers and photo caching set in netlify.toml',
          'Mobile-first layout tested at 390 px and 1366 px',
        ],
      },
      {
        id: 'next',
        heading: 'What is next',
        list: [
          'Swap the sample products and prices for real ones if the concept is ever launched',
          'Write the blog articles and add the remaining photos',
          'Optimise the larger photos and convert them to WebP',
          'Later: accounts, online payment with Mobile Money, order history and a French version',
        ],
      },
    ],
  },
}
