#!/bin/bash

# Set the directory to the folder containing your images
DIRECTORY="."

# Navigate to the specified directory
cd "$DIRECTORY" || { echo "Directory not found!"; exit 1; }

# Create a temporary file to hold the sorted filenames (and always clean it up)
temp_file=$(mktemp)
trap 'rm -f "$temp_file"' EXIT

# Find all image files and sort them by creation date
find . -type f \( -iname "*.jpg" -o -iname "*.jpeg" \) \
    -exec stat -f "%B %N" {} + | sort -n | cut -d' ' -f2- > "$temp_file"

# Initialize a counter
counter=0

# Read each file from the temporary file and rename it
while IFS= read -r file; do
    # Get the file extension
    extension="jpg"  # Or use "${file##*.}" to preserve original extension
    # Create the new filename
    new_name=$(printf "%03d.%s" "$counter" "$extension")
    # Rename the file
    mv -- "$file" "$new_name"
    # Increment the counter
    ((counter++))
done < "$temp_file"

echo "Renaming completed!"