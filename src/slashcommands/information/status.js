
import { EmbedBuilder, version, CommandInteraction, Client } from "discord.js";
import moment from "moment";
import 'moment-duration-format';
import os from 'os'
import si from 'systeminformation';

export default {
    name: "status",
    description: "status?",
    run: async (client, interaction) => {

      await interaction.deferReply({
            ephemeral: false
        });
        
       const duration1 = moment.duration(interaction.client.uptime).format(" D [days], H [hrs], m [mins], s [secs]");
        const cpu = await si.cpu();
        const about = interaction.client.emoji.about;
        let ccount = client.channels.cache.size;
        let scount = client.guilds.cache.size;
        let mcount = 0; 
client.guilds.cache.forEach((guild) => {
    mcount += guild.memberCount 

})
        const embed = new EmbedBuilder()
            .setColor(interaction.client.embedColor)
            .setThumbnail(interaction.client.user.displayAvatarURL())
            .setColor("#F6C6EA")
            .setDescription(`Technical nerds`)
            .addFields(
                { name: `Discord.js version`, value: `\`${version}\``, inline: true },
                { name: `Runtime`, value: `\`Bun ${typeof Bun !== 'undefined' ? Bun.version : process.version}\``, inline: true },
                { name: `Uptime`, value: `\`${duration1}\``, inline: true },
                { name: `Servers`, value: `\`${scount}\``, inline: true },
                { name: `Channels`, value: `\`${ccount}\``, inline: true },
                { name: `Users`, value: `\`${mcount}\``, inline: true },
                { name: `RAM`, value: `\`${Math.round(os.totalmem() / 1024 / 1024)} MB\``, inline: true },
                { name: `Heap Usage`, value: `\`${Math.round(process.memoryUsage().heapUsed / 1024 / 1024)} MB\``, inline: true },
                { name: `Total Heap`, value: `\`${Math.round(process.memoryUsage().heapTotal / 1024 / 1024)} MB\``, inline: true }
            )
        await interaction.followUp({embeds: [embed]});
    }
}
