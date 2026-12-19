![Shoplist](docs/images/shoplist-icon.svg)

# Shoplist for AI agents

**Find every Shopify store running any app, see who just installed or dropped it, and track any Shopify app's momentum, from the agent you already use.**

[Shoplist](https://shoplist.co) is Shopify store and app intelligence, built on its own dataset of more than 2 million Shopify stores and the public Shopify App Store. This repository is the official Shoplist plugin for AI agents. It holds:

- the connection to Shoplist's hosted **MCP server**,
- six **skills** that teach an agent how to use it well, and
- the **marketplace** files that install both in one step.

[Website](https://shoplist.co) · [Docs](https://shoplist.co/docs/mcp-setup) · [Pricing](https://shoplist.co/pricing) · [Create a free account](https://app.shoplist.co/sign-up?utm_source=github&utm_medium=referral&utm_campaign=agent-plugin)

## What you can ask

- "Find Shopify stores in the United States that use Klaviyo but not Yotpo."
- "How many Shopify stores run Recharge?"
- "Which stores installed Privy this week? Which ones dropped it?"
- "What apps does allbirds.com use?"
- "Enrich these 50 domains and tell me which apps each store runs."
- "Show this week's top Shopify app gainers in email marketing."
- "How is the Privy app doing? Who are its alternatives?"

## Install

| | Client | Install |
| --- | --- | --- |
| ![Claude Code](docs/images/clients/claude-code.svg) | [Claude Code](#claude-code) | `/plugin marketplace add shoplist-org/shoplist-mcp` |
| ![Codex](docs/images/clients/codex.svg) | [Codex](#codex) | `codex plugin marketplace add shoplist-org/shoplist-mcp` |
| ![Cursor](docs/images/clients/cursor.svg) | [Cursor](#cursor) | MCP server and `npx skills add` |
| ![VS Code and GitHub Copilot](docs/images/clients/copilot.svg) | [VS Code and GitHub Copilot](#vs-code-and-github-copilot) | Plugin marketplace `shoplist-org/shoplist-mcp` |
| ![Claude](docs/images/clients/claude.svg) | [Claude](#claude) | Custom connector |
| ![ChatGPT](docs/images/clients/chatgpt.svg) | [ChatGPT](#chatgpt) | Custom app |
| ![Skills CLI](docs/images/clients/skills-cli.svg) | [Any agent with skills](#any-agent-with-skills) | `npx skills add shoplist-org/shoplist-mcp` |
| ![Model Context Protocol](docs/images/clients/mcp.svg) | [Any MCP client](#any-mcp-client) | `https://app.shoplist.co/api/mcp` |

You need a Shoplist account. The free plan works, with no card. Every client signs you in to Shoplist in the browser with OAuth, so there is no API key to copy.

### Claude Code

Add the marketplace and install the plugin. It connects the MCP server and adds the skills.

```
/plugin marketplace add shoplist-org/shoplist-mcp
/plugin install shoplist@shoplist
```

Then run `/mcp`, choose **shoplist** and sign in to Shoplist.

On Claude Code 2.1.275 or later, one line does both steps:

```
/plugin install shoplist --marketplace shoplist-org/shoplist-mcp
```

To add only the MCP server, without the skills:

```bash
claude mcp add --transport http shoplist https://app.shoplist.co/api/mcp
```

### Codex

```bash
codex plugin marketplace add shoplist-org/shoplist-mcp
codex plugin add shoplist@shoplist
```

Or open Codex, run `/plugins`, and install **Shoplist** from the Shoplist marketplace. Sign in to Shoplist when Codex asks.

To add only the MCP server, without the skills:

```bash
codex mcp add shoplist --url https://app.shoplist.co/api/mcp
```

### Cursor

Add the server to `~/.cursor/mcp.json`, then sign in to Shoplist when Cursor asks:

```json
{
  "mcpServers": {
    "shoplist": { "url": "https://app.shoplist.co/api/mcp" }
  }
}
```

Add the skills with the skills CLI:

```bash
npx skills add shoplist-org/shoplist-mcp -a cursor
```

### VS Code and GitHub Copilot

Agent plugins in VS Code read this repository as a plugin marketplace. In the Chat Customizations editor, open **Plugins**, choose **Configure Marketplaces**, then **Add Marketplace**, and enter `shoplist-org/shoplist-mcp`. Install **Shoplist** from the list and sign in when VS Code asks.

To add only the MCP server, put this in `.vscode/mcp.json` or your user MCP configuration:

```json
{
  "servers": {
    "shoplist": { "type": "http", "url": "https://app.shoplist.co/api/mcp" }
  }
}
```

### Claude

In Claude on the web or the desktop app, open **Settings**, then **Connectors**, and choose **Add custom connector**. Enter `https://app.shoplist.co/api/mcp`, connect, and sign in to Shoplist.

To add the skills, download the skill zips from the [latest release](https://github.com/shoplist-org/shoplist-mcp/releases/latest) and upload each one under **Settings**, then **Capabilities**, then **Skills**.

### ChatGPT

In developer mode, add a custom app with the MCP server URL `https://app.shoplist.co/api/mcp`, connect, and sign in to Shoplist.

### Any agent with skills

The [skills CLI](https://skills.sh) installs the Shoplist skills into Claude Code, Codex, Cursor, Windsurf, Gemini and other agents that read Agent Skills:

```bash
npx skills add shoplist-org/shoplist-mcp
```

Pick single skills with `--skill`, for example `--skill find-shopify-stores-by-app`. The skills call Shoplist's MCP tools, so add the MCP server to the same agent. To copy the skills by hand instead, unzip [`shoplist-skills.zip`](https://github.com/shoplist-org/shoplist-mcp/releases/latest/download/shoplist-skills.zip) into your agent's skills folder.

### Any MCP client

Add a remote server with Streamable HTTP:

```
https://app.shoplist.co/api/mcp
```

Shoplist uses OAuth 2.1 with PKCE. Clients can identify themselves with a Client ID Metadata Document or with Dynamic Client Registration, and discover the rest from the [protected resource metadata](https://app.shoplist.co/.well-known/oauth-protected-resource/api/mcp). Shoplist is listed in the official MCP Registry as `co.shoplist/shoplist`.

## Skills

| Skill | Use it to |
| --- | --- |
| [`shoplist`](plugins/shoplist/skills/shoplist/SKILL.md) | Check the connection, see what Shoplist can do, and route any Shopify market question to the right tool |
| [`find-shopify-stores-by-app`](plugins/shoplist/skills/find-shopify-stores-by-app/SKILL.md) | List or count the stores that run an app, filtered by country, category, other apps or Shopify Plus |
| [`track-shopify-app-installs`](plugins/shoplist/skills/track-shopify-app-installs/SKILL.md) | See the stores that just installed or removed an app, newest first |
| [`research-shopify-app`](plugins/shoplist/skills/research-shopify-app/SKILL.md) | Read one app's profile, footprint, rank, reviews, pricing changes and alternatives |
| [`enrich-shopify-domains`](plugins/shoplist/skills/enrich-shopify-domains/SKILL.md) | Turn a list of domains into store profiles and detected apps |
| [`shopify-app-charts`](plugins/shoplist/skills/shopify-app-charts/SKILL.md) | Read the weekly Shopify App Charts and category trends |

## Tools

The MCP server exposes read tools for stores, apps, charts, saved lists and usage. Read tools advertise `readOnlyHint: true`.

| Scope | What it unlocks | Tools |
| --- | --- | --- |
| `stores:read` | Search, count and enrich Shopify stores | `search_shopify_stores`, `count_shopify_stores`, `get_shopify_store`, `enrich_shopify_domains`, `list_taxonomy`, `list_shopify_app_movements` |
| `apps:read` | Shopify App Store profiles, metrics, trends and charts | `get_shopify_app_profile`, `get_shopify_app_signals`, `get_shopify_app_metrics`, `get_shopify_app_trends`, `get_shopify_app_changes`, `get_shopify_app_landscape`, `get_shopify_app_audience`, `get_shopify_app_footprint_history`, `get_shopify_app_category_rank_history`, `get_shopify_app_chart`, `get_shopify_category_signals`, `explain_shopify_app_signal_day`, `browse_shopify_apps`, `list_shopify_app_taxonomy`, `lookup_shopify_app_listing`, `open_shoplist_research` |
| `lists:read` | Your saved lists | `list_saved_lists`, `get_saved_list` |
| `contacts:search` | Masked contact previews for stores your team unlocked | `search_shopify_contacts` |
| `contacts:reveal` | Reveal contacts you approve in Shoplist | `reveal_contacts` |
| `usage:read` | Plan and usage | `get_usage` |
| `notifications:write` | Follow stores and watch app categories, approved per change | `set_shopify_follow_level`, `watch_shopify_app_category` |

## Plans and limits

Every Shoplist plan includes the MCP connector, and the free plan stays free. A store search or count from a connected agent uses one credit. What you can read depends on your plan, and you can ask your agent for your Shoplist usage at any time. See [pricing](https://shoplist.co/pricing).

Shoplist reads its own dataset of observed stores and apps. Counts are observed store records, not a census of every Shopify store, and detections can lag real changes. Shoplist has no revenue estimates or advertising data.

## Privacy and control

- You choose what each client can access when you sign in, and you can disconnect a client at any time in [Shoplist MCP settings](https://app.shoplist.co/login?returnTo=%2Fsettings%2Fmcp&utm_source=github&utm_medium=referral).
- Revealing contact details and changing a follow or a watch each wait for your approval on a Shoplist page. An agent cannot approve for you.
- Shoplist sends no email or other outreach and changes nothing on a Shopify store.
- This plugin runs no code on your machine. It has no hooks, scripts or local servers: only a server address and Markdown skills.

### Where the data comes from

Shoplist builds its own dataset. Its crawlers read merchants' public storefronts, the public Shopify App Store and other public Shopify pages, and record the apps and other signals they find and when they find them. Public websites and third-party data providers add some company and contact details.

- Tools answer from that dataset. No tool crawls a site or calls Shopify when you ask a question.
- Shoplist does not use merchants' credentials, log in to their stores or read their store admin data.
- Install and removal trends, store counts and the Shopify App Charts are Shoplist's own analysis. App results also include facts from the public App Store, such as an app's name, description, pricing, images, rating, review count and category rank.

### Business contact data

Two tools return business contacts: `search_shopify_contacts` shows masked previews, and `reveal_contacts` returns the contacts you approve, at most 20 at a time. Both cover only stores your team has unlocked in Shoplist.

- **Where it comes from:** public websites, public Shopify ecosystem pages and third-party data providers. Depending on the source, a record can hold a name, a role, a business email address, a business phone number and a public profile link.
- **Legal basis:** where laws such as the GDPR or UK GDPR apply, Shoplist relies on its legitimate interest in providing business-to-business intelligence.
- **How to be removed:** anyone listed can ask for access, correction, removal or opt-out at [shoplist.co/data-request](https://shoplist.co/data-request) or by email to [privacy@shoplist.co](mailto:privacy@shoplist.co). Shoplist keeps a limited suppression record so that removed details do not reappear.

Read the [privacy policy](https://shoplist.co/privacy) and the [terms](https://shoplist.co/terms).

## What is in this repository

| Path | For |
| --- | --- |
| `plugins/shoplist/` | The plugin: nothing but manifests, Markdown skills and an icon |
| `plugins/shoplist/skills/` | The skills, in the open [Agent Skills](https://agentskills.io) format |
| `plugins/shoplist/plugin.json`, `mcp.json` | The [Agent Plugins](https://agent-plugins.org) manifest and server, read by Codex, Cursor, VS Code, GitHub Copilot and others |
| `plugins/shoplist/.claude-plugin/`, `.mcp.json` | The Claude Code plugin |
| `.claude-plugin/marketplace.json` | The marketplace for Claude Code and VS Code |
| `.agents/plugins/marketplace.json` | The marketplace for Codex |
| `scripts/manifest.json` | The one place the name, version, description and server address are written |

Every manifest is generated. To change one, edit `scripts/manifest.json`, then run `node scripts/build.mjs`.

## Support

Email [support@shoplist.co](mailto:support@shoplist.co) or open an issue in this repository. Setup guides are in the [Shoplist docs](https://shoplist.co/docs/mcp-setup).

## License

The files in this repository are released under the [MIT License](LICENSE). Use of the Shoplist service is covered by the [Shoplist terms](https://shoplist.co/terms).
