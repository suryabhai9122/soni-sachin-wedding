/* =====================================================================
   ✏️  YEH EK HI FILE HAI JISME AAPKO SAB KUCH BADALNA HAI
   =====================================================================
   Niyam (bahut zaroori):
   1. Har text ` ` (ulte comma jaisa "backtick" chinh) ke beech me likha hai.
      Naam, tareekh, pata jo badalna ho, sirf us chinh ke ANDAR badlein.
      (Keyboard par yeh 1 ke bagal wali key hai. Chinh ko mat mitaiye.)
   2. Text ke andar ` ya ${ mat likhein. Baaki sab (', ", &, comma) chalega.
   3. Har line ke aakhir ka comma , mat hataiye.
   4. Photo/video/gaane ke naam wahi hon jo file ka naam hai (chhote akshar, bina space).
   5. Jis cheez ki zarurat nahi, uska text khali chhod dein, jaise: ``
   6. Khali chhodne par (photos, venues, events, contacts, whatsapp) wo hissa apne aap hat jata hai.
   ===================================================================== */

const C = {

  /* ---------- 1. NAAM ---------- */
  groom: `Sachin Kumar`,                // dulha
  bride: `Soni Kumari`,                 // dulhan
  brideFirst: true,                    // true = dulhan ka naam pehle, false = dulha ka naam pehle
  introNames: `Soni & Sachin`,          // shuru ke video par neeche likha naam

  groomParents: `Son of Nand Kishore Kumar & Basanti Devi`,
  brideParents: `Daughter of Manoj Kumar Yadav & Sumitra Devi`,

  /* ---------- 2. TAREEKH ---------- */
  // Format: saal-mahina-din T ghanta:minute:second  (countdown isi tak chalega)
  // PDF me saal nahi likha tha, isliye 2027 maana gaya hai. Shaadi ka sahi samay bhi yahin badlein.
  date: `2027-02-22T00:00:00`,
  // Scratch card par jo dikhna hai. Khali chhodenge to apne aap "22 · 02 · 2027" banega.
  dateDisplay: ``,

  /* ---------- 3. SHURUAT KA KARD ---------- */
  showGanesh: true,                    // false karne par Ganesh ji ka chitra hat jayega
  ganesh: ``,                          // apni photo/PNG chahiye to jaise `ganesh.png`
  shloka: `॥ श्री गणेशाय नमः ॥ वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ। निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥`,
  blessing: `With the blessings of Shri Ganesh and our beloved families, we joyfully invite you to celebrate the union of`,

  /* ---------- 4. MEDIA (sab file isi folder me honi chahiye) ---------- */
  introVideo: `intro.mp4`,              // shuru ka darwaze wala video (nahi chahiye to khali)
  introPoster: `intro-poster.jpg`,      // video chalne se pehle dikhne wali tasveer
  music: `wedding-song.m4a`,            // gaana (nahi chahiye to khali)
  photos: [                            // "Forever Us" ki photos. Khali rahi to ye hissa hat jayega
    `p1.jpg`,
    `p2.jpg`,
    `p3.jpg`,
    `p4.jpg`,
    `p5.jpg`,
  ],

  /* ---------- 5. JAGAH (VENUE) ---------- */
  // map: Google Maps ka link (Maps > Share > Copy link) YA seedha pata likh dein
  // img: photo ka naam, nahi hai to khali `` chhodein
  venues: [
    {
      name: `Ramjichak, Digha`,
      tag: `Tilak`,
      addr: `Ramjichak, Yadav Gali, Digha, Bata Showroom`,
      img: ``,
      map: `Ramjichak Yadav Gali Digha Patna Bata Showroom`,
    },
    {
      name: `Banwari Kuteer`,
      tag: `Matkor · Mehndi · Haldi`,
      addr: `Saristabad, Purvi Tola, Banwari Kuteer`,
      img: ``,
      map: `Banwari Kuteer Saristabad Purvi Tola Patna`,
    },
    {
      name: `Ananta Palace`,
      tag: `Wedding`,
      addr: `70 Feet BPCL Road, Opposite YATI Yamaha Service Centre, Patna – 800002`,
      img: ``,
      map: `Ananta Palace 70 Feet BPCL Road Patna 800002`,
    },
  ],

  /* ---------- 6. KARYAKRAM (EVENTS) ---------- */
  // n = event ka naam, d = din/tareekh, v = jagah ka naam, map = Maps link ya pata
  // slots = samay aur karyakram ki list (abhi samay nahi diya hai, isliye khali)
  //   udaharan: slots: [ { t: `10:00 AM onwards`, items: [`Haldi`, `Mehndi`] } ],
  events: [
    {
      n: `Tilak`,
      d: `15 FEB`,
      slots: [],
      v: `Ramjichak, Yadav Gali, Digha, Bata Showroom`,
      map: `Ramjichak Yadav Gali Digha Patna Bata Showroom`,
    },
    {
      n: `Matkor`,
      d: `16 FEB`,
      slots: [],
      v: `Saristabad, Purvi Tola, Banwari Kuteer`,
      map: `Banwari Kuteer Saristabad Purvi Tola Patna`,
    },
    {
      n: `Mehndi`,
      d: `20 FEB`,
      slots: [],
      v: `Saristabad, Purvi Tola, Banwari Kuteer`,
      map: `Banwari Kuteer Saristabad Purvi Tola Patna`,
    },
    {
      n: `Haldi`,
      d: `21 FEB`,
      slots: [],
      v: `Saristabad, Purvi Tola, Banwari Kuteer`,
      map: `Banwari Kuteer Saristabad Purvi Tola Patna`,
    },
    {
      n: `Wedding`,
      d: `22 FEB`,
      slots: [],
      v: `Ananta Palace, 70 Feet BPCL Road, Patna – 800002`,
      map: `Ananta Palace 70 Feet BPCL Road Patna 800002`,
    },
  ],

  /* ---------- 7. CONTACT (fone number sirf 10 ank, bina +91) ---------- */
  // Abhi koi number nahi diya, isliye khali hai (khali = Contact hissa nahi dikhega)
  contacts: [
    // { n: `Naam`, p: `9876543210` },
  ],

  /* ---------- 8. RSVP ---------- */
  // Sabke RSVP isi WhatsApp number par aayenge: 91 + 10 ank, bina + aur bina space
  whatsapp: ``,   // jaise `919876543210`. Khali rahi to RSVP wala hissa nahi dikhega
  // {name} = mehmaan ka naam, {events} = chune hue karyakram, {groom} {bride} = naam
  rsvpMessage: `Hi! This is {name}. I'll be attending: {events}. Congratulations to {groom} & {bride}!`,

  /* ---------- 9. AAKHRI PAGE ---------- */
  poem: [                              // shayari, har line alag
    `Shehnaiyon ki goonj, khushiyon ki barsaat,`,
    `Rishton ki mithaas, apno se pyaari mulaqaat!`,
    `Har chehre par muskaan, har pal mein ullaas,`,
    `Aapki maujoodgi se hi sajegi khushiyon ki ye shaam khaas!`,
  ],
  closing: `Saparivaar padharkar hamaari khushiyon mein shaamil hon aur navayugal ko apna sneh, pyaar evam aashirwad pradaan karein.`,
  // "Warm Regards" ke neeche kin ke naam aayenge (khali = ye line hat jayegi)
  regards: ``,

  /* ---------- 10. KAUN-SE HISSE DIKHANE HAIN (false = chhupa dein) ---------- */
  sections: {
    story: true,      // Forever Us (photos)
    venue: true,      // The Venue
    events: true,     // The Celebrations
    contacts: true,   // Contact
    rsvp: true,       // RSVP
  },

  /* ---------- 11. RANG (HEX code) ---------- */
  theme: {
    heading: `#a86b70`,  // section ke bade titles ka rang
    maroon: `#7d3b3f`,   // mukhya gehra rang (naam, buttons, aakhri page)
    gold: `#c9a227`,     // sunehra rang
    rose: `#c98a8f`,     // halka gulabi
    cream: `#fdfbf6`,    // page ka background
    scratchA: `#d99a9f`, // scratch card ka rang (upar)
    scratchB: `#b8767c`, // scratch card ka rang (neeche)
  },

  /* ---------- 12. BAAKI LIKHAI (BHASHA BADALNI HO TO) ----------
     Yahan sirf wahi line badlein jo badalni hai. Jo line hata di
     (ya khali chhodi), uska default text apne aap lag jayega.
     Udaharan: tapToOpen: `खोलने के लिए टैप करें`,
  ---------------------------------------------------------------- */
  text: {
    eventsEyebrow: `Celebrations`,
    // tapToOpen: `Tap to Open`,
    // skip: `Skip`,
    // scrollMagic: `SCROLL TO SEE MAGIC ↓`,
    // dateEyebrow: `The Date`,
    // dateTitle: `Save the Date`,
    // scratchSub: `Scratch below to reveal our wedding date`,
    // scratchLabel: `Wedding Date`,
    // scratchHere: `S C R A T C H   H E R E`,
    // scratchHint: `↑ SCRATCH TO REVEAL`,
    // scratchDone: `✦ SAVE THE DATE ✦`,
    // scrollDown: `SCROLL DOWN ↓`,
    // countdownIntro: `A lifetime of togetherness begins with one sacred step`,
    // weddingTitle: `The Wedding`,
    // storyEyebrow: `Our Story`,
    // storyTitle: `Forever Us`,
    // tapSwipe: `TAP OR SWIPE FOR NEXT`,
    // venueEyebrow: `Where`,
    // venueTitle: `The Venue`,
    // viewMaps: `View on Maps`,
    // eventsEyebrow: `Three Days of Joy`,
    // eventsTitle: `The Celebrations`,
    // directions: `Get Directions`,
    // contactEyebrow: `For Any Help`,
    // contactTitle: `Contact`,
    // call: `Call`,
    // rsvpEyebrow: `Join the Celebration`,
    // rsvpTitle: `RSVP`,
    // rsvpSub: `Kindly let us know if you can make it — your presence will make this celebration whole.`,
    // yourName: `Your name`,
    // rsvpWhich: `Kaun-kaun se events me aayenge`,
    // rsvpSend: `Send RSVP on WhatsApp`,
    // regardsTitle: `WARM REGARDS`,
    // days: `DAYS`, hours: `HOURS`, mins: `MINS`, secs: `SECS`,
  },
};
