# Shoplist

Shopify store and app intelligence: find the stores running any app, see who just installed or dropped it, and research any app's rank, reviews, pricing and momentum.

This plugin connects your agent to Shoplist's hosted MCP server and adds 6 skills that teach it how to use Shoplist well. You need a Shoplist account. The free plan works, with no card, and you sign in to Shoplist in the browser, so there is no API key to copy.

[Website](https://shoplist.co) · [Docs](https://shoplist.co/docs/mcp-setup) · [Pricing](https://shoplist.co/pricing) · [Install guides for every client](https://github.com/shoplist-org/shoplist-mcp#install)

## What you can ask

- "Find Shopify stores in the United States that use Klaviyo but not Yotpo."
- "How many Shopify stores run Recharge?"
- "Which stores installed Privy this week? Which ones dropped it?"
- "What apps does allbirds.com use?"
- "Enrich these 50 domains and tell me which apps each store runs."
- "Show this week's top Shopify app gainers in email marketing."
- "How is the Privy app doing? Who are its alternatives?"

## Skills

| Skill | Use it to |
| --- | --- |
| [`shoplist`](skills/shoplist/SKILL.md) | Check the connection, see what Shoplist can do, and route any Shopify market question to the right tool |
| [`find-shopify-stores-by-app`](skills/find-shopify-stores-by-app/SKILL.md) | List or count the stores that run an app, filtered by country, category, other apps or Shopify Plus |
| [`track-shopify-app-installs`](skills/track-shopify-app-installs/SKILL.md) | See the stores that just installed or removed an app, newest first |
| [`research-shopify-app`](skills/research-shopify-app/SKILL.md) | Read one app's profile, footprint, rank, reviews, pricing changes and alternatives |
| [`enrich-shopify-domains`](skills/enrich-shopify-domains/SKILL.md) | Turn a list of domains into store profiles and detected apps |
| [`shopify-app-charts`](skills/shopify-app-charts/SKILL.md) | Read the weekly Shopify App Charts and category trends |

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

## Support

Email [support@shoplist.co](mailto:support@shoplist.co) or open an issue in this repository. Setup guides are in the [Shoplist docs](https://shoplist.co/docs/mcp-setup).

## License

Released under the [MIT License](LICENSE). Use of the Shoplist service is covered by the [Shoplist terms](https://shoplist.co/terms).
