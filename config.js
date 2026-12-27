/* ============================================================================
   WEDDING INVITATION SETTINGS - this is the only file you need to edit.

   Rules:
     - Keep the quotes "..." around text, and the comma at the end of each line.
     - Pictures and videos: put the file in the "assets" folder, then write its
       path, for example  image: "assets/hero.jpg"
     - Leave image / video as "" to use the built-in animated illustration.
     - If both are set, the video plays and the image shows while it loads.
   ========================================================================== */
window.INVITATION = {

  /* ---------- The couple ---------- */
  // nameImage, andImage and namesImage hold the lettering from your printed card.
  // If you change a name, set them to "" and the script font is used instead.
  couple: {
    first:  { name: "Nipun",    nameImage: "assets/name-nipun.png", relation: "Son of",      parents: "Mr. & Mrs. Abeysinghe Pathirana" },
    second: { name: "Maneesha", nameImage: "assets/name-maneesha.png", relation: "Daughter of", parents: "Mr. & Mrs. Abeysinghe Vidana Pathirana" },
    andImage: "assets/name-amp.png",
    namesImage: "assets/names-full.png",
    monogram: "N&M"
  },

  /* ---------- Date and time ----------
     Format: YYYY-MM-DDTHH:MM:SS+05:30   (+05:30 is Sri Lanka time) */
  wedding: {
    start: "2027-02-18T09:00:00+05:30",
    end:   "2027-02-18T16:30:00+05:30",
    timeZone: "Asia/Colombo",
    language: "en-GB"
  },

  /* ---------- Guest name ----------
     Personal link per guest:  https://your-site/?to=Mr%20%26%20Mrs%20Silva
     Add &guests=4 to change the most seats that guest can choose. */
  guest: {
    greeting: "Dear",
    defaultName: "Family & Friends",
    maxGuests: 5
  },

  /* ---------- Colours and fonts (fonts must be from fonts.google.com) ---------- */
  theme: {
    paper:    "#f8f1e4",
    envelope: "#f6e7d5",
    primary:  "#2b6a70",
    accent:   "#b08d46",
    text:     "#5d5a52",
    headingFont: "Cinzel",
    bodyFont:    "Cormorant Garamond",
    labelFont:   "Montserrat",
    scriptFont:  "Great Vibes"
  },

  /* ---------- Animations ---------- */
  animations: {
    openingEnvelope: true,
    floatingPetals: 16,        // 0 turns the petals off
    galleryAutoplaySeconds: 5, // 0 turns autoplay off
    photoSlowZoom: true        // gentle movement on your own still photos
  },

  /* ---------- Music ----------
     file: "" plays a soft built-in melody with sea waves.
     Use your own song like this: file: "assets/song.mp3" */
  music: { enabled: true, file: "assets/wedding-song.mp3", volume: 0.5 },

  /* ---------- Show or hide sections ---------- */
  sections: {
    countdown: true, scratchDate: true, story: true, events: true,
    dressCode: false, gallery: true, venue: true, rsvp: true
  },

  /* ---------- Opening envelope ---------- */
  opening: {
    // "fourfold" ribbon-tied envelope, four flaps unfold around your picture
    // "doors"    ribbon-tied card, two doors swing open onto the page
    // "classic"  cream envelope, a card slides out
    // Try one without changing this: add ?opening=doors to the address
    style: "fourfold",
    topText: "",                    // hides the names above the envelope
    hint: "Tap the bow to open",
    bowColor: "",               // "" matches the envelope; or your own, like "#e3171f" for red
    cardText: "You are invited",  // on the card inside the envelope
    sealImage: ""              // your own seal picture instead of the bow (transparent PNG)
  },

  /* ---------- First screen ---------- */
  hero: {
    intro: "Together with our families",
    invite: "Invite you to share the joy of our wedding day",
    image: "assets/hero.jpg", // "" shows the drawn couple
    video: "",

    // Makes your still hero picture move. Used when image is set and video is "".
    // All numbers are percentages of the picture: x 0 = left, 100 = right;
    // y 0 = top, 100 = bottom. x and y are the middle of each area.
    // Open the site with ?open&guide at the end to see the areas drawn on top.
    motion: {
      enabled: true,
      water: { top: 38.4, bottom: 59 }, // only sea-coloured parts move
      palms: [
        { x: 9,  y: 15, width: 30, height: 32 },
        { x: 94, y: 23, width: 24, height: 27 }
      ],
      fabric: [                         // veil and drapes
        { x: 76, y: 64, width: 24, height: 54 },
        { x: 21, y: 56, width: 11, height: 34 },
        { x: 79, y: 51, width: 13, height: 26 },
        { x: 27, y: 27, width: 10, height: 18 },
        { x: 70, y: 21, width: 14, height: 18 }
      ],
      lanterns: [
        { x: 17.5, y: 65.3, size: 10 },
        { x: 10,   y: 72.2, size: 10 },
        { x: 89.7, y: 65.3, size: 10 },
        { x: 87,   y: 70,   size: 5 }
      ],
      strength: { water: 1, palms: 1, fabric: 1, lanterns: 1 } // 0 = off, 2 = double
    }
  },

  countdown: {
    days: "Days", hours: "Hours", minutes: "Minutes", seconds: "Seconds",
    finished: "Our big day is here!"
  },

  /* ---------- Scratch card ---------- */
  scratchDate: {
    script: "We are getting",
    title: "Married",
    message: "We would love to have you by our side",
    coverTitle: "Scratch here",
    coverText: "to reveal our date",
    button: "Show the date"
  },

  /* ---------- Story book ---------- */
  story: {
    label: "How it began",
    title: "Our Story",
    hint: "Tap the book to open",
    coverImage: "assets/story-first-hello.png",
    chapters: [
      { year: "", title: "Our First Hello", text: "We met, and a beautiful new chapter quietly began.", image: "" },
      { year: "Since Then", title: "Growing Closer", text: "One conversation and shared moment at a time, we found something special.", image: "" },
      { year: "February 2027", title: "Our Forever Begins", text: "Our story is still young, but our love is ready for a lifetime. We can't wait to celebrate with you.", image: "" }
    ]
  },

  /* ---------- Programme ----------
     icon: "rings", "pen", "dinner", "music", "camera", "glass" or "heart" */
  events: {
    title: "The Celebration",
    items: [
      { time: "9:27 AM", icon: "rings", title: "Poruwa Ceremony", place: "Oceanfront Deck", text: "Join us for the traditional Poruwa ceremony" },
      { time: "10:23 AM", icon: "pen", title: "Registration", place: "Poolside Terrace", text: "Witness us sign the marriage register" },
      { time: "12:30 PM", icon: "dinner", title: "Lunch", place: "Crystal Ballroom", text: "Join us for lunch at the hotel" }
    ],
    calendarTitle: "Save the date",
    calendarText: "Add our wedding to your calendar",
    googleButton: "Google Calendar",
    fileButton: "Apple / Outlook"
  },

  /* ---------- Photo gallery ----------
     Add as many as you like. Each one uses a video, an image or a built-in scene:
     { image: "assets/photo1.jpg", caption: "Galle, 2025" },
     { video: "assets/clip1.mp4", image: "assets/clip1.jpg", caption: "At sunset" },
     Built-in scenes: "sunset", "rings", "arch", "bouquet", "boat", "toast" */
  gallery: {
    label: "Moments we treasure",
    title: "Photo Gallery",
    items: [
      { scene: "sunset",  caption: "Golden hour" },
      { scene: "rings",   caption: "The promise" },
      { scene: "arch",    caption: "Under the stars" },
      { scene: "bouquet", caption: "In full bloom" },
      { scene: "boat",    caption: "Sailing onward" },
      { scene: "toast",   caption: "Here's to us" }
    ]
  },

  /* ---------- Venue ----------
     mapQuery is what you would type into Google Maps to find the place. */
  venue: {
    label: "Where we celebrate",
    title: "The Venue",
    script: "Venue",
    name: "Sevonra Beach Resort",
    address: "Dalawella, Matara Rd, Unawatuna",
    mapQuery: "Sevonra Beach Resort, Dalawella, Unawatuna",
    showMap: true,
    button: "Open in Maps",
    image: "", video: ""
  },

  /* ---------- RSVP ----------
     method:
       "whatsapp"   opens WhatsApp with the reply already written (simplest)
       "formspree"  sends replies to your email; set formspreeUrl
       "googleform" saves replies in a Google Sheet; set googleForm
     README.md explains each one. */
  rsvp: {
    label: "Kindly reply",
    title: "Will You Join Us",
    text: "Your presence would mean the world to us. Please let us know if you can come.",
    deadline: "Please reply by 04 February 2027",
    method: "googleform",
    whatsappNumber: "94700000000", // country code + number, no + or spaces
    formspreeUrl: "",              // "https://formspree.io/f/xxxxxxx"
    googleForm: {
      url: "https://docs.google.com/forms/d/e/1FAIpQLSd-LoeJX-Zxt-H1esRt7Sgrj_4gOE76rGmPiqLl-oAEja1DEw/formResponse",
      nameField: "entry.630597609", attendingField: "entry.531563761",
      guestsField: "entry.703232633", messageField: "entry.1530166092"
    },
    nameLabel: "Full name",
    attendLabel: "Will you attend?",
    yes: "Joyfully accept",
    no: "Regretfully decline",
    guestsLabel: "Number of guests",
    messageLabel: "A message for us (optional)",
    button: "Send my reply",
    sending: "Sending...",
    thanksTitle: "Thank you!",
    thanksWhatsapp: "Press send in WhatsApp to finish your reply.",
    thanksSent: "Your reply has been sent.",
    error: "Sorry, that did not send. Please try again or call us."
  },

  /* ---------- Footer ---------- */
  footer: {
    label: "Save the date",
    script: "With all our love",
    contacts: [
      { label: "Call the groom", phone: "+94713858056" },
      { label: "Call the bride", phone: "+94716180236" }
    ],
    note: ""
  }
};
