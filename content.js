/*
  The Hill Serenity: everything that changes lives here.

  A value of null shows a "To confirm" tag on the site. Replace null with the
  real text, in quotes, and the tag disappears. For example:
      rooms: "8 rooms, each with a balcony",
*/
window.SITE = {
  whatsapp: "917500875006",
  email: "namaste@thehillserenity.com",
  map: "https://maps.app.goo.gl/3wiknEp5PKnJ9Vbb9",
  maxGuestsPerRoom: 3,

  house: {
    opening: null,      // e.g. "Open now" or "Opening March 2027"
    rooms: null,        // e.g. "10 rooms on two floors"
    rates: null,        // e.g. "From ₹4,500 a night, breakfast included"
    times: null,        // e.g. "Check in from 1 pm, check out by 11 am"
  },

  hosts: null,          // Two or three sentences on who the hosts are.

  // Distances are by road from Chafi village. null means not confirmed yet.
  places: [
    { id: "bhimtal", name: "Bhimtal", kind: "Lake", km: "About 6.5 km", x: 400, y: 372,
      text: "The nearest lake town, with an island in the middle of the water. Hire a boat in the morning, before the wind picks up." },
    { id: "naukuchiatal", name: "Naukuchiatal", kind: "Lake", km: "About 11 km", x: 462, y: 462,
      text: "The lake of nine corners. Rowing boats below, paragliders above, and wooded hills on every side." },
    { id: "sattal", name: "Sattal", kind: "Lakes and birds", km: "About 13 km", x: 282, y: 398,
      text: "A group of small lakes joined by oak and pine forest. Bring binoculars and come early for the birds." },
    { id: "nainital", name: "Nainital", kind: "Lake town", km: "About 21 km", x: 92, y: 296,
      text: "The famous one. Walk the Mall Road, visit Naina Devi temple at the head of the lake, and take a boat out before sunset." },
    { id: "kainchi", name: "Kainchi Dham", kind: "Ashram", km: null, x: 222, y: 158,
      text: "Neem Karoli Baba's ashram, set beside the river in a narrow valley. Go early in the day for quiet." },
    { id: "ghorakhal", name: "Ghorakhal", kind: "Temple", km: null, x: 300, y: 292,
      text: "The temple of Golu Devta, the Kumaoni god of justice. People leave written petitions here, and bells when they are answered." },
    { id: "mukteshwar", name: "Mukteshwar", kind: "Ridge and temple", km: null, x: 560, y: 72,
      text: "An old Shiva temple on a high ridge, with cliffs close by and the snow peaks across the valley on a clear day." },
  ],

  festivals: [
    { id: "ghughutiya", name: "Ghughutiya", when: "Mid-January", season: "winter",
      text: "On Makar Sankranti, children wear necklaces of fried sweet dough and call the crows down to share them. It is a welcome for the birds coming back to the hills." },
    { id: "holi", name: "Kumaoni Holi", when: "February to March", season: "spring",
      text: "Here Holi is sung before it is played. Seated singers work through classical ragas for weeks, then whole villages dance in a ring to the dhol and hurka." },
    { id: "phooldei", name: "Phool Dei", when: "Mid-March", season: "spring",
      text: "Children go from door to door scattering flowers and rice on every threshold, and are sent on with sweets and blessings." },
    { id: "harela", name: "Harela", when: "Mid-July", season: "monsoon",
      text: "Seeds sown in a basket ten days earlier are cut as bright green shoots and tucked behind the ear. It opens the month of Shravan, when the hills are at their greenest." },
    { id: "nandadevi", name: "Nanda Devi fair", when: "August to September", season: "monsoon",
      text: "The goddess of the mountain is carried through the streets in procession. Nainital, Bhowali and Almora each hold their own fair." },
    { id: "khatarua", name: "Khatarua", when: "Mid-September", season: "autumn",
      text: "Bonfires mark the first day of autumn. Children dance round them with coloured flags, and the cattle are given fresh grass." },
  ],

  dishes: [
    { id: "bhatt", name: "Bhatt ki churkani", kind: "Black soybean curry", text: "Small black soybeans from the hills, simmered slowly and thickened with rice paste.", c: "#2b1a14", x: 50, y: 17, r: 27 },
    { id: "gutke", name: "Aloo ke gutke", kind: "Spiced potatoes", text: "Boiled potatoes fried with whole red chillies and coriander. The tea-stall snack of every hill road.", c: "#e2a52f", x: 79, y: 33, r: 27 },
    { id: "kafuli", name: "Kafuli", kind: "Spinach and fenugreek", text: "Leafy greens cooked down in an iron kadhai and thickened with rice flour.", c: "#3f6b2a", x: 79, y: 66, r: 27 },
    { id: "kheer", name: "Jhangora ki kheer", kind: "Millet pudding", text: "Barnyard millet, a grain of these terraces, cooked in milk with dried fruit.", c: "#f3ead6", x: 50, y: 83, r: 27 },
    { id: "chutney", name: "Bhang ki chutney", kind: "Hemp-seed chutney", text: "Hemp seeds ground with green chilli, garlic and lemon. Nutty, sour and hot.", c: "#8d9a55", x: 21, y: 66, r: 23 },
    { id: "bal", name: "Bal mithai", kind: "Almora's sweet", text: "Dark roasted-milk fudge rolled in white sugar balls. It travels well, so people take boxes of it home.", c: "#5a2e1a", x: 21, y: 33, r: 25 },
    { id: "roti", name: "Mandua ki roti", kind: "Finger-millet bread", text: "A dark, earthy flatbread made from ragi, best eaten hot.", c: "#6d4632", x: 50, y: 50, r: 32 },
  ],
};
