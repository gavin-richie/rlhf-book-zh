#!/usr/bin/env python3
"""Fetch + extract + collect-images for the 21 rendered English RLHF chapters."""
import os
import re
import subprocess
import sys

DEST_DIR = os.path.join("src", "content", "en-rendered")
MANIFEST = os.path.join(DEST_DIR, "images-manifest.txt")

# our slug -> upstream path segment
CHAPTERS = [
    ("ch01", "01-introduction"),
    ("ch02", "02-related-works"),
    ("ch03", "03-training-overview"),
    ("ch04", "04-instruction-tuning"),
    ("ch05", "05-reward-models"),
    ("ch06", "06-policy-gradients"),
    ("ch07", "07-reasoning"),
    ("ch08", "08-direct-alignment"),
    ("ch09", "09-rejection-sampling"),
    ("ch10", "10-preferences"),
    ("ch11", "11-preference-data"),
    ("ch12", "12-synthetic-data"),
    ("ch13", "13-tools"),
    ("ch14", "14-over-optimization"),
    ("ch15", "15-regularization"),
    ("ch16", "16-evaluation"),
    ("ch17", "17-product"),
    ("appa", "appendix-a-definitions"),
    ("appb", "appendix-b-style"),
    ("appc", "appendix-c-practical"),
    ("bibliography", "bibliography"),
]

BASE = "https://rlhfbook.com/c/{src}/"


def fetch(src, out_path):
    url = BASE.format(src=src)
    r = subprocess.run(
        ["curl", "-sSL", "--max-time", "30", "--retry", "3", "-o", out_path, url],
        capture_output=True, text=True,
    )
    return r.returncode == 0 and os.path.exists(out_path) and os.path.getsize(out_path) > 0, url


def find_div_close(html, start):
    """Given index of an opening <div ...>, return index just past its matching </div>."""
    i = html.find(">", start) + 1
    depth = 1
    tag_re = re.compile(r"<(/?)div\b", re.IGNORECASE)
    for m in tag_re.finditer(html, i):
        if m.group(1):  # closing
            depth -= 1
            if depth == 0:
                return html.find(">", m.end()) + 1
        else:
            depth += 1
    return len(html)


def extract_body(html):
    """Extract the article body from the #content div, dropping license comment,
    chapter-navigation, and citation chrome."""
    m = re.search(r'<div id="content"[^>]*>', html)
    if not m:
        # fallbacks
        for tag in ("main", "article", "body"):
            mm = re.search(r"<%s\b[^>]*>" % tag, html, re.IGNORECASE)
            if mm:
                end = re.search(r"</%s>" % tag, html, re.IGNORECASE)
                return html[mm.end(): end.start() if end else len(html)]
        return None
    start = m.end()
    close = find_div_close(html, m.start())
    # inner content is between start and the matching </div> (close points past '>')
    inner = html[start:close]
    inner = re.sub(r"</div>\s*$", "", inner)  # trim trailing wrapper close
    body = inner
    # strip license comment
    body = re.sub(r"<!--.*?Copyright.*?-->", "", body, count=1, flags=re.DOTALL)
    # drop chapter-navigation block
    nav = re.search(r'<div id="chapter-navigation"', body)
    if nav:
        body = body[:nav.start()]
    # (citation section lives after nav, already dropped)
    return body.strip()


def clean(body):
    # strip scripts
    body = re.sub(r"<script\b[^>]*>.*?</script>", "", body, flags=re.DOTALL | re.IGNORECASE)
    body = re.sub(r"<script\b[^>]*/>", "", body, flags=re.IGNORECASE)
    # strip stray nav/header/footer inside body (defensive; article body normally has none)
    for tag in ("nav", "header", "footer"):
        body = re.sub(r"<%s\b[^>]*>.*?</%s>" % (tag, tag), "", body, flags=re.DOTALL | re.IGNORECASE)
    # rewrite relative image paths: src="images/x.png" -> /assets/en-figures/x.png
    body = re.sub(r'(\bsrc=")images/', r"\1/assets/en-figures/", body)
    body = re.sub(r'(\bdata-dark-src=")images/', r"\1/assets/en-figures/", body)
    # srcset="images/x.png ..." (may have multiple comma-separated entries)
    def fix_srcset(mm):
        val = mm.group(1)
        val = re.sub(r'(^|,\s*)images/', r"\1/assets/en-figures/", val)
        return 'srcset="%s"' % val
    body = re.sub(r'srcset="([^"]*)"', fix_srcset, body)
    return body.strip()


def collect_images(slug, body, upstream_src):
    """Collect absolute image URLs from the ORIGINAL-relative refs.
    We reconstruct the upstream absolute URL for relative images, and keep
    absolute /assets and http(s) refs as-is (mapped to origin)."""
    origin = "https://rlhfbook.com"
    chapter_base = "%s/c/%s/" % (origin, upstream_src)
    urls = []
    seen = set()

    def add(u):
        if u and u not in seen:
            seen.add(u)
            urls.append(u)

    # gather from src, data-dark-src, srcset in the CLEANED body then reverse map
    # easier: search cleaned body for /assets/en-figures/<x> and reconstruct chapter-relative
    for m in re.finditer(r'(?:src|data-dark-src)="([^"]+)"', body):
        val = m.group(1)
        _map_url(val, chapter_base, origin, add)
    for m in re.finditer(r'srcset="([^"]+)"', body):
        for part in m.group(1).split(","):
            u = part.strip().split()[0] if part.strip() else ""
            _map_url(u, chapter_base, origin, add)
    return urls


def _map_url(val, chapter_base, origin, add):
    if not val:
        return
    if val.startswith("data:"):
        return
    if val.startswith("http://") or val.startswith("https://"):
        add(val)
    elif val.startswith("/assets/en-figures/"):
        # was originally chapter-relative images/
        name = val[len("/assets/en-figures/"):]
        add(chapter_base + "images/" + name)
    elif val.startswith("/"):
        add(origin + val)
    else:
        add(chapter_base + val)


def main():
    os.makedirs(DEST_DIR, exist_ok=True)
    manifest_lines = []
    results = []
    failed = []
    total_imgs = 0

    for slug, src in CHAPTERS:
        out = os.path.join(DEST_DIR, slug + ".html")
        ok, url = fetch(src, out)
        if not ok:
            failed.append((slug, src))
            results.append((slug, "FAILED", 0))
            continue
        raw = open(out, "rb").read().decode("utf-8", errors="replace")
        body = extract_body(raw)
        if not body:
            failed.append((slug, src))
            results.append((slug, "NO-BODY", 0))
            continue
        body = clean(body)
        imgs = collect_images(slug, body, src)
        for u in imgs:
            manifest_lines.append("%s  %s" % (slug, u))
        total_imgs += len(imgs)
        with open(out, "w", encoding="utf-8", newline="\n") as f:
            f.write(body + "\n")
        results.append((slug, "OK", os.path.getsize(out)))
        print("[OK] %-12s %6d bytes  %2d imgs" % (slug, os.path.getsize(out), len(imgs)))

    with open(MANIFEST, "w", encoding="utf-8", newline="\n") as f:
        f.write("\n".join(manifest_lines) + ("\n" if manifest_lines else ""))

    print("\n===== SUMMARY =====")
    for slug, status, size in results:
        print("%-12s %-8s %d" % (slug, status, size))
    print("Total image URLs collected:", total_imgs)
    print("Failed chapters:", failed if failed else "none")


if __name__ == "__main__":
    main()
