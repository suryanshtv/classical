import { EmbedBuilder, CommandInteraction, Client } from "discord.js"

export default {
    name: "pause",
    description: "Pause the currently playing music",

	
    /**
     * 
     * @param {Client} client 
     * @param {CommandInteraction} interaction 
     */

    run: async (client, interaction) => {
        await interaction.deferReply({
          ephemeral: false
        });
        if (!interaction.member.voice.channel) return interaction.editReply({ embeds: [new EmbedBuilder().setColor(client.embedColor).setDescription("Connect to a VC first!")] });
        if (interaction.guild.members.me.voice.channel && interaction.guild.members.me.voice.channelId !== interaction.member.voice.channelId) return interaction.editReply({ embeds: [new EmbedBuilder().setColor(client.embedColor).setDescription(`Please connect to <#${interaction.guild.members.me.voice.channelId}> to use this command.`)] });

        const player = interaction.client.manager.get(interaction.guildId);

        if (!player.queue.current) {
            let thing = new EmbedBuilder()
                .setColor("Red")
                .setDescription("There is no music playing.");
            return interaction.editReply({embeds: [thing]});
        }

        const emojipause = client.emoji.pause;

        if (player.paused) {
            let thing = new EmbedBuilder()
                .setColor("Red")
                .setDescription(`${emojipause} The player is already paused.`)
                .setTimestamp()
                return interaction.editReply({embeds: [thing]});
        }

        player.pause(true);

        const song = player.queue.current;

        let thing = new EmbedBuilder()
            .setColor(client.embedColor)
            .setTimestamp()
            .setDescription(`${emojipause} **Paused**\n[${song.title}](${song.uri})`)
          return interaction.editReply({embeds: [thing]});
	
    }
};
