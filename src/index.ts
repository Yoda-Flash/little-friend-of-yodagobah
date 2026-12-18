import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event("member_joined_channel", async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID!) {
            await say(`<@${event.user}> Arrive on Dagobah, you have. Hmm. Looking for a great warrior, perhaps? Your journey, only just begun it has. Ready, are you?`)
        }
    });

    app.message(/(greetings|force|lightsaber|yoda|jedi)/i, async ({ message, say, client }) => {
        await say ("May the Force be with you.");
        await client.reactions.add({
            channel: message.channel, 
            name: "lightsaber", 
            timestamp: message.ts, 
            token: process.env.SLACK_BOT_TOKEN!
        });
    })

    await app.start(process.env.PORT || 3000);

    app.logger.info("Your Slack bot is running!");
})();