import { EmbedBuilder, CommandInteraction, Client } from "discord.js"

export default {
    name: "clearqueue",
    description: "Clear the present queue of Classical",
	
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
                .setDescription("The queue is empty so nothing is playing.");
             return interaction.editReply({embeds: [thing]});
        }
        
     		player.queue.clear();

		  const emojieject = client.emoji.remove;

		  let thing = new EmbedBuilder()
	   		.setColor(client.embedColor)
  			.setTimestamp()
		  	.setDescription(`${emojieject} All songs have been removed from the current queue.`)
         return interaction.editReply({embeds: [thing]});
	
    }
};
