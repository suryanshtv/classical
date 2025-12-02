import { EmbedBuilder, CommandInteraction, Client } from "discord.js"

export default {
  name: "24-7",
  description: "24/7 in voice channel",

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
    if (!player) {
      const embed = new EmbedBuilder()
        .setDescription('The queue is empty so nothing is playing.')
        .setColor(client.embedColor)
      return interaction.editReply({ embeds: [embed] });
    }
    const { channel } = interaction.member.voice

    if (player.twentyFourSeven) {
      player.twentyFourSeven = false;
      const embed = new EmbedBuilder()
        .setDescription("24/7 mode is **Disabled**")
        .setColor(client.embedColor)
      return interaction.editReply({ embeds: [embed] });
    } else {
      player.twentyFourSeven = true;
      const embed = new EmbedBuilder()
        .setDescription("24/7 mode is **Enabled**")
        .setColor(client.embedColor)
      return interaction.editReply({ embeds: [embed] });

    }
  }
}
