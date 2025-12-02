import { EmbedBuilder } from "discord.js";

export default async (client, player, track, payload) => {
    
    const channel = client.channels.cache.get(player.textChannel);
    const thing = new EmbedBuilder()
        .setColor("Red")
        .setDescription(`eto~ Track got stuck, need to destroy this player. **boom-baam**`);
    channel.send({embeds: [thing]});
    client.logger.log(`Error when loading song! Track is stuck in [${player.guild}]`, "error");
    if (!player.voiceChannel) player.destroy();

}