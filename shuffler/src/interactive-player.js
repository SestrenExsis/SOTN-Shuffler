(function (self) {
    let common
    let seedrandom

    if (self) {
        common = self.sotnShuffler.common
        seedrandom = Math.seedrandom
    } else {
        common = require('./common')
        seedrandom = require('seedrandom')
    }

    // Oh no! The solver is broken! It's up to you to solve the seed yourself!
    // 789
    // 4.6
    // 123
    // Items
    // - Compass (shows you which directions are viable to travel in)
    // - Map (shows you the current stage you are on and what you've explored)
    // - Karma Coin (can be flipped)
    // - Parchment (shows you )
    // Easter eggs
    //   Castle Escape?
    //   abandonedMine
    //   - Clown nose on the Wolf's Head?
    //   - Cerberus Riddle?
    //   alchemyLaboratory:
    //   - glassVats?
    //   clockTower
    //   - Joke about gear puzzle being OUT OF ORDER "How tedious would that be? Thankfully, no one is that cruel."
    //   olroxsQuarters
    //   - Free the prisoners?
    //   outerWall
    //   - Telescope, Triple Fish?
    //   - Catch the mouse (save the animals?)
    //   - Watch the birds hatch (real time?)

    const CUSTOM_TEXTS = [
    // itemSpikeBreaker
        {
            displayType: 'ONCE',
            requirements: [
                {
                    itemSpikeBreaker: {
                        minimum: 1,
                    },
                },
            ],
            text: [
                '    You now possess the Spike Breaker armor. This armor looks sturdy enough it',
                'could shatter spikes merely by coming into contact with them.',
            ],
        },
    // relicFaerieScroll
        {
            displayType: 'ONCE',
            requirements: [
                {
                    relicFaerieScroll: true,
                },
            ],
            text: [
                '    You now possess the Faerie Scroll relic. Unfortunately, it doesn\'t seem',
                'very useful.',
            ],
        },
    // relicHolySymbol
        {
            displayType: 'ONCE',
            requirements: [
                {
                    relicHolySymbol: true,
                },
            ],
            text: [
                '    You now possess the Holy Symbol relic. Suddenly, you are no longer afraid of',
                'water.',
            ],
        },
    // itemInscribedRing
        {
            displayType: 'ONCE',
            requirements: [
                {
                    itemInscribedRing: {
                        minimum: 1,
                    },
                },
            ],
            description: [
                'You now possess a mysterious Ring.',
                'This item carries an inscription with a cryptic message on it.',
            ],
        },
        {
            displayType: 'ONCE',
            requirements: [
                {
                    itemInscribedRing: {
                        minimum: 2,
                    },
                },
            ],
            description: [
                'You now possess another mysterious Ring.',
                'Reading the messages inscribed on both Rings gives you a clue that you should',
                'return to the Clock Room in Marble Gallery.',
            ],
        },
    ]

    const ROOM_TEXTS = {
        DEFAULT_STAGE: {
            DEFAULT_ROOM: [
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {},
                    ],
                    text: [
                        'DARKNESS',
                        'It is pitch black. You are likely to be greeted by a ewe.',
                    ],
                },
            ],
        },
        abandonedMine: {
            wolfsHeadColumn: [
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'layer0',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, TALL SNAKE COLUMN (UPPER LEDGE)',
                    ],
                },
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'layer1',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, TALL SNAKE COLUMN (TOP)',
                    ],
                },
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'layer2',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, TALL SNAKE COLUMN (MIDDLE)',
                    ],
                },
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'layer3',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, TALL SNAKE COLUMN (WOLF\'S MOUTH)',
                    ],
                },
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, TALL SNAKE COLUMN (BOTTOM)',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'layer0',
                        },
                    ],
                    text: [
                        '    You are on a ledge at the top of a tall room supported by a large, green',
                        'stone column running down the center. The carving of a giant snake\'s head can',
                        'be seen just above you. A red door leads to the right.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'layer0',
                            progressionBatTransformation: true,
                        },
                        {
                            section: 'layer0',
                            progressionDoubleJump: true,
                        },
                        {
                            section: 'layer0',
                            progressionMistTransformation: true,
                            progressionLongerMistDuration: true,
                        },
                    ],
                    text: [
                        '    It looks like you can safely drop down from here.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'layer0',
                            progressionBatTransformation: false,
                            progressionDoubleJump: false,
                            progressionLongerMistDuration: false,
                        },
                        {
                            section: 'layer0',
                            progressionBatTransformation: false,
                            progressionDoubleJump: false,
                            progressionMistTransformation: false,
                            progressionLongerMistDuration: true,
                        },
                    ],
                    text: [
                        '    It looks like you can drop down from here, although you are not exactly',
                        'sure how or if you will manage to return if you do.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'layer1',
                        },
                    ],
                    text: [
                        '    You are on one of several ledges jutting out from the stone walls and the',
                        'central column of this room. Beneath you, two large, stone eyes peer up at you,',
                        'attached to a much larger stone ledge in the shape of a wolf\'s head that has',
                        'been carved into the side of the wall.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'layer1',
                            progressionBatTransformation: true,
                        },
                        {
                            section: 'layer1',
                            progressionDoubleJump: true,
                        },
                        {
                            section: 'layer1',
                            progressionMistTransformation: true,
                            progressionLongerMistDuration: true,
                        },
                    ],
                    text: [
                        '    Above you, there are ledges you can reach.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'layer1',
                            progressionBatTransformation: false,
                            progressionDoubleJump: false,
                            progressionLongerMistDuration: false,
                        },
                        {
                            section: 'layer1',
                            progressionBatTransformation: false,
                            progressionDoubleJump: false,
                            progressionMistTransformation: false,
                            progressionLongerMistDuration: true,
                        },
                    ],
                    text: [
                        '    Above you, there are ledges, but they are just out of reach.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'layer1',
                            progressionBatTransformation: true,
                        },
                        {
                            section: 'layer1',
                            progressionDoubleJump: true,
                        },
                        {
                            section: 'layer1',
                            progressionMistTransformation: true,
                            progressionLongerMistDuration: true,
                        },
                    ],
                    text: [
                        '    It looks like you can safely drop down from here.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'layer1',
                            progressionBatTransformation: false,
                            progressionDoubleJump: false,
                            progressionLongerMistDuration: false,
                        },
                        {
                            section: 'layer1',
                            progressionBatTransformation: false,
                            progressionDoubleJump: false,
                            progressionMistTransformation: false,
                            progressionLongerMistDuration: true,
                        },
                    ],
                    text: [
                        '    It looks like you can drop down from here, although you are not exactly',
                        'sure how or if you will manage to return if you do.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'layer2',
                        },
                    ],
                    text: [
                        '    You are at eye level with a large, stone carving of a wolf\'s head. Each eye',
                        'as big as your head, they peer upward, as if looking to the moon.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'layer2',
                            progressionBatTransformation: true,
                        },
                        {
                            section: 'layer2',
                            progressionDoubleJump: true,
                        },
                        {
                            section: 'layer2',
                            progressionMistTransformation: true,
                            progressionLongerMistDuration: true,
                        },
                    ],
                    text: [
                        '    Above you, there are ledges you can reach.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'layer2',
                            progressionBatTransformation: false,
                            progressionDoubleJump: false,
                            progressionLongerMistDuration: false,
                        },
                        {
                            section: 'layer2',
                            progressionBatTransformation: false,
                            progressionDoubleJump: false,
                            progressionMistTransformation: false,
                            progressionLongerMistDuration: true,
                        },
                    ],
                    text: [
                        '    Above you, there are ledges, but they are just out of reach.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'layer2',
                            progressionBatTransformation: true,
                        },
                        {
                            section: 'layer2',
                            progressionDoubleJump: true,
                        },
                        {
                            section: 'layer2',
                            progressionMistTransformation: true,
                            progressionLongerMistDuration: true,
                        },
                    ],
                    text: [
                        '    It looks like you can safely drop down from here.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'layer2',
                            progressionBatTransformation: false,
                            progressionDoubleJump: false,
                            progressionLongerMistDuration: false,
                        },
                        {
                            section: 'layer2',
                            progressionBatTransformation: false,
                            progressionDoubleJump: false,
                            progressionMistTransformation: false,
                            progressionLongerMistDuration: true,
                        },
                    ],
                    text: [
                        '    It looks like you can drop down from here, although you are not exactly',
                        'sure how or if you will manage to return if you do.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'layer3',
                        },
                    ],
                    text: [
                        '    You are peering into the gaping maw of a large, stone carving of a wolf\'s',
                        'head. Each tooth of the stone carving is as big as a man\'s arm. In the very',
                        'back of the wolf\'s mouth, you can make out a passageway heading right.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'layer3',
                            progressionBatTransformation: true,
                        },
                        {
                            section: 'layer3',
                            progressionDoubleJump: true,
                        },
                        {
                            section: 'layer3',
                            progressionMistTransformation: true,
                            progressionLongerMistDuration: true,
                        },
                    ],
                    text: [
                        '    Above you, there are ledges you can reach.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'layer3',
                            progressionBatTransformation: false,
                            progressionDoubleJump: false,
                            progressionLongerMistDuration: false,
                        },
                        {
                            section: 'layer3',
                            progressionBatTransformation: false,
                            progressionDoubleJump: false,
                            progressionMistTransformation: false,
                            progressionLongerMistDuration: true,
                        },
                    ],
                    text: [
                        '    Above you, there are ledges, but they are just out of reach.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'layer3',
                            progressionBatTransformation: true,
                        },
                        {
                            section: 'layer3',
                            progressionDoubleJump: true,
                        },
                        {
                            section: 'layer3',
                            progressionMistTransformation: true,
                            progressionLongerMistDuration: true,
                        },
                    ],
                    text: [
                        '    It looks like you can safely drop down from here.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'layer3',
                            progressionBatTransformation: false,
                            progressionDoubleJump: false,
                            progressionLongerMistDuration: false,
                        },
                        {
                            section: 'layer3',
                            progressionBatTransformation: false,
                            progressionDoubleJump: false,
                            progressionMistTransformation: false,
                            progressionLongerMistDuration: true,
                        },
                    ],
                    text: [
                        '    It looks like you can drop down from here, although you are not exactly',
                        'sure how or if you will manage to return if you do.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        '    You are on the ground floor of a tall room supported by a large, green',
                        'stone column running down the center. The scaly body of a giant snake is carved',
                        'into it, and spirals up the length. Above you, you can see the underside of a',
                        'large, stone carving of a wolf\'s head. A passageway leads to the right.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                            progressionBatTransformation: true,
                        },
                        {
                            section: 'main',
                            progressionDoubleJump: true,
                        },
                        {
                            section: 'main',
                            progressionMistTransformation: true,
                            progressionLongerMistDuration: true,
                        },
                    ],
                    text: [
                        '    Above you, there are ledges you can reach.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                            progressionBatTransformation: false,
                            progressionDoubleJump: false,
                            progressionLongerMistDuration: false,
                        },
                        {
                            section: 'main',
                            progressionBatTransformation: false,
                            progressionDoubleJump: false,
                            progressionMistTransformation: false,
                            progressionLongerMistDuration: true,
                        },
                    ],
                    text: [
                        '    Above you, there are ledges, but they are just out of reach.',
                    ],
                },
            ],
            // wellLitSkullRoom: [
            // cerberusRoom: [
            // demonSwitch: [
            // venusWeedRoom: [
            // snakeColumn: [
            // peanutsRoom: [
            // fourWayIntersection: [
            // lowerStairwell: [
            // karmaCoinRoom: [
            // bend: [
            // demonCard: [
            // loadingRoomToCatacombs: [
            // loadingRoomToWarpRooms: [
            // loadingRoomToUndergroundCaverns: [
            // saveRoom: [
        },
        // alchemyLaboratory: [
        //     'batCardRoom',
        //     'exitToRoyalChapel',
            // Maria --> Jester
        //     'blueDoorHallway',
        //     'bloodyZombieHallway',
        //     'cannonRoom',
        //     'clothCapeRoom',
        //     'sunglassesRoom',
        //     'glassVats',
        //     'skillOfWolfRoom',
        //     'heartMaxUpRoom',
        //     'entryway',
        //     'tallSpittleboneRoom',
        //     'emptyZigZagRoom',
        //     'shortZigZagRoom',
        //     'tallZigZagRoom',
        //     'secretLifeMaxUpRoom',
        //     'slograAndGaibonRoom',
        //     'boxPuzzleRoom',
        //     'redSkeletonLiftRoom',
        //     'tetrominoRoom',
        //     'exitToMarbleGallery',
        //     'corridorToElevator',
        //     'elevatorShaft',
        //     'saveRoomA',
        //     'saveRoomB',
        //     'saveRoomC',
        //     'loadingRoomToMarbleGallery',
        //     'loadingRoomToRoyalChapel',
        //     'loadingRoomToCastleEntrance',
        castleEntrance: {
            afterDrawbridge: [
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'beneathTrapdoor',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, GATEHOUSE (BENEATH TRAPDOOR)',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'beneathTrapdoor',
                        },
                    ],
                    text: [
                        '    You are beneath the gatehouse of the castle. Above you, the open trapdoor',
                        'leads to ground level. Below you, a pit descends into darkness.',
                    ],
                },
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, GATEHOUSE',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                            progressionBatTransformation: false,
                        },
                    ],
                    text: [
                        '    You are inside the gatehouse of the castle. A doorway leads right from here.',
                        'Above you is a parapet, far too high to reach.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                            progressionBatTransformation: true,
                        },
                    ],
                    text: [
                        '    You are inside the gatehouse of the castle. A doorway leads right from here.',
                        'Above you is a parapet. It looks like you can fly up there.',
                    ],
                },
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'parapet',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, GATEHOUSE (PARAPET)',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'parapet',
                        },
                    ],
                    text: [
                        '    You are inside a parapet above the gatehouse of the castle. It looks like',
                        'you can safely drop down from here.',
                    ],
                },
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'parapet',
                            locationPowerOfWolf: false,
                        },
                    ],
                    text: [
                        '    There is a mysterious orb here.',
                    ],
                },
                {
                    displayType: 'ONCE',
                    requirements: [
                        {
                            section: 'parapet',
                            locationPowerOfWolf: true,
                        },
                    ],
                    text: [
                        '    You shatter the mysterious orb, revealing its contents.',
                    ],
                },
            ],
            dropUnderPortcullis: [
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'top',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, DROP UNDER PORTCULLIS (UPPER)',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'top',
                        },
                    ],
                    text: [
                        '    You are in a twisty passageway lined with natural stone walls. The',
                        'passageway continues up from here. Beneath you, the passageway bends towards',
                        'the right.',
                    ],
                },
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, DROP UNDER PORTCULLIS (LOWER)',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        '    You are in a twisty passageway lined with natural stone walls. The',
                        'passageway heads right from here. Next to you, the passageway bends, leadin',
                        'upward.',
                    ],
                },
            ],
            zombieHallway: [
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, ZOMBIE HALLWAY',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        '    You are in a long hallway lined with tall windows. The windows open and shut',
                        'as if controlled by an unseen force. The scrabbling of zombie hands reaching out',
                        'from under the floor tiles can be heard. Doorways lead left and right from here.',
                    ],
                },
            ],
            holyMailRoom: [
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'ledge',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, HOLY MAIL ROOM (LEDGE)',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'ledge',
                        },
                    ],
                    text: [
                        '    Inside a small room, you are perched on a narrow ledge about ten feet off the floor.',
                    ],
                },
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, HOLY MAIL ROOM',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        '    You are inside a small room. Above you, a narrow ledge juts out. A doorway',
                        'leads right from here.',
                    ],
                },
            ],
            atticStaircase: [
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, ATTIC STAIRCASE',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        '    You are in a tall, stone stairwell. In the upper part of the stairwell, a',
                        'passageway leads up and to the left. In the lower part of the stairwell,',
                        'passageways lead to the left and right.',
                    ],
                },
            ],
            atticHallway: [
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, ATTIC HALLWAY',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        '    You are in a long, stone hallway, with stonework on the left side with some',
                        'stairs. Passageways lead to the left and right.'
                    ],
                },
            ],
            atticEntrance: [
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, ATTIC HALLWAY',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        '    You are in a small, stone room. A passageway leads to the left. In the',
                        'floor, there is an opening that leads downward.',
                    ],
                },
            ],
            mermanRoom: [
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, MERMAN ROOM',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        '    You are in a large room containing stone staircases, a small cave, and a ',
                        'floor that has been flooded with water. A group of bats is perched along the ',
                        'ceiling, and you can make out the shadows of mermen lurking beneath the surface ',
                        'of the water. Above you, there is an opening in the ceiling leading upward. In ',
                        'the upper part of the room, passageways lead to the left and right.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                            statusSecretWallInMermanRoomOpened: false,
                        },
                    ],
                    text: [
                        '    In the lower part of the room, a passageway leads to the right, and a small',
                        'opening is visible leading to the left that is currently blocked by a natural',
                        'stone wall.',
                    ],
                },
                {
                    displayType: 'ONCE',
                    requirements: [
                        {
                            section: 'main',
                            statusSecretWallInMermanRoomOpened: true,
                        },
                    ],
                    text: [
                        '    You hear a grinding sound as the stone wall previously blocking your way is now',
                        'gone.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                            statusSecretWallInMermanRoomOpened: true,
                        },
                    ],
                    text: [
                        '    In the lower part of the room, more passageways lead to the left and right.',
                    ],
                },
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'secretPassage',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, MERMAN ROOM (SECRET PASSAGE)',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'secretPassage',
                        },
                    ],
                    text: [
                        '    You are in a large room containing stone staircases, a small cave, and a',
                        'floor that has been flooded with water. A group of bats is perched along the',
                        'ceiling, and you can make out the shadows of mermen lurking beneath the surface',
                        'of the water. Above you, there is an opening in the ceiling leading upward. In',
                        'the upper part of the room, passageways lead to the left and right.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'secretPassage',
                            statusSecretWallInMermanRoomOpened: false,
                        },
                    ],
                    text: [
                        '    In the lower part of the room, a passageway leads to the right, and a small',
                        'opening is visible leading to the left that is currently blocked by a natural',
                        'stone wall.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'secretPassage',
                            statusSecretWallInMermanRoomOpened: true,
                        },
                    ],
                    text: [
                        '    In the lower part of the room, more passageways lead to the left and right.',
                    ],
                },
            ],
            jewelSwordRoom: [
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, JEWEL SWORD ROOM',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        '    You are in a small room half-submerged in water. A passageway leads to the',
                        'right.',
                    ],
                },
            ],
            wargHallway: [
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, WARG HALLWAY',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        '    You are in a long hallway guarded by ferocious Wargs. Doorways lead left and',
                        'right from here.',
                    ],
                },
            ],
            shortcutToUndergroundCaverns: [
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, SHORTCUT TO UNDERGROUND CAVERNS (LEFT SIDE)',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                            statusPassageFromCastleEntranceToUndergroundCavernsOpened: false,
                        },
                    ],
                    text: [
                        '    You are on the left side of a small room. Blocking access to the right half',
                        'stands a wooden barricade. Beyond the barricade, a red door can be seen, as well',
                        'as a pressure plate attached to a lever.',
                        '    A passageway leads to the left.',
                    ],
                },
                {
                    displayType: 'ONCE',
                    requirements: [
                        {
                            statusPassageFromCastleEntranceToUndergroundCavernsOpened: true,
                        },
                    ],
                    text: [
                        '    You stand on the pressure plate, which lowers the lever it is attached to',
                        'with the loud sound of gears clanking. As the pressure plate comes to a rest',
                        'on the floor, you hear a click.',
                        '    At this, the wooden barricade to your left begins lowering. Grinding can be',
                        'heard as it sinks into the stonework beneath, eventually disappearing out of',
                        'view.',
                        '    With the barricade now out of the way, you proceed to the left.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                            statusPassageFromCastleEntranceToUndergroundCavernsOpened: true,
                        },
                    ],
                    text: [
                        '    You are on the left side of a small room. A passageway leads to the left. An',
                        'opening leads to the right, beyond which you can see a red door.',
                    ],
                },
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'rightSide',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, SHORTCUT TO UNDERGROUND CAVERNS (RIGHT SIDE)',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'rightSide',
                            statusPassageFromCastleEntranceToUndergroundCavernsOpened: false,
                        },
                    ],
                    text: [
                        '    You are on the right side of a small room that contains a pressure plate',
                        'attached to a lever. Blocking access to the left half stands a wooden barricade.',
                        'Beyond it, you can see a passageway leading to the left.',
                        '    It looks like you can use the lever to lower the barrier and reach the left',
                        'side.',
                        '    A red door leads to the right.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'rightSide',
                            statusPassageFromCastleEntranceToUndergroundCavernsOpened: true,
                        },
                    ],
                    text: [
                        '    You are on the right side of a small room. An opening leads to the left, and',
                        'a red door leads to the right.',
                    ],
                },
            ],
            meetingRoomWithDeath: [
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'main',
                            statusMetDeathInCastleEntrance: false,
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, GRIM SPECTACLE',
                    ],
                },
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'main',
                            statusMetDeathInCastleEntrance: true,
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, NOT-SO-GRIM SPECTACLE',
                    ],
                },
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'upperLeftLedge',
                            statusMetDeathInCastleEntrance: false,
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, GRIM SPECTACLE (LEDGE)',
                    ],
                },
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'upperLeftLedge',
                            statusMetDeathInCastleEntrance: true,
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, NOT-SO-GRIM SPECTACLE (LEDGE)',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                            statusMetDeathInCastleEntrance: false,
                        },
                    ],
                    text: [
                        '    You are in a narrow courtyard with high walls. Some distance away, you see',
                        'several impaled corpses, now reduced to skeletons from decay and the elements.',
                        'Winged grotesques peer down on the scene, as if in awe of the grim spectacle.',
                    ],
                },
                {
                    displayType: 'SECRET',
                    requirements: [
                        {
                            section: 'main',
                            statusMetDeathInCastleEntrance: true,
                        },
                    ],
                    text: [
                        '    You are in a narrow courtyard with high walls. Some distance away, you see',
                        'several impaled skeletons. After looking closer, you notice that someone has',
                        'placed a bright-red clown nose on each one.',
                        '    Who would do such a thing?',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'upperLeftLedge',
                            statusMetDeathInCastleEntrance: false,
                        },
                    ],
                    text: [
                        '    You are on a high-up ledge in a narrow courtyard with high walls. Some',
                        'distance away, you see several impaled corpses, now reduced to skeletons from',
                        'decay and the elements. Winged grotesques peer down on the scene, as if in awe',
                        'of the grim spectacle.',
                    ],
                },
                {
                    displayType: 'SECRET',
                    requirements: [
                        {
                            section: 'upperLeftLedge',
                            statusMetDeathInCastleEntrance: true,
                        },
                    ],
                    text: [
                        '    You are on a high-up ledge in a narrow courtyard with high walls. Some',
                        'distance away, you see several impaled skeletons. After looking closer, you',
                        'notice that someone has placed a bright-red clown nose on each one.',
                        '    Who would do such a thing?',
                    ],
                },
                {
                    displayType: 'ONCE',
                    requirements: [
                        {
                            section: 'main',
                        },
                        {
                            section: 'upperLeftLedge',
                        },
                    ],
                    text: [
                        '    The storm clouds in the distance twist into a vortex. Floating in midair, a',
                        'marotte suddenly appears, contorting wildly for a bit before finally halting',
                        'several feet above the ground.',
                        '    Materializing beneath the marotte, with it casually resting on his',
                        'shoulder, is a court jester, his legs dangling awkwardly as he floats',
                        'inexplicably several feet off the ground.',
                        '',
                        ' "Since I have your attention, why don\'t you sit a spell.',
                        '  You\'re here for revenge, that much I can tell.',
                        '',
                        '  We could argue all day about where to place blame.',
                        '  I\'m the lord of this castle, and this is all just a game.',
                        '',
                        '  I\'ll not ask that you join me, but that you cease your attack.',
                        '  Until you come to your senses, you won\'t get ... these ... back."',
                        '',
                        '    With that, he gestures towards you, and an unseen force snatches all of',
                        'your equipment off of you, which disappears into the void.',
                        '    Before you can protest, the jester takes one look at the impaled corpses',
                        'behind him, shakes his head in disapproval, and vanishes.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'upperLeftLedge',
                        },
                    ],
                    text: [
                        '    From the ledge, a passageway leads to the left. Above you, there is a large',
                        'opening at the top. Below you, you make out passageways leading left and right.',
                        'It looks like you can drop down from here.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        '    Passageways lead to the left and right. Up high, you can make out a ledge on',
                        'the left. Higher still, there is a large opening at the top.',
                    ],
                },
            ],
            stairwellAfterDeath: [
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, LONELY STAIRWELL',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        '    You are in an empty stairwell. Passageways at the top and bottom both lead',
                        'left.',
                    ],
                },
            ],
            gargoyleRoom: [
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, GROTESQUE ROOM',
                    ],
                },
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'pit',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, GROTESQUE ROOM (PIT)',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        '    You are on an archway high above an open pit. Two grotesques sit here, as if',
                        'on watch. Passageways lead left and right from here, and a pit is seen below.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'pit',
                        },
                    ],
                    text: [
                        '    You are midair beneath an archway and over an open pit. With flight, you',
                        'could reach the archway, otherwise, your only other option is to fall.',
                    ],
                },
            ],
            heartMaxUpRoom: [
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, PEDESTAL ROOM (HEART)',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        '    You are in a small room with a pedestal. There is nothing perched atop it,',
                        'but you can make out an engraving in the shape of a heart. A doorway leads right',
                        'from here.',
                    ],
                },
            ],
            cubeOfZoeRoom: [
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, ZOE\'S ROOM',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        '    You are in a room composed of two halves that rest on the ground floor. The',
                        'left half forms a spiral staircase connecting three floors, while the right half',
                        'has no stairs of any kind, forming a kind of shaft.',
                        '    On the lower floor, passageways lead to the left and right.',
                        '    On the middle floor of the staircase, a passageway leads to the left.',
                        '    There are two ledges along the right side of the shaft, one in line with the',
                        'middle floor, the other in line with the upper floor. On the upper ledge, a',
                        'pressure plate and a red door can be seen.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                            statusPassageFromCastleEntranceToMarbleGalleryOpened: false,
                        },
                    ],
                    text: [
                        '    On the upper floor, there is a red door leading to the left, and a heavy,',
                        'stone block attached to some kind of pulley system is blocking access to the',
                        'right side.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                            statusPassageFromCastleEntranceToMarbleGalleryOpened: true,
                        },
                    ],
                    text: [
                        '    On the upper floor, there are two red doors, one leading to the left, and',
                        'the other to the right.',
                    ],
                },
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'upperRightLedge',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, MERMAN ROOM (UPPER-RIGHT LEDGE)',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'upperRightLedge',
                            statusPassageFromCastleEntranceToMarbleGalleryOpened: false,
                        },
                    ],
                    text: [
                        '    You are on the upper-right ledge of a room composed of three floors and a',
                        'spiral staircase. On the ground to the left, there is a pressure plate. Beyond',
                        'that, a heavy, stone block attached to some kind of pulley system is blocking',
                        'access to the left side. It looks like you can safely drop down from here.',
                    ],
                },
                {
                    displayType: 'ONCE',
                    requirements: [
                        {
                            section: 'upperRightLedge',
                            statusPassageFromCastleEntranceToMarbleGalleryOpened: true,
                        },
                    ],
                    text: [
                        '   You stand on the pressure plate. With an audible click, the pulley system',
                        'activates, releasing a stone counterweight in the ceiling. As it slowly',
                        'descends, the stone barricade is lifted into a hollow space hidden in the',
                        'ceiling.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'upperRightLedge',
                            statusPassageFromCastleEntranceToMarbleGalleryOpened: true,
                        },
                    ],
                    text: [
                        '    You are on the upper-right ledge of a room composed of three floors and a',
                        'spiral staircase. On the upper floor, there are two red doors, one leading to',
                        'the left, and the other to the right. It looks like you can safely drop down',
                        'from here.',
                    ],
                },
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'middleRightLedge',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, MERMAN ROOM (MIDDLE-RIGHT LEDGE)',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'middleRightLedge',
                        },
                    ],
                    text: [
                        '    You are on the middle-right ledge of a room composed of three floors and a',
                        'spiral staircase. It looks like you can safely drop down from here.',
                        '    A passageway leads to the right.',
                    ],
                },
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'main',
                            locationCubeOfZoe: false,
                        },
                    ],
                    text: [
                        '    There is a mysterious orb here, perched atop a pedestal on the upper floor.',
                    ],
                },
                {
                    displayType: 'ONCE',
                    requirements: [
                        {
                            section: 'main',
                            locationCubeOfZoe: true,
                        },
                    ],
                    text: [
                        '    You shatter the mysterious orb, revealing its contents.',
                    ],
                },
            ],
            shortcutToWarpRooms: [
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, SHORTCUT TO WARP ROOMS (LEFT SIDE)',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                            statusPassageFromCastleEntranceToWarpRoomsOpened: false,
                        },
                    ],
                    text: [
                        '    You are on the left side of a small room that contains a pressure plate',
                        'on the ground. Blocking access to the right half stands a wooden barricade.',
                        'Beyond it, you can see a passageway leading to the right.',
                        '    It looks like you can use the pressure plate to lower the barrier and reach',
                        'the right side.',
                        '    A red door leads to the left.',
                    ],
                },
                {
                    displayType: 'ONCE',
                    requirements: [
                        {
                            statusPassageFromCastleEntranceToWarpRoomsOpened: true,
                        },
                    ],
                    text: [
                        '    You stand on the pressure plate. With a click, the wooden barricade to your',
                        'right begins lowering. Grinding can be heard as it sinks into the stonework',
                        'beneath, eventually disappearing out of view.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                            statusPassageFromCastleEntranceToWarpRoomsOpened: true,
                        },
                    ],
                    text: [
                        '    You are on the left side of a small room. A red door leads to the left, and',
                        'a passageway leads to the right.',
                    ],
                },
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'rightSide',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, SHORTCUT TO WARP ROOMS (RIGHT SIDE)',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'rightSide',
                            statusPassageFromCastleEntranceToWarpRoomsOpened: false,
                        },
                    ],
                    text: [
                        '    You are on the right side of a small room. Blocking access to the left half',
                        'stands a wooden barricade. Beyond the barricade, a red door can be seen, as well',
                        'as a pressure plate on the ground.',
                        '    A passageway leads to the right.',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'rightSide',
                            statusPassageFromCastleEntranceToWarpRoomsOpened: true,
                        },
                    ],
                    text: [
                        '    You are on the right side of a small room. A passageway leads to the right. A',
                        'barricade blocks passage to the left, beyond which you can see a red door.',
                    ],
                },
            ],
            lifeMaxUpRoom: [
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, PEDESTAL ROOM (LIFE)',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        '    You are in a small room with a pedestal. There is nothing perched atop it,',
                        'but you can make out an engraving in the shape of a life vessel. A doorway leads',
                        'left from here.',
                    ],
                },
            ],
            forestCutscene: [
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        'DARK FOREST',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        '    You are in a densely-thicketed forest. To the right, a castle looms above',
                        'the treeline.',
                    ],
                },
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'glade',
                        },
                    ],
                    text: [
                        'GLADE',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'glade',
                        },
                    ],
                    text: [
                        '    You are at the edge of a clearing in the forest. To the right, the entrance',
                        'of the castle is plainly visible. To the left, the forest disappears into',
                        'darkness.',
                    ],
                },
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'drawbridge',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'drawbridge',
                        },
                    ],
                    text: [
                        '    Before you is the drawbridge to the castle. To the right, the interior of',
                        'the castle is visible beyond the open drawbridge. To the left, the forest',
                        'disappears into darkness.',
                    ],
                },
            ],
            loadingRoomToMarbleGallery: [
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, LOADING ROOM TO MARBLE GALLERY',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        '    You are in an empty hallway between two stages. Passageways lead to the left',
                        'and right.',
                    ],
                },
            ],
            loadingRoomToWarpRooms: [
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, LOADING ROOM TO WARP ROOMS',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        '    You are in an empty hallway between two stages. Passageways lead to the left',
                        'and right.',
                    ],
                },
            ],
            loadingRoomToAlchemyLaboratory: [
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, LOADING ROOM TO ALCHEMY LABORATORY',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        '    You are in an empty hallway between two stages. Passageways lead to the left',
                        'and right.',
                    ],
                },
            ],
            loadingRoomToUndergroundCaverns: [
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, LOADING ROOM TO UNDERGROUND CAVERNS',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        '    You are in an empty hallway between two stages. Passageways lead to the left',
                        'and right.',
                    ],
                },
            ],
            saveRoomA: [
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, SAVE ROOM (A)',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        '    You are in a small, ornate-looking room. In the center floats a mysterious,',
                        'pulsing shape. A doorway leads to the left.',
                    ],
                },
            ],
            saveRoomB: [
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, SAVE ROOM (B)',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        '    You are in a small, ornate-looking room. In the center floats a mysterious,',
                        'pulsing shape. A doorway leads to the right.',
                    ],
                },
            ],
            saveRoomC: [
                {
                    displayType: 'ALWAYS',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        'CASTLE ENTRANCE, SAVE ROOM (C)',
                    ],
                },
                {
                    displayType: 'OPTIONAL',
                    requirements: [
                        {
                            section: 'main',
                        },
                    ],
                    text: [
                        '    You are in a small, ornate-looking room. In the center floats a mysterious,',
                        'pulsing shape. A doorway leads to the right.',
                    ],
                },
            ],
        },
        // castleKeep: [
        //     'upperAttic',
        //     'lowerAttic',
        //     'keepArea',
            // Richter and Shaft --> Jester
        //     'ghostCardRoom',
        //     'bend',
        //     'falchionRoom',
        //     'lionTorchPlatform',
        //     'dualPlatforms',
        //     'tyrfingRoom',
        //     'saveRoomA',
        //     'loadingRoomToClockTower',
        //     'loadingRoomToWarpRooms',
        //     'loadingRoomToRoyalChapel',
        //     'triggerTeleporterToClockTower',
        //     'triggerTeleporterToRoyalChapel',
        //     'triggerTeleporterToWarpRooms',
        // catacombs: [
        //     'roomId00',
        //     'mormegilRoom',
        //     'roomId02',
        //     'granfaloonsLair',
        //     'roomId04',
        //     'roomId05',
        //     'smallGremlinRoom',
        //     'saveRoomA',
        //     'walkArmorRoom',
        //     'icebrandRoom',
        //     'leftLavaPath',
        //     'ballroomMaskRoom',
        //     'rightLavaPath',
        //     'catEyeCircletRoom',
        //     'roomId14',
        //     'saveRoomB',
        //     'hellfireBeastRoom',
        //     'exitToAbandonedMine',
        //     'boneArkRoom',
        //     'roomId19',
        //     'roomId20',
        //     'roomId21',
        //     'roomId22',
        //     'roomId23',
        //     'pitchBlackSpikeMaze',
        //     'roomId25',
        //     'roomId26',
        //     'spikeBreakerRoom',
        //     'loadingRoomToAbandonedMine',
        //     'triggerTeleporterToAbandonedMine',
        // clockTower: [
        //     'karasumansRoom',
        //     'pathToKarasuman',
        //     'healingMailRoom',
        //     'pendulumRoom',
        //     'spire',
        //     'hiddenArmory',
        //     'leftGearRoom',
        //     'rightGearRoom',
        //     'exitToCourtyard',
        //     'belfry',
        //     'openCourtyard',
        //     'stairwellToOuterWall',
        //     'fireOfBatRoom',
        //     'loadingRoomToOuterWall',
        //     'loadingRoomToCastleKeep',
        //     'triggerTeleporterToCastleKeep',
        //     'triggerTeleporterToOuterWall',
        // colosseum: [
        //     'holySwordRoom',
        //     'topOfLeftSpiralStaircase',
        //     'bladeMasterRoom',
        //     'topOfRightSpiralStaircase',
        //     'passagewayBetweenArenaAndRoyalChapel',
        //     'arena',
            // Richter --> Jester
        //     'topOfElevatorShaft',
        //     'spiralStaircases',
        //     'valhallaKnightRoom',
        //     'fountainRoom',
        //     'bloodCloakRoom',
        //     'bottomOfElevatorShaft',
        //     'leftSideArmory',
        //     'rightSideArmory',
        //     'loadingRoomToRoyalChapel',
        //     'loadingRoomToOlroxsQuarters',
        //     'saveRoomA',
        //     'saveRoomB',
        //     'triggerTeleporterToRoyalChapel',
        //     'triggerTeleporterToOlroxsQuarters',
        // longLibrary: [
        //     'lesserDemonArea',
        //     'secretBookcaseRoom',
        //     'holyRodRoom',
        //     'dhuronAndFleaArmorRoom',
        //     'shop',
                    // Librarian --> Jester
        //     'outsideShop',
        //     'fleaManRoom',
        //     'faerieCardRoom',
        //     'threeLayerRoom',
        //     'spellbookArea',
        //     'dhuronAndFleaManRoom',
        //     'footOfStaircase',
        //     'exitToOuterWall',
        //     'loadingRoomToOuterWall',
        //     'saveRoomA',
        //     'triggerTeleporterToOuterWall',
        // marbleGallery: [
        //     'sShapedHallways',
        //     'tallStainedGlassWindows',
        //     'spiritOrbRoom',
        //     'stainedGlassCorner',
        //     'beneathDropoff',
        //     'dropoff',
        //     'entrance',
        //     'stopwatchRoom',
        //     'longHallway',
        //     'clockRoom',
                    // Maria --> Jester
        //     'leftOfClockRoom',
        //     'emptyRoom',
        //     'blueDoorRoom',
        //     'pathwayAfterLeftStatue',
        //     'pathwayAfterRightStatue',
        //     'ouijaTableStairway',
        //     'threePaths',
        //     'stairwellToUndergroundCaverns',
        //     'slingerStaircase',
        //     'rightOfClockRoom',
        //     'gravityBootsRoom',
        //     'elevatorRoom',
        //     'powerUpRoom',
        //     'beneathLeftTrapdoor',
        //     'beneathRightTrapdoor',
        //     'alucartRoom',
        //     'loadingRoomToOuterWall',
        //     'loadingRoomToUndergroundCaverns',
        //     'loadingRoomToAlchemyLaboratory',
        //     'loadingRoomToOlroxsQuarters',
        //     'loadingRoomToCastleEntrance',
        //     'saveRoomA',
        //     'saveRoomB',
        //     'triggerTeleporterToOlroxsQuarters',
        //     'triggerTeleporterToOuterWall',
        //     'triggerTeleporterToAlchemyLaboratory',
        //     'triggerTeleporterToUndergroundCaverns',
        //     'triggerTeleporterToCastleCenter',
        //     'triggerTeleporterToCastleEntrance',
        // olroxsQuarters: [
        //     'skelerangRoom',
        //     'bottomOfStairwell',
        //     'grandStaircase',
        //     'secretOnyxRoom',
        //     'hammerAndBladeRoom',
        //     'emptyRoom',
        //     'tallShaft',
        //     'prison',
        //     'openCourtyard',
        //     'emptyCells',
        //     'garnetRoom',
        //     'narrowHallwayToOlrox',
        //     'olroxsRoom',
        //     'echoOfBatRoom',
        //     'swordCardRoom',
        //     'catwalkCrypt',
        //     'saveRoomA',
        //     'loadingRoomToMarbleGallery',
        //     'loadingRoomToColosseum',
        //     'loadingRoomToWarpRooms',
        //     'loadingRoomToRoyalChapel',
        //     'triggerTeleporterToRoyalChapel',
        //     'triggerTeleporterToWarpRooms',
        //     'triggerTeleporterToColosseum',
        //     'triggerTeleporterToMarbleGallery',
        // outerWall: [
        //     'loadingRoomToWarpRooms',
        //     'topOfOuterWall',
        //     'exitToClockTower',
        //     'telescopeRoom',
        //     'lowerMedusaRoom',
        //     'jewelKnucklesRoom',
        //     'secretPlatformRoom',
        //     'exitToMarbleGallery',
        //     'garnetVaseRoom',
        //     'blueAxeKnightRoom',
        //     'garlicRoom',
        //     'doppelgangerRoom',
        //     'gladiusRoom',
        //     'elevatorShaftRoom',
        //     'saveRoomA',
        //     'loadingRoomToClockTower',
        //     'loadingRoomToLongLibrary',
        //     'saveRoomB',
        //     'loadingRoomToMarbleGallery',
        //     'triggerTeleporterToClockTower',
        //     'triggerTeleporterToWarpRooms',
        //     'triggerTeleporterToLongLibrary',
        //     'triggerTeleporterToMarbleGallery',
        // royalChapel: [
        //     'silverRingRoom',
                    // Maria --> Jester
        //     'spikeHallway',
        //     'walkwayBetweenTowers',
        //     'walkwayLeftOfHippogryph',
        //     'hippogryphRoom',
                    // Maria --> Jester
        //     'walkwayRightOfHippogryph',
        //     'pushingStatueShortcut',
        //     'confessionalBooth',
        //     'gogglesRoom',
        //     'nave',
        //     'emptyRoom',
        //     'chapelStaircase',
        //     'statueLedge',
        //     'leftTower',
        //     'middleTower',
        //     'loadingRoomToCastleKeep',
        //     'saveRoomB',
        //     'rightTower',
        //     'saveRoomA',
        //     'loadingRoomToAlchemyLaboratory',
        //     'loadingRoomToColosseum',
        //     'loadingRoomToOlroxsQuarters',
        //     'triggerTeleporterToCastleKeep',
        //     'triggerTeleporterToOlroxsQuarters',
        //     'triggerTeleporterToColosseum',
        //     'triggerTeleporterToAlchemyLaboratory',
        // undergroundCaverns: [
        //     'longDrop',
        //     'hiddenCrystalEntrance',
        //     'crystalBend',
        //     'tallStairwell',
        //     'plaqueRoomWithLifeMaxUp',
        //     'smallStairwell',
        //     'claymoreStairwell',
        //     'mealTicketsAndMoonstoneRoom',
        //     'plaqueRoomWithBreakableWall',
        //     'roomId09',
        //     'roomId10',
        //     'roomId11',
        //     'roomId12',
        //     'holySymbolRoom',
        //     'pentagramRoom',
        //     'dKBridge',
        //     'exitToAbandonedMine',
        //     'dKButton',
        //     'roomId18',
        //     'roomId19',
        //     'exitToCastleEntrance',
        //     'mermanStatueRoom',
        //     'iceFloeRoom',
        //     'rightFerrymanRoute',
        //     'crystalCloakRoom',
        //     'leftFerrymanRoute',
        //     'waterfall',
        //     'scyllaRoom',
        //     'scyllaWyrmRoom',
        //     'risingWaterRoom',
        //     'bandannaRoom',
        //     'loadingRoomToCastleEntrance',
        //     'loadingRoomToMarbleGallery',
        //     'loadingRoomToAbandonedMine',
        //     'saveRoomA',
        //     'saveRoomB',
        //     'saveRoomC',
        //     'falseSaveRoom',
        //     'triggerTeleporterToMarbleGallery',
        //     'triggerTeleporterToBossSuccubus',
        //     'triggerTeleporterToAbandonedMine',
        //     'triggerTeleporterToCastleEntrance',
        // warpRooms: [
        //     'warpRoomToCastleKeep',
        //     'warpRoomToOlroxsQuarters',
        //     'warpRoomToOuterWall',
        //     'warpRoomToCastleEntrance',
        //     'warpRoomToAbandonedMine',
        //     'loadingRoomToAbandonedMine',
        //     'loadingRoomToCastleEntrance',
        //     'loadingRoomToOlroxsQuarters',
        //     'loadingRoomToOuterWall',
        //     'loadingRoomToCastleKeep',
        //     'triggerTeleporterToCastleKeep',
        //     'triggerTeleporterToOuterWall',
        //     'triggerTeleporterToOlroxsQuarters',
        //     'triggerTeleporterToCastleEntrance',
        //     'triggerTeleporterToAbandonedMine',
    }

    const ALIASES = {
        // verbs
        GET: '(break|check|get|grab|pick( *|\\-)?up|shatter|smash|take)',
        GO: '((exit|fly|go|head|leave|jump|move|run|walk) *(to)?)',
        // directions
        NORTH: '((the)? *(8|n|north|top|u|up))',
        NORTHEAST: '((the)? *(9|ne|north( *|\\-)?east|u( *|\\-)?r|up( *|\\-)?right))',
        EAST: '((the)? *(6|r|right|e|east))',
        SOUTHEAST: '((the)? *(3|se|south( *|\\-)?east|d( *|\\-)?r|down( *|\\-)?right))',
        SOUTH: '((the)? *(2|bottom|d|down|s|south))',
        SOUTHWEST: '((the)? *(1|sw|south( *|\\-)?west|d( *|\\-)?l|down( *|\\-)?left))',
        WEST: '((the)? *(4|w|west|l|left))',
        NORTHWEST: '((the)? *(7|nw|north( *|\\-)?west|u( *|\\-)?l|up( *|\\-)?left))',
        // nouns
        ORB: '((the)? *(item|orb|relic))',
    }
    ALIASES.GO_NORTH = `^ *${ALIASES.GO}? ?${ALIASES.NORTH} *$`
    ALIASES.GO_NORTHEAST = `^ *${ALIASES.GO}? ?${ALIASES.NORTHEAST} *$`
    ALIASES.GO_EAST = `^ *${ALIASES.GO}? ?${ALIASES.EAST} *$`
    ALIASES.GO_SOUTHEAST = `^ *${ALIASES.GO}? ?${ALIASES.SOUTHEAST} *$`
    ALIASES.GO_SOUTH = `^ *${ALIASES.GO}? ?${ALIASES.SOUTH} *$`
    ALIASES.GO_SOUTHWEST = `^ *${ALIASES.GO}? ?${ALIASES.SOUTHWEST} *$`
    ALIASES.GO_WEST = `^ *${ALIASES.GO}? ?${ALIASES.WEST} *$`
    ALIASES.GO_NORTHWEST = `^ *${ALIASES.GO}? ?${ALIASES.NORTHWEST} *$`
    ALIASES.GET_ORB = `^ *${ALIASES.GET}? ?${ALIASES.ORB} *$`

    const PROMPTS = {
        castleEntrance: {
            afterDrawbridge: {
                beneathTrapdoor: [
                    {
                        hint: 'go up',
                        prompt_pattern: ALIASES.GO_NORTH,
                        commandName: 'fromBeneathTrapdoorToMain',
                    },
                    {
                        hint: 'go down',
                        prompt_pattern: ALIASES.GO_SOUTH,
                        commandName: 'exitBottom',
                    },
                ],
                main: [
                    {
                        hint: 'go right',
                        prompt_pattern: ALIASES.GO_EAST,
                        commandName: 'exitRight',
                    },
                    {
                        hint: 'go up',
                        prompt_pattern: ALIASES.GO_NORTH,
                        commandName: 'toParapet',
                    },
                    {
                        hint: 'go down',
                        prompt_pattern: ALIASES.GO_SOUTH,
                        commandName: 'toBeneathTrapdoor',
                    },
                    // Special prompts
                    {
                        hint: 'go to parapet',
                        prompt_pattern: '^.*\\bparapet\\b.*$',
                        commandName: 'toParapet',
                    },
                    {
                        hint: 'go to trapdoor',
                        prompt_pattern: '^.*\\btrap ?door\\b.*$',
                        commandName: 'toBeneathTrapdoor',
                    },
                ],
                parapet: [
                    {
                        hint: 'go down',
                        prompt_pattern: ALIASES.GO_SOUTH,
                        commandName: 'fromParapetToMain',
                    },
                    {
                        hint: 'get orb',
                        prompt_pattern: ALIASES.GET_ORB,
                        commandName: 'locationPowerOfWolf',
                    },
                ],
            },
            dropUnderPortcullis: {
                main: [
                    {
                        hint: 'go right',
                        prompt_pattern: ALIASES.GO_EAST,
                        commandName: 'exitRight',
                    },
                    {
                        hint: 'go up',
                        prompt_pattern: ALIASES.GO_NORTH,
                        commandName: 'toTop',
                    },
                ],
                top: [
                    {
                        hint: 'go up',
                        prompt_pattern: ALIASES.GO_NORTH,
                        commandName: 'exitTop',
                    },
                    {
                        hint: 'go down',
                        prompt_pattern: ALIASES.GO_SOUTH,
                        commandName: 'toMain',
                    },
                ],
            },
            zombieHallway: {
                main: [
                    {
                        hint: 'go left',
                        prompt_pattern: ALIASES.GO_WEST,
                        commandName: 'exitLeft',
                    },
                    {
                        hint: 'go right',
                        prompt_pattern: ALIASES.GO_EAST,
                        commandName: 'exitRight',
                    },
                ],
            },
            holyMailRoom: {
                ledge: [
                    {
                        hint: 'go down',
                        prompt_pattern: ALIASES.GO_SOUTH,
                        commandName: 'toMain',
                    },
                    {
                        prompt_pattern: ALIASES.GO_SOUTHEAST,
                        commandName: 'toMain',
                    },
                    {
                        prompt_pattern: ALIASES.GO_EAST,
                        commandName: 'toMain',
                    },
                ],
                main: [
                    {
                        hint: 'go up',
                        prompt_pattern: ALIASES.GO_NORTH,
                        commandName: 'toLedge',
                    },
                    {
                        prompt_pattern: ALIASES.GO_NORTHWEST,
                        commandName: 'toLedge',
                    },
                    {
                        hint: 'go right',
                        prompt_pattern: ALIASES.GO_EAST,
                        commandName: 'exitRight',
                    },
                ],
            },
            atticStaircase: {
                main: [
                    {
                        hint: 'go up left',
                        prompt_pattern: ALIASES.GO_NORTHWEST,
                        commandName: 'exitLeftUpper',
                    },
                    {
                        prompt_pattern: ALIASES.GO_WEST,
                        commandName: 'exitLeftLower',
                    },
                    {
                        prompt_pattern: ALIASES.GO_EAST,
                        commandName: 'exitRight',
                    },
                ],
            },
            atticHallway: {
                main: [
                    {
                        hint: 'go left',
                        prompt_pattern: ALIASES.GO_WEST,
                        commandName: 'exitLeft',
                    },
                    {
                        hint: 'go right',
                        prompt_pattern: ALIASES.GO_EAST,
                        commandName: 'exitRight',
                    },
                ],
            },
            atticEntrance: {
                main: [
                    {
                        hint: 'go left',
                        prompt_pattern: ALIASES.GO_WEST,
                        commandName: 'exitLeft',
                    },
                    {
                        hint: 'go down',
                        prompt_pattern: ALIASES.GO_SOUTH,
                        commandName: 'exitBottom',
                    },
                ],
            },
            mermanRoom: {
                secretPassage: [
                    {
                        hint: 'go left',
                        prompt_pattern: ALIASES.GO_WEST,
                        commandName: 'exitLeftLower',
                    },
                    {
                        hint: 'go right',
                        prompt_pattern: ALIASES.GO_EAST,
                        commandName: 'fromSecretPassageToMain',
                    },
                ],
                main: [
                    {
                        hint: 'go up',
                        prompt_pattern: ALIASES.GO_NORTH,
                        commandName: 'exitTopWithGravityJump',
                    },
                    {
                        hint: 'go up',
                        prompt_pattern: ALIASES.GO_NORTH,
                        commandName: 'exitTop',
                    },
                    {
                        hint: 'go right',
                        prompt_pattern: ALIASES.GO_EAST,
                        commandName: 'exitRightUpper',
                    },
                    {
                        hint: 'go left',
                        prompt_pattern: ALIASES.GO_WEST,
                        commandName: 'exitLeftUpper',
                    },
                    {
                        hint: 'go down right',
                        prompt_pattern: ALIASES.GO_SOUTHEAST,
                        commandName: 'exitRightLower',
                    },
                    {
                        hint: 'go down left',
                        prompt_pattern: ALIASES.GO_SOUTHWEST,
                        commandName: 'fromMainToSecretPassage',
                    },
                    // Special prompts
                    {
                        hint: 'open secret passage',
                        prompt_pattern: '^.*\\b(open|secret|solve|transform|unlock)\\b.*$',
                        commandName: 'openSecretPassage',
                    },
                ],
            },
            jewelSwordRoom: {
                main: [
                    {
                        hint: 'go right',
                        prompt_pattern: ALIASES.GO_EAST,
                        commandName: 'exitRight',
                    },
                ],
            },
            wargHallway: {
                main: [
                    {
                        hint: 'go left',
                        prompt_pattern: ALIASES.GO_WEST,
                        commandName: 'exitLeft',
                    },
                    {
                        hint: 'go right',
                        prompt_pattern: ALIASES.GO_EAST,
                        commandName: 'exitRight',
                    },
                ],
            },
            shortcutToUndergroundCaverns: {
                main: [
                    {
                        hint: 'go left',
                        prompt_pattern: ALIASES.GO_WEST,
                        commandName: 'exitLeft',
                    },
                    {
                        hint: 'go right',
                        prompt_pattern: ALIASES.GO_EAST,
                        commandName: 'toRightSide',
                    },
                ],
                rightSide: [
                    {
                        hint: 'go left',
                        prompt_pattern: ALIASES.GO_WEST,
                        commandName: 'toMain',
                    },
                    {
                        hint: 'go right',
                        prompt_pattern: ALIASES.GO_EAST,
                        commandName: 'exitRight',
                    },
                    // Special prompts
                    {
                        hint: 'use lever',
                        prompt_pattern: '^.*\\b(barrier|lever|open|pressure|plate|shortcut|use)\\b.*$',
                        commandName: 'toMain',
                    },
                ],
            },
            meetingRoomWithDeath: {
                main: [
                    {
                        hint: 'go up',
                        prompt_pattern: ALIASES.GO_NORTH,
                        commandName: 'exitTop',
                    },
                    {
                        hint: 'go left',
                        prompt_pattern: ALIASES.GO_WEST,
                        commandName: 'exitLeftLower',
                    },
                    {
                        hint: 'go right',
                        prompt_pattern: ALIASES.GO_EAST,
                        commandName: 'exitRight',
                    },
                    {
                        hint: 'go up left',
                        prompt_pattern: ALIASES.GO_NORTHWEST,
                        commandName: 'toUpperLeftLedge',
                    },
                ],
                upperLeftLedge: [
                    {
                        hint: 'go up',
                        prompt_pattern: ALIASES.GO_NORTH,
                        commandName: 'exitTop',
                    },
                    {
                        hint: 'go left',
                        prompt_pattern: ALIASES.GO_WEST,
                        commandName: 'exitLeftUpper',
                    },
                    {
                        hint: 'go down',
                        prompt_pattern: ALIASES.GO_SOUTH,
                        commandName: 'toMain',
                    },
                ],
            },
            stairwellAfterDeath: {
                main: [
                    {
                        hint: 'go up left',
                        prompt_pattern: ALIASES.GO_NORTHWEST,
                        commandName: 'exitLeftUpper',
                    },
                    {
                        hint: 'go down left',
                        prompt_pattern: ALIASES.GO_SOUTHWEST,
                        commandName: 'exitLeftLower',
                    },
                ],
            },
            gargoyleRoom: {
                main: [
                    {
                        hint: 'go left',
                        prompt_pattern: ALIASES.GO_WEST,
                        commandName: 'exitLeft',
                    },
                    {
                        hint: 'go right',
                        prompt_pattern: ALIASES.GO_EAST,
                        commandName: 'exitRight',
                    },
                    {
                        hint: 'go down',
                        prompt_pattern: ALIASES.GO_SOUTH,
                        commandName: 'toPit',
                    },
                ],
                pit: [
                    {
                        hint: 'go down',
                        prompt_pattern: ALIASES.GO_SOUTH,
                        commandName: 'exitBottom',
                    },
                    {
                        hint: 'go up',
                        prompt_pattern: ALIASES.GO_NORTH,
                        commandName: 'toMain',
                    },
                ],
            },
            heartMaxUpRoom: {
                main: [
                    {
                        hint: 'go right',
                        prompt_pattern: ALIASES.GO_EAST,
                        commandName: 'exitRight',
                    },
                ],
            },
            cubeOfZoeRoom: {
                main: [
                    {
                        hint: 'go up left',
                        prompt_pattern: ALIASES.GO_NORTHWEST,
                        commandName: 'exitLeftUpper',
                    },
                    {
                        hint: 'go left',
                        prompt_pattern: ALIASES.GO_WEST,
                        commandName: 'exitLeftMiddle',
                    },
                    {
                        hint: 'go down left',
                        prompt_pattern: ALIASES.GO_SOUTHWEST,
                        commandName: 'exitLeftLower',
                    },
                    {
                        hint: 'go up right',
                        prompt_pattern: ALIASES.GO_NORTHEAST,
                        commandName: 'toUpperRightLedge',
                    },
                    {
                        hint: 'go right',
                        prompt_pattern: ALIASES.GO_EAST,
                        commandName: 'toMiddleRightLedge',
                    },
                    {
                        hint: 'go down right',
                        prompt_pattern: ALIASES.GO_SOUTHEAST,
                        commandName: 'exitRightLower',
                    },
                    {
                        hint: 'get orb',
                        prompt_pattern: ALIASES.GET_ORB,
                        commandName: 'locationCubeOfZoe',
                    },
                ],
                upperRightLedge: [
                    {
                        hint: 'go right',
                        prompt_pattern: ALIASES.GO_EAST,
                        commandName: 'exitRightUpper',
                    },
                    {
                        hint: 'go left',
                        prompt_pattern: ALIASES.GO_WEST,
                        commandName: 'toMain',
                    },
                    {
                        hint: 'go down',
                        prompt_pattern: ALIASES.GO_SOUTH,
                        commandName: 'toMain',
                    },
                    // Special prompts
                    {
                        hint: 'open shortcut',
                        prompt_pattern: '^.*\\b(barrier|open|pressure|plate|shortcut|use)\\b.*$',
                        commandName: 'openShortcut',
                    },
                ],
                middleRightLedge: [
                    {
                        hint: 'go right',
                        prompt_pattern: ALIASES.GO_EAST,
                        commandName: 'exitRightMiddle',
                    },
                    {
                        hint: 'go down',
                        prompt_pattern: ALIASES.GO_SOUTH,
                        commandName: 'toMain',
                    },
                ],
            },
            shortcutToWarpRooms: {
                main: [
                    {
                        hint: 'go left',
                        prompt_pattern: ALIASES.GO_WEST,
                        commandName: 'exitLeft',
                    },
                    {
                        hint: 'go right',
                        prompt_pattern: ALIASES.GO_EAST,
                        commandName: 'toRightSide',
                    },
                    {
                        hint: 'open shortcut',
                        prompt_pattern: '^.*\\b(barrier|open|pressure|plate|shortcut|use)\\b.*$',
                        commandName: 'openShortcut',
                    },
                ],
                rightSide: [
                    {
                        hint: 'go right',
                        prompt_pattern: ALIASES.GO_EAST,
                        commandName: 'exitRight',
                    },
                    {
                        hint: 'go left',
                        prompt_pattern: ALIASES.GO_WEST,
                        commandName: 'toMain',
                    },
                ],
            },
            lifeMaxUpRoom: {
                main: [
                    {
                        hint: 'go left',
                        prompt_pattern: ALIASES.GO_WEST,
                        commandName: 'exitLeft',
                    },
                ],
            },
            forestCutscene: {
                glade: [
                    {
                        hint: 'go right',
                        prompt_pattern: ALIASES.GO_EAST,
                        commandName: 'fromGladeToDrawbridge',
                    },
                    {
                        hint: 'go left',
                        prompt_pattern: ALIASES.GO_WEST,
                        commandName: 'fromGladeToMain',
                    },
                ],
                drawbridge: [
                    {
                        hint: 'go right',
                        prompt_pattern: ALIASES.GO_EAST,
                        commandName: 'exitRight',
                    },
                    {
                        hint: 'go left',
                        prompt_pattern: ALIASES.GO_WEST,
                        commandName: 'fromDrawbridgeToGlade',
                    },
                ],
                main: [
                    {
                        hint: 'go right',
                        prompt_pattern: ALIASES.GO_EAST,
                        commandName: 'fromMainToGlade',
                    },
                ],
            },
            loadingRoomToMarbleGallery: {
                main: [
                    {
                        hint: 'go left',
                        prompt_pattern: ALIASES.GO_WEST,
                        commandName: 'exitLeft',
                    },
                    {
                        hint: 'go right',
                        prompt_pattern: ALIASES.GO_EAST,
                        commandName: 'exitRight',
                    },
                ],
            },
            loadingRoomToWarpRooms: {
                main: [
                    {
                        hint: 'go left',
                        prompt_pattern: ALIASES.GO_WEST,
                        commandName: 'exitLeft',
                    },
                    {
                        hint: 'go right',
                        prompt_pattern: ALIASES.GO_EAST,
                        commandName: 'exitRight',
                    },
                ],
            },
            loadingRoomToAlchemyLaboratory: {
                main: [
                    {
                        hint: 'go left',
                        prompt_pattern: ALIASES.GO_WEST,
                        commandName: 'exitLeft',
                    },
                    {
                        hint: 'go right',
                        prompt_pattern: ALIASES.GO_EAST,
                        commandName: 'exitRight',
                    },
                ],
            },
            loadingRoomToUndergroundCaverns: {
                main: [
                    {
                        hint: 'go left',
                        prompt_pattern: ALIASES.GO_WEST,
                        commandName: 'exitLeft',
                    },
                    {
                        hint: 'go right',
                        prompt_pattern: ALIASES.GO_EAST,
                        commandName: 'exitRight',
                    },
                ],
            },
            saveRoomA: {
                main: [
                    {
                        hint: 'go left',
                        prompt_pattern: ALIASES.GO_WEST,
                        commandName: 'exitLeft',
                    },
                ],
            },
            saveRoomB: {
                main: [
                    {
                        hint: 'go right',
                        prompt_pattern: ALIASES.GO_EAST,
                        commandName: 'exitRight',
                    },
                ],
            },
            saveRoomC: {
                main: [
                    {
                        hint: 'go right',
                        prompt_pattern: ALIASES.GO_EAST,
                        commandName: 'exitRight',
                    },
                ],
            },
        },
    }

    function getNewInstance(source) {
        const result = {
            logic: source.logic,
            roomData: source.roomData,
            memo: new Set(),
        }
        result.currentState = {
            stage: 'castleEntrance',
            room: 'forestCutscene',
            section: 'main',
            positionX: 128,
            positionY: 128,
            time: 3600.0,
            techniqueLogicalRisks: true,
            techniqueSolveBoxPuzzle: true,
            progressionRewardTracking: true,
        }
        // Add every SECRET text to the memo so it is initially hidden
        Object.entries(ROOM_TEXTS)
        .forEach(([stageName, stageTexts]) => {
            Object.entries(stageTexts)
            .forEach(([roomName, roomTexts]) => {
                roomTexts.keys()
                .filter((textKey) => {
                    return roomTexts.at(textKey).displayType === 'SECRET'
                })
                .forEach((textKey) => {
                    const memoId = `ROOM_TEXTS.${stageName}.${roomName}.${textKey}`
                    result.memo.add(memoId)
                })
            })
        })
        return result
    }

    function getRenderedState(instance, scale=2) {
        const renderRoom = false
        const renderCompass = true
        const result = []
        if (renderRoom) {
            result.push('')
            const roomInfo = instance.roomData[instance.currentState.stage][instance.currentState.room]
            for (let row = 0; row < (scale * roomInfo.rows); row++) {
                const cells = []
                for (let column = 0; column < (scale * roomInfo.columns); column++) {
                    let cell = '.'
                    const left = (256 / scale) * column
                    const right = left + (256 / scale)
                    const top = (256 / scale) * row
                    const bottom = top + (256 / scale)
                    if (
                        instance.currentState.positionX >= left &&
                        instance.currentState.positionX < right &&
                        instance.currentState.positionY >= top &&
                        instance.currentState.positionY < bottom
                    ) {
                        cell = '@'
                    }
                    cells.push(cell)
                }
                result.push(cells.join(''))
            }
        }
        result.push('')
        const stageTexts = ROOM_TEXTS[instance.currentState.stage] ?? {}
        const roomTexts = stageTexts[instance.currentState.room] ?? ROOM_TEXTS.DEFAULT_STAGE.DEFAULT_ROOM
        roomTexts.keys()
        .filter((textKey) => {
            const memoId = `ROOM_TEXTS.${instance.currentState.stage}.${instance.currentState.room}.${textKey}`
            return roomTexts.at(textKey).displayType === 'ALWAYS' || !instance.memo.has(memoId)
        })
        .filter((textKey) => {
            return roomTexts.at(textKey).requirements
            .some((requirementInfo) => {
                return common.isValidRequirement(instance.currentState, requirementInfo)
            })
        })
        .forEach((textKey) => {
            roomTexts.at(textKey).text
            .forEach((textLine) => {
                let debug = ''
                if (textLine === 'DARKNESS') {
                    debug = ` - ${instance.currentState.stage}.${instance.currentState.room}.${instance.currentState.section}`
                }
                result.push(textLine + debug)
            })
            const memoId = `ROOM_TEXTS.${instance.currentState.stage}.${instance.currentState.room}.${textKey}`
            instance.memo.add(memoId)
        })
        CUSTOM_TEXTS.keys()
        .filter((textKey) => {
            const memoId = `CUSTOM_TEXTS.${textKey}`
            return CUSTOM_TEXTS.at(textKey).displayType === 'ALWAYS' || !instance.memo.has(memoId)
        })
        .filter((textKey) => {
            return CUSTOM_TEXTS.at(textKey).requirements
            .some((requirementInfo) => {
                return common.isValidRequirement(instance.currentState, requirementInfo)
            })
        })
        .forEach((textKey) => {
            CUSTOM_TEXTS.at(textKey).text
            .forEach((textLine) => {
                result.push(textLine)
            })
            const memoId = `CUSTOM_TEXTS.${textKey}`
            instance.memo.add(memoId)
        })
        // Render compass
        if (renderCompass) {
            // 7 8 9
            // 4 + 6
            // 1 2 3
            result.push('')
            const compass = getCompass(instance)
            const lines = []
            lines.push([
                compass['7'] ? '7' : '.',
                compass['8'] ? '8' : '.',
                compass['9'] ? '9' : '.',
            ])
            lines.push([
                compass['4'] ? '4' : '.',
                '+',
                compass['6'] ? '6' : '.',
            ])
            lines.push([
                compass['1'] ? '1' : '.',
                compass['2'] ? '2' : '.',
                compass['3'] ? '3' : '.',
            ])
            result.push(lines.at(0).join(' '))
            result.push(lines.at(1).join(' '))
            result.push(lines.at(2).join(' '))
        }
        return result
    }

    function getCompass(instance) {
        const commands = getCommands(instance)
        const result = {
            '1': false,
            '2': false,
            '3': false,
            '4': false,
            // '5': false,
            '6': false,
            '7': false,
            '8': false,
            '9': false,
        }
        Object.keys(result)
        .forEach((reply) => {
            if (
                instance.currentState.stage in PROMPTS &&
                instance.currentState.room in PROMPTS[instance.currentState.stage] &&
                instance.currentState.section in PROMPTS[instance.currentState.stage][instance.currentState.room]
            ) {
                const matchingPrompt = PROMPTS[instance.currentState.stage][instance.currentState.room][instance.currentState.section]
                .find((command) => {
                    const re = new RegExp(command.prompt_pattern, 'i')
                    return re.test(reply)
                })
                if (matchingPrompt !== undefined) {
                    const validCommandInfo = Object.values(commands)
                    .filter((commandInfo) => {
                        return commandInfo.validInd
                    })
                    .find((commandInfo) => {
                        return commandInfo.command.commandName === matchingPrompt.commandName
                    })
                    if (validCommandInfo !== undefined) {
                        result[reply] = true
                    }
                }
            }
        })
        return result
    }

    function processReply(instance, reply) {
        const replyStr = reply.toString().toLowerCase()
        // TODO(sestren): Add 'map' command
        if (replyStr === 'state') {
            console.log('currentState:', instance.currentState)
        }
        else if (replyStr === 'look') {
            const stageTexts = ROOM_TEXTS[instance.currentState.stage] ?? {}
            const roomTexts = stageTexts[instance.currentState.room] ?? ROOM_TEXTS.DEFAULT_STAGE.DEFAULT_ROOM
            roomTexts.keys()
            .filter((textKey) => {
                return ['OPTIONAL', 'SECRET'].includes(roomTexts.at(textKey).displayType)
            })
            .filter((textKey) => {
                return roomTexts.at(textKey).requirements
                .some((requirementInfo) => {
                    return common.isValidRequirement(instance.currentState, requirementInfo)
                })
            })
            .forEach((textKey) => {
                const memoId = `ROOM_TEXTS.${instance.currentState.stage}.${instance.currentState.room}.${textKey}`
                instance.memo.delete(memoId)
            })
        }
        else if (replyStr === 'hint') {
            Object.entries(getCommands(instance))
            .forEach(([commandKey, commandInfo]) => {
                if (commandInfo.validInd) {
                    console.log(` ${commandKey} => ${commandInfo.command.commandName}`)
                }
                else {
                    console.log(` --    ${commandInfo.command.commandName}`)
                }
            })
        }
        else if (replyStr.startsWith('find ')) {
            const goal = {}
            let searchTime = 60.0
            reply.split(' ').slice(1)
            .forEach((searchTerm) => {
                const kv = searchTerm.split('=')
                if (kv.at(0) === 't') {
                    searchTime = Number.parseFloat(kv.at(1))
                }
                else {
                    let value = kv.at(1)
                    if (['true', 'false'].includes(value.toLowerCase())) {
                        value = (value === 'true')
                    }
                    goal[kv.at(0)] = value
                }
            })
            const searchState = structuredClone(instance.currentState)
            searchState.time = Math.min(searchTime, searchState.time)
            const nextState = common.findGoal(instance.logic, searchState, goal, false)
            if (nextState === null) {
                console.log('GOAL NOT FOUND')
            }
            else {
                nextState.time = Math.max(0, instance.currentState.time - (searchTime - nextState.time))
                Object.assign(instance.currentState, nextState)
            }
        }
        else if (replyStr.startsWith('cheat ')) {
            const cheats = {}
            reply.split(' ').slice(1)
            .forEach((cheatPair) => {
                const kv = cheatPair.split('=')
                let value = kv.at(1)
                if (['true', 'false'].includes(value.toLowerCase())) {
                    value = (value === 'true')
                }
                cheats[kv.at(0)] = value
            })
            Object.assign(instance.currentState, cheats)
        }
        else {
            const commands = getCommands(instance)
            if (reply in commands) {
                if (commands[reply].validInd) {
                    const prevState = structuredClone(instance.currentState)
                    common.updateStateWithOutcome(instance.currentState, commands[reply].command.outcome)
                    Object.entries(instance.currentState)
                    .filter(([stateKey, stateValue]) => {
                        return !(['stage', 'room', 'positionX', 'positionY'].includes(stateKey))
                    })
                    .forEach(([stateKey, stateValue]) => {
                        if (stateValue !== prevState[stateKey]) {
                            console.log(` + ${stateKey} = ${stateValue}`)
                        }
                    })
                }
                else {
                    console.log('INVALID COMMAND')
                }
            }
            else {
                let chosenCommand
                if (reply in commands) {
                    chosenCommand = commands[reply].command
                }
                else if (
                    instance.currentState.stage in PROMPTS &&
                    instance.currentState.room in PROMPTS[instance.currentState.stage] &&
                    instance.currentState.section in PROMPTS[instance.currentState.stage][instance.currentState.room]
                ) {
                    const matchingPrompt = PROMPTS[instance.currentState.stage][instance.currentState.room][instance.currentState.section]
                    .find((command) => {
                        const re = new RegExp(command.prompt_pattern, 'i')
                        return re.test(reply)
                    })
                    if (matchingPrompt !== undefined) {
                        const validCommandInfo = Object.values(commands)
                        .filter((commandInfo) => {
                            return commandInfo.validInd
                        })
                        .find((commandInfo) => {
                            return commandInfo.command.commandName === matchingPrompt.commandName
                        })
                        if (validCommandInfo !== undefined) {
                            chosenCommand = validCommandInfo.command
                        }
                        else {
                            console.log('INVALID COMMAND')
                            return
                        }
                    }
                    else {
                        console.log('INVALID COMMAND')
                        return
                    }
                }
                else {
                    console.log('INVALID COMMAND')
                    return
                }
                // console.log('chosenCommand:', chosenCommand)
                const prevState = structuredClone(instance.currentState)
                common.updateStateWithOutcome(instance.currentState, chosenCommand.outcome)
                // Automatically choose the next command if that command is a teleport
                const nextCommands = getCommands(instance)
                if (
                    Object.keys(nextCommands).length == 1 &&
                    '#1' in nextCommands &&
                    nextCommands['#1'].validInd &&
                    Object.keys(nextCommands['#1'].command.requirement).length == 0
                ) {
                    common.updateStateWithOutcome(instance.currentState, nextCommands['#1'].command.outcome)
                }
                Object.entries(instance.currentState)
                .filter(([stateKey, stateValue]) => {
                    return !(['stage', 'room', 'positionX', 'positionY'].includes(stateKey))
                })
                .forEach(([stateKey, stateValue]) => {
                    if (stateValue !== prevState[stateKey]) {
                        console.log(` + ${stateKey} = ${stateValue}`)
                    }
                })
            }
        }
    }

    function getCommands(instance) {
        const result = {}
        const commandMap = new Map()
        instance.logic[instance.currentState.stage][instance.currentState.room]
        .filter((command) => {
            // If a command is a location check, only count it if reward-tracking is enabled
            return (
                (
                    (command.commandName ?? '').startsWith('location') &&
                    (command.requirement.progressionRewardTracking ?? false)
                ) ||
                !(command.commandName ?? '').startsWith('location')
            )
        })
        .toSorted((a, b) => {
            let sortKey = a.commandName.localeCompare(b.commandName)
            if (sortKey === 0) {
                const A = common.isValidRequirement(instance.currentState, a.requirement) ? 1 : 0
                const B = common.isValidRequirement(instance.currentState, b.requirement) ? 1 : 0
                sortKey = B - A
            }
            return sortKey
        })
        .forEach((command) => {
            if (!(commandMap.has(command.commandName))) {
                const commandId = '1234567890abcdefghijklmnopqrstuvwxyz'.at(commandMap.size)
                result[`#${commandId}`] = {
                    command: command,
                    validInd: common.isValidRequirement(instance.currentState, command.requirement),
                }
                commandMap.set(command.commandName, [])
            }
            commandMap.get(command.commandName).push(command)
        })
        return result
    }

    const exports = {
        CUSTOM_TEXTS: CUSTOM_TEXTS,
        ROOM_TEXTS: ROOM_TEXTS,
        getNewInstance: getNewInstance,
        getRenderedState: getRenderedState,
        processReply: processReply,
        getCommands: getCommands,
    }
    if (self) {
        self.sotnShuffler = Object.assign(self.sotnShuffler || {}, {
            interactivePlayer: exports,
        })
    } else {
        module.exports = exports
    }
})(typeof (self) !== 'undefined' ? self : null)
