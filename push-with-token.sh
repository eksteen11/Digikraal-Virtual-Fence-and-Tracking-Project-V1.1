#!/bin/bash

# Quick push script - run this with your GitHub Personal Access Token
# Usage: GITHUB_TOKEN=your_token_here ./push-with-token.sh

cd "$(dirname "$0")"

if [ -z "$GITHUB_TOKEN" ]; then
  echo "❌ Error: GITHUB_TOKEN environment variable not set"
  echo ""
  echo "To push, run:"
  echo "  GITHUB_TOKEN=your_token_here ./push-with-token.sh"
  echo ""
  echo "Or get your token from: https://github.com/settings/tokens"
  exit 1
fi

# Update remote URL to include token
git remote set-url origin https://${GITHUB_TOKEN}@github.com/eksteen11/Digikraal-Virtual-Fence-and-Tracking-Project-V1.1.git

echo "⬆️  Pushing to GitHub..."
git push -u origin main

# Reset remote URL (remove token for security)
git remote set-url origin https://github.com/eksteen11/Digikraal-Virtual-Fence-and-Tracking-Project-V1.1.git

echo "✅ Done! Check: https://github.com/eksteen11/Digikraal-Virtual-Fence-and-Tracking-Project-V1.1"

