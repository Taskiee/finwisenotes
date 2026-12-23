# Finwise Notes: fintech and platform economy study site

A static study website with keyword search, a linked topic index and answer-structure guides. The disclosure demo on the home page (one AI tool, shown with and without AI labels) uses one small Vercel function, `api/ask.js`.

## View it
Live site: https://finwisenotes.vercel.app

To view it offline, open `index.html` in a browser.

## Publish
Vercel deploys every push to `main`. It needs no build command.

## Disclosure demo
The page opens on Undisclosed. The demo line under the answer box stays visible in both views so visitors always know that AI writes the text.

Add these under Settings, Environment Variables in Vercel, then redeploy. Never put a key in this repository.

| Name | Needed | Purpose |
|---|---|---|
| `GEMINI_API_KEY` | Yes | Writes the answer (free key from Google AI Studio) |
| `TAVILY_API_KEY` | For web links | Live web search (free key from tavily.com) |
| `ASK_PASSCODE` | Optional | Stops other visitors using up the free limit |
| `GEMINI_MODELS` | Optional | Comma-separated model names, tried in order |

The starting instructions are in `build.py`, under `ASK`.

## Edit it
Text lives in `content/*.md`. After a change, run:

```
pip install markdown
python build.py
```

This rebuilds every page, the index and the search data. Commit the rebuilt files and push to `main`.
