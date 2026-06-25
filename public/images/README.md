# Image assets

Drop optimized **WebP** images here, then swap the `<ImagePlaceholder />`
components for `next/image` `<Image />`. Recommended files:

| Path                          | Used by                | Suggested size      |
| ----------------------------- | ---------------------- | ------------------- |
| `og.jpg`                      | Open Graph / Twitter   | 1200 × 630          |
| `logo.png`                    | JSON-LD logo           | 512 × 512           |
| `hero.webp`                   | Home hero background   | 2400 × 1600         |
| `leaders/bishop.jpg`          | Bishop Jesse Dibal     | 1000 × 1250 (4:5)   |
| `leaders/mother.jpg`          | Mother of the House    | 1000 × 1250 (4:5)   |
| `leaders/team.jpg`            | Pastorate team         | 1000 × 1250 (4:5)   |
| `sermons/<id>.webp`           | Sermon thumbnails      | 1280 × 720 (16:9)   |

Keep everything compressed for low-bandwidth Nigerian mobile networks
(`next/image` will additionally serve AVIF/WebP automatically — see
`next.config.ts`).
