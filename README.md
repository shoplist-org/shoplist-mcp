# Shoplist MCP server

**Find every Shopify store running any app, see who just added or dropped it, and track every Shopify app's momentum — from your AI assistant.**

Shoplist is a hosted remote MCP server for Shopify market intelligence. Ask in plain language and get real answers from Shoplist's own dataset of Shopify stores and Shopify App Store apps:

- "Which US fashion stores installed Klaviyo in the last 30 days?"
- "How many Shopify stores in Germany use Recharge?"
- "Show me the fastest-growing apps in the reviews category this month."
- "Enrich these 50 domains and tell me which apps each store runs."

| | |
|---|---|
| Endpoint | `https://app.shoplist.co/api/mcp` |
| Transport | Streamable HTTP |
| Auth | OAuth 2.1 with PKCE (S256). Client ID Metadata Documents and Dynamic Client Registration are both supported. |
| Registry name | `co.shoplist/shoplist` |
| Docs | https://shoplist.co/docs/mcp-setup |

This repository holds documentation only. The server is hosted by Shoplist; there is nothing to install or run.

## Connect

**VS Code / GitHub Copilot.** Add to `.vscode/mcp.json` (or your user MCP config):

```json
{
  "servers": {
    "shoplist": {
      "type": "http",
      "url": "https://app.shoplist.co/api/mcp"
    }
  }
}
```

Start the server, sign in to Shoplist in the browser window that opens, and approve the scopes.

**Claude.** Add a custom connector with the server URL `https://app.shoplist.co/api/mcp`, connect, and sign in to Shoplist.

**ChatGPT.** In developer mode, add a custom app with the MCP server URL `https://app.shoplist.co/api/mcp`, connect, and sign in to Shoplist.

**Any other MCP client.** Add a remote server with Streamable HTTP and the same URL. The client discovers auth from the [protected resource metadata](https://app.shoplist.co/.well-known/oauth-protected-resource/api/mcp).

You need a Shoplist account on a team. The free plan works.

## Tools

Read tools advertise `readOnlyHint: true`. Contact reveals and changes to follows and watches ask you to approve the exact action in Shoplist first.

| Scope | What it unlocks | Tools |
|---|---|---|
| `stores:read` | Search, count and enrich Shopify stores | `search_shopify_stores`, `count_shopify_stores`, `get_shopify_store`, `enrich_shopify_domains`, `list_taxonomy`, `list_shopify_app_movements` |
| `apps:read` | Shopify App Store profiles, metrics, trends and signals | `get_shopify_app_profile`, `get_shopify_app_changes`, `get_shopify_app_metrics`, `get_shopify_app_footprint_history`, `get_shopify_app_trends`, `browse_shopify_apps`, `list_shopify_app_taxonomy`, `lookup_shopify_app_listing`, `get_shopify_app_audience`, `get_shopify_app_category_rank_history`, `get_shopify_app_landscape`, `get_shopify_app_chart`, `get_shopify_app_signals`, `explain_shopify_app_signal_day`, `get_shopify_category_signals`, `open_shoplist_research` |
| `lists:read` | Your saved lists | `list_saved_lists`, `get_saved_list` |
| `contacts:search` | Masked contact previews for stores your team unlocked | `search_shopify_contacts` |
| `contacts:reveal` | Reveal contacts you approve in Shoplist | `reveal_contacts` |
| `usage:read` | Plan and usage | `get_usage` |
| `notifications:write` | Follow stores, watch app categories (approved per change) | `set_shopify_follow_level`, `watch_shopify_app_category`, `schedule_shopify_ai_report` |

## Pricing and limits

Every Shoplist plan includes MCP and API access. Store results count against your plan's unique-store allowance once per billing period; counts, taxonomy and app research do not. See https://shoplist.co/pricing.

## Support

support@shoplist.co · https://shoplist.co/docs
