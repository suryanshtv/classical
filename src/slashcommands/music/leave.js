import { EmbedBuilder, CommandInteraction, Client } from "discord.js"

export default {
  name: "leave",
  description: "Leave voice channel",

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

      const player = client.manager.get(interaction.guildId);
   
    const emojiLeave = client.emoji.leave;
        
        player.destroy();
        
        let thing = new EmbedBuilder()
          .setColor(client.embedColor)
          .setDescription(`${emojiLeave} **Left the VC**!`)
        return interaction.editReply({ embeds: [thing] });
        
        }
     };
