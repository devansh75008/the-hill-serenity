/*
  The Hill Serenity: the facts you are likely to change.

  Anything set to null, or any empty list, is simply left off the site.
  Fill it in and it appears. Text goes in quotes.
*/
window.SITE = {
  whatsapp: "917500875006",
  maxGuestsPerRoom: 3,
  maxRooms: 4,

  // Shown near the booking card when filled, e.g. "From ₹4,500 a night"
  fromRate: null,

  // Add one entry per room type and a room list appears, each with its own booking button:
  // { name: "Valley room", photo: "assets/site/valley-room.webp", sleeps: 3, bed: "King bed", rate: "₹4,500 a night" },
  rooms: [],

  // Only real amenities, e.g. ["Free parking", "Wi-Fi", "Hot water all day", "Power backup"]
  amenities: [],

  // Questions guests ask before they book. Those with null answers are left off.
  faqs: [
    ["How do I book?", "Choose your dates and guests, then send the request on WhatsApp. We reply with the rooms we have and the rate. Your stay is booked once we confirm it there."],
    ["How many people can stay in a room?", "Up to three. For a bigger group, the booking form works out how many rooms you need."],
    ["How far is Kainchi Dham?", "About 26 km by road, through Bhimtal and Bhowali. Allow an hour or more, and longer on weekends and holidays."],
    ["What is the nearest railway station?", "Kathgodam, about 34 km away. The nearest airport is Pantnagar, about 61 km away."],
    ["What are the check-in and check-out times?", null],
    ["What is the cancellation policy?", null],
    ["How do I pay?", null],
    ["Is breakfast included?", null],
    ["Is there parking?", null],
  ],

  places: [
    { id: "kainchi", type: "temple", name: "Kainchi Dham", km: "About 26 km", text: "Neem Karoli Baba's ashram, beside the river in a narrow valley." },
    { id: "bhimtal", type: "lake", name: "Bhimtal lake", km: "About 6.5 km", text: "The nearest lake, with boats for hire and an island in the middle." },
    { id: "naukuchiatal", type: "lake", name: "Naukuchiatal", km: "About 11 km", text: "The lake of nine corners, known for boating and paragliding." },
    { id: "sattal", type: "lake", name: "Sattal", km: "About 13 km", text: "Small lakes joined by oak and pine forest, and a favourite with birdwatchers." },
    { id: "nainital", type: "lake", name: "Nainital", km: "About 21 km", text: "Mall Road, Naina Devi temple and an evening boat on the lake." },
    { id: "ghorakhal", type: "temple", name: "Ghorakhal temple", km: "Near Bhowali", text: "The temple of Golu Devta, hung with bells left by visitors." },
    { id: "mukteshwar", type: "temple", name: "Mukteshwar", km: "Day trip", text: "An old Shiva temple on a high ridge, with snow peaks in view on a clear day." },
  ],

  plans: [
    { nights: 1, title: "One night", days: [
      ["Arrive", "Check in, then take a boat out on Bhimtal lake before sunset."],
      ["Leave", "Start early for Kainchi Dham, and carry on home from there."] ] },
    { nights: 2, title: "Two nights", days: [
      ["Arrive", "Check in and spend the evening on your balcony."],
      ["Day 2", "Kainchi Dham at opening time, then Ghorakhal temple on the way back."],
      ["Leave", "Boating at Naukuchiatal or a forest walk at Sattal before you go."] ] },
    { nights: 3, title: "Three nights", days: [
      ["Arrive", "Check in, then an easy evening by Bhimtal lake."],
      ["Day 2", "Kainchi Dham at opening time, then Ghorakhal temple on the way back."],
      ["Day 3", "A day out to Nainital, or up to Mukteshwar for the snow peaks."],
      ["Leave", "Sattal for the birds in the morning, then home."] ] },
  ],

  // One entry a month, January first: [short name, best | good | quiet | wet, what to expect]
  months: [
    ["Jan", "quiet", "Cold and quiet, with clear mornings. Weekdays are the calmest time to visit."],
    ["Feb", "quiet", "Still cold, with more sun each week. Pack warm layers."],
    ["Mar", "best", "Warm days, cool nights and trees in flower. The main season begins."],
    ["Apr", "best", "Pleasant all day while the plains heat up."],
    ["May", "best", "Peak season. Book early, above all for weekends."],
    ["Jun", "best", "Busy until the rains arrive. Book early."],
    ["Jul", "wet", "Heavy rain and deep green hills. Hill roads can be slow or closed."],
    ["Aug", "wet", "Heavy rain. Check the road before you set out."],
    ["Sep", "wet", "The rain eases towards the end of the month."],
    ["Oct", "best", "Clear skies and the best mountain views. Long weekends fill up."],
    ["Nov", "best", "Clear, dry and cool. A good month for walking."],
    ["Dec", "good", "Cold and bright. Christmas and New Year are very busy."],
  ],
};
