'use strict';
const DATA = {
  "powerups": {
    "Nitro": {
      "color": "#39e07a",
      "desc": "speed boost above top speed; invulnerable"
    },
    "Barge": {
      "color": "#ff5533",
      "desc": "short-range AoE ring, knocks cars sideways"
    },
    "Shunt": {
      "color": "#ff2244",
      "desc": "homing projectile, flips target"
    },
    "Shock": {
      "color": "#3399ff",
      "desc": "dome AoE ahead of race leader, slows"
    },
    "Mine": {
      "color": "#ffaa22",
      "desc": "dropped hazard, explodes on contact"
    },
    "Bolt": {
      "color": "#aaddff",
      "desc": "straight-line projectile x3"
    },
    "Repair": {
      "color": "#55ff88",
      "desc": "restores 3 health bars"
    },
    "Shield": {
      "color": "#ffffff",
      "desc": "10s invulnerable, double mass"
    }
  },
  "classes": {
    "C": {
      "name": "Class C",
      "speed": 1.0,
      "health": 5,
      "mass": 1.0
    },
    "B": {
      "name": "Class B",
      "speed": 1.12,
      "health": 6,
      "mass": 1.1
    },
    "A": {
      "name": "Class A",
      "speed": 1.25,
      "health": 7,
      "mass": 1.2
    },
    "S": {
      "name": "Supercar",
      "speed": 1.4,
      "health": 8,
      "mass": 1.3
    }
  },
  "cars": [
    {
      "name": "Corvane M9 Tuned",
      "cls": "A",
      "color": "#3366cc"
    },
    {
      "name": "Corvane M9 Drift",
      "cls": "B",
      "color": "#cc3333"
    },
    {
      "name": "Tarn Orbit RS Race",
      "cls": "B",
      "color": "#44aa55"
    },
    {
      "name": "Bison Charger-8",
      "cls": "S",
      "color": "#ddaa22"
    },
    {
      "name": "Desire",
      "cls": "C",
      "color": "#aa44cc"
    },
    {
      "name": "Brawler",
      "cls": "B",
      "color": "#8888ff"
    },
    {
      "name": "Orchid",
      "cls": "B",
      "color": "#cc8833"
    },
    {
      "name": "WKL",
      "cls": "A",
      "color": "#55ff88"
    }
  ],
  "events": [
    {
      "name": "STORMDRAIN SURGE",
      "track": "LA River Stormdrain Surge",
      "diff": "Beginner",
      "laps": 2,
      "cars": 10,
      "goal": "Finish Race"
    },
    {
      "name": "GLENDALE STRAIGHTS",
      "track": "LA River Glendale Straights",
      "diff": "Easy",
      "laps": 3,
      "cars": 12,
      "goal": "Finish top 3"
    },
    {
      "name": "DUMBO LONG",
      "track": "New York DUMBO Long",
      "diff": "Easy",
      "laps": 3,
      "cars": 12,
      "goal": "Finish Race"
    },
    {
      "name": "SHUTOKO LONG",
      "track": "Tokyo Shutoko Long",
      "diff": "Medium",
      "laps": 3,
      "cars": 12,
      "goal": "Finish top 3"
    },
    {
      "name": "PACIFIC REACH",
      "track": "LA Docks Pacific Reach",
      "diff": "Medium",
      "laps": 3,
      "cars": 12,
      "goal": "Finish top 3"
    },
    {
      "name": "PACIFIC REACH REVERSE",
      "track": "LA Docks Pacific Reach",
      "diff": "Hard",
      "laps": 3,
      "cars": 12,
      "goal": "Finish top 3"
    },
    {
      "name": "SHOREDITCH SWEEP",
      "track": "Hackney Shoreditch Sweep",
      "diff": "Medium",
      "laps": 3,
      "cars": 12,
      "goal": "Win Race"
    },
    {
      "name": "URBAN BELT",
      "track": "Hackney Urban Belt",
      "diff": "Medium",
      "laps": 3,
      "cars": 12,
      "goal": "Beat Kade"
    },
    {
      "name": "ROUTE 66",
      "track": "Amboy Route 66",
      "diff": "Hard",
      "laps": 3,
      "cars": 12,
      "goal": "Win Race"
    },
    {
      "name": "SPEEDWAY",
      "track": "Barcelona Oval Speedway",
      "diff": "Hard",
      "laps": 3,
      "cars": 12,
      "goal": "Win Race"
    },
    {
      "name": "CHALLENGE: GET FANS",
      "track": "Amboy Route 66",
      "diff": "Challenge",
      "laps": 2,
      "cars": 10,
      "goal": "Earn fans for medals"
    },
    {
      "name": "CHALLENGE: DRIFT KING",
      "track": "SF Russian Hill Cable Car Chase",
      "diff": "Challenge",
      "laps": 2,
      "cars": 10,
      "goal": "Drift for fans"
    },
    {
      "name": "CHALLENGE: NITRO OVERTAKE",
      "track": "Barcelona Oval Speedway",
      "diff": "Challenge",
      "laps": 2,
      "cars": 10,
      "goal": "Overtake with nitro"
    }
  ],
  "tracks": {
    "LA River Stormdrain Surge": [
      [
        61.99999999999994,
        734.0
      ],
      [
        61.99999999999994,
        294.0
      ],
      [
        282.0,
        161.99999999999997
      ],
      [
        568.0,
        117.99999999999997
      ],
      [
        810.0,
        206.0
      ],
      [
        898.0,
        426.0
      ],
      [
        744.0,
        580.0
      ],
      [
        480.0,
        646.0
      ],
      [
        216.0,
        624.0
      ],
      [
        39.99999999999994,
        580.0
      ]
    ],
    "LA River Glendale Straights": [
      [
        120,
        650
      ],
      [
        160,
        380
      ],
      [
        340,
        240
      ],
      [
        620,
        220
      ],
      [
        820,
        360
      ],
      [
        840,
        560
      ],
      [
        600,
        660
      ],
      [
        300,
        680
      ],
      [
        140,
        640
      ]
    ],
    "New York DUMBO Long": [
      [
        30.0,
        685.0
      ],
      [
        130.0,
        285.0
      ],
      [
        405.0,
        110.0
      ],
      [
        730.0,
        185.0
      ],
      [
        905.0,
        435.0
      ],
      [
        755.0,
        660.0
      ],
      [
        455.0,
        735.0
      ],
      [
        180.0,
        635.0
      ],
      [
        55.0,
        585.0
      ]
    ],
    "Tokyo Shutoko Long": [
      [
        72.0,
        696.0
      ],
      [
        72.0,
        360.0
      ],
      [
        288.0,
        168.0
      ],
      [
        624.0,
        144.0
      ],
      [
        864.0,
        312.0
      ],
      [
        840.0,
        576.0
      ],
      [
        576.0,
        696.0
      ],
      [
        288.0,
        720.0
      ],
      [
        96.0,
        648.0
      ]
    ],
    "LA Docks Pacific Reach": [
      [
        96.0,
        672.0
      ],
      [
        72.0,
        336.0
      ],
      [
        336.0,
        168.0
      ],
      [
        672.0,
        144.0
      ],
      [
        888.0,
        336.0
      ],
      [
        840.0,
        600.0
      ],
      [
        576.0,
        720.0
      ],
      [
        288.0,
        696.0
      ],
      [
        144.0,
        648.0
      ]
    ],
    "Hackney Shoreditch Sweep": [
      [
        120,
        650
      ],
      [
        160,
        380
      ],
      [
        340,
        240
      ],
      [
        620,
        220
      ],
      [
        820,
        360
      ],
      [
        840,
        560
      ],
      [
        600,
        660
      ],
      [
        300,
        680
      ],
      [
        140,
        640
      ]
    ],
    "Hackney Urban Belt": [
      [
        100,
        700
      ],
      [
        100,
        300
      ],
      [
        300,
        180
      ],
      [
        560,
        140
      ],
      [
        780,
        220
      ],
      [
        860,
        420
      ],
      [
        720,
        560
      ],
      [
        480,
        620
      ],
      [
        240,
        600
      ],
      [
        80,
        560
      ]
    ],
    "Amboy Route 66": [
      [
        120,
        660
      ],
      [
        120,
        420
      ],
      [
        300,
        240
      ],
      [
        560,
        200
      ],
      [
        780,
        320
      ],
      [
        860,
        520
      ],
      [
        640,
        660
      ],
      [
        360,
        680
      ],
      [
        180,
        640
      ]
    ],
    "Barcelona Oval Speedway": [
      [
        140,
        640
      ],
      [
        140,
        360
      ],
      [
        320,
        200
      ],
      [
        600,
        180
      ],
      [
        800,
        320
      ],
      [
        780,
        540
      ],
      [
        560,
        640
      ],
      [
        320,
        660
      ],
      [
        160,
        600
      ]
    ],
    "SF Russian Hill Cable Car Chase": [
      [
        840,
        650
      ],
      [
        800,
        380
      ],
      [
        620,
        240
      ],
      [
        340,
        220
      ],
      [
        140,
        360
      ],
      [
        120,
        560
      ],
      [
        360,
        660
      ],
      [
        660,
        680
      ],
      [
        820,
        640
      ]
    ]
  },
  "physics": {
    "accel": 60,
    "brake": 140,
    "maxSpeed": 190,
    "reverse": 60,
    "turnRate": 2.6,
    "grip": 6.0,
    "offroadMul": 0.45,
    "nitroMul": 1.8,
    "nitroTime": 1.6,
    "shieldTime": 10,
    "mineLife": 12,
    "shuntLife": 8,
    "bargeRange": 46
  },
  "fans": {
    "hit": 6,
    "shunt": 6,
    "shock": 5,
    "nitroOvertake": 8,
    "finishBase": 50,
    "winBonus": 200,
    "goalBonus": 300
  },
  "lapsDefault": 2
};
if (typeof module !== 'undefined') module.exports = DATA;
