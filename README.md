# classy-chan-v2024.1

> ### classical im a cute little music bot.
> - A discord music bot made and developed on Discord.JS v14 library.
> - This Bot is made with pure perfection for Discord Music Lovers
> - Bot is now powered by **Bun** runtime for better performance
> - Bot uses Discord.JS library v14.x with ES Modules

#### Requirements
- [Bun](https://bun.sh/) v1.0.0 or higher (recommended)
- OR Node.js v18+ 
- A Lavalink server for music playback
- MongoDB for data persistence

#### Setup and Instructions

```yaml
Step-1:
    - Create a application on https://discord.com/developers.
Step-2:
    - Then go to "BOT" Tab in sidebar of your application you just created.
Step-3:
    - Create a Bot, then copy its Token.
#Remember Not to Share this token or publish it openly.
```
```javascript
Step-4:
//Copy the Token and place it in ./src/config/config.js
...
export default {
    token: process.env.TOKEN || "your-bot-token",
... 
```
```yaml
Step-5:
    - Download all dependencies with "bun install" (or "npm install")
Step-6:
    - Deploy your application/bot with "bun run app.js" or "bun start"
```

#### Environment Variables
Set these environment variables for configuration:
- `TOKEN` - Your Discord bot token
- `PREFIX` - Bot prefix (default: `--`)
- `OWNERID` - Your Discord user ID
- `SPOTIFYID` - Spotify client ID
- `SPOTIFYSECRET` - Spotify client secret
- `MONGO_URI` - MongoDB connection string
- `COLOR` - Embed color
- `LOGS` - Channel ID for logs
- `VERSION` - Bot version

---------------------------------------
```all rights reserved || ©️ 1suryansh previously Suryansh#0001```
