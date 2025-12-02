import { EmbedBuilder } from "discord.js";

export default async (client, player, track, payload) => {

    console.error(payload.error);

    const channel = client.channels.cache.get(player.textChannel);
    const thing = new EmbedBuilder()
        .setColor("Red")
        .setDescription("❌ Error when loading song! Track is error");
    channel.send({embeds: [thing]});
    client.logger.log(`Error when loading song! Track is error in [${player.guild}]`, "error");
    if (!player.voiceChannel) player.destroy();

}