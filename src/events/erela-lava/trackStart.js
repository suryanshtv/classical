import { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, AttachmentBuilder } from "discord.js";
import { convertTime } from '../../utils/conversion.js';
import { base } from "../../mapping/playerCanvas.js";
import ytSr from "youtube-sr";
import { getPreview } from "spotify-url-info";

export default async (client, player, track, payload) => {

   let baseImage;
   let title = `${track.title}`;
   let artist = `${track.author}`;
   let durationMS = await convertTime(track.duration);
   let link = track.uri;
   let thumbnail;
   if (link.includes('spotify')) {
    const songInfo = await getPreview(link);
    thumbnail = songInfo.image;
  } if (link.includes('youtube')) {
    thumbnail = `https://img.youtube.com/vi/${track.identifier}/mqdefault.jpg`;
  }

   await base(title, artist, durationMS, link, thumbnail).then((canvas)=> baseImage = new AttachmentBuilder(canvas.toBuffer(), { name: "base.png" }));

   const But1 = new ButtonBuilder().setCustomId("skip").setEmoji("852479508408827915").setStyle(ButtonStyle.Secondary);
    
   const But2 = new ButtonBuilder().setCustomId("stop").setEmoji("852482042445037588").setStyle(ButtonStyle.Secondary);

   const But3 = new ButtonBuilder().setCustomId("pause").setEmoji("852646133100838913").setStyle(ButtonStyle.Secondary);

   const But4 = new ButtonBuilder().setCustomId("vdown").setEmoji("852484113356685322").setStyle(ButtonStyle.Secondary);
    
   const But5 = new ButtonBuilder().setCustomId("vup").setEmoji("852484422367444992").setStyle(ButtonStyle.Secondary);
   
   const row = new ActionRowBuilder().addComponents(But1, But2, But3, But4, But5);

  let NowPlaying = await client.channels.cache
    .get(player.textChannel)
    .send({ files: [baseImage], components: [row] })
  await player.setNowplayingMessage(NowPlaying);
  
  const collector = NowPlaying.createMessageComponentCollector({
    filter: (b) => {
      if(b.guild.members.me.voice.channel && b.guild.members.me.voice.channelId === b.member.voice.channelId) return true;
      else {
        b.reply({content: `You are not connected to ${b.guild.members.me.voice.channel} to use this buttons.`, ephemeral: true}); return false;
        }
     },
     time: track.duration,
      });
        collector.on("collect", async (i) => {
            if (i.customId === "vdown") {
               if (!player) {
                 return collector.stop();
               }
              let amount = Number(player.volume) - 10;
               await player.setVolume(amount);
              i.reply({content: `Volume set to ${amount} `, ephemeral: true});
           } else if (i.customId === "stop") {
                if (!player) {
                    return collector.stop();
                }
                await player.stop();
                await player.queue.clear();
                i.reply({content: "Music Is Stopped", ephemeral: true});
                return collector.stop();
            } else if (i.customId === "pause") {
                if (!player) {
                    return collector.stop();
                }
                player.pause(!player.paused);
                const Text = player.paused ? "paused" : "resume";
                i.reply({content: `I have ${Text} the music!`, ephemeral: true});
            } else if (i.customId === "skip") {
                if (!player) {
                    return collector.stop();
                }
                await player.stop();
                i.reply({content: "I have skipped to the next song!", ephemeral: true});
                if (track.length === 1) {
                    return collector.stop();
                }
            } else if (i.customId === "vup") {
               if (!player) {
                 return collector.stop();
               }
               let amount = Number(player.volume) + 10;
            if(amount >= 200) return i.reply({ content: `Cannot higher the player volume further more.`, ephemeral: true });
               await player.setVolume(amount);
               i.reply({content: `Volume set to ${amount} `, ephemeral: true});
                return;
            }
      });
}
