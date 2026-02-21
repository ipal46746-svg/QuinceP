#!/bin/bash
set -euo pipefail

# Only run in remote (Claude Code on the web) environments
if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
  exit 0
fi

# Install Node.js dependencies
if [ -f "$CLAUDE_PROJECT_DIR/package.json" ]; then
  cd "$CLAUDE_PROJECT_DIR"
  npm install
fi

# Install Python dependencies for the PPTX skill
pip3 install "markitdown[pptx]" Pillow defusedxml 2>/dev/null || \
  pip3 install markitdown Pillow defusedxml

# Install pptxgenjs globally for creating presentations from scratch
npm install -g pptxgenjs --silent 2>/dev/null || true
