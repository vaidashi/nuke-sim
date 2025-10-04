# Data Model: Nuclear Reaction Simulation Website

Date: 2025-10-03

## Entities

### Reaction
| Field | Type | Required | Notes |
|-------|------|----------|-------|
| id | string | yes | Stable identifier (slug) |
| name | string | yes | Human-readable label |
| category | enum | yes | One of: fusion, fission, decay, capture |
| reactants | string[] | yes | Nuclide symbols (e.g., U-235) |
| products | string[] | yes | Nuclide symbols post-reaction |
| explanation | string | yes | Educational description |
| energyDescriptor | string | yes | Qualitative (e.g., "High energy release") |
| qValueMeV | number | no | Approximate, one decimal (subset only) |
| sourceReference | string | yes | Short citation (IAEA/NIST) |

Validation Rules:
- reactants & products arrays non-empty
- qValueMeV if present must be >= 0 and <= 300 (bounding sanity)
- id unique across dataset

### ReactionCategory
| Field | Type | Required |
|-------|------|----------|
| name | string | yes |
| description | string | yes |
| orderingPriority | number | yes |

### ReactionSelectionEvent
| Field | Type | Required |
|-------|------|----------|
| timestamp | string (ISO8601) | yes |
| event | string | yes ("reaction.selected") |
| reactionId | string | yes |

## Relationships
Reaction.category references ReactionCategory.name.

## Derived/Computed
- Display ordering: sort by ReactionCategory.orderingPriority then name.
- Energy display: If qValueMeV present → show numeric + "MeV"; else show energyDescriptor.

## JSON Schema (Abbreviated)
```json
{
  "$id": "reaction.schema.json",
  "type": "object",
  "required": ["id", "name", "category", "reactants", "products", "explanation", "energyDescriptor", "sourceReference"],
  "properties": {
    "id": {"type": "string"},
    "name": {"type": "string"},
    "category": {"type": "string", "enum": ["fusion", "fission", "decay", "capture"]},
    "reactants": {"type": "array", "items": {"type": "string"}, "minItems": 1},
    "products": {"type": "array", "items": {"type": "string"}, "minItems": 1},
    "explanation": {"type": "string"},
    "energyDescriptor": {"type": "string"},
    "qValueMeV": {"type": "number", "minimum": 0, "maximum": 300},
    "sourceReference": {"type": "string"}
  }
}
```
