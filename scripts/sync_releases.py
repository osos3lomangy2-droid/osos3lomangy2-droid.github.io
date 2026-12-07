#!/usr/bin/env python3
"""Synchronize releases.json with GitHub Releases and dispatch payloads."""

import json
import os
import re
import subprocess
from datetime import datetime, timezone
from pathlib import Path

MANIFEST_PATH = Path("releases.json")
REPO = os.environ.get("GITHUB_REPOSITORY", "osos3lomangy2-droid/osos3lomangy2-droid.github.io")


def gh_release_view(tag: str) -> dict | None:
    """Return release metadata JSON from gh CLI, or None if release does not exist."""
    try:
        res = subprocess.run(
            ["gh", "release", "view", tag, "--repo", REPO, "--json", "name,tagName,publishedAt,url,assets"],
            capture_output=True,
            text=True,
            check=True,
        )
        return json.loads(res.stdout)
    except (subprocess.CalledProcessError, json.JSONDecodeError, FileNotFoundError):
        return None


def extract_version(title: str) -> str | None:
    match = re.search(r"v([0-9]+\.[0-9]+\.[0-9]+(?:\+[0-9]+)?)", title or "")
    return match.group(1) if match else None


def load_dispatch_payload() -> dict:
    event_path = os.environ.get("EVENT_PATH")
    if not event_path or not Path(event_path).is_file():
        return {}
    try:
        event_data = json.loads(Path(event_path).read_text(encoding="utf-8"))
        return event_data.get("client_payload") or {}
    except (OSError, json.JSONDecodeError):
        return {}


def main() -> None:
    if not MANIFEST_PATH.is_file():
        raise FileNotFoundError(f"Missing {MANIFEST_PATH}")

    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    releases = manifest.get("releases", {})
    payload = load_dispatch_payload()
    dispatched_id = payload.get("app_id")

    now_iso = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

    for app_id, entry in releases.items():
        tag = entry.get("releaseTag")
        asset_name = entry.get("assetName")
        if not tag:
            continue

        if dispatched_id and app_id == dispatched_id:
            if payload.get("version"):
                entry["version"] = payload["version"]
            if payload.get("commit_sha"):
                entry["commitSha"] = payload["commit_sha"]
            entry["updatedAt"] = payload.get("updated_at") or now_iso
            entry["status"] = "published"

        rel = gh_release_view(tag)
        if not rel:
            continue

        parsed_ver = extract_version(rel.get("name", ""))
        if parsed_ver and (not dispatched_id or app_id != dispatched_id):
            entry["version"] = parsed_ver
        if rel.get("publishedAt") and not (dispatched_id and app_id == dispatched_id):
            entry["updatedAt"] = rel["publishedAt"]
        if rel.get("url"):
            entry["releaseUrl"] = rel["url"]

        assets = rel.get("assets") or []
        matched = next((a for a in assets if a.get("name") == asset_name), None)
        if matched:
            entry["status"] = "published"
            if matched.get("size") is not None:
                entry["assetSizeBytes"] = matched["size"]
            if matched.get("url") and entry.get("buildKind") != "web_demo":
                entry["downloadUrl"] = matched["url"]

    manifest["updatedAt"] = now_iso
    MANIFEST_PATH.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Synchronized {len(releases)} release entries into {MANIFEST_PATH}.")


if __name__ == "__main__":
    main()
