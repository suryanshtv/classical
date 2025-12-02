import { EmbedBuilder, CommandInteraction, Client } from "discord.js"
import { lazy } from "../../mapping/lazy.js";

export default {
    name: "ping",
    description: "🏓 Pong! aaa~ senpai i am slow dont ping me!!!",

    /**
     * 
     * @param {Client} client 
     * @param {CommandInteraction} interaction 
     */

    run: async (client, interaction) => {
        await interaction.deferReply({
            ephemeral: false
        });
        await interaction.editReply({ content: "Pinging..." }).then(async () => {
            const ping = Date.now() - interaction.createdAt;
            const api_ping = client.ws.ping;
            let lazyPingReply;
            let lazyApi_pingReply;
            await lazy(ping).then((watashiwalazy)=> lazyPingReply = watashiwalazy)
            await lazy(api_ping).then((watashiwalazy)=> lazyApi_pingReply =  watashiwalazy)
            await interaction.editReply({
                content: `${interaction.member.user.username}-san, why you are checking my ping, I am already slow...`,
                embeds: [new EmbedBuilder()
                    .setAuthor({ name: `🏓`, iconURL: client.user.displayAvatarURL({ dynamic: true }) })
                    .setColor(client.embedColor)
                    .addFields(
                        { name: "My laziness...", value: `\`\`\`ini\n[ ${ping}ms ], ${lazyPingReply}\n\`\`\``, inline: false },
                        { name: "Discord laziness...", value: `\`\`\`ini\n[ ${api_ping}ms ], ${lazyApi_pingReply}\n\`\`\``, inline: false }
                    )
                    .setFooter({ text: `Requested by ${interaction.member.user.username}-san`, iconURL: interaction.member.user.displayAvatarURL({ dynamic: true }) })
                    .setTimestamp()]
            });
        })
    }
}