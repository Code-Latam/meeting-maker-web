Agent card background images
============================

Drop a PNG here named exactly like the files below. Each file is the
background picture for agent cards of that category (matched via
agent.role == AgentCategory.name).

Expected files (generated from the agentCategories backfill):

  business-development-representative.png
  marketing-manager.png
  content-manager.png
  customer-service-representative.png
  sales-development-representative.png
  partnerships.png
  talent-acquisition.png
  reasearcher.png

Notes:
- A missing file is fine: the card falls back to the current plain style.
- "reasearcher.png" matches the category name as stored in the database
  (it is misspelled there). Rename the category AND the file together if
  you want to fix the spelling.
- Recommended: landscape images, ~1200x400px, they render cover-cropped
  at 25% opacity behind the card content.