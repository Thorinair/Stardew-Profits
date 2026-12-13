/*
 * All data gathered from a modified version of polarstoat/stardew-crop-data
 */

// Crop List
var crops = {
  "carrot": {
    "name": "Carrot",
    "url": "https://stardewvalleywiki.com/Carrot",
    "img": "carrot.png",
    "seeds": {
      "sell": 15,
      "pierre": 0,
      "joja": 0,
      "special": 0,
      "specialLoc": "Unpurchasable",
      "specialUrl": "https://stardewvalleywiki.com/Carrot_Seeds"
    },
    "growth": {
      "initial": 3,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 35,
      "jarType": "Pickles",
      "kegType": "Juice",
			"ages": false
    }
  },
  "summersquash": {
    "name": "Summer Squash",
    "url": "https://stardewvalleywiki.com/Summer_Squash",
    "img": "summersquash.png",
    "seeds": {
      "sell": 20,
      "pierre": 0,
      "joja": 0,
      "special": 0,
      "specialLoc": "Unpurchasable",
      "specialUrl": "https://stardewvalleywiki.com/Summer_Squash_Seeds"
    },
    "growth": {
      "initial": 6,
      "regrow": 3
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 45,
      "jarType": "Pickles",
      "kegType": "Juice",
			"ages": false
    }
  },
  "broccoli": {
    "name": "Broccoli",
    "url": "https://stardewvalleywiki.com/Broccoli",
    "img": "broccoli.png",
    "seeds": {
      "sell": 40,
      "pierre": 0,
      "joja": 0,
      "special": 0,
      "specialLoc": "Unpurchasable",
      "specialUrl": "https://stardewvalleywiki.com/Broccoli_Seeds"
    },
    "growth": {
      "initial": 8,
      "regrow": 4
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 70,
      "jarType": "Pickles",
      "kegType": "Juice",
			"ages": false
    }
  },
  "powdermelon": {
    "name": "Powdermelon",
    "url": "https://stardewvalleywiki.com/Powdermelon",
    "img": "powdermelon.png",
    "seeds": {
      "sell": 20,
      "pierre": 0,
      "joja": 0,
      "special": 0,
      "specialLoc": "Unpurchasable",
      "specialUrl": "https://stardewvalleywiki.com/Powdermelon_Seeds"
    },
    "growth": {
      "initial": 7,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 60,
      "jarType": "Jelly",
      "kegType": "Wine",
			"ages": true,
      "dehydratorType": "Dried Fruit"
    }
  },
  "amaranth": {
    "name": "Amaranth",
    "url": "http://stardewvalleywiki.com/Amaranth",
    "img": "amaranth.png",
    "seeds": {
      "sell": 35,
      "pierre": 70,
      "joja": 87,
      "jojaSve": 63,
      "special": 0,
      "specialLoc": "",
      "specialUrl": ""
    },
    "growth": {
      "initial": 7,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 150,
      "jarType": "Pickles",
      "kegType": "Juice",
			"ages": false
    }
  },
  "grape": {
    "name": "Grape",
    "url": "http://stardewvalleywiki.com/Grape",
    "img": "grape.png",
    "seeds": {
      "sell": 30,
      "pierre": 60,
      "joja": 75,
      "jojaSve": 54,
      "special": 0,
      "specialLoc": "",
      "specialUrl": ""
    },
    "growth": {
      "initial": 10,
      "regrow": 3
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 80,
      "jarType": "Jelly",
      "kegType": "Wine",
			"ages": true,
      "dehydratorType": "Raisins"
    }
  },
  "hops": {
    "name": "Hops",
    "url": "http://stardewvalleywiki.com/Hops",
    "img": "hops.png",
    "seeds": {
      "sell": 30,
      "pierre": 60,
      "joja": 75,
      "jojaSve": 54,
      "special": 0,
      "specialLoc": "",
      "specialUrl": ""
    },
    "growth": {
      "initial": 11,
      "regrow": 1
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 25,
      "keg": 300,
      "jarType": "Pickles",
      "kegType": "Pale Ale",
			"ages": true
    }
  },
  "pineapple": {
    "name": "Pineapple",
    "url": "http://stardewvalleywiki.com/Pineapple",
    "img": "pineapple.png",
    "seeds": {
      "sell": 240,
      "pierre": 0,
      "joja": 0,
      "special": 400,
      "specialLoc": "Island Trader",
      "specialUrl": "http://stardewvalleywiki.com/Island_Trader"
    },
    "growth": {
      "initial": 14,
      "regrow": 7
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 300,
      "jarType": "Jelly",
      "kegType": "Wine",
			"ages": true,
      "dehydratorType": "Dried Fruit"
    }
  },
  "sweetgemberry": {
    "name": "Sweet Gem Berry",
    "url": "http://stardewvalleywiki.com/Sweet_Gem_Berry",
    "img": "sweetgemberry.png",
    "seeds": {
      "sell": 200,
      "pierre": 0,
      "joja": 0,
      "special": 1000,
      "specialLoc": "Travelling Cart",
      "specialUrl": "http://stardewvalleywiki.com/Travelling_Cart"
    },
    "growth": {
      "initial": 24,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 3000
    }
  },
  "tealeaves": {
    "name": "Tea Leaves",
    "url": "http://stardewvalleywiki.com/Tea_Leaves",
    "img": "tealeaves.png",
    "seeds": {
      "sell": 0,
      "pierre": 0,
      "joja": 0,
      "special": 2500,
      "specialLoc": "Travelling Cart",
      "specialUrl": "http://stardewvalleywiki.com/Travelling_Cart"
    },
    "growth": {
      "initial": 20,
      "regrow": 1
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 50,
      "keg": 100,
      "jarType": "Pickles",
      "kegType": "Tea",
			"ages": false
    }
  },
  "fairyrose": {
    "name": "Fairy Rose",
    "url": "http://stardewvalleywiki.com/Fairy_Rose",
    "img": "fairyrose.png",
    "seeds": {
      "sell": 100,
      "pierre": 200,
      "joja": 250,
      "jojaSve": 180,
      "special": 0,
      "specialLoc": "",
      "specialUrl": ""
    },
    "growth": {
      "initial": 12,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 290
    }
  },
  "tulip": {
    "name": "Tulip",
    "url": "http://stardewvalleywiki.com/Tulip",
    "img": "tulip.png",
    "seeds": {
      "sell": 10,
      "pierre": 20,
      "joja": 25,
      "jojaSve": 18,
      "special": 0,
      "specialLoc": "",
      "specialUrl": ""
    },
    "growth": {
      "initial": 6,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 30
    }
  },
  "bluejazz": {
    "name": "Blue Jazz",
    "url": "http://stardewvalleywiki.com/Blue_Jazz",
    "img": "bluejazz.png",
    "seeds": {
      "sell": 15,
      "pierre": 30,
      "joja": 37,
      "jojaSve": 27,
      "special": 0,
      "specialLoc": "",
      "specialUrl": ""
    },
    "growth": {
      "initial": 7,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 50
    }
  },
  "sunflower": {
    "name": "Sunflower",
    "url": "http://stardewvalleywiki.com/Sunflower",
    "img": "sunflower.png",
    "seeds": {
      "sell": 20,
      "pierre": 200,
      "joja": 125,
      "jojaSve": 180,
      "special": 0,
      "specialLoc": "",
      "specialUrl": ""
    },
    "growth": {
      "initial": 8,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 80
    }
  },
  "coffeebean": {
    "name": "Coffee Bean",
    "url": "http://stardewvalleywiki.com/Coffee_Bean",
    "img": "coffeebean.png",
    "seeds": {
      "sell": 0,
      "pierre": 0,
      "joja": 0,
      "special": 2500,
      "specialLoc": "Travelling Cart",
      "specialUrl": "http://stardewvalleywiki.com/Travelling_Cart"
    },
    "growth": {
      "initial": 10,
      "regrow": 2
    },
    "produce": {
      "extra": 3,
      "extraPerc": 1,
      "price": 15,
      "keg": 150 / 5,
      "kegType": "Coffee",
			"ages": false
    }
  },
  "poppy": {
    "name": "Poppy",
    "url": "http://stardewvalleywiki.com/Poppy",
    "img": "poppy.png",
    "seeds": {
      "sell": 50,
      "pierre": 100,
      "joja": 125,
      "jojaSve": 90,
      "special": 0,
      "specialLoc": "",
      "specialUrl": ""
    },
    "growth": {
      "initial": 7,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 140
    }
  },
  "summerspangle": {
    "name": "Summer Spangle",
    "url": "http://stardewvalleywiki.com/Summer_Spangle",
    "img": "summerspangle.png",
    "seeds": {
      "sell": 25,
      "pierre": 50,
      "joja": 62,
      "jojaSve": 45,
      "special": 0,
      "specialLoc": "",
      "specialUrl": ""
    },
    "growth": {
      "initial": 8,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 90
    }
  },
  "parsnip": {
    "name": "Parsnip",
    "url": "http://stardewvalleywiki.com/Parsnip",
    "img": "parsnip.png",
    "seeds": {
      "sell": 10,
      "pierre": 20,
      "joja": 25,
      "jojaSve": 18,
      "special": 0,
      "specialLoc": "",
      "specialUrl": ""
    },
    "growth": {
      "initial": 4,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 35,
      "jarType": "Pickles",
      "kegType": "Juice",
			"ages": false
    }
  },
  "greenbean": {
    "name": "Green Bean",
    "url": "http://stardewvalleywiki.com/Green_Bean",
    "img": "greenbean.png",
    "seeds": {
      "sell": 30,
      "pierre": 60,
      "joja": 75,
      "jojaSve": 54,
      "special": 0,
      "specialLoc": "",
      "specialUrl": ""
    },
    "growth": {
      "initial": 10,
      "regrow": 3
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 40,
      "jarType": "Pickles",
      "kegType": "Juice",
			"ages": false
    }
  },
  "cauliflower": {
    "name": "Cauliflower",
    "url": "http://stardewvalleywiki.com/Cauliflower",
    "img": "cauliflower.png",
    "seeds": {
      "sell": 40,
      "pierre": 80,
      "joja": 100,
      "jojaSve": 72,
      "special": 0,
      "specialLoc": "",
      "specialUrl": ""
    },
    "growth": {
      "initial": 12,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 175,
      "jarType": "Pickles",
      "kegType": "Juice",
			"ages": false
    }
  },
  "potato": {
    "name": "Potato",
    "url": "http://stardewvalleywiki.com/Potato",
    "img": "potato.png",
    "seeds": {
      "sell": 25,
      "pierre": 50,
      "joja": 62,
      "jojaSve": 45,
      "special": 0,
      "specialLoc": "",
      "specialUrl": ""
    },
    "growth": {
      "initial": 6,
      "regrow": 0
    },
    "produce": {
      "extra": 1,
      "extraPerc": 0.25, // technically (0.2^1) + (0.2^2) + (0.2^3) ...
      "price": 80,
      "jarType": "Pickles",
      "kegType": "Juice",
			"ages": false
    }
  },
  "garlic": {
    "name": "Garlic",
    "url": "http://stardewvalleywiki.com/Garlic",
    "img": "garlic.png",
    "seeds": {
      "sell": 20,
      "pierre": 40,
      "joja": 0,
      "special": 0,
      "specialLoc": "",
      "specialUrl": ""
    },
    "growth": {
      "initial": 4,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 60,
      "jarType": "Pickles",
      "kegType": "Juice",
			"ages": false
    }
  },
  "taroroot": {
    "name": "Taro Root",
    "url": "http://stardewvalleywiki.com/Taro_Root",
    "img": "taroroot.png",
    "seeds": {
      "sell": 20,
      "pierre": 0,
      "joja": 0,
      "special": 24,
      "specialLoc": "Island Trader",
      "specialUrl": "http://stardewvalleywiki.com/Island_Trader"
    },
    "growth": {
      "initial": 10,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 100,
      "jarType": "Pickles",
      "kegType": "Juice",
			"ages": false
    }
  },
  "kale": {
    "name": "Kale",
    "url": "http://stardewvalleywiki.com/Kale",
    "img": "kale.png",
    "seeds": {
      "sell": 35,
      "pierre": 70,
      "joja": 87,
      "jojaSve": 63,
      "special": 0,
      "specialLoc": "",
      "specialUrl": ""
    },
    "growth": {
      "initial": 6,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 110,
      "jarType": "Pickles",
      "kegType": "Juice",
			"ages": false
    }
  },
  "unmilledrice": {
    "name": "Unmilled Rice",
    "url": "http://stardewvalleywiki.com/Unmilled_Rice",
    "img": "unmilledrice.png",
    "seeds": {
      "sell": 20,
      "pierre": 40,
      "joja": 0,
      "special": 1000,
      "specialLoc": "Travelling Cart",
      "specialUrl": "http://stardewvalleywiki.com/Travelling_Cart"
    },
    "growth": {
      "initial": 8,
      "regrow": 0
    },
    "produce": {
      "extra": 1,
      "extraPerc": 0.11,
      "price": 30,
      "jarType": "Pickles",
      "kegType": "Juice",
			"ages": false,
      "millType": "Rice"
    }
  },
  "rhubarb": {
    "name": "Rhubarb",
    "url": "http://stardewvalleywiki.com/Rhubarb",
    "img": "rhubarb.png",
    "seeds": {
      "sell": 50,
      "pierre": 0,
      "joja": 0,
      "special": 100,
      "specialLoc": "Oasis",
      "specialUrl": "http://stardewvalleywiki.com/Oasis"
    },
    "growth": {
      "initial": 13,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 220,
      "jarType": "Jelly",
      "kegType": "Wine",
			"ages": true,
      "dehydratorType": "Dried Fruit"
    }
  },
  "melon": {
    "name": "Melon",
    "url": "http://stardewvalleywiki.com/Melon",
    "img": "melon.png",
    "seeds": {
      "sell": 40,
      "pierre": 80,
      "joja": 100,
      "jojaSve": 72,
      "special": 0,
      "specialLoc": "",
      "specialUrl": ""
    },
    "growth": {
      "initial": 12,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 250,
      "jarType": "Jelly",
      "kegType": "Wine",
			"ages": true,
      "dehydratorType": "Dried Fruit"
    }
  },
  "tomato": {
    "name": "Tomato",
    "url": "http://stardewvalleywiki.com/Tomato",
    "img": "tomato.png",
    "seeds": {
      "sell": 25,
      "pierre": 50,
      "joja": 62,
      "jojaSve": 45,
      "special": 0,
      "specialLoc": "",
      "specialUrl": ""
    },
    "growth": {
      "initial": 11,
      "regrow": 4
    },
    "produce": {
      "extra": 1,
      "extraPerc": 0.05,
      "price": 60,
      "jarType": "Pickles",
      "kegType": "Juice",
			"ages": false
    }
  },
  "blueberry": {
    "name": "Blueberry",
    "url": "http://stardewvalleywiki.com/Blueberry",
    "img": "blueberry.png",
    "seeds": {
      "sell": 40,
      "pierre": 80,
      "joja": 0,
      "jojaSve": 72,
      "special": 0,
      "specialLoc": "",
      "specialUrl": ""
    },
    "growth": {
      "initial": 13,
      "regrow": 4
    },
    "produce": {
      "extra": 2,
      "extraPerc": 1,
      "price": 50,
      "jarType": "Jelly",
      "kegType": "Wine",
			"ages": true,
      "dehydratorType": "Dried Fruit"
    }
  },
  "hotpepper": {
    "name": "Hot Pepper",
    "url": "http://stardewvalleywiki.com/Hot_Pepper",
    "img": "hotpepper.png",
    "seeds": {
      "sell": 20,
      "pierre": 40,
      "joja": 50,
      "jojaSve": 36,
      "special": 0,
      "specialLoc": "",
      "specialUrl": ""
    },
    "growth": {
      "initial": 5,
      "regrow": 3
    },
    "produce": {
      "extra": 1,
      "extraPerc": 0.03,
      "price": 40,
      "jarType": "Jelly",
      "kegType": "Wine",
			"ages": true,
      "dehydratorType": "Dried Fruit"
    }
  },
  "wheat": {
    "name": "Wheat",
    "url": "http://stardewvalleywiki.com/Wheat",
    "img": "wheat.png",
    "seeds": {
      "sell": 5,
      "pierre": 10,
      "joja": 12,
      "jojaSve": 9,
      "special": 0,
      "specialLoc": "",
      "specialUrl": ""
    },
    "growth": {
      "initial": 4,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 25,
      "keg": 200,
      "jarType": "Pickles",
      "kegType": "Beer",
			"ages": true,
      "millType": "Wheat Flour"
    }
  },
  "radish": {
    "name": "Radish",
    "url": "http://stardewvalleywiki.com/Radish",
    "img": "radish.png",
    "seeds": {
      "sell": 20,
      "pierre": 40,
      "joja": 50,
      "jojaSve": 36,
      "special": 0,
      "specialLoc": "",
      "specialUrl": ""
    },
    "growth": {
      "initial": 6,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 90,
      "jarType": "Pickles",
      "kegType": "Juice",
			"ages": false
    }
  },
  "redcabbage": {
    "name": "Red Cabbage",
    "url": "http://stardewvalleywiki.com/Red_Cabbage",
    "img": "redcabbage.png",
    "seeds": {
      "sell": 50,
      "pierre": 100,
      "joja": 0,
      "special": 0,
      "specialLoc": "",
      "specialUrl": ""
    },
    "growth": {
      "initial": 9,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 260,
      "jarType": "Pickles",
      "kegType": "Juice",
			"ages": false
    }
  },
  "starfruit": {
    "name": "Starfruit",
    "url": "http://stardewvalleywiki.com/Starfruit",
    "img": "starfruit.png",
    "seeds": {
      "sell": 200,
      "pierre": 0,
      "joja": 0,
      "special": 400,
      "specialLoc": "Oasis",
      "specialUrl": "http://stardewvalleywiki.com/Oasis"
    },
    "growth": {
      "initial": 13,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 750,
      "jarType": "Jelly",
      "kegType": "Wine",
			"ages": true,
      "dehydratorType": "Dried Fruit"
    }
  },
  "corn": {
    "name": "Corn",
    "url": "http://stardewvalleywiki.com/Corn",
    "img": "corn.png",
    "seeds": {
      "sell": 75,
      "pierre": 150,
      "joja": 187,
      "jojaSve": 135,
      "special": 0,
      "specialLoc": "",
      "specialUrl": ""
    },
    "growth": {
      "initial": 14,
      "regrow": 4
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 50,
      "jarType": "Pickles",
      "kegType": "Juice",
			"ages": false
    }
  },
  "eggplant": {
    "name": "Eggplant",
    "url": "http://stardewvalleywiki.com/Eggplant",
    "img": "eggplant.png",
    "seeds": {
      "sell": 10,
      "pierre": 20,
      "joja": 25,
      "jojaSve": 18,
      "special": 0,
      "specialLoc": "",
      "specialUrl": ""
    },
    "growth": {
      "initial": 5,
      "regrow": 5
    },
    "produce": {
      "extra": 1,
      "extraPerc": 0.002,
      "price": 60,
      "jarType": "Pickles",
      "kegType": "Juice",
			"ages": false
    }
  },
  "artichoke": {
    "name": "Artichoke",
    "url": "http://stardewvalleywiki.com/Artichoke",
    "img": "artichoke.png",
    "seeds": {
      "sell": 15,
      "pierre": 30,
      "joja": 0,
      "special": 0,
      "specialLoc": "",
      "specialUrl": ""
    },
    "growth": {
      "initial": 8,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 160,
      "jarType": "Pickles",
      "kegType": "Juice",
			"ages": false
    }
  },
  "pumpkin": {
    "name": "Pumpkin",
    "url": "http://stardewvalleywiki.com/Pumpkin",
    "img": "pumpkin.png",
    "seeds": {
      "sell": 50,
      "pierre": 100,
      "joja": 125,
      "jojaSve": 90,
      "special": 0,
      "specialLoc": "",
      "specialUrl": ""
    },
    "growth": {
      "initial": 13,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 320,
      "jarType": "Pickles",
      "kegType": "Juice",
			"ages": false
    }
  },
  "bokchoy": {
    "name": "Bok Choy",
    "url": "http://stardewvalleywiki.com/Bok_Choy",
    "img": "bokchoy.png",
    "seeds": {
      "sell": 25,
      "pierre": 50,
      "joja": 62,
      "jojaSve": 45,
      "special": 0,
      "specialLoc": "",
      "specialUrl": ""
    },
    "growth": {
      "initial": 4,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 80,
      "jarType": "Pickles",
      "kegType": "Juice",
			"ages": false
    }
  },
  "yam": {
    "name": "Yam",
    "url": "http://stardewvalleywiki.com/Yam",
    "img": "yam.png",
    "seeds": {
      "sell": 30,
      "pierre": 60,
      "joja": 75,
      "jojaSve": 54,
      "special": 0,
      "specialLoc": "",
      "specialUrl": ""
    },
    "growth": {
      "initial": 10,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 160,
      "jarType": "Pickles",
      "kegType": "Juice",
			"ages": false
    }
  },
  "cranberries": {
    "name": "Cranberries",
    "url": "http://stardewvalleywiki.com/Cranberries",
    "img": "cranberries.png",
    "seeds": {
      "sell": 60,
      "pierre": 240,
      "joja": 300,
      "jojaSve": 108,
      "special": 0,
      "specialLoc": "",
      "specialUrl": ""
    },
    "growth": {
      "initial": 7,
      "regrow": 5
    },
    "produce": {
      "extra": 1,
      "extraPerc": 1,
      "price": 75,
      "jarType": "Jelly",
      "kegType": "Wine",
			"ages": true,
      "dehydratorType": "Dried Fruit"
    }
  },
  "beet": {
    "name": "Beet",
    "url": "http://stardewvalleywiki.com/Beet",
    "img": "beet.png",
    "seeds": {
      "sell": 10,
      "pierre": 0,
      "joja": 0,
      "special": 20,
      "specialLoc": "Oasis",
      "specialUrl": "http://stardewvalleywiki.com/Oasis"
    },
    "growth": {
      "initial": 6,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 100,
      "jarType": "Pickles",
      "kegType": "Juice",
			"ages": false,
      "millType": "Sugar"
    }
  },
  "ancientfruit": {
    "name": "Ancient Fruit",
    "url": "http://stardewvalleywiki.com/Ancient_Fruit",
    "img": "ancientfruit.png",
    "seeds": {
      "sell": 30,
      "pierre": 0,
      "joja": 0,
      "special": 0,
      "specialLoc": "Unpurchasable",
      "specialUrl": "https://stardewvalleywiki.com/Ancient_Seeds"
    },
    "growth": {
      "initial": 28,
      "regrow": 7
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 550,
      "jarType": "Jelly",
      "kegType": "Wine",
			"ages": true,
      "dehydratorType": "Dried Fruit"
    }
  },
  "cactusfruit": {
    "name": "Cactus Fruit",
    "url": "http://stardewvalleywiki.com/Cactus_Fruit",
    "img": "cactusfruit.png",
    "seeds": {
      "sell": 0,
      "pierre": 0,
      "joja": 0,
      "special": 150,
      "specialLoc": "Oasis",
      "specialUrl": "http://stardewvalleywiki.com/Oasis"
    },
    "growth": {
      "initial": 12,
      "regrow": 3
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 75,
      "jarType": "Jelly",
      "kegType": "Wine",
			"ages": true,
      "dehydratorType": "Dried Fruit"
    }
  },
  "strawberry": {
    "name": "Strawberry",
    "url": "http://stardewvalleywiki.com/Strawberry",
    "img": "strawberry.png",
    "seeds": {
      "sell": 0,
      "pierre": 0,
      "joja": 0,
      "special": 100,
      "specialLoc": "Egg Festival",
      "specialUrl": "http://stardewvalleywiki.com/Egg_Festival"
    },
    "growth": {
      "initial": 8,
      "regrow": 4
    },
    "produce": {
      "extra": 1,
      "extraPerc": 0.02,
      "price": 120,
      "jarType": "Jelly",
      "kegType": "Wine",
			"ages": true,
      "dehydratorType": "Dried Fruit"
    }
  },
  "springseeds": {
    "name": "Spring Seeds",
    "url": "http://stardewvalleywiki.com/Spring_Seeds",
    "img": "springseeds.png",
    "seeds": {
      "sell": 0,
      "pierre": 0,
      "joja": 0,
      "special": 1000,
      "specialLoc": "Travelling Cart",
      "specialUrl": "http://stardewvalleywiki.com/Travelling_Cart"
    },
    "growth": {
      "initial": 7,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      // (Wild Horseradish + Daffodil + Leek + Dandelion) / 4
      "price": (50 + 30 + 60 + 40) / 4
    },
    "isWildseed": true
  },
  "summerseeds": {
    "name": "Summer Seeds",
    "url": "http://stardewvalleywiki.com/Summer_Seeds",
    "img": "summerseeds.png",
    "seeds": {
      "sell": 0,
      "pierre": 0,
      "joja": 0,
      "special": 1000,
      "specialLoc": "Travelling Cart",
      "specialUrl": "http://stardewvalleywiki.com/Travelling_Cart"
    },
    "growth": {
      "initial": 7,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      // (Spice Berry + Grape + Sweet Pea) / 3
      "price": (80 + 80 + 50) / 3,
      "jarType": "Jelly",
      "kegType": "Wine",
      "ages": true
    },
    "isWildseed": true
  },
  "fallseeds": {
    "name": "Fall Seeds",
    "url": "http://stardewvalleywiki.com/Fall_Seeds",
    "img": "fallseeds.png",
    "seeds": {
      "sell": 0,
      "pierre": 0,
      "joja": 0,
      "special": 1000,
      "specialLoc": "Travelling Cart",
      "specialUrl": "http://stardewvalleywiki.com/Travelling_Cart"
    },
    "growth": {
      "initial": 7,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      // (Blackberry + Common Mushroom + Hazelnut + Wild Plum) / 4
      "price": (20 + 40 + 90 + 80) / 4,
      "jarType": "Jelly",
      "kegType": "Wine",
      "ages": true
    },
    "isWildseed": true
  },
  "winterseeds": {
    "name": "Winter Seeds",
    "url": "http://stardewvalleywiki.com/Winter_Seeds",
    "img": "winterseeds.png",
    "seeds": {
      "sell": 0,
      "pierre": 0,
      "joja": 0,
      "special": 1000,
      "specialLoc": "Travelling Cart",
      "specialUrl": "http://stardewvalleywiki.com/Travelling_Cart"
    },
    "growth": {
      "initial": 7,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      // (Crocus + Crystal Fruit + Snow Yam + Winter Root) / 4
      "price": (60 + 150 + 100 + 70) / 4,
      "jarType": "Jelly",
      "kegType": "Wine",
      "ages": true
    },
    "isWildseed": true
  },
  "paleberry": {
    "name": "Pale Berry",
    "url": "https://www.nexusmods.com/stardewvalley/mods/6626",
    "img": "paleberry.png",
    "mod": "lunna",
    "seeds": {
      "sell": 110,
      "pierre": 0,
      "joja": 0,
      "special": 110,
      "specialLoc": "Umuwi Vendor",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/6626"
    },
    "growth": {
      "initial": 9,
      "regrow": 6
    },
    "produce": {
      "extra": 3,
      "extraPerc": 0.81,
      "price": 100,
      "jarType": "Jelly",
      "kegType": "Wine",
      "ages": true,
      "dehydratorType": "Dried Fruit"
    }
  },
  "eggroot": {
    "name": "Eggroot",
    "url": "https://www.nexusmods.com/stardewvalley/mods/6626",
    "img": "eggroot.png",
    "mod": "lunna",
    "seeds": {
      "sell": 180,
      "pierre": 0,
      "joja": 0,
      "special": 180,
      "specialLoc": "Umuwi Vendor",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/6626"
    },
    "growth": {
      "initial": 14,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 255,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false
    }
  },
  "sourpotato": {
    "name": "Sour Potato",
    "url": "https://www.nexusmods.com/stardewvalley/mods/6626",
    "img": "sourpotato.png",
    "mod": "lunna",
    "seeds": {
      "sell": 70,
      "pierre": 0,
      "joja": 0,
      "special": 70,
      "specialLoc": "Umuwi Vendor",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/6626"
    },
    "growth": {
      "initial": 8,
      "regrow": 0
    },
    "produce": {
      "extra": 2,
      "extraPerc": 0.75,
      "price": 70,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false
    }
  },
  "thornpepper": {
    "name": "Thorn Pepper",
    "url": "https://www.nexusmods.com/stardewvalley/mods/6626",
    "img": "thornpepper.png",
    "mod": "lunna",
    "seeds": {
      "sell": 100,
      "pierre": 0,
      "joja": 0,
      "special": 100,
      "specialLoc": "Umuwi Vendor",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/6626"
    },
    "growth": {
      "initial": 11,
      "regrow": 6
    },
    "produce": {
      "extra": 2,
      "extraPerc": 0.75,
      "price": 50,
      "jarType": "Jelly",
      "kegType": "Wine",
      "ages": true,
      "dehydratorType": "Dried Fruit"
    }
  },
  "ghostcabbage": {
    "name": "Ghost Cabbage",
    "url": "https://www.nexusmods.com/stardewvalley/mods/6626",
    "img": "ghostcabbage.png",
    "mod": "lunna",
    "seeds": {
      "sell": 100,
      "pierre": 0,
      "joja": 0,
      "special": 100,
      "specialLoc": "Umuwi Vendor",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/6626"
    },
    "growth": {
      "initial": 8,
      "regrow": 0
    },
    "produce": {
      "extra": 1,
      "extraPerc": 0.43,
      "price": 200,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false
    }
  },
  "asparagus": {
    "name": "Asparagus",
    "url": "https://www.nexusmods.com/stardewvalley/mods/9949",
    "img": "asparagus.png",
    "mod": "plentiful",
    "seeds": {
      "sell": 45,
      "pierre": 0,
      "joja": 0,
      "special": 45,
      "specialLoc": "PH Stand",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/9949"
    },
    "growth": {
      "initial": 9,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 60,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false
    }
  },
  "basil": {
    "name": "Basil",
    "url": "https://www.nexusmods.com/stardewvalley/mods/9949",
    "img": "basil.png",
    "mod": "plentiful",
    "seeds": {
      "sell": 5,
      "pierre": 0,
      "joja": 0,
      "special": 5,
      "specialLoc": "PH Stand",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/9949"
    },
    "growth": {
      "initial": 4,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 12,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false
    }
  },
  "bellpepper": {
    "name": "Bell Pepper",
    "url": "https://www.nexusmods.com/stardewvalley/mods/9949",
    "img": "bellpepper.png",
    "mod": "plentiful",
    "seeds": {
      "sell": 45,
      "pierre": 0,
      "joja": 0,
      "special": 45,
      "specialLoc": "PH Stand",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/9949"
    },
    "growth": {
      "initial": 9,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 100,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false
    }
  },
  "ph_broccoli": {
    "name": "PH Broccoli",
    "url": "https://www.nexusmods.com/stardewvalley/mods/9949",
    "img": "ph_broccoli.png",
    "mod": "plentiful",
    "seeds": {
      "sell": 70,
      "pierre": 0,
      "joja": 0,
      "special": 70,
      "specialLoc": "PH Stand",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/9949"
    },
    "growth": {
      "initial": 12,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 170,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false
    }
  },
  "butternutsquash": {
    "name": "Butternut Squash",
    "url": "https://www.nexusmods.com/stardewvalley/mods/9949",
    "img": "butternutsquash.png",
    "mod": "plentiful",
    "seeds": {
      "sell": 90,
      "pierre": 0,
      "joja": 0,
      "special": 90,
      "specialLoc": "PH Stand",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/9949"
    },
    "growth": {
      "initial": 12,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 180,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false
    }
  },
  "ph_carrot": {
    "name": "PH Carrot",
    "url": "https://www.nexusmods.com/stardewvalley/mods/9949",
    "img": "ph_carrot.png",
    "mod": "plentiful",
    "seeds": {
      "sell": 25,
      "pierre": 0,
      "joja": 0,
      "special": 25,
      "specialLoc": "PH Stand",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/9949"
    },
    "growth": {
      "initial": 4,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 40,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false
    }
  },
  "chard": {
    "name": "Chard",
    "url": "https://www.nexusmods.com/stardewvalley/mods/9949",
    "img": "chard.png",
    "mod": "plentiful",
    "seeds": {
      "sell": 70,
      "pierre": 0,
      "joja": 0,
      "special": 70,
      "specialLoc": "PH Stand",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/9949"
    },
    "growth": {
      "initial": 9,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 156,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false
    }
  },
  "cucumber": {
    "name": "Cucumber",
    "url": "https://www.nexusmods.com/stardewvalley/mods/9949",
    "img": "cucumber.png",
    "mod": "plentiful",
    "seeds": {
      "sell": 90,
      "pierre": 0,
      "joja": 0,
      "special": 90,
      "specialLoc": "PH Stand",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/9949"
    },
    "growth": {
      "initial": 8,
      "regrow": 3
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 32,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false
    }
  },
  "currant": {
    "name": "Currant",
    "url": "https://www.nexusmods.com/stardewvalley/mods/9949",
    "img": "currant.png",
    "mod": "plentiful",
    "seeds": {
      "sell": 45,
      "pierre": 0,
      "joja": 0,
      "special": 45,
      "specialLoc": "PH Stand",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/9949"
    },
    "growth": {
      "initial": 8,
      "regrow": 2
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 18,
      "jarType": "Jelly",
      "kegType": "Wine",
      "ages": true,
      "dehydratorType": "Dried Fruit"
    }
  },
  "dragonfruit": {
    "name": "Dragon Fruit",
    "url": "https://www.nexusmods.com/stardewvalley/mods/9949",
    "img": "dragonfruit.png",
    "mod": "plentiful",
    "seeds": {
      "sell": 200,
      "pierre": 0,
      "joja": 0,
      "special": 200,
      "specialLoc": "PH Stand",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/9949"
    },
    "growth": {
      "initial": 17,
      "regrow": 6
    },
    "produce": {
      "extra": 4,
      "extraPerc": 0.89,
      "price": 110,
      "jarType": "Jelly",
      "kegType": "Wine",
      "extraPerLevel": 0.2,
      "ages": true,
      "dehydratorType": "Dried Fruit"
    }
  },
  "elderberry": {
    "name": "Elderberry",
    "url": "https://www.nexusmods.com/stardewvalley/mods/9949",
    "img": "elderberry.png",
    "mod": "plentiful",
    "seeds": {
      "sell": 35,
      "pierre": 0,
      "joja": 0,
      "special": 35,
      "specialLoc": "PH Stand",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/9949"
    },
    "growth": {
      "initial": 9,
      "regrow": 3
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 25,
      "jarType": "Jelly",
      "kegType": "Wine",
      "ages": true,
      "dehydratorType": "Dried Fruit"
    }
  },
  "fieldpea": {
    "name": "Field Pea",
    "url": "https://www.nexusmods.com/stardewvalley/mods/9949",
    "img": "fieldpea.png",
    "mod": "plentiful",
    "seeds": {
      "sell": 50,
      "pierre": 0,
      "joja": 0,
      "special": 50,
      "specialLoc": "PH Stand",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/9949"
    },
    "growth": {
      "initial": 7,
      "regrow": 4
    },
    "produce": {
      "extra": 2,
      "extraPerc": 0.71,
      "price": 20,
      "jarType": "Pickles",
      "kegType": "Juice",
      "extraPerLevel": 0.2,
      "ages": false
    }
  },
  "huckleberry": {
    "name": "Huckleberry",
    "url": "https://www.nexusmods.com/stardewvalley/mods/9949",
    "img": "huckleberry.png",
    "mod": "plentiful",
    "seeds": {
      "sell": 150,
      "pierre": 0,
      "joja": 0,
      "special": 150,
      "specialLoc": "PH Stand",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/9949"
    },
    "growth": {
      "initial": 7,
      "regrow": 3
    },
    "produce": {
      "extra": 4,
      "extraPerc": 0.78,
      "price": 70,
      "jarType": "Jelly",
      "kegType": "Wine",
      "extraPerLevel": 0.2,
      "ages": true,
      "dehydratorType": "Dried Fruit"
    }
  },
  "lentil": {
    "name": "Lentil",
    "url": "https://www.nexusmods.com/stardewvalley/mods/9949",
    "img": "lentil.png",
    "mod": "plentiful",
    "seeds": {
      "sell": 34,
      "pierre": 0,
      "joja": 0,
      "special": 34,
      "specialLoc": "PH Stand",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/9949"
    },
    "growth": {
      "initial": 6,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 48,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false
    }
  },
  "lettuce": {
    "name": "Lettuce",
    "url": "https://www.nexusmods.com/stardewvalley/mods/9949",
    "img": "lettuce.png",
    "mod": "plentiful",
    "seeds": {
      "sell": 80,
      "pierre": 0,
      "joja": 0,
      "special": 80,
      "specialLoc": "PH Stand",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/9949"
    },
    "growth": {
      "initial": 10,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 180,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false
    }
  },
  "ph_onion": {
    "name": "PH Onion",
    "url": "https://www.nexusmods.com/stardewvalley/mods/9949",
    "img": "ph_onion.png",
    "mod": "plentiful",
    "seeds": {
      "sell": 40,
      "pierre": 0,
      "joja": 0,
      "special": 40,
      "specialLoc": "PH Stand",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/9949"
    },
    "growth": {
      "initial": 8,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 56,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false
    }
  },
  "parsley": {
    "name": "Parsley",
    "url": "https://www.nexusmods.com/stardewvalley/mods/9949",
    "img": "parsley.png",
    "mod": "plentiful",
    "seeds": {
      "sell": 8,
      "pierre": 0,
      "joja": 0,
      "special": 8,
      "specialLoc": "PH Stand",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/9949"
    },
    "growth": {
      "initial": 4,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 16,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false
    }
  },
  "peanut": {
    "name": "Peanut",
    "url": "https://www.nexusmods.com/stardewvalley/mods/9949",
    "img": "peanut.png",
    "mod": "plentiful",
    "seeds": {
      "sell": 75,
      "pierre": 0,
      "joja": 0,
      "special": 75,
      "specialLoc": "PH Stand",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/9949"
    },
    "growth": {
      "initial": 8,
      "regrow": 0
    },
    "produce": {
      "extra": 3,
      "extraPerc": 0.7,
      "price": 50,
      "extraPerLevel": 0.2
    }
  },
  "quince": {
    "name": "Quince",
    "url": "https://www.nexusmods.com/stardewvalley/mods/9949",
    "img": "quince.png",
    "mod": "plentiful",
    "seeds": {
      "sell": 80,
      "pierre": 0,
      "joja": 0,
      "special": 80,
      "specialLoc": "PH Stand",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/9949"
    },
    "growth": {
      "initial": 9,
      "regrow": 3
    },
    "produce": {
      "extra": 2,
      "extraPerc": 0.63,
      "price": 52,
      "jarType": "Jelly",
      "kegType": "Wine",
      "extraPerLevel": 0.2,
      "ages": true,
      "dehydratorType": "Dried Fruit"
    }
  },
  "raspberry": {
    "name": "Raspberry",
    "url": "https://www.nexusmods.com/stardewvalley/mods/9949",
    "img": "raspberry.png",
    "mod": "plentiful",
    "seeds": {
      "sell": 40,
      "pierre": 0,
      "joja": 0,
      "special": 40,
      "specialLoc": "PH Stand",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/9949"
    },
    "growth": {
      "initial": 7,
      "regrow": 3
    },
    "produce": {
      "extra": 4,
      "extraPerc": 0.75,
      "price": 15,
      "jarType": "Jelly",
      "kegType": "Wine",
      "extraPerLevel": 0.2,
      "ages": true,
      "dehydratorType": "Dried Fruit"
    }
  },
  "silvergourd": {
    "name": "Silver Gourd",
    "url": "https://www.nexusmods.com/stardewvalley/mods/9949",
    "img": "silvergourd.png",
    "mod": "plentiful",
    "seeds": {
      "sell": 92,
      "pierre": 0,
      "joja": 0,
      "special": 92,
      "specialLoc": "PH Stand",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/9949"
    },
    "growth": {
      "initial": 13,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 193,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false
    }
  },
  "soy": {
    "name": "Soy",
    "url": "https://www.nexusmods.com/stardewvalley/mods/9949",
    "img": "soy.png",
    "mod": "plentiful",
    "seeds": {
      "sell": 64,
      "pierre": 0,
      "joja": 0,
      "special": 64,
      "specialLoc": "PH Stand",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/9949"
    },
    "growth": {
      "initial": 5,
      "regrow": 2
    },
    "produce": {
      "extra": 2,
      "extraPerc": 0.63,
      "price": 32,
      "jarType": "Pickles",
      "kegType": "Juice",
      "extraPerLevel": 0.2,
      "ages": false
    }
  },
  "sweetpotato": {
    "name": "Sweet Potato",
    "url": "https://www.nexusmods.com/stardewvalley/mods/9949",
    "img": "sweetpotato.png",
    "mod": "plentiful",
    "seeds": {
      "sell": 20,
      "pierre": 0,
      "joja": 0,
      "special": 20,
      "specialLoc": "PH Stand",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/9949"
    },
    "growth": {
      "initial": 6,
      "regrow": 0
    },
    "produce": {
      "extra": 2,
      "extraPerc": 0.71,
      "price": 44,
      "jarType": "Pickles",
      "kegType": "Juice",
      "extraPerLevel": 0.2,
      "ages": false
    }
  },
  "watermelon": {
    "name": "Watermelon",
    "url": "https://www.nexusmods.com/stardewvalley/mods/9949",
    "img": "watermelon.png",
    "mod": "plentiful",
    "seeds": {
      "sell": 95,
      "pierre": 0,
      "joja": 0,
      "special": 95,
      "specialLoc": "PH Stand",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/9949"
    },
    "growth": {
      "initial": 12,
      "regrow": 5
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 135,
      "jarType": "Jelly",
      "kegType": "Wine",
      "ages": true,
      "dehydratorType": "Dried Fruit"
    }
  },
  "loc_carrot": {
    "name": "LoC Carrot",
    "url": "https://www.nexusmods.com/stardewvalley/mods/6830",
    "img": "loc_carrot.png",
    "mod": "cooking",
    "seeds": {
      "sell": 25,
      "pierre": 0,
      "joja": 0,
      "special": 25,
      "specialLoc": "Pierre",
      "specialUrl": ""
    },
    "growth": {
      "initial": 4,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 40,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false
    }
  },
  "loc_onion": {
    "name": "LoC Onion",
    "url": "https://www.nexusmods.com/stardewvalley/mods/6830",
    "img": "loc_onion.png",
    "mod": "cooking",
    "seeds": {
      "sell": 45,
      "pierre": 0,
      "joja": 0,
      "special": 45,
      "specialLoc": "Pierre",
      "specialUrl": ""
    },
    "growth": {
      "initial": 4,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 50,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false
    }
  },
  "cabbage": {
    "name": "Cabbage",
    "url": "https://www.nexusmods.com/stardewvalley/mods/6830",
    "img": "cabbage.png",
    "mod": "cooking",
    "seeds": {
      "sell": 80,
      "pierre": 0,
      "joja": 0,
      "special": 80,
      "specialLoc": "Pierre",
      "specialUrl": ""
    },
    "growth": {
      "initial": 9,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 145,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false
    }
  },
  "voidroot": {
    "name": "Void Root",
    "url": "https://stardew-valley-expanded.fandom.com/wiki/Void_Root",
    "img": "voidroot.png",
    "mod": "sve",
    "seeds": {
      "sell": 0,
      "pierre": 0,
      "joja": 0,
      "special": 0,
      "specialLoc": "Monster Drop",
      "specialUrl": ""
    },
    "growth": {
      "initial": 8,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 235,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false
    }
  },
  "monstermushroom": {
    "name": "Monster Mushroom",
    "url": "https://stardew-valley-expanded.fandom.com/wiki/Monster_Mushroom",
    "img": "monstermushroom.png",
    "mod": "sve",
    "seeds": {
      "sell": 0,
      "pierre": 0,
      "joja": 0,
      "special": 0,
      "specialLoc": "Monster Drop",
      "specialUrl": ""
    },
    "growth": {
      "initial": 13,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 850,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false
    }
  },
  "monsterfruit": {
    "name": "Monster Fruit",
    "url": "https://stardew-valley-expanded.fandom.com/wiki/Monster_Fruit",
    "img": "monsterfruit.png",
    "mod": "sve",
    "seeds": {
      "sell": 0,
      "pierre": 0,
      "joja": 0,
      "special": 0,
      "specialLoc": "Monster Drop",
      "specialUrl": ""
    },
    "growth": {
      "initial": 25,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 1525,
      "jarType": "Jelly",
      "kegType": "Wine",
      "ages": true,
      "dehydratorType": "Dried Fruit"
    }
  },
  "ancientfiber": {
    "name": "Ancient Fiber",
    "url": "https://stardew-valley-expanded.fandom.com/wiki/Ancient_Fiber",
    "img": "ancientfiber.png",
    "mod": "sve",
    "seeds": {
      "sell": 0,
      "pierre": 0,
      "joja": 0,
      "special": 0,
      "specialLoc": "Artifact Spots in Secret Woods",
      "specialUrl": ""
    },
    "growth": {
      "initial": 12,
      "regrow": 0
    },
    "produce": {
      "extra": 2,
      "extraPerc": 1,
      "price": 145,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false
    }
  },
  "slimeberry": {
    "name": "Slime Berry",
    "url": "https://stardew-valley-expanded.fandom.com/wiki/Slime_Berry",
    "img": "slimeberry.png",
    "mod": "sve",
    "seeds": {
      "sell": 0,
      "pierre": 0,
      "joja": 0,
      "special": 0,
      "specialLoc": "Monster Drop",
      "specialUrl": ""
    },
    "growth": {
      "initial": 13,
      "regrow": 4
    },
    "produce": {
      "extra": 2,
      "extraPerc": 0.56,
      "price": 65,
      "jarType": "Jelly",
      "kegType": "Wine",
      "ages": true,
      "dehydratorType": "Dried Fruit"
    }
  },
  "salalberry": {
    "name": "Salal Berry",
    "url": "https://stardew-valley-expanded.fandom.com/wiki/Salal_Berry",
    "img": "salalberry.png",
    "mod": "sve",
    "seeds": {
      "sell": 0,
      "pierre": 0,
      "joja": 0,
      "special": 0,
      "specialLoc": "Artifact Spots in Secret Woods",
      "specialUrl": ""
    },
    "growth": {
      "initial": 13,
      "regrow": 4
    },
    "produce": {
      "extra": 2,
      "extraPerc": 1,
      "price": 75,
      "jarType": "Jelly",
      "kegType": "Wine",
      "ages": true,
      "dehydratorType": "Dried Fruit"
    }
  },
  "jojaveggie": {
    "name": "Joja Veggie",
    "url": "https://stardew-valley-expanded.fandom.com/wiki/Joja_Veggie",
    "img": "jojaveggie.png",
    "mod": "sve",
    "seeds": {
      "sell": 200,
      "pierre": 0,
      "joja": 0,
      "special": 600,
      "specialLoc": "Joja Emporium in SVE",
      "specialUrl": ""
    },
    "growth": {
      "initial": 13,
      "regrow": 0
    },
    "produce": {
      "extra": 1,
      "extraPerc": 0.11,
      "price": 1140,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false
    }
  },
  "jojaberry": {
    "name": "Joja Berry",
    "url": "https://stardew-valley-expanded.fandom.com/wiki/Joja_Berry",
    "img": "jojaberry.png",
    "mod": "sve",
    "seeds": {
      "sell": 1000,
      "pierre": 0,
      "joja": 0,
      "special": 6500,
      "specialLoc": "Joja Emporium in SVE",
      "specialUrl": ""
    },
    "growth": {
      "initial": 25,
      "regrow": 4
    },
    "produce": {
      "extra": 1,
      "extraPerc": 0.18,
      "price": 650,
      "jarType": "Jelly",
      "kegType": "Wine",
      "ages": true,
      "dehydratorType": "Dried Fruit"
    }
  },
  "birdofparadise": {
    "name": "Bird of Paradise",
    "url": "https://www.nexusmods.com/stardewvalley/mods/5787",
    "img": "birdofparadise.png",
    "mod": "eastscarp",
    "seeds": {
      "sell": 125,
      "pierre": 0,
      "joja": 0,
      "special": 200,
      "specialLoc": "Aideen's Flower Shop",
      "specialUrl": "https://eastscarp.fandom.com/wiki/Bird_of_Paradise_Flower"
    },
    "growth": {
      "initial": 12,
      "regrow": 8
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 200
    }
  },
  "serruria": {
    "name": "Serruria",
    "url": "https://www.nexusmods.com/stardewvalley/mods/5787",
    "img": "serruria.png",
    "mod": "eastscarp",
    "seeds": {
      "sell": 125,
      "pierre": 0,
      "joja": 0,
      "special": 200,
      "specialLoc": "Aideen's Flower Shop",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/5787"
    },
    "growth": {
      "initial": 14,
      "regrow": 14
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 300
    }
  },
  "moonflower": {
    "name": "Moonflower",
    "url": "https://www.nexusmods.com/stardewvalley/mods/5787",
    "img": "moonflower.png",
    "mod": "eastscarp",
    "seeds": {
      "sell": 125,
      "pierre": 0,
      "joja": 0,
      "special": 0,
      "specialLoc": "Gift from Leximonster",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/5787"
    },
    "growth": {
      "initial": 28,
      "regrow": 56
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 2500
    }
  },
  "azurechrysanthemum": {
    "name": "Azure Chrysanthemum",
    "url": "https://www.nexusmods.com/stardewvalley/mods/5787",
    "img": "azurechrysanthemum.png",
    "mod": "eastscarp",
    "seeds": {
      "sell": 125,
      "pierre": 0,
      "joja": 0,
      "special": 200,
      "specialLoc": "Aideen's Flower Shop",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/5787"
    },
    "growth": {
      "initial": 10,
      "regrow": 13
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 250
    }
  },
  "arfaj": {
    "name": "Arfaj",
    "url": "https://www.nexusmods.com/stardewvalley/mods/11111",
    "img": "arfaj.png",
    "mod": "sunberry",
    "seeds": {
      "sell": 50,
      "pierre": 0,
      "joja": 0,
      "special": 50,
      "specialLoc": "Jumana's Shop",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/11111"
    },
    "growth": {
      "initial": 12,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 100
    }
  },
  "coffeeblossom": {
    "name": "Coffee Blossom",
    "url": "https://www.nexusmods.com/stardewvalley/mods/11111",
    "img": "coffeeblossom.png",
    "mod": "sunberry",
    "seeds": {
      "sell": 20,
      "pierre": 0,
      "joja": 0,
      "special": 20,
      "specialLoc": "Jumana's Shop",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/11111"
    },
    "growth": {
      "initial": 8,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 100
    }
  },
  "hyacinth": {
    "name": "Hyacinth",
    "url": "https://www.nexusmods.com/stardewvalley/mods/11111",
    "img": "hyacinth.png",
    "mod": "sunberry",
    "seeds": {
      "sell": 30,
      "pierre": 0,
      "joja": 0,
      "special": 30,
      "specialLoc": "Jumana's Shop",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/11111"
    },
    "growth": {
      "initial": 9,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 110
    }
  },
  "speedwell": {
    "name": "Speedwell",
    "url": "https://www.nexusmods.com/stardewvalley/mods/11111",
    "img": "speedwell.png",
    "mod": "sunberry",
    "seeds": {
      "sell": 30,
      "pierre": 0,
      "joja": 0,
      "special": 30,
      "specialLoc": "Jumana's Shop",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/11111"
    },
    "growth": {
      "initial": 7,
      "regrow": 0
    },
    "produce": {
      "extra": 1,
      "extraPerc": 0.5,
      "price": 95
    }
  },
  "callalilies": {
    "name": "Calla Lilies",
    "url": "https://www.nexusmods.com/stardewvalley/mods/11111",
    "img": "callalilies.png",
    "mod": "sunberry",
    "seeds": {
      "sell": 20,
      "pierre": 0,
      "joja": 0,
      "special": 20,
      "specialLoc": "Jumana's Shop",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/11111"
    },
    "growth": {
      "initial": 8,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 90
    }
  },
  "sunberries": {
    "name": "Sunberries",
    "url": "https://www.nexusmods.com/stardewvalley/mods/11111",
    "img": "sunberries.png",
    "mod": "sunberry",
    "seeds": {
      "sell": 60,
      "pierre": 0,
      "joja": 0,
      "special": 110,
      "specialLoc": "Ari's Market",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/11111"
    },
    "growth": {
      "initial": 10,
      "regrow": 3
    },
    "produce": {
      "extra": 1,
      "extraPerc": 1,
      "price": 110,
      "jarType": "Jelly",
      "kegType": "Wine",
      "ages": true,
      "dehydratorType": "Dried Fruit"
    }
  },
  "royalanemone": {
    "name": "Royal Anemone",
    "url": "https://www.nexusmods.com/stardewvalley/mods/11111",
    "img": "royalanemone.png",
    "mod": "sunberry",
    "seeds": {
      "sell": 40,
      "pierre": 0,
      "joja": 0,
      "special": 40,
      "specialLoc": "Jumana's Shop",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/11111"
    },
    "growth": {
      "initial": 10,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 80
    }
  },
  "wildmustard": {
    "name": "Wild Mustard",
    "url": "https://www.nexusmods.com/stardewvalley/mods/11111",
    "img": "wildmustard.png",
    "mod": "sunberry",
    "seeds": {
      "sell": 40,
      "pierre": 0,
      "joja": 0,
      "special": 40,
      "specialLoc": "Jumana's Shop",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/11111"
    },
    "growth": {
      "initial": 7,
      "regrow": 0
    },
    "produce": {
      "extra": 1,
      "extraPerc": 0.5,
      "price": 120
    }
  },
  "cyclamen": {
    "name": "Cyclamen",
    "url": "https://www.nexusmods.com/stardewvalley/mods/11111",
    "img": "cyclamen.png",
    "mod": "sunberry",
    "seeds": {
      "sell": 30,
      "pierre": 0,
      "joja": 0,
      "special": 30,
      "specialLoc": "Jumana's Shop",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/11111"
    },
    "growth": {
      "initial": 9,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 150
    }
  },
  "lunarbean": {
    "name": "Lunar Bean",
    "url": "https://www.nexusmods.com/stardewvalley/mods/11111",
    "img": "lunarbean.png",
    "mod": "sunberry",
    "seeds": {
      "sell": 80,
      "pierre": 0,
      "joja": 0,
      "special": 50,
      "specialLoc": "Moonberry Shop (1 Moonberry)",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/11111"
    },
    "growth": {
      "initial": 22,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 300,
      "keg": 450,
      "kegType": "Lunar Bean Juice",
      "ages": false
    }
  },
  "goldensunberry": {
    "name": "Golden Sunberry",
    "url": "https://www.nexusmods.com/stardewvalley/mods/11111",
    "img": "goldensunberry.png",
    "mod": "sunberry",
    "seeds": {
      "sell": 150,
      "pierre": 0,
      "joja": 0,
      "special": 0,
      "specialLoc": "Seed Maker",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/11111"
    },
    "growth": {
      "initial": 35,
      "regrow": 7
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 750,
      "jarType": "Jelly",
      "kegType": "Wine",
      "ages": true,
      "dehydratorType": "Dried Fruit",
      "extraPerLevel": 0.2
    }
  },
  "sve_cucumber": {
    "name": "SVE Cucumber",
    "url": "https://www.nexusmods.com/stardewvalley/mods/3753",
    "img": "sve_cucumber.png",
    "mod": "sve",
    "seeds": {
      "sell": 75,
      "pierre": 75,
      "joja": 135,
      "special": 0,
      "specialLoc": "",
      "specialUrl": ""
    },
    "growth": {
      "initial": 12,
      "regrow": 2
    },
    "produce": {
      "extra": 2,
      "extraPerc": 0.88,
      "price": 35,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false
    }
  },
  "sve_butternutsquash": {
    "name": "SVE Butternut Squash",
    "url": "https://www.nexusmods.com/stardewvalley/mods/3753",
    "img": "sve_butternutsquash.png",
    "mod": "sve",
    "seeds": {
      "sell": 30,
      "pierre": 30,
      "joja": 54,
      "special": 0,
      "specialLoc": "",
      "specialUrl": ""
    },
    "growth": {
      "initial": 12,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 200,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false
    }
  },
  "sve_sweetpotato": {
    "name": "SVE Sweet Potato",
    "url": "https://www.nexusmods.com/stardewvalley/mods/3753",
    "img": "sve_sweetpotato.png",
    "mod": "sve",
    "seeds": {
      "sell": 45,
      "pierre": 45,
      "joja": 81,
      "special": 0,
      "specialLoc": "",
      "specialUrl": ""
    },
    "growth": {
      "initial": 12,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 280,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false
    }
  },
  "goldcarrot": {
    "name": "Gold Carrot",
    "url": "https://www.nexusmods.com/stardewvalley/mods/3753",
    "img": "goldcarrot.png",
    "mod": "sve",
    "seeds": {
      "sell": 300,
      "pierre": 0,
      "joja": 0,
      "special": 750,
      "specialLoc": "Desert Trader (3 Gold Bars)",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/3753"
    },
    "growth": {
      "initial": 6,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 1000,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false
    }
  },
  "puckerwort": {
    "name": "Puckerwort",
    "url": "https://www.nexusmods.com/stardewvalley/mods/5787",
    "img": "puckerwort.png",
    "mod": "eastscarp",
    "seeds": {
      "sell": 20,
      "pierre": 0,
      "joja": 0,
      "special": 40,
      "specialLoc": "Jessie's Seed Shop",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/5787"
    },
    "growth": {
      "initial": 5,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 50,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false,
      "extraPerLevel": 0.1
    }
  },
  "bitebackmelon": {
    "name": "Biteback Melon",
    "url": "https://www.nexusmods.com/stardewvalley/mods/5787",
    "img": "bitebackmelon.png",
    "mod": "eastscarp",
    "seeds": {
      "sell": 70,
      "pierre": 0,
      "joja": 0,
      "special": 140,
      "specialLoc": "Jessie's Seed Shop",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/5787"
    },
    "growth": {
      "initial": 9,
      "regrow": 3
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 120,
      "jarType": "Jelly",
      "kegType": "Wine",
      "ages": true,
      "dehydratorType": "Dried Fruit",
      "extraPerLevel": 0.1
    }
  },
  "cuccaroot": {
    "name": "Cuccaroot",
    "url": "https://www.nexusmods.com/stardewvalley/mods/5787",
    "img": "cuccaroot.png",
    "mod": "eastscarp",
    "seeds": {
      "sell": 30,
      "pierre": 0,
      "joja": 0,
      "special": 60,
      "specialLoc": "Jessie's Seed Shop",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/5787"
    },
    "growth": {
      "initial": 8,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 75,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false,
      "extraPerLevel": 0.1
    }
  },
  "frostberry": {
    "name": "Frost Berry",
    "url": "https://www.nexusmods.com/stardewvalley/mods/5787",
    "img": "frostberry.png",
    "mod": "eastscarp",
    "seeds": {
      "sell": 75,
      "pierre": 0,
      "joja": 0,
      "special": 150,
      "specialLoc": "Jessie's Seed Shop",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/5787"
    },
    "growth": {
      "initial": 7,
      "regrow": 4
    },
    "produce": {
      "extra": 2,
      "extraPerc": 1,
      "price": 50,
      "jarType": "Jelly",
      "kegType": "Wine",
      "ages": true,
      "dehydratorType": "Dried Fruit",
      "extraPerLevel": 0.1
    }
  },
  "buttertuff": {
    "name": "ButterTuff",
    "url": "https://www.nexusmods.com/stardewvalley/mods/5787",
    "img": "buttertuff.png",
    "mod": "eastscarp",
    "seeds": {
      "sell": 40,
      "pierre": 0,
      "joja": 0,
      "special": 80,
      "specialLoc": "Jessie's Seed Shop",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/5787"
    },
    "growth": {
      "initial": 6,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 75,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false,
      "extraPerLevel": 0.2
    }
  },
  "fairycap": {
    "name": "Fairy Cap",
    "url": "https://www.nexusmods.com/stardewvalley/mods/5787",
    "img": "fairycap.png",
    "mod": "eastscarp",
    "seeds": {
      "sell": 60,
      "pierre": 0,
      "joja": 0,
      "special": 120,
      "specialLoc": "Jessie's Seed Shop",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/5787"
    },
    "growth": {
      "initial": 8,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 90,
      "jarType": "Jelly",
      "kegType": "Wine",
      "ages": true,
      "dehydratorType": "Dried Fruit",
      "extraPerLevel": 0.2
    }
  },
  "paneeki": {
    "name": "Paneeki",
    "url": "https://www.nexusmods.com/stardewvalley/mods/5787",
    "img": "paneeki.png",
    "mod": "eastscarp",
    "seeds": {
      "sell": 100,
      "pierre": 0,
      "joja": 0,
      "special": 200,
      "specialLoc": "Jessie's Seed Shop",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/5787"
    },
    "growth": {
      "initial": 7,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 170,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false,
      "extraPerLevel": 0.2
    }
  },
  "zinfazu": {
    "name": "Zinfazu",
    "url": "https://www.nexusmods.com/stardewvalley/mods/5787",
    "img": "zinfazu.png",
    "mod": "eastscarp",
    "seeds": {
      "sell": 200,
      "pierre": 0,
      "joja": 0,
      "special": 400,
      "specialLoc": "Jessie's Seed Shop",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/5787"
    },
    "growth": {
      "initial": 10,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 400,
      "jarType": "Jelly",
      "kegType": "Wine",
      "ages": true,
      "dehydratorType": "Dried Fruit",
      "extraPerLevel": 0.1
    }
  },
  "yohofruit": {
    "name": "Yoho Fruit",
    "url": "https://www.nexusmods.com/stardewvalley/mods/5787",
    "img": "yohofruit.png",
    "mod": "eastscarp",
    "seeds": {
      "sell": 20,
      "pierre": 0,
      "joja": 0,
      "special": 40,
      "specialLoc": "Jessie's Seed Shop",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/5787"
    },
    "growth": {
      "initial": 5,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 45,
      "jarType": "Jelly",
      "kegType": "Wine",
      "ages": true,
      "dehydratorType": "Dried Fruit",
      "extraPerLevel": 0.2
    }
  },
  "deepcavefruit": {
    "name": "Deep Cave Fruit",
    "url": "https://www.nexusmods.com/stardewvalley/mods/5787",
    "img": "deepcavefruit.png",
    "mod": "eastscarp",
    "seeds": {
      "sell": 100,
      "pierre": 0,
      "joja": 0,
      "special": 200,
      "specialLoc": "Jessie's Seed Shop",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/5787"
    },
    "growth": {
      "initial": 15,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 175,
      "jarType": "Jelly",
      "kegType": "Wine",
      "ages": true,
      "dehydratorType": "Dried Fruit",
      "extraPerLevel": 0.2
    }
  },
  "firepepper": {
    "name": "Fire Pepper",
    "url": "https://www.nexusmods.com/stardewvalley/mods/5787",
    "img": "firepepper.png",
    "mod": "eastscarp",
    "seeds": {
      "sell": 175,
      "pierre": 0,
      "joja": 0,
      "special": 350,
      "specialLoc": "Jessie's Seed Shop",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/5787"
    },
    "growth": {
      "initial": 10,
      "regrow": 7
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 175,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false,
      "extraPerLevel": 0.2
    }
  },
  "chocofruit": {
    "name": "Chocofruit",
    "url": "https://www.nexusmods.com/stardewvalley/mods/5787",
    "img": "chocofruit.png",
    "mod": "eastscarp",
    "seeds": {
      "sell": 50,
      "pierre": 0,
      "joja": 0,
      "special": 100,
      "specialLoc": "Jessie's Seed Shop",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/5787"
    },
    "growth": {
      "initial": 6,
      "regrow": 4
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 70,
      "jarType": "Jelly",
      "kegType": "Wine",
      "ages": true,
      "dehydratorType": "Dried Fruit",
      "extraPerLevel": 0.2
    }
  },
  "caveflower": {
    "name": "Cave Flower",
    "url": "https://www.nexusmods.com/stardewvalley/mods/5787",
    "img": "caveflower.png",
    "mod": "eastscarp",
    "seeds": {
      "sell": 80,
      "pierre": 0,
      "joja": 0,
      "special": 50,
      "specialLoc": "Aideen's Flower Shop",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/5787"
    },
    "growth": {
      "initial": 11,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 150,
      "extraPerLevel": 0.2
    }
  },
  "giggleficusroot": {
    "name": "Giggle Ficus Root",
    "url": "https://www.nexusmods.com/stardewvalley/mods/5787",
    "img": "giggleficusroot.png",
    "mod": "eastscarp",
    "seeds": {
      "sell": 80,
      "pierre": 0,
      "joja": 0,
      "special": 0,
      "specialLoc": "Artifact Spots in East Scarp",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/5787"
    },
    "growth": {
      "initial": 8,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 175,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false,
      "extraPerLevel": 0.2
    }
  },
  "ancientamaranth": {
    "name": "Ancient Amaranth",
    "url": "https://www.nexusmods.com/stardewvalley/mods/12369",
    "img": "ancientamaranth.png",
    "mod": "sns",
    "seeds": {
      "sell": 2,
      "pierre": 0,
      "joja": 0,
      "special": 2,
      "specialLoc": "Hector's Shop, Violet Moon Faire",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/12369"
    },
    "growth": {
      "initial": 7,
      "regrow": 0
    },
    "produce": {
      "extra": 1,
      "extraPerc": 0.53,
      "price": 160,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false
    }
  },
  "ancientepiphyticfern": {
    "name": "Ancient Epiphytic Fern",
    "url": "https://www.nexusmods.com/stardewvalley/mods/12369",
    "img": "ancientepiphyticfern.png",
    "mod": "sns",
    "seeds": {
      "sell": 2,
      "pierre": 0,
      "joja": 0,
      "special": 2,
      "specialLoc": "Hector's Shop, Violet Moon Faire",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/12369"
    },
    "growth": {
      "initial": 14,
      "regrow": 3
    },
    "produce": {
      "extra": 1,
      "extraPerc": 0.03,
      "price": 300,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false
    }
  },
  "glowingpolyporemushrooms": {
    "name": "Ancient Polypore Mushroom",
    "url": "https://www.nexusmods.com/stardewvalley/mods/12369",
    "img": "glowingpolyporemushrooms.png",
    "mod": "sns",
    "seeds": {
      "sell": 2,
      "pierre": 0,
      "joja": 0,
      "special": 2,
      "specialLoc": "Hector's Shop, Violet Moon Faire",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/12369"
    },
    "growth": {
      "initial": 28,
      "regrow": 3
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 300,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false
    }
  },
  "ancientwildfairyrose": {
    "name": "Ancient Wild Fairy Rose",
    "url": "https://www.nexusmods.com/stardewvalley/mods/12369",
    "img": "ancientwildfairyrose.png",
    "mod": "sns",
    "seeds": {
      "sell": 2,
      "pierre": 0,
      "joja": 0,
      "special": 2,
      "specialLoc": "Hector's Shop, Violet Moon Faire",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/12369"
    },
    "growth": {
      "initial": 28,
      "regrow": 3
    },
    "produce": {
      "extra": 2,
      "extraPerc": 0.5,
      "price": 345
    }
  },
  "ancientelderberry": {
    "name": "Ancient Elderberry",
    "url": "https://www.nexusmods.com/stardewvalley/mods/12369",
    "img": "ancientelderberry.png",
    "mod": "sns",
    "seeds": {
      "sell": 2,
      "pierre": 0,
      "joja": 0,
      "special": 2,
      "specialLoc": "Hector's Shop, Violet Moon Faire",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/12369"
    },
    "growth": {
      "initial": 10,
      "regrow": 3
    },
    "produce": {
      "extra": 2,
      "extraPerc": 0.52,
      "price": 110,
      "jarType": "Jelly",
      "kegType": "Wine",
      "ages": true,
      "dehydratorType": "Dried Fruit"
    }
  },
  "ancientbottlegourd": {
    "name": "Ancient Bottle Gourd",
    "url": "https://www.nexusmods.com/stardewvalley/mods/12369",
    "img": "ancientbottlegourd.png",
    "mod": "sns",
    "seeds": {
      "sell": 2,
      "pierre": 0,
      "joja": 0,
      "special": 2,
      "specialLoc": "Hector's Shop, Violet Moon Faire",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/12369"
    },
    "growth": {
      "initial": 12,
      "regrow": 0
    },
    "produce": {
      "extra": 1,
      "extraPerc": 0.53,
      "price": 220,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false
    }
  },
  "ancientgiantappleberry": {
    "name": "Ancient Giant Appleberry",
    "url": "https://www.nexusmods.com/stardewvalley/mods/12369",
    "img": "ancientgiantappleberry.png",
    "mod": "sns",
    "seeds": {
      "sell": 2,
      "pierre": 0,
      "joja": 0,
      "special": 2,
      "specialLoc": "Hector's Shop, Violet Moon Faire",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/12369"
    },
    "growth": {
      "initial": 10,
      "regrow": 0
    },
    "produce": {
      "extra": 1,
      "extraPerc": 0.53,
      "price": 275,
      "jarType": "Jelly",
      "kegType": "Wine",
      "ages": true,
      "dehydratorType": "Dried Fruit"
    }
  },
  "ancientazuredetura": {
    "name": "Ancient Azure Detura Flower",
    "url": "https://www.nexusmods.com/stardewvalley/mods/12369",
    "img": "ancientazuredetura.png",
    "mod": "sns",
    "seeds": {
      "sell": 2,
      "pierre": 0,
      "joja": 0,
      "special": 2,
      "specialLoc": "Hector's Shop, Violet Moon Faire",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/12369"
    },
    "growth": {
      "initial": 8,
      "regrow": 0
    },
    "produce": {
      "extra": 1,
      "extraPerc": 0.5,
      "price": 160
    }
  },
  "ancientsweettealeaves": {
    "name": "Ancient Sweet Tea Leaves",
    "url": "https://www.nexusmods.com/stardewvalley/mods/12369",
    "img": "ancientsweettealeaves.png",
    "mod": "sns",
    "seeds": {
      "sell": 2,
      "pierre": 0,
      "joja": 0,
      "special": 2,
      "specialLoc": "Hector's Shop, Violet Moon Faire",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/12369"
    },
    "growth": {
      "initial": 13,
      "regrow": 4
    },
    "produce": {
      "extra": 2,
      "extraPerc": 0.5,
      "price": 350
    }
  },
  "mandrakeroot": {
    "name": "Mandrake Root",
    "url": "https://www.nexusmods.com/stardewvalley/mods/13883",
    "img": "mandrakeroot.png",
    "mod": "elidylan",
    "seeds": {
      "sell": 30,
      "pierre": 0,
      "joja": 0,
      "special": 30,
      "specialLoc": "Mouse Shop, Eli & Dylan",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/13883"
    },
    "growth": {
      "initial": 12,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 200,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false
    }
  },
  "sanguineheart": {
    "name": "Sanguine Heart",
    "url": "https://www.nexusmods.com/stardewvalley/mods/13883",
    "img": "sanguineheart.png",
    "mod": "elidylan",
    "seeds": {
      "sell": 40,
      "pierre": 0,
      "joja": 0,
      "special": 40,
      "specialLoc": "Mouse Shop, Eli & Dylan",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/13883"
    },
    "growth": {
      "initial": 10,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 250,
      "jarType": "Jelly",
      "kegType": "Wine",
      "ages": true,
      "dehydratorType": "Dried Fruit"
    }
  },
  "beholderfruit": {
    "name": "Beholder Fruit",
    "url": "https://www.nexusmods.com/stardewvalley/mods/13883",
    "img": "beholderfruit.png",
    "mod": "elidylan",
    "seeds": {
      "sell": 50,
      "pierre": 0,
      "joja": 0,
      "special": 50,
      "specialLoc": "Mouse Shop, Eli & Dylan",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/13883"
    },
    "growth": {
      "initial": 13,
      "regrow": 4
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 100,
      "jarType": "Jelly",
      "kegType": "Wine",
      "ages": true,
      "dehydratorType": "Dried Fruit"
    }
  },
  "dragoneye": {
    "name": "Dragon Eye",
    "url": "https://www.nexusmods.com/stardewvalley/mods/13883",
    "img": "dragoneye.png",
    "mod": "elidylan",
    "seeds": {
      "sell": 50,
      "pierre": 0,
      "joja": 0,
      "special": 50,
      "specialLoc": "Mouse Shop, Eli & Dylan",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/13883"
    },
    "growth": {
      "initial": 13,
      "regrow": 4
    },
    "produce": {
      "extra": 1,
      "extraPerc": 0.5,
      "price": 100,
      "jarType": "Jelly",
      "kegType": "Wine",
      "ages": true,
      "dehydratorType": "Dried Fruit"
    }
  },
  "crystallinelily": {
    "name": "Crystalline Lily",
    "url": "https://www.nexusmods.com/stardewvalley/mods/13883",
    "img": "crystallinelily.png",
    "mod": "elidylan",
    "seeds": {
      "sell": 60,
      "pierre": 0,
      "joja": 0,
      "special": 60,
      "specialLoc": "Mouse Shop, Eli & Dylan",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/13883"
    },
    "growth": {
      "initial": 14,
      "regrow": 0
    },
    "produce": {
      "extra": 0,
      "extraPerc": 0,
      "price": 180
    }
  },
  "pixiebloom": {
    "name": "Pixie Bloom",
    "url": "https://www.nexusmods.com/stardewvalley/mods/13883",
    "img": "pixiebloom.png",
    "mod": "elidylan",
    "seeds": {
      "sell": 60,
      "pierre": 0,
      "joja": 0,
      "special": 60,
      "specialLoc": "Mouse Shop, Eli & Dylan",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/13883"
    },
    "growth": {
      "initial": 14,
      "regrow": 0
    },
    "produce": {
      "extra": 2,
      "extraPerc": 0.5,
      "price": 90,
      "extraPerLevel": 0.2
    }
  },
  "bluffshroom": {
    "name": "Bluffshroom",
    "url": "https://www.nexusmods.com/stardewvalley/mods/13883",
    "img": "bluffshroom.png",
    "mod": "elidylan",
    "seeds": {
      "sell": 50,
      "pierre": 0,
      "joja": 0,
      "special": 50,
      "specialLoc": "Mouse Shop, Eli & Dylan",
      "specialUrl": "https://www.nexusmods.com/stardewvalley/mods/13883"
    },
    "growth": {
      "initial": 8,
      "regrow": 4
    },
    "produce": {
      "extra": 2,
      "extraPerc": 0.5,
      "price": 75,
      "jarType": "Pickles",
      "kegType": "Juice",
      "ages": false,
      "extraPerLevel": 0.2
    }
  }
};
