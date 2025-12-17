# Data Model: Homepage Feature Cards

## Entity: HomepageFeatureCard

The HomepageFeatureCard entity represents one of the three feature cards on the homepage.

**Fields:**
- id: String (unique identifier for the card)
- icon: String (emoji character or SVG path representing the icon)
- title: String (the title text displayed on the card)
- description: String (the descriptive text explaining the feature)
- position: Number (the order position of the card in the layout)

**Validation Rules:**
- title: Required, max 100 characters
- description: Required, max 300 characters
- icon: Required, must be a valid emoji or SVG path
- position: Required, must be a positive integer

## Entity: FeatureSection

The FeatureSection entity represents the container for all feature cards.

**Fields:**
- id: String (unique identifier for the section)
- title: String (optional title for the entire section)
- cards: Array of HomepageFeatureCard (the collection of cards in the section)
- layout: String (the layout strategy, e.g. "row", "column", "grid")

**Validation Rules:**
- cards: Required, must contain exactly 3 cards
- layout: Required, must be one of the allowed values

## Relationships:
- FeatureSection contains multiple HomepageFeatureCard entities
- Each HomepageFeatureCard belongs to exactly one FeatureSection