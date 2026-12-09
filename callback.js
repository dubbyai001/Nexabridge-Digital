// Completes the GitHub OAuth flow and hands the token back to the Decap CMS window.
// Environment variables required on Vercel: GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET.
module.exports = async function handler(req, res) {
  const url = new URL(req.url, `https://${req.headers.host}`);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const cookie = req.headers.cookie || "";
  const expected = (cookie.match(/decap_oauth_state=([a-f0-9]+)/) || [])[1];

  if (!code || !state || !expected || state !== expected) {
    res.status(400).send("Sign-in could not be verified. Please close this window and try again.");
    return;
  }

  try {
    const tokenResponse = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        client_id: process.env.GITHUB_CLIENT_ID,
        client_secret: process.env.GITHUB_CLIENT_SECRET,
        code
      })
    });
    const data = await tokenResponse.json();
    if (!data.access_token) throw new Error("No token returned");

    const payload = JSON.stringify({ token: data.access_token, provider: "github" });
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Set-Cookie", "decap_oauth_state=; Path=/; Max-Age=0");
    res.status(200).send(`<!doctype html><html><body><script>
      (function () {
        var payload = ${payload};
        function receive(e) {
          if (e.data !== "authorizing:github") return;
          window.removeEventListener("message", receive, false);
          window.opener.postMessage("authorization:github:success:" + JSON.stringify(payload), e.origin);
        }
        window.addEventListener("message", receive, false);
        window.opener.postMessage("authorizing:github", "*");
      })();
    </script></body></html>`);
  } catch (err) {
    res.status(500).send("Sign-in failed. Please try again.");
  }
};
