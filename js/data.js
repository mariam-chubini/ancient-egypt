export const ERA_COLORS = {
  early: "#d4af37",
  middle: "#2f7d57",
  new: "#1e5f74",
  late: "#b85c38"
};

export const ERA_LABELS = {
  early: "ადრეული და ძველი სამეფო",
  middle: "შუა სამეფო",
  new: "ახალი სამეფო",
  late: "გვიანი და პტოლემაიოსთა ხანა"
};

// 10 მოვლენა: რეალური ისტორიული ფოტოები (Wikimedia Commons) + ლოკალური სარეზერვო ფოტოები (fallbackImage)
export const EGYPT_EVENTS = [
  {
    id: "narmer",
    date: "ძვ.წ. 3100",
    title: "ეგვიპტის გაერთიანება (ნარმერი)",
    era: "early",
    site: "მემფისი",
    coords: [29.8447, 31.2508],
    summary: "ფარაონმა ნარმერმა გააერთიანა ზემო და ქვემო ეგვიპტე და დააარსა მემფისი, რითაც დაიწყო პირველი დინასტია.",
    image: "images/images.jfif",
    fallbackImage: "images/narmer.svg",
    imageAlt: "ნარმერის პალეტა"
  },
  {
    id: "djoser",
    date: "ძვ.წ. 2670",
    title: "საფეხურებიანი პირამიდა",
    era: "early",
    site: "საქარა",
    coords: [29.8713, 31.2165],
    summary: "ხუროთმოძღვარმა იმჰოტეპმა ფარაონ ჯოსერისთვის ააგო მსოფლიოში პირველი მონუმენტური ქვის პირამიდა.",
    image: "images/Saqqara_BW_5.jpg",
    fallbackImage: "images/djoser.svg",
    imageAlt: "ჯოსერის საფეხურებიანი პირამიდა"
  },
  {
    id: "giza",
    date: "ძვ.წ. 2560",
    title: "გიზას დიდი პირამიდა",
    era: "early",
    site: "გიზა",
    coords: [29.9792, 31.1342],
    summary: "ფარაონ ხუფუს (ხეოფსის) პირამიდა ათასწლეულების განმავლობაში იყო ადამიანის მიერ შექმნილი უმაღლესი ნაგებობა.",
    image: "images/images (1).jfif",
    fallbackImage: "images/giza.svg",
    imageAlt: "გიზას დიდი პირამიდა"
  },
  {
    id: "mentuhotep",
    date: "ძვ.წ. 2055",
    title: "შუა სამეფოს აღდგენა",
    era: "middle",
    site: "დეირ ელ-ბაჰრი (თებე)",
    coords: [25.7373, 32.6078],
    summary: "მენტუჰოტეპ II-მ დაასრულა პირველი გარდამავალი პერიოდი და თებე ქვეყნის ახალ პოლიტიკურ ცენტრად აქცია.",
    image: "images/www-millentours-com-image-31355672321.jpg",
    fallbackImage: "images/mentuhotep.svg",
    imageAlt: "მენტუჰოტეპ II-ის ტაძარი"
  },
  {
    id: "karnak",
    date: "ძვ.წ. 1970",
    title: "კარნაკის სატაძრო კომპლექსი",
    era: "middle",
    site: "კარნაკი (ლუქსორი)",
    coords: [25.7188, 32.6573],
    summary: "ამონ-რას მთავარი სატაძრო კომპლექსი, რომელიც შუა და ახალი სამეფოს ფარაონების მიერ საუკუნეების განმავლობაში ფართოვდებოდა.",
    image: "images/kom.webp",
    fallbackImage: "images/karnak.svg",
    imageAlt: "კარნაკის ტაძრის ჰიპოსტილური დარბაზი"
  },
  {
    id: "hatshepsut",
    date: "ძვ.წ. 1473",
    title: "ჰატშეფსუტის მმართველობა",
    era: "new",
    site: "მეფეთა ველი",
    coords: [25.7402, 32.6014],
    summary: "ეგვიპტის ერთ-ერთი ყველაზე წარმატებული ქალი ფარაონი, რომელმაც განავითარა ვაჭრობა პუნტის ქვეყანასთან.",
    image: "images/images (2).jfif",
    fallbackImage: "images/hatshepsut.svg",
    imageAlt: "ჰატშეფსუტის ტაძარი"
  },
  {
    id: "akhenaten",
    date: "ძვ.წ. 1353",
    title: "ამარნის რელიგიური რეფორმა",
    era: "new",
    site: "ამარნა (ახეტატონი)",
    coords: [27.6461, 30.8966],
    summary: "ახნატონმა დაამკვიდრა მზის დისკოს — ატონის კულტი და ააშენა ახალი დედაქალაქი ახეტატონი.",
    image: "images/cover_northpalace.jpg",
    fallbackImage: "images/akhenaten.svg",
    imageAlt: "ნეფერტიტის ბიუსტი"
  },
  {
    id: "ramses",
    date: "ძვ.წ. 1264",
    title: "აბუ-სიმბელის ტაძრები",
    era: "new",
    site: "აბუ-სიმბელი",
    coords: [22.3372, 31.6258],
    summary: "რამზეს II-მ კლდეში გამოკვეთა გრანდიოზული ტაძარი თავისი სიძლიერისა და კადეშის ბრძოლის უკვდავსაყოფად.",
    image: "images/abu-simbel1.jpg",
    fallbackImage: "images/ramses.svg",
    imageAlt: "აბუ-სიმბელის დიდი ტაძარი"
  },
  {
    id: "edfu",
    date: "ძვ.წ. 237",
    title: "ედფუს ჰორუსის ტაძარი",
    era: "late",
    site: "ედფუ",
    coords: [24.9781, 32.8733],
    summary: "პტოლემაიოსთა ხანაში აგებული და ეგვიპტეში ყველაზე კარგად შემონახული კლასიკური სატაძრო კომპლექსი.",
    image: "images/Edfoe_Pylon.jfif",
    fallbackImage: "images/edfu.svg",
    imageAlt: "ედფუს ტაძრის პილონი"
  },
  {
    id: "cleopatra",
    date: "ძვ.წ. 51",
    title: "ალექსანდრია და კლეოპატრა VII",
    era: "late",
    site: "ალექსანდრია",
    coords: [31.2001, 29.9187],
    summary: "ეგვიპტის უკანასკნელი ფარაონის მმართველობა. მისი დაცემის შემდეგ ეგვიპტე რომის პროვინციად იქცა.",
    image: "images/images (3).jfif",
    fallbackImage: "images/cleopatra.svg",
    imageAlt: "კლეოპატრა VII-ის ბიუსტი"
  }
];

