import { EmbedBuilder } from "discord.js";

export default async (client, player, oldChannel, newChannel) => {
      const channel = client.channels.cache.get(player.textChannel);
      if (!newChannel) {
        await player.destroy();
        return channel.send({ embeds: [new EmbedBuilder().setDescription("Someone disconnected me from the VC!")]})
      } else {
        player.voiceChannel = newChannel;
        return await channel.send({ embeds: [new EmbedBuilder().setDescription(`Someone moved me to <#${newChannel}>`)]})
      }
}
