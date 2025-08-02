# n8n Workflows

This directory contains n8n workflow JSON files that can be imported into your n8n instance.

## Structure

- Place exported workflow JSON files directly in this directory
- Use descriptive names for your workflow files (e.g., `slack-notifications.json`, `data-processing.json`)
- Organize complex workflows into subdirectories if needed

## Importing Workflows

1. Access your n8n instance at http://localhost:5678
2. Go to Workflows > Import from File
3. Select the workflow JSON file from this directory

## Exporting Workflows

1. Open the workflow in n8n
2. Click on the workflow menu (three dots)
3. Select "Download" to export as JSON
4. Save the file to this directory