export const PHARAOH_REIGNS = [
  { name: "ნარმერი", years: 30, era: "early", eventId: "narmer" },
  { name: "დენი", years: 42, era: "early", eventId: "narmer" },
  { name: "ჯოსერი", years: 19, era: "early", eventId: "djoser" },
  { name: "სნეფრუ", years: 24, era: "early", eventId: "giza" },
  { name: "ხუფუ", years: 23, era: "early", eventId: "giza" },
  { name: "პეპი II", years: 64, era: "early", eventId: "giza" },
  { name: "მენტუჰოტეპ II", years: 51, era: "middle", eventId: "mentuhotep" },
  { name: "სენუსერტ I", years: 45, era: "middle", eventId: "karnak" },
  { name: "ამენემჰეტ III", years: 46, era: "middle", eventId: "karnak" },
  { name: "ჰატშეფსუტი", years: 22, era: "new", eventId: "hatshepsut" },
  { name: "თუთმოს III", years: 54, era: "new", eventId: "hatshepsut" },
  { name: "ამენჰოტეპ III", years: 38, era: "new", eventId: "karnak" },
  { name: "ახნატონი", years: 17, era: "new", eventId: "akhenaten" },
  { name: "რამზეს II", years: 66, era: "new", eventId: "ramses" },
  { name: "პტოლემე II", years: 38, era: "late", eventId: "edfu" },
  { name: "კლეოპატრა VII", years: 21, era: "late", eventId: "cleopatra" }
];
