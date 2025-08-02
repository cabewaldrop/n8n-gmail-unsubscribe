# Custom n8n Nodes

This directory contains custom nodes for your n8n instance.

## Structure

```
custom-nodes/
├── package.json          # Node package configuration
├── nodes/               # Custom node implementations
│   └── ExampleNode/
│       ├── ExampleNode.node.ts
│       └── ExampleNode.node.json
└── credentials/         # Custom credential types
    └── ExampleApi.credentials.ts
```

## Creating Custom Nodes

1. Use the n8n node starter template:
   ```bash
   git clone https://github.com/n8n-io/n8n-nodes-starter.git
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Build your node:
   ```bash
   npm run build
   ```

4. Link to n8n:
   ```bash
   npm link
   cd ~/.n8n/custom
   npm link <your-node-package-name>
   ```

## Development Workflow

1. Create your node in the `nodes/` directory
2. Build the node: `npm run build`
3. Restart n8n to load the new node
4. Test in the n8n UI

## Resources

- [Creating Nodes Documentation](https://docs.n8n.io/integrations/creating-nodes/)
- [Node Development Guidelines](https://docs.n8n.io/integrations/creating-nodes/build/reference/)
- [n8n Node Examples](https://github.com/n8n-io/n8n/tree/master/packages/nodes-base/nodes)