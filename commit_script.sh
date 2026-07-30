#!/bin/bash

# Get list of all modified, added, deleted files
# We use a while loop with read to properly handle spaces in filenames
git ls-files -m -d -o --exclude-standard > changed_files.txt

count=0
target_commits=55

while IFS= read -r file; do
  if [ $count -lt $target_commits ]; then
    # Add the single file
    git add "$file"
    
    # Get basename for a meaningful commit message
    basename=$(basename "$file")
    
    # Commit it
    git commit -m "chore: update $basename"
    
    count=$((count+1))
  else
    break
  fi
done < changed_files.txt

# Add any remaining changes and commit them together
git add .
git commit -m "feat: restructure workspace and add remaining features"

# Push the changes
# git push # We will do this manually or let the script do it.
git push

# Cleanup
rm changed_files.txt
