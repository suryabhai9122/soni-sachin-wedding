=====================================================
  SONI & SACHIN - SHAADI INVITATION WEBSITE
  Sirf ek file badalni hai: details.js
=====================================================

KAUN-SI FILE KYA KARTI HAI
--------------------------
details.js        <- ISME SAB BADLEIN (naam, tareekh, jagah, events, contact, rang)
index.html        <- website ka design. Isse KUCH NA BADLEIN.
intro.mp4         <- shuru ka darwaze wala video
intro-poster.jpg  <- video chalne se pehle dikhne wali tasveer
wedding-song.m4a  <- gaana
p1.jpg ... p5.jpg <- "Forever Us" ki photos (Soni & Sachin ki)


NAYI SHAADI KE LIYE BADLAV (STEP BY STEP)
-----------------------------------------
1. details.js kholiye (GitHub par: file par tap karein, phir pencil icon).
2. Upar se neeche ek-ek cheez badaliye. Har section ka numbered naam likha hai:
     1 NAAM            -> dulha, dulhan, mata-pita ke naam
     2 TAREEKH         -> date (saal-mahina-din T ghanta:minute:second)
     3 SHURUAT KA KARD -> shloka, swagat ki line
     4 MEDIA           -> video, gaana, photos ke naam
     5 JAGAH           -> venue ke naam, pata, Google Maps link
     6 KARYAKRAM       -> har din ke events aur samay
     7 CONTACT         -> naam aur fone number
     8 RSVP            -> WhatsApp number (91 se shuru, bina +)
     9 AAKHRI PAGE     -> shayari, dhanyavaad, "Warm Regards" ke naam
    10 SECTIONS        -> kaun-sa hissa dikhana hai (false = chhupa do)
    11 RANG            -> website ke rang
    12 BAAKI LIKHAI    -> bhasha badalni ho (Hindi/English) to
3. Neeche "Commit changes" dabaiye. 1-2 minute me website badal jayegi.


SABSE ZARURI NIYAM
------------------
* Jo text badalna hai wo ` ` ke ANDAR hai. Un ` chinhon ko mat mitaiye.
* Text ke andar ` ya ${ na likhein. Baaki sab (apostrophe, &, comma) chalega.
* Har line ke aakhir me jo comma , hai use mat hataiye.
* Agar website par "details.js nahi mili ya usme koi galti hai" likha aaye,
  to matlab koi ` ya , galti se hat gaya hai. Wo wapas laga dein.


PHOTOS / VIDEO / GAANA BADALNA
------------------------------
Aasan tarika: nayi photo ko wahi naam dein jo purani ka tha (jaise p1.jpg)
aur GitHub me upload karein. details.js badalne ki zarurat nahi.

Zyada photos chahiye? Nayi photo ka naam p6.jpg rakhein, upload karein, aur
details.js ke photos wali list me ek line badhayein:   `p6.jpg`,

Video ya gaana nahi chahiye? details.js me introVideo ya music ko khali kar dein:
   introVideo: ``,
   music: ``,
(Bina video ke shuruaat me sirf "Tap to Open" wala parda aayega.)

Photo ka size chhota rakhein (1 MB se kam) taaki website jaldi khule.


EVENTS KAISE JODEIN / HATAYEIN
------------------------------
details.js me events wali list me har event { ... }, ka ek block hai.
Naya event: kisi ek block ko copy karke uske neeche paste karein aur badlein.
Hatana ho: poora block { ... }, mita dein.
Ek event me alag-alag samay (slots) ho sakte hain, jaise subah 10 baje aur shaam 5 baje.


GOOGLE MAPS KA LINK
-------------------
Google Maps me jagah kholein -> Share -> Copy link -> details.js me map: ke
aage ` ` ke beech paste karein. Link nahi hai to seedha pata likh dein.


WEBSITE ONLINE KAISE DAALEIN (GitHub + Vercel)
----------------------------------------------
1. github.com par nayi repository banayein (Public).
2. Is folder ki SAARI files upload karein (ZIP ko pehle Extract karein;
   ZIP ko seedha upload na karein). Files seedhe repo me dikhni chahiye,
   kisi folder ke andar nahi.
3. vercel.com par GitHub se login karein -> Add New -> Project -> apni repo
   par Import -> Deploy.
4. Baad me kuch badalna ho to GitHub me details.js edit karke Commit karein.
   Vercel khud naya version laga deta hai.

Mobile se kar rahe hon to Chrome me "Desktop site" ON rakhein.


TEST KAISE KAREIN
-----------------
Link phone par kholiye aur dekhiye:
  - Shuruat ka video/parda chal raha hai aur gaana baj raha hai
  - Scratch card ghisne par tareekh khulti hai aur jashn hota hai
  - Photos tap/swipe se badalti hain
  - Maps aur Call ke buttons sahi jagah le jaate hain
  - RSVP dabane par WhatsApp aapke number par khulta hai


IS INVITATION ME ABHI KYA KHALI HAI (details.js me jodein)
--------------------------------------------------------
* Saal: PDF me nahi likha tha, isliye 2027 maana gaya hai (date: aur events ke d: dekhein).
* Shaadi ka samay: abhi din ki shuruaat (00:00) se countdown chalta hai. Sahi samay date: me daalein.
* Events ka samay aur karyakram: slots: [] khali hain. Udaharan details.js me likha hai.
* WhatsApp number: whatsapp: `` khali hai, isliye RSVP wala hissa abhi nahi dikhta.
  Number daalte hi (jaise `919876543210`) RSVP apne aap aa jayega.
* Contact: contacts khali hai. Naam aur number daalne par Contact hissa apne aap aa jayega.
* Gaana: wedding-song.m4a lagaya gaya hai. Doosra gaana chahiye to file upload karein aur
  details.js me music: ke aage uska naam likhein.
* Google Maps: abhi pate se khoj hoti hai. Sahi jagah ke liye Maps ka Share link
  daal dein (map: ke aage).
* "Warm Regards" ke naam: regards: `` khali hai, isliye ye line nahi dikhti.
