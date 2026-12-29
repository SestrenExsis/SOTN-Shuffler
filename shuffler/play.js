const fs = require('fs')
const readline = require('node:readline')
const yargs = require('yargs')
const { stdin: input, stdout: output } = require('node:process')
const rl = readline.createInterface({ input, output })

const interactivePlayer = require('./src/interactive-player.js')

const TYPOS = {
    'You now possess ': 'You now prossess ',
}

function run(instance) {
    const renderedState = interactivePlayer.getRenderedState(instance)
    console.log(renderedState.join('\n'))
    const commands = interactivePlayer.getCommands(instance)
    // Object.entries(commands)
    // .forEach(([commandKey, commandInfo]) => {
    //     if (commandInfo.validInd) {
    //         console.log(` ${commandKey} => ${commandInfo.command.commandName}`)
    //     }
    //     else {
    //         console.log(` --    ${commandInfo.command.commandName}`)
    //     }
    // })
    rl.question('> ', (reply) => {
        interactivePlayer.processReply(instance, commands, reply)
        run(instance)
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
            const instance = interactivePlayer.getNewInstance(debugFile)
            argv.replies
            .forEach((reply) => {
                const commands = interactivePlayer.getCommands(instance)
                // Object.entries(commands)
                // .forEach(([commandKey, commandInfo]) => {
                //     if (commandInfo.validInd) {
                //         console.log(` ${commandKey} => ${commandInfo.command.commandName}`)
                //     }
                //     else {
                //         console.log(` --    ${commandInfo.command.commandName}`)
                //     }
                // })
                interactivePlayer.processReply(instance, commands, reply)
            })
            run(instance)
        },
    })
    .demandCommand(1)
    .help()
    .parse()