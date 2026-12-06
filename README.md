# johndrefahl.com

Personal resume/promotional website. Static HTML/CSS/JS hosted on AWS (S3 + CloudFront + Route 53).

## Files

```
index.html                     - Home page (everything inline)
projects/<name>.html           - One case-study page per project (bidline.html is the reference)
projects/<name>/img/           - That project's screenshots
assets/project.css, project.js - Shared styles and behaviour for every project page
error.html                     - 404 error page
John_Drefahl_Resume_2026.docx  - Resume served by the Resume button
og-image.jpg                   - Social share image (og:image, twitter:image)
robots.txt                     - Crawler rules
deploy.sh                      - AWS deployment script
```

## Deploying Updates

After editing `index.html`:

```bash
./deploy.sh sync
```

This syncs files to S3 and invalidates the CloudFront cache. Changes show up within a few minutes.

## Updating the Resume

The Resume button downloads `John_Drefahl_Resume_2026.docx`. Replace that file here and run `./deploy.sh sync`. If the file name changes, update the `resume-fab` link in `index.html` too.

`deploy.sh sync` never deletes from the bucket, so older resume URLs keep working. `John_Drefahl_Automation_Engineer_Resume.docx` in the bucket is an alias for links already sent out and is not in this repo.

## Project pages

Each project on the home page links to `/projects/<name>.html`. Link with the full
`.html` file name: the CloudFront origin does not resolve directory index files.

To add one, copy `projects/bidline.html` and keep its structure: hero with facts,
overview with metrics, one section per surface (phone screenshots in `.shots-phone`,
web screenshots in `.browser` frames), how it works, operations, what I did. Colors
and type come from `assets/project.css`, which mirrors the tokens inlined in
`index.html`; change a token in both.

Every page has a one-line script directly after `<meta charset>` that applies the saved
theme before the page is drawn. Keep it when copying a page: without it, dark mode
flashes white on every page load.

Screenshot rules:
- Demo or staging data only. Never a production tenant.
- Check every image for real emails, account ids, cloud identifiers and customer
  names before it goes in the repo.
- Phone shots: 780px wide JPEG. Web shots: 1440px wide, PNG or JPEG.
- A `.shot-pending` box marks a screenshot not captured yet. Do not deploy a page
  that still has one: `grep -c shot-pending projects/*.html` should print 0 for each.

## Notes

- Fonts load from Google Fonts CDN (JetBrains Mono + Source Serif 4)
- Dark/light mode toggle persists via localStorage
- No frameworks, no build step. Edit HTML directly.
- Infrastructure: S3 static hosting + CloudFront CDN + Route 53 DNS + ACM TLS certificate

## Adding a case study

Every case study is wired into the site the same way, so do all four when adding one:

1. The page itself at `projects/<name>.html`, copied from `projects/bidline.html`, with its images in `projects/<name>/img/<section>/`. Its back link at the top points to `/case-studies.html`.
2. A section on `case-studies.html` with the title, one paragraph, one screenshot and a link.
3. On `index.html`, the project card gets the blue `case-cta` button under its lede. `project-links` at the bottom holds only the link to the live product, not a second case-study link.
4. The "case studies" item in the home-page nav points to `/case-studies.html` and does not change.

Screenshots should be captured at double resolution and saved at 1800 pixels wide or more, so node names and small text are readable when enlarged.
