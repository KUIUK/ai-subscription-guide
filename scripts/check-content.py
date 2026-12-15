from pathlib import Path
from urllib.parse import unquote, urlsplit
import re
root = Path.cwd().resolve()
files = [p for p in root.rglob("*.md") if ".git" not in p.parts and "node_modules" not in p.parts]
count = 0
errors = []
for p in files:
    text = p.read_text(encoding="utf-8")
    for url in re.findall(r"\]\(([^)\s]+)\)", text):
        if url.startswith(("#", "mailto:", "https://", "http://")):
            continue
        path = unquote(urlsplit(url).path)
        if not path:
            continue
        count += 1
        target = (p.parent / path).resolve()
        if not target.is_relative_to(root) or not target.exists():
            errors.append(f"{p.relative_to(root)} -> {url}")
    if text.startswith("---\n"):
        end = text.find("\n---\n", 4)
        if end == -1:
            errors.append(f"{p.relative_to(root)} -> malformed front matter")
        else:
            front = text[4:end]
            for key in ("title:", "description:"):
                if key not in front:
                    errors.append(f"{p.relative_to(root)} -> missing {key}")
            if "\nfaq:\n" in front:
                import json
                for item in re.findall(r"^\s+(?:- question|answer): (.+)$", front, re.M):
                    if json.loads(item) not in text[end+5:]:
                        errors.append(f"{p.relative_to(root)} -> FAQ not visible in body")
print(f"Markdown files: {len(files)}; local links: {count}; errors: {len(errors)}")
if errors:
    print("\n".join(errors))
    raise SystemExit(1)
