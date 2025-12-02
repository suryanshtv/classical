/**
 * Importing modules
 */
import { Client, GatewayIntentBits, Collection } from "discord.js";
import { LavasfyClient } from "lavasfy";
import erela from "erela.js";
import { readdirSync } from "fs";
import deezer from "erela.js-deezer";
import apple from "erela.js-apple";
import facebook from "erela.js-facebook";
import mongoose from 'mongoose';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

/**
 * Importing custom modules
 */
import './BasePlayer.js';
import config from "../config/config.js";
import Logger from "../utils/logger.js";
import emoji from "../utils/emoji.json" with { type: "json" };

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Class constructor
 */
class musicClient extends Client {
    constructor() {
        super({
            shards: "auto",
            allowedMentions: {
                parse: [],
                repliedUser: false
            },
            intents: [
                GatewayIntentBits.Guilds,
                GatewayIntentBits.GuildMessages,
                GatewayIntentBits.GuildVoiceStates,
                GatewayIntentBits.MessageContent
            ]
        });

        this.commands = new Collection();
        this.slashCommands = new Collection();
        this.config = config;
        this.owner = this.config.ownerID;
        this.prefix = this.config.prefix;
        this.version = this.config.version;
        this.embedColor = this.config.embedColor;
        this.aliases = new Collection();
        this.logger = Logger;
        this.emoji = emoji;
        if (!this.token) this.token = this.config.token;

        /**
         * Setting up the database
         */
        mongoose.connect(this.config.db);
        mongoose.Promise = global.Promise;
        mongoose.connection.on('connected', () => {
            console.log(`Connected to the database.`);
        });
        mongoose.connection.on('disconnected', () => {
            console.log(`Disconnected from the database`);
        });
        mongoose.connection.on('err', (err) => {
            console.log(`Errors in Connections/Database: \n ${err.stack}`);
        });

        /**
         * Error Handler
         */
        this.on("disconnect", () => console.log("Bot is disconnecting..."))
        this.on("reconnecting", () => console.log("Bot reconnecting..."))
        this.on('warn', error => console.log(error));
        this.on('error', error => console.log(error));
        process.on('unhandledRejection', error => console.log(error));
        process.on('uncaughtException', error => console.log(error));
        /**
         * Setting up the erela Client
         */
        const client = this;
        this.Lavasfy = new LavasfyClient({
            clientID: this.config.SpotifyID,
            clientSecret: this.config.SpotifySecret,
            playlistLoadLimit: 5,
            filterAudioOnlyResult: true,
            autoResolve: true,
            useSpotifyMetadata: true,
        },
            [{
                id: this.config.nodes.id,
                host: this.config.nodes.host,
                port: this.config.nodes.port,
                password: this.config.nodes.password,
                secure: this.config.nodes.secure,
            },
            ]);

        this.manager = new erela.Manager({
            plugins: [
                new deezer(),
                new apple(),
                new facebook(),
            ],
            nodes: [
                {
                    identifier: this.config.nodes.id,
                    host: this.config.nodes.host,
                    port: this.config.nodes.port,
                    password: this.config.nodes.password,
                    secure: this.config.nodes.secure,
                },
            ],
            send(id, payload) {
                const guild = client.guilds.cache.get(id);
                if (guild) guild.shard.send(payload);
            },
        })

        this._loadEvents();
        this._loadCommands();
    }

    async _loadEvents() {
        const client = this;
        /*
         * Client Events
         */
        const clientEvents = readdirSync("./src/events/Client/");
        for (const file of clientEvents) {
            const eventName = file.split(".")[0];
            const event = (await import(`../events/Client/${file}`)).default;
            this.on(eventName, event.bind(null, this));
        }
        /*
         * erela Events
         */
        const erelaEvents = readdirSync("./src/events/erela-lava/");
        for (const file of erelaEvents) {
            const eventName = file.split(".")[0];
            const event = (await import(`../events/erela-lava/${file}`)).default;
            client.manager.on(eventName, event.bind(null, client));
        }
    }

    async _loadCommands() {
        /*
         * Command Events
         */
        const commandDirs = readdirSync("./src/commands/");
        for (const dir of commandDirs) {
            const commandFiles = readdirSync(`./src/commands/${dir}/`).filter(f => f.endsWith('.js'));
            for (const file of commandFiles) {
                const module = await import(`../commands/${dir}/${file}`);
                const command = module.default;
                this.logger.log(`Loading ${command.category} commands ${command.name}`, "cmd");
                this.commands.set(command.name, command);
            }
        }
        /*
         * Slash Command Events
         */
        const data = [];

        const slashDirs = readdirSync("./src/slashcommands/");
        for (const dir of slashDirs) {
            const slashCommandFiles = readdirSync(`./src/slashcommands/${dir}/`).filter((files) => files.endsWith(".js"));

            for (const file of slashCommandFiles) {
                const module = await import(`../slashcommands/${dir}/${file}`);
                const slashCommand = module.default;

                if(!slashCommand.name) {
                    console.error(`slashCommandNameError: ${file.split(".")[0]} application command name is required.`);
                    continue;
                }

                if(!slashCommand.description) {
                    console.error(`slashCommandDescriptionError: ${file.split(".")[0]} application command description is required.`);
                    continue;
                }

                this.slashCommands.set(slashCommand.name, slashCommand);
                this.logger.log(`Client SlashCommands Command (/) Loaded: ${slashCommand.name}`, "cmd");
                data.push(slashCommand);
            }
        }
        this.on("ready", async () => {
            await this.application.commands.set(data).then(() => this.logger.log(`Client Application (/) Registered.`, "cmd")).catch((e) => console.log(e));
        });
    }

    connect() {
        return super.login(this.token);
    };
}
export default musicClient;