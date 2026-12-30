# Notion widgets

Small HTML widgets to embed in Notion pages. They share one theme, follow the reader's light or dark mode, and need no API key.

Live at `https://rulyardiansyah.github.io/notion-widgets/<file>.html`, hosted on GitHub Pages from `main`.

## Use a widget

1. Copy a widget's link from the tables below.
2. In Notion, type `/embed`, paste the link and confirm.
3. Drag the edges of the block to resize it.

Some widgets take settings in the link, for example:

```
https://rulyardiansyah.github.io/notion-widgets/count-down.html?title=Launch&to=2027-03-01
```

## Widgets

### Time and dates

| Widget | What it does | Link settings |
| --- | --- | --- |
| [Analog clock](https://rulyardiansyah.github.io/notion-widgets/analog-clock.html) | Clock with hands | |
| [Digital clock](https://rulyardiansyah.github.io/notion-widgets/digital-clock.html) | Clock in digits | |
| [Today](https://rulyardiansyah.github.io/notion-widgets/current-date.html) | Today's date as a tear-off calendar page | |
| [Today and clock](https://rulyardiansyah.github.io/notion-widgets/today-clock.html) | Today's date and the analog clock side by side | |
| [Calendar](https://rulyardiansyah.github.io/notion-widgets/calendar.html) | Month view with Indonesian holidays | |
| [Holidays and working days](https://rulyardiansyah.github.io/notion-widgets/holidays.html) | Upcoming Indonesian holidays, and working days between two dates | `from`, `to` (`YYYY-MM-DD`), `cuti=0` to count cuti bersama as working days |
| [Countdown](https://rulyardiansyah.github.io/notion-widgets/count-down.html) | Time left until a date | `title`, `to` (`YYYY-MM-DD` or `YYYY-MM-DDTHH:MM`) |

### Work tools

| Widget | What it does | Link settings |
| --- | --- | --- |
| [Focus timer](https://rulyardiansyah.github.io/notion-widgets/focus-timer.html) | Focus and break rounds | `work`, `break`, `long` (minutes), `rounds` |
| [Price quote](https://rulyardiansyah.github.io/notion-widgets/price-quote.html) | Project price as a message to send, in Indonesian or English | `rate`, `rev`, `revh`, `dp`, `lang` (`id` or `en`) |
| [Contrast checker](https://rulyardiansyah.github.io/notion-widgets/contrast-checker.html) | Contrast between a text and a background color | `text`, `bg` (hex without `#`) |
| [Campaign link](https://rulyardiansyah.github.io/notion-widgets/campaign-link.html) | Adds UTM tags to a link | `url`, `channel`, `campaign`, `source`, `medium`, `content` |
| [Copywriting drill](https://rulyardiansyah.github.io/notion-widgets/copywriting-drill.html) | One short copywriting exercise a day | |

### Feeds and inspiration

| Widget | What it does | To change it |
| --- | --- | --- |
| [Weather forecast](https://rulyardiansyah.github.io/notion-widgets/weather-forecast.html) | Forecast for Bandung, from Open-Meteo | `CITY`, `LAT` and `LON` in the file |
| [Product Hunt](https://rulyardiansyah.github.io/notion-widgets/product-hunt.html) | Today's products | See [The `data` branch](#the-data-branch) |
| [Quote](https://rulyardiansyah.github.io/notion-widgets/instagram-quote.html) | Quote styled as an Instagram post | `QUOTES` in the file |
| [Lo-fi radio](https://rulyardiansyah.github.io/notion-widgets/youtube-lofi.html) | Lofi Girl live streams | `STATIONS` in the file |
| [YouTube video](https://rulyardiansyah.github.io/notion-widgets/youtube-video.html) | One video | The video ID in the file |

The YouTube widgets only play from a hosted page. Opened from disk, they show a link to the video instead.

## The `data` branch

`data` holds one file, `product-hunt.xml`, which the Product Hunt widget reads. **Don't merge or delete it.**

- **Why it exists:** browsers aren't allowed to read Product Hunt's feed directly, so a [GitHub Action](.github/workflows/product-hunt.yml) saves a copy that the widget can read.
- **How it updates:** the action is scheduled twice an hour and replaces the whole branch, so `data` always has a single commit.
- **Why it isn't on `main`:** the updates would add up to 48 commits a day there and bury the real ones.

If the widget stops updating, check the [action's runs](https://github.com/rulyardiansyah/notion-widgets/actions/workflows/product-hunt.yml). GitHub pauses scheduled actions in public repositories after 60 days without activity, and they can be turned on again from that page.

## Change the theme

Styles live in `scss/`. Browsers read the compiled files in `css/`, so compile after editing and commit both folders:

```
sass --watch --no-source-map scss:css
```

Colors, type and spacing are in `scss/_tokens.scss`. The [design system page](https://rulyardiansyah.github.io/notion-widgets/design-system.html) shows every token and component, and how to add a widget.

## Yearly update

Add the next year's dates to `js/holidays.js` when the Indonesian government publishes them, usually in September. The calendar and holidays widgets both read that file.
