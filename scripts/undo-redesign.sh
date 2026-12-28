#!/usr/bin/env bash
set -e

echo "=== Krypton Redesign Undo (Rollback to v1-codedale-replica / 3e8cf0a) ==="

# Ensure we are in git repo root
cd "$(dirname "$0")/.."

echo "-> Resetting working tree and main branch to v1-codedale-replica..."
git fetch origin || true
git checkout main || git checkout -b main
git reset --hard v1-codedale-replica

echo "-> Installing dependencies & building project to verify restoration..."
npm install
npm run build

echo ""
echo "=== SUCCESS! Krypton has been successfully restored to v1-codedale-replica (commit 3e8cf0a) ==="
echo "You can now run 'npm run dev' or check git status."
