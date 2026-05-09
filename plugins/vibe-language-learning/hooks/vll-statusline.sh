#!/usr/bin/env bash
set -e

claude_dir="${CLAUDE_CONFIG_DIR:-$HOME/.claude}"
flag_path="$claude_dir/.vll-active"

[ -L "$flag_path" ] && exit 0
[ -f "$flag_path" ] || exit 0
size=$(stat -c%s "$flag_path" 2>/dev/null || stat -f%z "$flag_path" 2>/dev/null || echo 0)
[ "$size" -gt 32 ] && exit 0

flag=$(head -c 32 "$flag_path" | tr -d '[:space:]' | tr '[:upper:]' '[:lower:]')
[ "$flag" = "on" ] || exit 0

config_dir="${XDG_CONFIG_HOME:-$HOME/.config}/vibe-language-learning"
config_path="$config_dir/config.json"
[ -f "$config_path" ] || exit 0

level=$(grep -o '"level"[[:space:]]*:[[:space:]]*"[^"]*"' "$config_path" | sed 's/.*"\([^"]*\)"$/\1/')
lang=$(grep -o '"targetLanguage"[[:space:]]*:[[:space:]]*"[^"]*"' "$config_path" | sed 's/.*"\([^"]*\)"$/\1/')

printf '\033[36m[VLL:%s:%s]\033[0m' "$level" "$lang"
