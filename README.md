# n8n Automations

A complete n8n automation environment with Docker Compose, PostgreSQL database, and support for custom nodes.

## Features

- 🐳 Docker Compose setup for easy deployment
- 🗄️ PostgreSQL database for production-ready persistence
- 📁 Organized directory structure for workflows and custom nodes
- 🔒 Environment-based configuration
- 📦 Custom node development support
- 🔄 Backup directory for data exports
- 📧 Gmail Auto-Unsubscribe workflow included

## Prerequisites

- Docker and Docker Compose installed
- Git (for version control)
- Node.js and npm (for custom node development)

## Quick Start

1. **Clone this repository** (if using git):
   ```bash
   git clone <your-repo-url>
   cd automations
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and update the passwords and configuration as needed.

3. **Start n8n**:
   ```bash
   docker-compose up -d
   ```

4. **Access n8n**:
   Open http://localhost:5678 in your browser

## Directory Structure

```
automations/
├── docker-compose.yml    # Docker Compose configuration
├── .env.example         # Environment variables template
├── .gitignore          # Git ignore rules
├── workflows/          # n8n workflow JSON files
├── custom-nodes/       # Custom node development
├── data/              # n8n data and configuration
├── backups/           # Database and workflow backups
└── logs/              # Application logs
```

## Usage

### Managing n8n

```bash
# Start services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f n8n

# Restart n8n
docker-compose restart n8n
```

### Database Access

PostgreSQL is accessible at `localhost:5432` with credentials from your `.env` file.

```bash
# Access PostgreSQL CLI
docker-compose exec postgres psql -U n8n -d n8n
```

### Backup and Restore

1. **Backup database**:
   ```bash
   docker-compose exec postgres pg_dump -U n8n n8n > backups/n8n_backup_$(date +%Y%m%d_%H%M%S).sql
   ```

2. **Restore database**:
   ```bash
   docker-compose exec -T postgres psql -U n8n n8n < backups/your_backup.sql
   ```

### Custom Nodes

To develop custom nodes:

1. Navigate to `custom-nodes/`
2. Create your node following n8n's node development guide
3. Build and link your node
4. Restart n8n to load the new node

See `custom-nodes/README.md` for detailed instructions.

## Configuration

### Environment Variables

Key configuration options in `.env`:

- `N8N_HOST`: Hostname for n8n (default: localhost)
- `WEBHOOK_URL`: Public URL for webhooks
- `POSTGRES_USER/PASSWORD/DB`: Database credentials
- `GENERIC_TIMEZONE`: Timezone setting

### Security

For production use:

1. Change all default passwords in `.env`
2. Enable basic authentication or use n8n's built-in user management
3. Use HTTPS with a reverse proxy (nginx, Caddy, etc.)
4. Set up regular backups

## Troubleshooting

### n8n won't start
- Check Docker logs: `docker-compose logs n8n`
- Ensure PostgreSQL is healthy: `docker-compose ps`
- Verify environment variables in `.env`

### Database connection issues
- Ensure PostgreSQL container is running
- Check database credentials match in `.env`
- Verify network connectivity between containers

### Custom nodes not appearing
- Rebuild the node: `npm run build`
- Restart n8n: `docker-compose restart n8n`
- Check n8n logs for errors

## Included Workflows

### Gmail Auto-Unsubscribe
Automatically processes incoming Gmail messages and unsubscribes from mailing lists. See [gmail-unsubscribe-README.md](gmail-unsubscribe-README.md) for setup instructions.

## Resources

- [n8n Documentation](https://docs.n8n.io/)
- [n8n Community Forum](https://community.n8n.io/)
- [n8n GitHub Repository](https://github.com/n8n-io/n8n)
- [Creating Custom Nodes](https://docs.n8n.io/integrations/creating-nodes/)

## License

This project structure is provided as-is. n8n is fair-code licensed - see [n8n's license](https://github.com/n8n-io/n8n/blob/master/LICENSE.md) for details.