import { EmbedBuilder, CommandInteraction, Client } from "discord.js"
import { convertTime } from '../../utils/conversion.js';
import { progressbar } from '../../utils/progressbar.js'

export default {
    name: "nowplaying",
    description: "Show now playing song",
    /**
     * 
     * @param {Client} client 
     * @param {CommandInteraction} interaction 
     */

    run: async (client, interaction) => {
        await interaction.deferReply({
          ephemeral: false
        });
         const player = interaction.client.manager.get(interaction.guildId);

        if (!player.queue.current) {
            let thing = new EmbedBuilder()
                .setColor("Red")
                .setDescription("There is no music playing.");
            return interaction.editReply({embeds: [thing]});
        }

        const song = player.queue.current
        const emojimusic = client.emoji.music;
        var total = song.duration;
        var current = player.position;

        let embed = new EmbedBuilder()
            .setDescription(`${emojimusic} **Now Playing**\n[${song.title}](${song.uri}) - \`[${await convertTime(song.duration)}]\`- [${song.requester}] \n\n\`${progressbar(player)}\``)
            .setThumbnail(song.displayThumbnail("3"))
            .setColor(client.embedColor)
            .addFields({ name: "\u200b", value: `\`${await convertTime(current)} / ${await convertTime(total)}\`` })
         return interaction.editReply({embeds: [embed]})
            
    }
};
