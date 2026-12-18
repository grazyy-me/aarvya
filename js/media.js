/* ═══════════════════════════════════════════════
   media — every photograph on the site, in one place.
   Photography: Unsplash (free licence), served from
   the Unsplash CDN at the exact size each slot needs.
   To swap in the brand's own shoot, point a slot at a
   local file (e.g. 'assets/img/hero.jpg') instead.
   ═══════════════════════════════════════════════ */

const CDN = 'https://images.unsplash.com/';

/* pool: key → { p: CDN path, alt, by: photographer, u: username, id } */
export const PHOTOS = {
 "0": {
  "p": "photo-1770838447151-05a876cdee3d",
  "alt": "Woman in a green saree smiling outdoors",
  "by": "Mehedi Hasan",
  "u": "mehedi012",
  "id": "ws388aWhWwM"
 },
 "1": {
  "p": "photo-1692992193981-d3d92fabd9cb",
  "alt": "a beautiful woman in a colorful sari",
  "by": "Horitoki Ltd",
  "u": "horitokibd",
  "id": "dCuCMZ9XnHg"
 },
 "4": {
  "p": "photo-1597897569252-9df44c7de0db",
  "alt": "Woman in a marigold yellow saree with a red border",
  "by": "Chandrakant Sontakke",
  "u": "chandrakant_photography",
  "id": "HBHwy_vp_e8"
 },
 "15": {
  "p": "photo-1693023656257-87c142566ad3",
  "alt": "a woman wearing a blue sari and a yellow scarf",
  "by": "Gautham Krishna",
  "u": "gauth4m",
  "id": "tPNeIz2edEU"
 },
 "17": {
  "p": "photo-1646979201169-e83d743bfa8d",
  "alt": "a woman in a red sari posing for a picture",
  "by": "Anil Sharma",
  "u": "anil_sharma_india",
  "id": "CWtDdYAIKTI"
 },
 "18": {
  "p": "photo-1580143899752-84f03825ff1b",
  "alt": "Woman in a sage green and white saree",
  "by": "santosh verma",
  "u": "photogangsta1",
  "id": "-5fbmMOkoRE"
 },
 "23": {
  "p": "photo-1756483482418-3f3e4c13f9b0",
  "alt": "Two women in traditional indian saris stand under an archway",
  "by": "iKshana Productions",
  "u": "ikshanaproductions",
  "id": "9gyGWfEV_Xk"
 },
 "24": {
  "p": "photo-1796715246350-200242f1fb07",
  "alt": "A woman in a bright orange and pink sari sitting before a wooden door",
  "by": "manish_ jadhav_photography05",
  "u": "mjphotography05",
  "id": "uoYqj1Ds-yA"
 },
 "25": {
  "p": "photo-1787020309274-bf8dd6614483",
  "alt": "A woman in a blue patterned sari on stone steps before a building",
  "by": "litoon dev",
  "u": "litoondev",
  "id": "y6wNknMMPaQ"
 },
 "26": {
  "p": "photo-1796715246857-e0b0a8b42a66",
  "alt": "A woman in a pink and orange sari standing by a wooden door",
  "by": "manish_ jadhav_photography05",
  "u": "mjphotography05",
  "id": "rLB8kwEMRkc"
 },
 "29": {
  "p": "photo-1756483551860-2b312666ac53",
  "alt": "Woman in an emerald green saree",
  "by": "iKshana Productions",
  "u": "ikshanaproductions",
  "id": "lF4UBvYLVTk"
 },
 "32": {
  "p": "photo-1771654805171-5c5141289116",
  "alt": "A woman in a green and orange sari poses outdoors",
  "by": "Rejaul Karim",
  "u": "rejaul_creativedesign",
  "id": "FZ9m8i-8CiI"
 },
 "33": {
  "p": "photo-1786300114351-c0c73bb6fe85",
  "alt": "A woman in a white and pink sari leaning against a stone wall",
  "by": "manish_ jadhav_photography05",
  "u": "mjphotography05",
  "id": "nZZDgtYxleo"
 },
 "37": {
  "p": "photo-1771654104661-ab6f3581b5af",
  "alt": "A young woman in a green and red sari outdoors",
  "by": "Rejaul Karim",
  "u": "rejaul_creativedesign",
  "id": "qxtO16n96cs"
 },
 "38": {
  "p": "photo-1756483509177-bbabd67a3234",
  "alt": "Woman in elegant green ruffled sari with gold trim",
  "by": "iKshana Productions",
  "u": "ikshanaproductions",
  "id": "zDWSNEIjyCM"
 },
 "40": {
  "p": "photo-1771654806155-6f31a35c63f3",
  "alt": "A young woman in a green and orange sari smiles",
  "by": "Rejaul Karim",
  "u": "rejaul_creativedesign",
  "id": "3TlbWBmnPx4"
 },
 "41": {
  "p": "photo-1771654805161-442c6aab7b55",
  "alt": "Young woman in green sari with beaded necklace",
  "by": "Rejaul Karim",
  "u": "rejaul_creativedesign",
  "id": "96rElJqbW9g"
 },
 "43": {
  "p": "photo-1731998312310-b7b764cb0ca9",
  "alt": "A woman in a green dress standing in a forest",
  "by": "Babi Putu",
  "u": "babiputu",
  "id": "U9b1HvVoToo"
 },
 "47": {
  "p": "photo-1771654804991-652efe658f98",
  "alt": "A young woman in a green and orange sari outdoors",
  "by": "Rejaul Karim",
  "u": "rejaul_creativedesign",
  "id": "3Utu_ZzWqDc"
 },
 "48": {
  "p": "photo-1771654804304-2d59bbb9c139",
  "alt": "A woman in a green and orange sari poses outdoors",
  "by": "Rejaul Karim",
  "u": "rejaul_creativedesign",
  "id": "kjqPR_Q1S88"
 },
 "50": {
  "p": "photo-1771654803890-a288916d4c9e",
  "alt": "A woman in a green saree with jewelry",
  "by": "Rejaul Karim",
  "u": "rejaul_creativedesign",
  "id": "B3sABMIre-g"
 },
 "54": {
  "p": "photo-1610313462403-aea54bdde57a",
  "alt": "woman in blue and yellow floral dress beside woman in blue dress",
  "by": "Bulbul Ahmed",
  "u": "bulbul252",
  "id": "yKfv-laoIs4"
 },
 "58": {
  "p": "photo-1678705724699-72d6e39eca84",
  "alt": "a couple of women standing next to each other",
  "by": "Sabesh Photography LTD",
  "u": "sabesh",
  "id": "JEoJCOhhp7A"
 },
 "62": {
  "p": "photo-1705164455349-fd9cb4b41085",
  "alt": "a woman in a green sari holding a blue umbrella",
  "by": "Debojyoti Dutta",
  "u": "ddphotos01_",
  "id": "nUD8VPk1Amc"
 },
 "64": {
  "p": "photo-1743015496799-c1cd856ffc9c",
  "alt": "Woman in red sari stands near a tree",
  "by": "Shiv Narayan Das",
  "u": "20skid_",
  "id": "OpDXlUGmbGg"
 },
 "70": {
  "p": "photo-1647403784687-4d3cf0274c86",
  "alt": "a woman in a purple sari talking on a cell phone",
  "by": "Md Shahin",
  "u": "shahin134053",
  "id": "s0HTsNbkIcs"
 },
 "78": {
  "p": "photo-1704342713962-04b1972d8bee",
  "alt": "a woman in a red sari posing for a picture",
  "by": "kabita Darlami",
  "u": "itskabita",
  "id": "f8kJRn2QBCU"
 },
 "90": {
  "p": "photo-1796715247036-8c7caf58a8af",
  "alt": "A smiling woman in a vibrant orange and pink sari touching her hair",
  "by": "manish_ jadhav_photography05",
  "u": "mjphotography05",
  "id": "lIr4fdmPtw0"
 },
 "97": {
  "p": "photo-1796715245787-0311a7b7b2e7",
  "alt": "A woman in a bright orange and pink sari sitting by a pink house",
  "by": "manish_ jadhav_photography05",
  "u": "mjphotography05",
  "id": "8fyaaNeakVo"
 },
 "105": {
  "p": "photo-1769275061088-85697a30ee50",
  "alt": "Woman in colorful floral sari near yellow flowers",
  "by": "Dhruv vishwakarma",
  "u": "dhruva15",
  "id": "PU30X080wiA"
 },
 "108": {
  "p": "photo-1796105204979-cd30b6e600a0",
  "alt": "A woman in a pink sari standing in a lush green rice field",
  "by": "Raju Kumar",
  "u": "rajurajkumar28",
  "id": "3mLXPpDoeE0"
 },
 "110": {
  "p": "photo-1693673158614-7ee0850b20b9",
  "alt": "a woman in a red sari is posing for a picture",
  "by": "sagar shrestha",
  "u": "sagar_01",
  "id": "l3UJacD1vpc"
 },
 "111": {
  "p": "photo-1729101146111-1d4bdc3c171d",
  "alt": "A woman in a pink sari is talking on a cell phone",
  "by": "Kolkata Models",
  "u": "modelsofkolkata",
  "id": "35GU3x5t_fw"
 },
 "112": {
  "p": "photo-1693673158095-fc7db48354b1",
  "alt": "a woman in a pink sari posing for a picture",
  "by": "sagar shrestha",
  "u": "sagar_01",
  "id": "djgp01oHFW0"
 },
 "113": {
  "p": "photo-1729101146067-4432849b7029",
  "alt": "A woman in a pink sari posing for a picture",
  "by": "Kolkata Models",
  "u": "modelsofkolkata",
  "id": "AsKDcu7ne2w"
 },
 "114": {
  "p": "photo-1625591217716-ce6aac4d0f9c",
  "alt": "Close-up of a pink silk saree drape",
  "by": "Akash Kannan",
  "u": "akss__",
  "id": "pfrPvf6J6mw"
 },
 "116": {
  "p": "photo-1710967795428-2ce5582d0fa3",
  "alt": "a woman in a pink dress posing for a picture",
  "by": "Kolkata Models",
  "u": "modelsofkolkata",
  "id": "BSBN2XUktyg"
 },
 "117": {
  "p": "photo-1750008564980-46ad2279cd89",
  "alt": "A woman poses in a beautiful pink saree",
  "by": "Avinash Narnaware",
  "u": "90ml_water",
  "id": "OtT_sbW8RzM"
 },
 "118": {
  "p": "photo-1710967357846-bcb019e88fc4",
  "alt": "a woman wearing a pink sari with white flowers on it",
  "by": "Kolkata Models",
  "u": "modelsofkolkata",
  "id": "tOz6iGY-Vh4"
 },
 "119": {
  "p": "photo-1674579328449-e71fa4d8323f",
  "alt": "a woman in a pink sari is holding a feather",
  "by": "Sabesh Photography LTD",
  "u": "sabesh",
  "id": "fXSy1JoW16o"
 },
 "122": {
  "p": "photo-1750008558699-f0676d538c51",
  "alt": "Woman smiles while holding books and wearing a saree",
  "by": "Avinash Narnaware",
  "u": "90ml_water",
  "id": "qKVXFib9IyY"
 },
 "123": {
  "p": "photo-1796715246926-0ff54ece54d9",
  "alt": "A smiling woman in a pink and orange sari standing by a metal railing",
  "by": "manish_ jadhav_photography05",
  "u": "mjphotography05",
  "id": "FkmYGR9l4aM"
 },
 "124": {
  "p": "photo-1796715245248-108471e900d7",
  "alt": "A smiling woman in a pink and orange sari sitting on outdoor stairs",
  "by": "manish_ jadhav_photography05",
  "u": "mjphotography05",
  "id": "1u5iwQ81qHw"
 },
 "127": {
  "p": "photo-1710969495575-8e820af038b2",
  "alt": "a woman in a black dress standing in the woods",
  "by": "Kolkata Models",
  "u": "modelsofkolkata",
  "id": "zJ4USKD6DMI"
 },
 "130": {
  "p": "photo-1727016167230-7a79c930dcac",
  "alt": "A woman in a black and gold sari standing in a field",
  "by": "Amjith S",
  "u": "amjiths",
  "id": "MBBnlIP1HfI"
 },
 "131": {
  "p": "photo-1729101146143-2cc6d7c815be",
  "alt": "A woman in a black sari talking on a cell phone",
  "by": "Kolkata Models",
  "u": "modelsofkolkata",
  "id": "q3uE_yUIsFQ"
 },
 "135": {
  "p": "photo-1752847048197-1f99b1ea1936",
  "alt": "Woman poses elegantly in a beautiful printed saree",
  "by": "K Siddharth",
  "u": "sid_s_clicks",
  "id": "yFyTcSSWwAI"
 },
 "141": {
  "p": "photo-1671741730777-3cb7459a34b3",
  "alt": "a woman in a yellow sari sitting on a bench",
  "by": "sanjoy saha",
  "u": "rupam118",
  "id": "wII4SCbRKkE"
 },
 "152": {
  "p": "photo-1616429321229-733d6a7ff456",
  "alt": "woman in yellow and white tank top smiling",
  "by": "Sabesh Photography LTD",
  "u": "sabesh",
  "id": "ulqgtISi4xg"
 },
 "154": {
  "p": "photo-1781154110233-6d37b7ea7ffc",
  "alt": "Woman in yellow lehenga adorned with flowers at a temple",
  "by": "Mehedi Hasan",
  "u": "mehedi012",
  "id": "dMQUBiL8OpE"
 },
 "156": {
  "p": "photo-1762708593228-06d86c3e0209",
  "alt": "A woman in a yellow sari with flower decorations",
  "by": "AL Kaium",
  "u": "al_kaium",
  "id": "auhOncgmIqE"
 },
 "159": {
  "p": "photo-1585531977323-8d57bac2121b",
  "alt": "woman in blue and gold sari standing and smiling",
  "by": "Susan Kirsch",
  "u": "makeupartist60",
  "id": "Viq924xVf8Y"
 },
 "161": {
  "p": "photo-1787020308815-cf964f915b2b",
  "alt": "A woman in a blue and pink patterned sari sitting on stone steps",
  "by": "litoon dev",
  "u": "litoondev",
  "id": "PUjZpN8Pbfs"
 },
 "162": {
  "p": "photo-1763017707678-2ab848ab2808",
  "alt": "Two women in colorful saris and jewelry",
  "by": "manish_ jadhav_photography05",
  "u": "mjphotography05",
  "id": "00RjvqoILQA"
 },
 "163": {
  "p": "photo-1787020308797-672600c3d191",
  "alt": "A woman in a blue and pink sari sitting on stone steps",
  "by": "litoon dev",
  "u": "litoondev",
  "id": "a_LSKfhdB9g"
 },
 "166": {
  "p": "photo-1796723797026-152ba429e7cc",
  "alt": "A woman in a blue sari and gold jewelry with flowers in her hair",
  "by": "AJOY DAS",
  "u": "champsara",
  "id": "s-iO1jGdySY"
 },
 "167": {
  "p": "photo-1791975136255-1af7267828bb",
  "alt": "A woman in a blue velvet sari and red embroidered blouse standing in a park",
  "by": "ashok acharya",
  "u": "ashokjkshetri",
  "id": "e6aYOW4frRI"
 },
 "169": {
  "p": "photo-1792335385699-4bfeb2363262",
  "alt": "A woman in a blue sari and red blouse wearing a green beaded necklace",
  "by": "ashok acharya",
  "u": "ashokjkshetri",
  "id": "FMi9e-VK22s"
 },
 "174": {
  "p": "photo-1791975136820-2ba241287064",
  "alt": "A woman in a maroon embroidered blouse and blue sari with a flower in her hair",
  "by": "ashok acharya",
  "u": "ashokjkshetri",
  "id": "3wBNc1XXkC4"
 },
 "175": {
  "p": "photo-1792335385997-5aba3aaff177",
  "alt": "A smiling woman in a blue and maroon sari leaning against a wall on a tree-lined path",
  "by": "ashok acharya",
  "u": "ashokjkshetri",
  "id": "nut5mZ-484Y"
 },
 "177": {
  "p": "photo-1742287721821-ddf522b3f37b",
  "alt": "Woman poses in a beautiful, patterned saree",
  "by": "Himanshu Dewangan",
  "u": "himanshudewangan",
  "id": "FKnT2BszwLA"
 },
 "185": {
  "p": "photo-1641699862936-be9f49b1c38d",
  "alt": "a woman in a purple and gold sari",
  "by": "Bella Pon Fruitsia",
  "u": "bfruitsia",
  "id": "wcgCFUi_Zws"
 },
 "188": {
  "p": "photo-1758979807529-0beb03394099",
  "alt": "Young woman in traditional purple attire and jewelry",
  "by": "Pranab Debnath",
  "u": "pranabpictures",
  "id": "TOL6TyZlRPU"
 },
 "191": {
  "p": "photo-1774437890833-532464ed07d6",
  "alt": "Woman in red saree stands by decorated pole",
  "by": "Tanmay Abhay Mahajan",
  "u": "tanmayabhaymahajan",
  "id": "fFbdTs0Pj18"
 },
 "193": {
  "p": "photo-1758985402758-ac52f206518c",
  "alt": "Woman in purple sari with traditional jewelry and makeup",
  "by": "Pranab Debnath",
  "u": "pranabpictures",
  "id": "MSd9za22zLA"
 },
 "200": {
  "p": "photo-1743015348127-8b35137b83a3",
  "alt": "Woman poses in a purple saree next to a tree",
  "by": "Shiv Narayan Das",
  "u": "20skid_",
  "id": "wsq1NuuzI1U"
 },
 "203": {
  "p": "photo-1787484615740-de8a716202fd",
  "alt": "A woman in a red sari and white blouse standing by green bushes",
  "by": "AJOY DAS",
  "u": "champsara",
  "id": "HHHnknQopSE"
 },
 "205": {
  "p": "photo-1665850687079-334c91003ebd",
  "alt": "Woman in a soft ivory saree with a sheer pallu",
  "by": "Niaz Ahmed",
  "u": "nyaaaz",
  "id": "VFxfAj7kZbw"
 },
 "211": {
  "p": "photo-1670955093492-75c0ea93a601",
  "alt": "a woman in a white sari standing in the grass",
  "by": "Kanishk Agarwal",
  "u": "kanishk_ag",
  "id": "k85bo77Abps"
 },
 "219": {
  "p": "photo-1750834115164-8c2658f18dd0",
  "alt": "The Charminar in Hyderabad",
  "by": "Kanishq Kancharla",
  "u": "neesh774",
  "id": "pWH7AigRk18"
 }
};

