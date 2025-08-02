# Gmail Auto-Unsubscribe n8n Workflow

This n8n workflow automatically processes incoming Gmail messages, extracts unsubscribe links, and attempts to unsubscribe from mailing lists. It handles both standard unsubscribe links and List-Unsubscribe headers.

## Features

- 🔍 Automatically detects unsubscribe links in email content
- 📧 Supports List-Unsubscribe email headers
- 🏷️ Labels processed emails (UNSUBSCRIBED or MANUAL_UNSUBSCRIBE)
- 🛡️ Handles Cloudflare-protected unsubscribe links gracefully
- 📊 Logs all actions for tracking

## Workflow Overview

1. **Gmail Trigger**: Monitors for new unread emails
2. **Get Email Content**: Retrieves full email data (with `simple=false`)
3. **Extract Unsubscribe Links**: Parses headers and HTML content for unsubscribe links
4. **Follow Unsubscribe Link**: Attempts to visit the unsubscribe URL
5. **Handle Response**: 
   - Success: Marks email as read and adds UNSUBSCRIBED label
   - Cloudflare/403: Adds MANUAL_UNSUBSCRIBE label for manual processing
   - No link found: Skips processing

## Setup Instructions

### Prerequisites

1. n8n instance (self-hosted or cloud)
2. Gmail account with API access enabled
3. Gmail OAuth2 credentials configured in n8n

### Gmail Setup

1. **Create Required Labels in Gmail**:
   - Go to Gmail settings
   - Create a new label called "UNSUBSCRIBED"
   - Create another label called "MANUAL_UNSUBSCRIBE"
   - Note down the label IDs (you'll need these for the workflow)

2. **Get Label IDs**:
   - You can find label IDs using the Gmail API Explorer
   - Or use this n8n code node:
   ```javascript
   const labels = await $gmailApi.labels.list();
   return labels.data.labels;
   ```

### Workflow Installation

1. **Import the Workflow**:
   - In n8n, go to Workflows
   - Click "Import from File"
   - Select `gmail-unsubscribe-workflow-final.json`

2. **Configure Gmail Credentials**:
   - Each Gmail node will prompt for OAuth2 credentials
   - Use the same Gmail account for all nodes

3. **Update Label IDs**:
   - Edit the "Add Unsubscribed Label" node
   - Replace `"UNSUBSCRIBED"` with your actual label ID
   - Edit the "Add Manual Unsubscribe Label" node
   - Replace `"MANUAL_UNSUBSCRIBE"` with your actual label ID

4. **Activate the Workflow**:
   - Click the toggle to activate the workflow
   - The workflow will now process incoming emails automatically

## Workflow Files

- `gmail-unsubscribe-workflow-final.json` - The main workflow file
- `updated-extract-links-code.js` - Standalone extraction logic for reference

## How It Works

### Email Data Structure

The workflow handles Gmail's non-simplified data structure:
```javascript
{
  "id": "message-id",
  "headers": {
    "list-unsubscribe": "<https://example.com/unsubscribe>",
    "from": "sender@example.com"
  },
  "textAsHtml": "<html>...</html>",
  "payload": {
    "headers": [...]
  }
}
```

### Unsubscribe Link Detection

The workflow looks for unsubscribe links in:
1. `List-Unsubscribe` email header (highest priority)
2. HTML content with keywords:
   - "unsubscribe"
   - "opt-out"
   - "opt out"
   - "remove"
   - "manage preferences"

### Error Handling

- **403 Forbidden**: Detected as Cloudflare protection, email marked for manual review
- **Network errors**: Logged but don't stop the workflow
- **Missing data**: Gracefully handled with fallbacks

## Customization

### Modify Unsubscribe Keywords

Edit the "Extract Unsubscribe Links" node to add more keywords:
```javascript
if (href.toLowerCase().includes('unsubscribe') || 
    linkText.toLowerCase().includes('unsubscribe') ||
    href.toLowerCase().includes('opt-out') ||
    // Add more keywords here
    href.toLowerCase().includes('your-keyword')) {
```

### Change HTTP Request Settings

In the "Follow Unsubscribe Link" node:
- `timeout`: Default 30000ms (30 seconds)
- `method`: Default GET (some services may require POST)
- `followRedirects`: Default true

### Add More Labels

To add additional labels based on conditions:
1. Add a new "Gmail - Add Labels" node
2. Connect it to the appropriate workflow path
3. Configure with your label ID

## Troubleshooting

### Common Issues

1. **"Invalid id value" error**:
   - Make sure email ID is preserved through the workflow
   - Use `{{ $('Extract Unsubscribe Links').item.json.id }}` to reference earlier nodes

2. **Labels not working**:
   - Verify you're using label IDs, not label names
   - Check that labels exist in your Gmail account

3. **403 errors on unsubscribe**:
   - This is expected for Cloudflare-protected sites
   - These emails will be marked for manual unsubscribe

### Debug Mode

To debug the workflow:
1. Deactivate the workflow
2. Use "Execute Workflow" manually with test data
3. Check each node's output
4. Use console.log() in code nodes for debugging

## Security Notes

- No credentials or secrets are stored in the workflow file
- OAuth2 credentials are managed securely by n8n
- The workflow only reads and labels emails, never deletes them
- All HTTP requests are made without authentication

## Contributing

Feel free to submit issues or pull requests to improve the workflow!

## License

This workflow is provided as-is for educational and personal use.