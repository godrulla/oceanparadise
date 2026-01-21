# Quick Update Reference Card

## Update Inventory from PDF

```bash
npm run update:inventory ~/Downloads/your-price-list.pdf
```

## Common Commands

| Command | Purpose |
|---------|---------|
| `npm run update:inventory <pdf>` | Update inventory from PDF |
| `npm run build:properties` | Rebuild properties.json |
| `npm run dev` | Start development server |
| `npm run build` | Build for production |

## Status Types

- **Disponible** = Available
- **Vendido** = Sold
- **Reservado/Reserva** = Reserved (shows as unavailable)
- **Bloqueado** = Blocked (shows as unavailable)

## Files

- `public/property_inventory.csv` - Current inventory
- `src/lib/data/properties.json` - Website data
- `public/property_inventory_backup_*.csv` - Automatic backups

## Restore Backup

```bash
cp public/property_inventory_backup_YYYYMMDD_HHMMSS.csv public/property_inventory.csv
npm run build:properties
```

## Full Documentation

See `INVENTORY_UPDATE_GUIDE.md` for complete instructions.
