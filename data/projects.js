// Sample data so the board renders something on first open.
// Replace it by running `node update.js` against your own repos
// (each with a PROJECT.md), or use "⚡ go live" with a GitHub token.
window.PROJECTS_DATA = {
  "generatedAt": "2026-01-15T12:00:00.000Z",
  "projects": [
    {
      "name": "Notes App",
      "slug": "notes-app",
      "status": "live",
      "stack": [
        "react",
        "node",
        "postgres"
      ],
      "started": "2026-01-05",
      "repo": "https://github.com/your-username/notes-app",
      "live": "https://notes.example.com",
      "tagline": "A minimalist, markdown-first note-taking app with offline sync.",
      "learned": "Offline-first sync was the hardest part — last-write-wins loses edits, so it needed a real conflict-resolution strategy. Keeping the editor state in one place made everything else simpler.",
      "summary": "Deployed and in daily use. A few things left before calling it 1.0:",
      "items": [
        {
          "title": "Tags and search",
          "detail": "notes are only browsable by date; add tags and a full-text search box.",
          "blocked": false
        },
        {
          "title": "Mobile layout polish",
          "detail": "the editor toolbar overflows on small screens — collapse it into a menu.",
          "blocked": false
        }
      ],
      "progress": null,
      "commits": [
        {
          "date": "2026-01-14",
          "msg": "Add keyboard shortcuts for bold/italic/link"
        },
        {
          "date": "2026-01-12",
          "msg": "Fix cursor jump when syncing a remote edit"
        },
        {
          "date": "2026-01-10",
          "msg": "Add dark mode toggle"
        }
      ]
    },
    {
      "name": "Weather Dashboard",
      "slug": "weather-dashboard",
      "status": "beta",
      "stack": [
        "vue",
        "typescript",
        "tailwind"
      ],
      "started": "2026-02-10",
      "repo": "https://github.com/your-username/weather-dashboard",
      "live": "https://weather.example.com",
      "tagline": "Live weather and forecasts for your saved locations, from a public API.",
      "learned": "Caching the forecast per location cut API calls dramatically and made the UI feel instant. Timezone math is always more work than you expect.",
      "summary": "Live in beta with current conditions and a 5-day forecast. The gap to a full release:",
      "items": [
        {
          "title": "API rate limits",
          "detail": "the free weather API tier is blocked once a handful of users refresh often; needs server-side caching or a paid key.",
          "blocked": true
        },
        {
          "title": "Hourly view",
          "detail": "only daily forecasts are shown; add an hourly breakdown for the current day.",
          "blocked": false
        }
      ],
      "progress": {
        "done": 6,
        "total": 10
      },
      "commits": [
        {
          "date": "2026-03-02",
          "msg": "Add saved-locations list with drag to reorder"
        },
        {
          "date": "2026-02-27",
          "msg": "Cache forecasts for 30 minutes per location"
        },
        {
          "date": "2026-02-20",
          "msg": "Add wind and humidity to the current-conditions card"
        }
      ]
    },
    {
      "name": "Recipe Finder",
      "slug": "recipe-finder",
      "status": "wip",
      "stack": [
        "expo",
        "react-native",
        "supabase"
      ],
      "started": "2026-03-01",
      "repo": "https://github.com/your-username/recipe-finder",
      "live": "",
      "tagline": "A mobile app that finds recipes from the ingredients you already have.",
      "learned": "Modeling substitutions (\"no buttermilk? use milk + lemon\") turned a simple lookup into a small graph problem. Shipping a single-user prototype first kept momentum up before the auth work.",
      "summary": "Prototype runs in the simulator: ingredient search, recipe list, and a favorites screen. Before it's shareable:",
      "items": [
        {
          "title": "Authentication",
          "detail": "everything runs as a hardcoded local user; wire up email/OAuth so favorites follow the account.",
          "blocked": false
        },
        {
          "title": "Recipe API access",
          "detail": "blocked on the recipe data provider approving the API-key request.",
          "blocked": true
        },
        {
          "title": "First device build",
          "detail": "no build has left the simulator yet — set up a build so testers can try it on a real phone.",
          "blocked": false
        }
      ],
      "progress": {
        "done": 3,
        "total": 12
      },
      "commits": [
        {
          "date": "2026-03-18",
          "msg": "Add favorites screen backed by AsyncStorage"
        },
        {
          "date": "2026-03-12",
          "msg": "Match recipes by ingredient overlap score"
        },
        {
          "date": "2026-03-05",
          "msg": "Scaffold ingredient search screen"
        }
      ]
    }
  ]
};
