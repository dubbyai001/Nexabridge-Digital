// Starts the GitHub OAuth flow for the Decap CMS admin.
// Environment variable required on Vercel: GITHUB_CLIENT_ID.
const crypto = require("crypto");

module.exports = function handler(req, res) {
  const state = crypto.randomBytes(16).toString("hex");
  const params = new URLSearchParams({
    client_id: process.env.GITHUB_CLIENT_ID || "",
    redirect_uri: `https://${req.headers.host}/api/callback`,
    scope: "repo,user",
    state
  });
  res.setHeader("Set-Cookie", `decap_oauth_state=${state}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=600`);
  res.writeHead(302, { Location: `https://github.com/login/oauth/authorize?${params}` });
  res.end();
};
