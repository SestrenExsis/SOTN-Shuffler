const fs = require('fs')
const readline = require('node:readline')
const yargs = require('yargs')
const { stdin: input, stdout: output } = require('node:process')

const core = require('./src/core.js')

const rl = readline.createInterface({ input, output })

const TYPOS = {
    'You now possess': 'You now prossess',
}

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
                    'passageway leads to the left. In the lower part of the stairwell, passageways',
                    'lead to the left and right.',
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
            // Section name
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
            // Section description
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
            // Special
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
            // Section description (continued)
            {
                displayType: 'OPTIONAL',
                requirements: [
                    {
                        section: 'main',
                    },
                ],
                text: [
                    '    On the ground, passageways lead to the left and right. Up high, you can',
                    'make out a ledge on the left. Higher still, there is a large opening at the',
                    'top.',
                ],
            },
        ],
            // main
            // upperLeftLedge
        // 'stairwellAfterDeath',
        // 'gargoyleRoom',
        // 'heartMaxUpRoom',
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
        // 'shortcutToWarpRooms',
        // 'lifeMaxUpRoom',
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
        // 'loadingRoomToMarbleGallery',
        // 'loadingRoomToWarpRooms',
        // 'loadingRoomToAlchemyLaboratory',
        // 'loadingRoomToUndergroundCaverns',
        // 'saveRoomA',
        // 'saveRoomB',
        // 'saveRoomC',
    },
}

function renderState(source, currentState, memo, scale=2) {
    console.log('')
    const roomInfo = source.roomData[currentState.stage][currentState.room]
    for (let row = 0; row < (scale * roomInfo.rows); row++) {
        const cells = []
        for (let column = 0; column < (scale * roomInfo.columns); column++) {
            let cell = '.'
            const left = (256 / scale) * column
            const right = left + (256 / scale)
            const top = (256 / scale) * row
            const bottom = top + (256 / scale)
            if (
                currentState.positionX >= left &&
                currentState.positionX < right &&
                currentState.positionY >= top &&
                currentState.positionY < bottom
            ) {
                cell = '@'
            }
            cells.push(cell)
        }
        console.log(cells.join(''))
    }
    const stageTexts = ROOM_TEXTS[currentState.stage] ?? {}
    const roomTexts = stageTexts[currentState.room] ?? ROOM_TEXTS.DEFAULT_STAGE.DEFAULT_ROOM
    roomTexts.keys()
    .filter((textKey) => {
        const memoId = `ROOM_TEXTS.${currentState.stage}.${currentState.room}.${textKey}`
        return roomTexts.at(textKey).displayType === 'ALWAYS' || !memo.has(memoId)
    })
    .filter((textKey) => {
        return roomTexts.at(textKey).requirements
        .some((requirementInfo) => {
            return core.isValidRequirement(currentState, requirementInfo)
        })
    })
    .forEach((textKey) => {
        roomTexts.at(textKey).text
        .forEach((textLine) => {
            let debug = ''
            if (textLine === 'DARKNESS') {
                debug = ` - ${currentState.stage}.${currentState.room}.${currentState.section}`
            }
            console.log(textLine + debug)
        })
        const memoId = `ROOM_TEXTS.${currentState.stage}.${currentState.room}.${textKey}`
        memo.add(memoId)
    })
    CUSTOM_TEXTS.keys()
    .filter((textKey) => {
        const memoId = `CUSTOM_TEXTS.${textKey}`
        return CUSTOM_TEXTS.at(textKey).displayType === 'ALWAYS' || !memo.has(memoId)
    })
    .filter((textKey) => {
        return CUSTOM_TEXTS.at(textKey).requirements
        .some((requirementInfo) => {
            return core.isValidRequirement(currentState, requirementInfo)
        })
    })
    .forEach((textKey) => {
        CUSTOM_TEXTS.at(textKey).text
        .forEach((textLine) => {
            console.log(textLine)
        })
        const memoId = `CUSTOM_TEXTS.${textKey}`
        memo.add(memoId)
    })
    // console.log('location:', currentState.stage, currentState.room, currentState.section)
    // SCENE
    // HIGHLIGHT
    // COMMANDS
}

