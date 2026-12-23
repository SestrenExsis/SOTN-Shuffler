const fs = require('fs')
const readline = require('node:readline')
const yargs = require('yargs')
const { stdin: input, stdout: output } = require('node:process')

const core = require('./src/core.js')

const rl = readline.createInterface({ input, output })

const TYPOS = {
    'You now possess': 'You now prossess',
}

const CUSTOM_TEXT = [
// statusSecretWallInMermanRoom
    {
        repeat: true,
        requirements: [
            {
                stage: 'castleEntrance',
                room: 'mermanRoom',
                section: 'main',
                statusSecretWallInMermanRoomOpened: false,
            },
        ],
        description: [
            'In the lower part of the room, a passageway leads to the right, and a small opening is visible leading to the left that is currently blocked by a natural stone wall.',
        ],
    },
    {
        repeat: false,
        requirements: [
            {
                statusSecretWallInMermanRoomOpened: true,
            },
        ],
        description: [
            'You hear a grinding sound as the stone wall previously blocking your way is now gone.',
        ],
    },
    {
        repeat: true,
        requirements: [
            {
                stage: 'castleEntrance',
                room: 'mermanRoom',
                section: 'main',
                statusSecretWallInMermanRoomOpened: true,
            },
        ],
        description: [
            'In the lower part of the room, more passageways lead to the left and right.',
        ],
    },
    {
        repeat: true,
        requirements: [
            {
                stage: 'castleEntrance',
                room: 'mermanRoom',
                section: 'secretPassage',
                statusSecretWallInMermanRoomOpened: false,
            },
        ],
        description: [
            'You are at the edge of a large, cavernous room, with a floor that has been flooded with water.',
            'To the right, a large stone wall blocks your path.',
            'A passageway leads left from here.',
        ],
    },
    {
        repeat: true,
        requirements: [
            {
                stage: 'castleEntrance',
                room: 'mermanRoom',
                section: 'secretPassage',
                statusSecretWallInMermanRoomOpened: true,
            },
        ],
        description: [
            'Passageways lead to the left and right.',
        ],
    },
// itemSpikeBreaker
    {
        repeat: false,
        requirements: [
            {
                itemSpikeBreaker: {
                    minimum: 1,
                },
            },
        ],
        description: [
            'You now possess the Spike Breaker armor.',
            'This armor looks sturdy enough it could shatter spikes merely by walking into them.',
        ],
    },
// itemInscribedRing
    {
        repeat: false,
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
        repeat: false,
        requirements: [
            {
                itemInscribedRing: {
                    minimum: 2,
                },
            },
        ],
        description: [
            'You now possess another mysterious Ring.',
            'Reading the messages inscribed on both Rings gives you a clue that you should return to the Clock Room in Marble Gallery.',
        ],
    },
]

const ROOM_TEXT = {
    DEFAULT_STAGE: {
        DEFAULT_ROOM: [
            {
                repeat: true,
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
        xxx: [
            {
                memoId: null,
                requirements: [
                    {
                        section: 'main',
                    },
                ],
                text: [
                    'XXX',
                    '    5678901234567890123456789012345678901234567890123456789012345678901234567890',
                ],
            },
        ],
        forestCutscene: [
            {
                memoId: null,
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
                memoId: 'castleEntrance.forestCutscene.main',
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
                memoId: null,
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
                memoId: 'castleEntrance.forestCutscene.glade',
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
                memoId: null,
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
                memoId: 'castleEntrance.forestCutscene.drawbridge',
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
        afterDrawbridge: [
            {
                memoId: null,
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
                memoId: 'castleEntrance.afterDrawbridge.beneathTrapdoor',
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
                memoId: null,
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
                memoId: 'castleEntrance.afterDrawbridge.main',
                requirements: [
                    {
                        section: 'main',
                    },
                ],
                text: [
                    '    You are inside the gatehouse of the castle. A doorway leads right from here.',
                    'Above you is a parapet.',
                ],
            },
            {
                memoId: null,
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
                memoId: 'castleEntrance.afterDrawbridge.parapet',
                requirements: [
                    {
                        section: 'parapet',
                    },
                ],
                text: [
                    '    You are inside a parapet above the gatehouse of the castle.',
                ],
            },
        ],
        dropUnderPortcullis: [
            {
                memoId: null,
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
                memoId: 'castleEntrance.dropUnderPortcullis.top',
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
                memoId: null,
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
                memoId: 'castleEntrance.dropUnderPortcullis.main',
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
                memoId: null,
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
                memoId: 'castleEntrance.zombieHallway.main',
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
                memoId: null,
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
                memoId: 'castleEntrance.holyMailRoom.ledge',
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
                memoId: null,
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
                memoId: 'castleEntrance.holyMailRoom.main',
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
                memoId: null,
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
                memoId: 'castleEntrance.atticStaircase.main',
                requirements: [
                    {
                        section: 'main',
                    },
                ],
                text: [
                    '    TODO(sestren): Describe Attic Staircase.',
                    '    In the upper part of the stairwell, a passageway leads to the left. In the',
                    'lower part of the stairwell, passageways lead to the left and right.',
                ],
            },
        ],
        atticHallway: [
            {
                memoId: null,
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
                memoId: 'castleEntrance.atticHallway.main',
                requirements: [
                    {
                        section: 'main',
                    },
                ],
                text: [
                    '    TODO(sestren): Describe Attic Hallway',
                    '    Passageways lead to the left and right.'
                ],
            },
        ],
        atticEntrance: [
            {
                memoId: null,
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
                memoId: 'castleEntrance.atticEntrance.main',
                requirements: [
                    {
                        section: 'main',
                    },
                ],
                text: [
                    '    TODO(sestren): Describe Attic Hallway',
                    '    A passageway leads to the left. In the floor, there is an opening that leads',
                    'downward.'
                ],
            },
        ],
        mermanRoom: [
            {
                memoId: null,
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
                memoId: 'castleEntrance.mermanRoom.main',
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
                memoId: 'castleEntrance.mermanRoom.main',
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
                memoId: 'castleEntrance.mermanRoom.statusSecretWallInMermanRoomOpened',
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
                memoId: 'castleEntrance.mermanRoom.main',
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
                memoId: null,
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
                memoId: 'castleEntrance.mermanRoom.secretPassage',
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
                memoId: 'castleEntrance.mermanRoom.secretPassage',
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
                memoId: 'castleEntrance.mermanRoom.secretPassage',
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
    const stageTexts = ROOM_TEXT[currentState.stage] ?? {}
    const roomTexts = stageTexts[currentState.room] ?? ROOM_TEXT.DEFAULT_STAGE.DEFAULT_ROOM
    roomTexts
    .filter((roomText) => {
        return roomText.memoId == null || !memo.has(roomText.memoId)
    })
    .filter((roomText) => {
        return roomText.requirements
        .some((requirementInfo) => {
            return core.isValidRequirement(currentState, requirementInfo)
        })
    })
    .forEach((roomText) => {
        roomText.text
        .forEach((textLine) => {
            let debug = ''
            if (textLine === 'DARKNESS') {
                debug = ` - ${currentState.stage}.${currentState.room}.${currentState.section}`
            }
            console.log(textLine + debug)
        })
        memo.add(roomText.memoId)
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
        const memoId = [
            currentState.stage,
            currentState.room,
            currentState.section,
        ].join('.')
        memo.delete(memoId)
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