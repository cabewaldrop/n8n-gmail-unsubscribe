const inputData = $input.item.json;
let unsubscribeLinks = [];

// 1. Check headers for List-Unsubscribe
if (inputData.headers && inputData.headers['list-unsubscribe']) {
  const listUnsubscribeHeader = inputData.headers['list-unsubscribe'];
  
  // Extract URLs from List-Unsubscribe header (format: <url1>, <url2>)
  const urlMatches = listUnsubscribeHeader.matchAll(/<([^>]+)>/g);
  for (const match of urlMatches) {
    const url = match[1];
    if (url.startsWith('http')) {
      unsubscribeLinks.push({
        url: url,
        text: 'List-Unsubscribe Header',
        priority: true
      });
    }
  }
}

// 2. Parse textAsHtml (or html) for unsubscribe links
const htmlContent = inputData.textAsHtml || inputData.html || '';
if (htmlContent) {
  // Regular expression to find all links
  const linkRegex = /<a[^>]+href=["']([^"']+)["'][^>]*>([^<]*)<\/a>/gi;
  
  // Find all links that might be unsubscribe links
  let match;
  while ((match = linkRegex.exec(htmlContent)) !== null) {
    const href = match[1];
    const linkText = match[2] || '';
    
    // Check if link or text contains unsubscribe keywords
    if (href.toLowerCase().includes('unsubscribe') || 
        linkText.toLowerCase().includes('unsubscribe') ||
        href.toLowerCase().includes('opt-out') ||
        linkText.toLowerCase().includes('opt out') ||
        href.toLowerCase().includes('remove') ||
        linkText.toLowerCase().includes('manage preferences')) {
      unsubscribeLinks.push({
        url: href,
        text: linkText.trim() || 'Unsubscribe Link'
      });
    }
  }
}

// Deduplicate URLs
const uniqueUrls = new Map();
for (const link of unsubscribeLinks) {
  if (!uniqueUrls.has(link.url)) {
    uniqueUrls.set(link.url, link);
  }
}
unsubscribeLinks = Array.from(uniqueUrls.values());

// Sort by priority (List-Unsubscribe headers first)
unsubscribeLinks.sort((a, b) => {
  if (a.priority && !b.priority) return -1;
  if (!a.priority && b.priority) return 1;
  return 0;
});

return {
  ...inputData,
  unsubscribeLinks,
  hasUnsubscribeLink: unsubscribeLinks.length > 0
};