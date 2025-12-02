import { CommandInteraction, Client, EmbedBuilder, ApplicationCommandOptionType } from "discord.js";

export default {
    name: "loop",
    description: "Toggle music loop",
         options: [
           {
             name: "input",
             description: "The looping input (track or queue).",
             type: ApplicationCommandOptionType.String,
             required: true,
             choices: [
               {
                 name: "track",
                 value: "track"
                        },
               {
                 name: "queue",
                 value: "queue"
                        }
                    ]
                }
            ],
           /**
            * 
            * @param {Client} client 
            * @param {CommandInteraction} interaction 
            */
    
    run: async (client, interaction) => {
        if (!interaction.replied) await interaction.deferReply().catch(() => {});
        if(!interaction.member.voice.channel) return interaction.editReply({embeds: [new EmbedBuilder ().setColor(client.embedColor).setDescription("You are not connect in vc")]});
        if(interaction.guild.members.me.voice.channel && interaction.guild.members.me.voice.channelId !== interaction.member.voice.channelId) return interaction.editReply({embeds: [new EmbedBuilder ().setColor(client.embedColor).setDescription(`You are not connected to <#${interaction.guild.members.me.voice.channelId}> to use this command.`)]});

       const input = interaction.options.getString("input");
    
        let player = client.manager.get(interaction.guildId);
          if (!player.queue.current) {
            let thing = new EmbedBuilder()
                .setColor("Red")
                .setDescription("There is no music playing.");
            return message.channel.send({embeds: [thing]});
        }
	  	  const emojiloop = client.emoji.loop;
	  	  
        if(input === "track") {
            if(player.trackRepeat) {
                player.setTrackRepeat(false);
            return await interaction.editReply({
              embeds: [new EmbedBuilder().setColor(client.embedColor).setDescription(`${emojiloop} Loop track is now disable`)]})   
            } else {
            player.setTrackRepeat(true);
            return await interaction.editReply({
              embeds: [new EmbedBuilder().setColor(client.embedColor).setDescription(`${emojiloop} Loop track is now enable`)]})
          }
        } else if(input === "queue") {
            if(!player.queue.size) return await interaction.editReply({
              embeds: [new EmbedBuilder().setColor(client.embedColor).setDescription(`No more songs left in the queue to loop`)]})
         if(player.queueRepeat) {
                player.setQueueRepeat(false);
            return await interaction.editReply({
              embeds: [new EmbedBuilder().setColor(client.embedColor).setDescription(`${emojiloop} Loop queue is now disable`)]})
          } else {
          player.setQueueRepeat(true);
          return await interaction.editReply({
              embeds: [new EmbedBuilder().setColor(client.embedColor).setDescription(`${emojiloop} Loop queue is now enable`)]})
          };
       }
    }
};
