export interface Spec {
  name: string
  description: string
}
export interface Product{
  id: number
  name: string
  shortDescription: string
  description: string
  specs: Spec[]
  price: number
  imgPath: string
  tags: string[]
}

export const products : Product[] = [
  {
    id:1,
    name: "Tav",
    shortDescription: "The player character of the game.",
    description: "A creature of many faces. One can choose to be a drow, a human, an elf, or even an orc. Tav is whatever the player chooses them to be. An eager bard, whishing to tell tales of grandeur, or a paladin on a crusade.",
    specs: [
      {
        name: "Main Weapon",
        description: "Scimitar (1d6 slashing)"
      },
      {
        name: "HP",
        description: "45"
      },
    ],
    price: 54.99,
    imgPath: "https://i.imgur.com/dUNb74p.jpeg",
    tags: [
      "bg3",
      "game",
      "character"
    ]
  },
  {
    id:2,
    name: "Shadowheart",
    shortDescription: "Chosen vessel of the shadow queen.",
    description: "Shadowheart (born Jenevelle Hallowleaf) is an Origin character and a recruitable companion who can be romanced by characters of any gender. She is a high half-elf and a Trickery Domain Cleric with the Acolyte background. Shadowheart can be first found on the Nautiloid during the prologue where she serves as a temporary companion, and can be properly recruited at various points in Act One.",
    specs: [
      {
        name: "Main Weapon",
        description: "Mace (1d6 bludgeoning)"
      },
      {
        name: "HP",
        description: "29"
      },
    ],
    price: 39.99,
    imgPath: "https://i.imgur.com/lFcdqV9.jpeg",
    tags: [
      "game",
      "bg3",
      "character"
    ]
  },
  {
    id:3,
    name: "Lae'zel",
    shortDescription: "Warrior from the astral plane.",
    description: "Lae'zel of Crèche K'liir is an Origin Character and a recruitable Companion who can be romanced by characters of any gender. She is a Githyanki Fighter with the Soldier background. Unless played as an origin character, Lae'zel is first encountered on the Nautiloid during the prologue, where she serves as a temporary companion, and can be properly recruited on the Roadside Cliffs in Act One.",
    specs: [
      {
        name: "Main Weapon",
        description: "Longsword (1d8 slashing)"
      },
      {
        name: "HP",
        description: "41"
      },
    ],
    price: 49.99,
    imgPath: "https://i.pinimg.com/736x/be/3b/42/be3b4201511f83c7fe74c605f8dc03a1.jpg",
    tags: [
      "game",
      "bg3",
      "character"
    ]
  },
  {
    id:4,
    name: "Gale",
    shortDescription: "Learned mage from Waterdeep.",
    description: "Gale Dekarios is an Origin Character and recruitable Companion who can be romanced by characters of any gender. He is a human wizard with the Sage background. Gale starts the game at the Roadside Cliffs waypoint during Act One. ",
    specs: [
      {
        name: "Main Weapon",
        description: "Quarterstaff (1d6 bludgeoning)"
      },
      {
        name: "HP",
        description: "22"
      },
    ],
    price: 34.99,
    imgPath: "https://i.pinimg.com/736x/21/66/56/216656531bdd13a665cdfdc8a9599238.jpg",
    tags: [
      "game",
      "bg3",
      "character"
    ]
  },
  {
    id:5,
    name: "Astarion",
    shortDescription: "Escaped vampire spawn from Baldur's Gate.",
    description: "Astarion Ancunín is an Origin character and recruitable companion who can be romanced by characters of any gender. He is a high elven rogue with the Charlatan background.[1] Astarion can be first found west of the Nautiloid Wreck during Act One. ",
    specs: [
      {
        name: "Main Weapon",
        description: "Dagger (1d6 slashing)"
      },
      {
        name: "HP",
        description: "25"
      },
    ],
    price: 37.99,
    imgPath: "https://i.pinimg.com/1200x/39/f9/6a/39f96a2fd982049f38d59c4a69858c07.jpg",
    tags: [
      "game",
      "bg3",
      "character"
    ]
  },
  {
    id:6,
    name: "Karlach",
    shortDescription: "Fighter in the blood war.",
    description: "Karlach Cliffgate is an Origin Character and a recruitable Companion who can be romanced by characters of any gender. She is a Zariel Tiefling[2] and a Barbarian with the Outlander background. Karlach is on the Risen Road during Act One. ",
    specs: [
      {
        name: "Main Weapon",
        description: "Great Axe (1d10 slashing)"
      },
      {
        name: "HP",
        description: "52"
      },
    ],
    price: 51.99,
    imgPath: "https://i.pinimg.com/736x/47/a8/16/47a81631a0acde2312024c826763246a.jpg",
    tags: [
      "game",
      "bg3",
      "character"
    ]
  },
  {
    id:7,
    name: "Minthara",
    shortDescription: "Fierce paladin of Lolth.",
    description: "Nightwarden Minthara Baenre is a recruitable Companion who can be romanced by characters of any gender. She is a Lolth-Sworn Drow[3] and an Oath of Vengeance Paladin with the Noble background.",
    specs: [
      {
        name: "Main Weapon",
        description: "Greatsword (1d8 slashing)"
      },
      {
        name: "HP",
        description: "55"
      },
    ],
    price: 59.99,
    imgPath: "https://i.pinimg.com/1200x/3e/56/c6/3e56c6ef6219d1760d4fcc65338e3cc4.jpg",
    tags: [
      "game",
      "bg3",
      "character"
    ]
  },
  {
    id:8,
    name: "Boyd Stevens",
    shortDescription: "Sheriff of Fromville.",
    description: `While a veteran of the Iraq War, Boyd's military background was logistics, not combat. His specialty was being deployed to remote, hostile areas, and then arranging for supplies and facilities. As such, he is excellent at de-escalation and diplomacy. `,
    specs: [
      {
        name: "Still alive?",
        description: "Yes"
      },
    ],
    price: 24.99,
    imgPath: "https://i.pinimg.com/736x/61/eb/f5/61ebf58d28d11743363084009ccda22a.jpg",
    tags: [
      "series",
      "from",
      "character"
    ]
  },
  {
    id:9,
    name: "Tabitha Matthews",
    shortDescription: "Wife of Jim, Mother of Ethan and Julie.",
    description: `Tabitha Matthews is the wife of Jim and mother to Julie and Ethan. Along with the rest of her family, she becomes trapped in the mysterious Town. She is determined to keep her family safe, and to figure out a way to escape.`,
    specs: [
      {
        name: "Still alive?",
        description: "Yes"
      },
    ],
    price: 29.99,
    imgPath: "https://i.pinimg.com/736x/60/38/56/6038562d0872ef6d9890c9576b14625d.jpg",
    tags: [
      "series",
      "from",
      "character"
    ]
  },
  {
    id:10,
    name: "Jim Matthews",
    shortDescription: "Husband of Tabitha, Mother of Ethan and Julie.",
    description: `Jim Matthews is the husband of Tabitha, and father to Julie and Ethan. A former amusement park engineer, he and his family get trapped in the Town. Jim is fiercely protective of his family, losing his logic only when they are involved, and determined find a way to escape. `,
    specs: [
      {
        name: "Still alive?",
        description: "Yes"
      },
    ],
    price: 23.99,
    imgPath: "https://i.pinimg.com/736x/fc/42/4c/fc424ca6f4d86ea76ab4e2549ad971a8.jpg",
    tags: [
      "series",
      "from",
      "character"
    ]
  },
  {
    id:11,
    name: "Victor Kavanaugh",
    shortDescription: "The oldest survivor of Fromville.",
    description: `Victor Kavanaugh is a peculiar resident of Colony House. Having been trapped in the Township since he was a young boy (and spending much of that time alone), he is the longest-surviving person in the Township. He has managed to evade death for over half a century and the Town is now the only home he knows. `,
    specs: [
      {
        name: "Still alive?",
        description: "Yes"
      },
    ],
    price: 33.99,
    imgPath: "https://i.pinimg.com/736x/f5/44/1a/f5441a6dc233b7ceaeb0750f74e8956d.jpg",
    tags: [
      "series",
      "from",
      "character"
    ]
  },
  {
    id:12,
    name: "Freddy Fazbear",
    shortDescription: "Singer of the group.",
    description: `Freddy Fazbear is the titular main antagonist of Five Nights at Freddy's, who acts as the lead mascot and namesake of Freddy Fazbear's Pizza, as well as the company that owns it- Fazbear Entertainment, Inc. While acting as the beloved mascot during the day, the possessed animatronic hunts down any adult in the establishment at night. `,
    specs: [
      {
        name: "Activated",
        description: "Night 3",
      },
      {
        name: "Side",
        description: "Right",
      },
    ],
    price: 53.99,
    imgPath: "https://i.pinimg.com/1200x/c5/fc/87/c5fc871360ca43212da34d60ea8ddb72.jpg",
    tags: [
      "game",
      "fnaf",
      "character"
    ]
  },
  {
    id:13,
    name: "Bonnie",
    shortDescription: "Guitarist of the group.",
    description: `Bonnie is the secondary antagonist of Five Nights at Freddy's. Like his fellow animatronics Freddy Fazbear, Chica (and formerly Foxy), Bonnie is a friendly child entertainer during the day housed at Freddy Fazbear's Pizza, but stuffs any human he sees during the night into a suit. `,
    specs: [
      {
        name: "Activated",
        description: "Night 1",
      },
      {
        name: "Side",
        description: "Left",
      },
    ],
    price: 42.99,
    imgPath: "https://i.pinimg.com/736x/d7/ee/90/d7ee902a682bbc3ba1b7af51f663b8e8.jpg",
    tags: [
      "game",
      "fnaf",
      "character"
    ]
  },
  {
    id:14,
    name: "Chica",
    shortDescription: "Backup singer of the group.",
    description: `Chica is a yellow chicken animatronic with light purple or violet eyes. Chica has a white bib with multi-color confetti hanging around her neck that reads, "Let's Eat". Chica has orange feet, each with a pair of clawlike, white-tipped toes. In her left hand, she holds a cupcake named Mr. Cupcake on a plate. `,
    specs: [
      {
        name: "Activated",
        description: "Night 1",
      },
      {
        name: "Side",
        description: "Right",
      },
    ],
    price: 39.99,
    imgPath: "https://i.pinimg.com/736x/b8/18/74/b8187474ef92d2b37e71546263e5e25e.jpg",
    tags: [
      "game",
      "fnaf",
      "character"
    ]
  },
  {
    id:15,
    name: "Foxy",
    shortDescription: "A pirate! Yar har!",
    description: `Foxy the pirate is a maroonish color, and he wears an eyepatch on his face and a hook on his right arm. Foxy has a little bit of his feet and leg endoskeleton showing as well as his torso he also has pale shorts. `,
    specs: [
      {
        name: "Activated",
        description: "Night 1",
      },
      {
        name: "Side",
        description: "Left",
      },
    ],
    price: 34.99,
    imgPath: "https://i.pinimg.com/736x/49/b7/ea/49b7ea755276affc1a99b2e1d2f8be57.jpg",
    tags: [
      "game",
      "fnaf",
      "character"
    ]
  },
  {
    id:16,
    name: "Freddy Fazbear's Pizza",
    shortDescription: "Location of the fnaf 1 game.",
    description: `The primary mascot and figurehead of Freddy Fazbear's Pizza is Freddy Fazbear himself, accompanied by his bandmates, namely Bonnie and Chica, both of whom are normally stationed on the Show Stage on either side of their leader. There is also a secondary character named Foxy, who remained decommissioned behind his curtain in Pirate Cove for most of the pizzeria's operation years. These characters would make up "Freddy and the Fazbear Band"[1] they'd perform and entertain children during the day, back when the restaurant was open. `,
    specs: [
      {
        name: "Rooms",
        description: "12",
      },
    ],
    price: 119.99,
    imgPath: "https://i.pinimg.com/1200x/9d/76/8a/9d768a3de2b26c83154beea8023a1013.jpg",
    tags: [
      "game",
      "fnaf",
      "location"
    ]
  },
  {
    id:17,
    name: "Freddy Fazbear's Pizza",
    shortDescription: "Location of the fnaf 2 game.",
    description: `Five Nights at Freddy's 2 is set in a separated "improved" version of Freddy Fazbear's Pizza, which is a larger establishment that existed before the events of the first game took place. As mentioned in a newspaper after beating Night 6, the restaurant would soon be shut down, presumably due to more incidents taking place there. However, the possibility of a reopening is mentioned, albeit with a lower budget and using the Classic Animatronics. This may explain why the restaurant in the first game has limited power, a smaller location, and four active animatronics instead of six. `,
    specs: [
      {
        name: "Rooms",
        description: "12",
      },
    ],
    price: 114.99,
    imgPath: "https://i.pinimg.com/1200x/ac/15/b0/ac15b020edb7c5f93168f9b43a1cb9c8.jpg",
    tags: [
      "game",
      "fnaf",
      "location"
    ]
  },
  {
    id:18,
    name: "Fromville",
    shortDescription: "The cursed town in which the characters are trapped in.",
    description: `The Township is a mysterious area in what appears to be in the Middle of United States of America that traps all those who enter it. It is home to the terrifying Creatures that emerge at night and hunt any human caught outside after dark, as well as countless other supernatural threats and horrors that endanger the inhabitants on a near daily basis. `,
    specs: [],
    price: 199.99,
    imgPath: "https://i.pinimg.com/1200x/9a/32/18/9a321852863bf8759aac8fbc5d352bde.jpg",
    tags: [
      "series",
      "from",
      "location"
    ]
  },
  {
    id:19,
    name: "Sy",
    shortDescription: "Greatest person I've ever met.",
    description: ``,
    specs: [
      {
        name: "Beautiful?",
        description: "Absolutely."
      },
      {
        name: "Amazing?",
        description: "Most certainly."
      },
      {
        name: "Hot?",
        description: "As hell."
      },
      {
        name: "Cute?",
        description: "Adorable."
      },
      {
        name: "Deserves?",
        description: "everything."
      },
    ],
    price: 9999.99,
    imgPath: "sy.jpg",
    tags: [
      "irl",
      "person",
    ]
  },
  {
    id:20,
    name: "Nola",
    shortDescription: "I made this :3",
    description: ``,
    specs: [],
    price: 3,
    imgPath: "nola.jpg",
    tags: [
      "irl",
      "person",
    ]
  },
]