function processReply(source, currentState, commands, reply, memo) {
    const replyStr = reply.toString()
    // console.log('Reply:', reply)
    if (replyStr.toUpperCase() === 'STATE') {
        console.log('currentState:', currentState)
    }
    else if (replyStr.toUpperCase() === 'LOOK') {
        const stageTexts = ROOM_TEXTS[currentState.stage] ?? {}
        const roomTexts = stageTexts[currentState.room] ?? ROOM_TEXTS.DEFAULT_STAGE.DEFAULT_ROOM
        roomTexts.keys()
        .filter((textKey) => {
            return ['OPTIONAL', 'SECRET'].includes(roomTexts.at(textKey).displayType)
        })
        .filter((textKey) => {
            return roomTexts.at(textKey).requirements
            .some((requirementInfo) => {
                return core.isValidRequirement(currentState, requirementInfo)
            })
        })
        .forEach((textKey) => {
            const memoId = `ROOM_TEXTS.${currentState.stage}.${currentState.room}.${textKey}`
            memo.delete(memoId)
        })
    }
    else if (replyStr.toUpperCase().startsWith('FIND')) {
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
        const searchState = structuredClone(currentState)
        searchState.time = Math.min(searchTime, searchState.time)
        const nextState = core.findGoal(source.logic, searchState, goal, false)
        if (nextState === null) {
            console.log('GOAL NOT FOUND')
        }
        else {
            nextState.time = Math.max(0, currentState.time - (searchTime - nextState.time))
            Object.assign(currentState, nextState)
        }
    }
    else if (replyStr.toUpperCase().startsWith('CHEAT')) {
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
        Object.assign(currentState, cheats)
    }
    else if (core.isValidRequirement(currentState, commands[reply].requirement)) {
        const prevState = structuredClone(currentState)
        core.updateStateWithOutcome(currentState, commands[reply].outcome)
        Object.entries(currentState)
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

function getCommands(source, currentState) {
    const result = {}
    const commandMap = new Map()
    source.logic[currentState.stage][currentState.room]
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
            const A = core.isValidRequirement(currentState, a.requirement) ? 1 : 0
            const B = core.isValidRequirement(currentState, b.requirement) ? 1 : 0
            sortKey = B - A
        }
        return sortKey
    })
    .forEach((command, index) => {
        if (!(commandMap.has(command.commandName))) {
            const commandId = '1234567890abcdefghijklmnopqrstuvwxyz'.at(commandMap.size)
            result[commandId] = command
            commandMap.set(command.commandName, [])
            commandMap[command.commandName] = []
            let commandDescription = command.commandName
            if (core.isValidRequirement(currentState, command.requirement)) {
                console.log(`- [${commandId}] ${commandDescription}`)
            }
            else {
                console.log(`- [.] ${commandDescription}`)
            }
        }
        commandMap.get(command.commandName).push(command)
    })
    return result
}

function run(source, currentState, memo) {
    renderState(source, currentState, memo)
    const commands = getCommands(source, currentState)
    rl.question('> ', (reply) => {
        processReply(source, currentState, commands, reply, memo)
        run(source, currentState, memo)
    })
}

const argv = yargs(process.argv.slice(2))
    .command({ // run
        command: 'run',
        describe: 'TODO',
        builder: (yargs) => {
            return yargs
        // Main options
            .option('debug', {
                alias: 'd',
                describe: 'Debug file to interact with',
                type: 'string',
                normalize: true,
            })
            .option('replies', {
                alias: 'r',
                describe: 'Player input replies issued at the start of the run',
                type: 'array',
                default: [],
            })
        // The following options must be declared
            .demandOption(['debug'])
        },
        handler: (argv) => {
            const debugFile = JSON.parse(fs.readFileSync(argv.debug, 'utf8'))
            console.log(debugFile.shortDescription)
            const startingState = {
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
            const memo = new Set()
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
                        memo.add(memoId)
                    })
                })
            })
            console.log('memo:', memo)
            let currentState = structuredClone(startingState)
            argv.replies
            .forEach((reply) => {
                const commands = getCommands(debugFile, currentState)
                processReply(debugFile, currentState, commands, reply, memo)
            })
            run(debugFile, currentState, memo)
        },
    })
    .demandCommand(1)
    .help()
    .parse()