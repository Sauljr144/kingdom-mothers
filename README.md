# Madres del Reino: demo website

Built from the Figma design with Next.js, TypeScript, Tailwind CSS and react-icons.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Where to change things

| To change | Edit |
| --- | --- |
| Colors, text sizes, corner radius, widths | `src/theme/theme.css` |
| Typefaces | `src/theme/fonts.ts` |
| Menu, social links, footer text | `src/config/site.ts` |
| Stages and lessons (sample data) | `src/data/stages.ts` |
| Resources, seminars, comments (sample data) | `src/data/` |
| Images | `public/images/` |

## Components (atomic design)

- `atoms`: smallest pieces, such as `Button`, `Heading`, `TextInput`
- `molecules`: small combinations, such as `SearchBar`, `LessonCard`, `StageCard`
- `organisms`: full sections, such as `SiteHeader`, `MotherJourney`, `CommentsSection`
- `templates`: shared page layout, `BannerPage`
- Pages live in `src/app`

## Demo limits

- The video player simulates playback; there is no video file.
- Comments disappear on reload, and the email field is not stored or sent.
- Social links open each network's home page until the real accounts are added.
