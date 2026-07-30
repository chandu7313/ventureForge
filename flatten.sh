#!/bin/bash
set -e

# Save prisma schema
mkdir -p /tmp/startup-validator-prisma
cp -r packages/db/prisma/* /tmp/startup-validator-prisma/

# Move apps/web contents to root
shopt -s dotglob
mv apps/web/* .
shopt -u dotglob

# Move UI components to src/components/ui
mkdir -p src/components/ui
cp -r packages/ui/src/components/* src/components/ui/

# Move UI lib to src/lib/ui
mkdir -p src/lib/ui
cp -r packages/ui/src/lib/* src/lib/ui/

# Move types to src/types
mkdir -p src/types
cp -r packages/types/src/* src/types/

# Move AI agents and Prompts if we want to refer to them
mkdir -p /tmp/startup-validator-api-src
cp -r apps/api/src/* /tmp/startup-validator-api-src/

# Delete old structure
rm -rf apps packages turbo.json pnpm-workspace.yaml

# Restore prisma to root
mkdir -p prisma
cp -r /tmp/startup-validator-prisma/* prisma/

echo "Restructure complete!"