/* landing slots → photo */
export const SLOTS = {
 "hero": "58",
 "na-pink": "117",
 "na-orange": "24",
 "na-purple": "185",
 "na-yellow": "154",
 "or-tulip": "205",
 "or-kota": "33",
 "or-mangalagiri": "122",
 "or-lotus": "38",
 "or-partywear": "135",
 "sh-red": "110",
 "sh-green": "29",
 "sh-yellow": "4",
 "sh-blue": "159",
 "sh-pink": "108",
 "sh-purple": "188",
 "sh-neutrals": "211",
 "bs-yellow": "156",
 "bs-purple": "200",
 "bs-pink": "112",
 "bs-green": "0",
 "bs-black": "130",
 "ct-friends": "162",
 "ct-quote": "114",
 "ct-charminar": "219"
};

/* product id → photos (first is the card/hero shot) */
export const PRODUCT_PHOTOS = {
 "kota-rani-pink": [
  "113",
  "111"
 ],
 "kota-peach": [
  "90",
  "123"
 ],
 "kota-lavender": [
  "70"
 ],
 "kota-pistachio": [
  "37",
  "47"
 ],
 "kota-salmon": [
  "124",
  "123"
 ],
 "kota-red": [
  "78",
  "17"
 ],
 "kota-black": [
  "127",
  "131"
 ],
 "kota-lemon": [
  "141",
  "152"
 ],
 "kota-dark-green": [
  "43",
  "23"
 ],
 "lotus-embroidery-green": [
  "50",
  "40",
  "41"
 ],
 "lotus-sequin-navy": [
  "166",
  "174",
  "169"
 ],
 "lotus-sequin-teal": [
  "54"
 ],
 "tulip-sky-blue": [
  "25",
  "167"
 ],
 "tulip-sage": [
  "62",
  "177"
 ],
 "sunflower-red": [
  "203",
  "64",
  "191"
 ],
 "sunflower-sky-blue": [
  "161",
  "175"
 ],
 "sunflower-pink": [
  "119",
  "116"
 ],
 "partywear-lime": [
  "32",
  "48"
 ],
 "partywear-navy": [
  "174"
 ],
 "partywear-rose": [
  "118"
 ],
 "partywear-sage": [
  "18"
 ],
 "partywear-lilac": [
  "193"
 ],
 "mangalagiri-blush": [
  "26",
  "97",
  "124"
 ],
 "mangalagiri-rose-green": [
  "1",
  "105"
 ],
 "mangalagiri-blue": [
  "163",
  "15"
 ]
};

/* sized, cropped CDN url. key = slot name or pool key, or a local path */
export function img(key, w, h, crop = 'faces,entropy') {
  if (key.includes('/')) return key;
  const ph = PHOTOS[SLOTS[key] ?? key];
  if (!ph) return '';
  return `${CDN}${ph.p}?w=${w}&h=${h}&fit=crop&crop=${crop}&auto=format&q=80`;
}

export function alt(key) {
  const ph = PHOTOS[SLOTS[key] ?? key];
  return ph ? ph.alt : '';
}
