# Data Model: UI Style Upgrade

## InteractiveElement
Represents UI components that respond to user interaction (links, buttons, menu items) with specific hover/focus color behavior

**Fields:**
- id: string (unique identifier for the element)
- type: string (element type: link, button, menu item, etc.)
- location: string (where the element is located: navbar, footer, textbook, ot-blog)
- normalColor: string (color when not in hover/focus state)
- hoverColor: string (color when in hover state, should be #2563eb)
- focusColor: string (color when in focus state, should be #2563eb)
- selectors: array (CSS selectors used to target this element)
- state: string (current state: normal, hover, focus)

**Validation Rules:**
- hoverColor and focusColor must be #2563eb or a closely equivalent blue color (FR-003)
- Elements must be located only in navbar, footer, or Textbook/OT Blog sections (FR-006)
- Color changes must only apply to interactive states (hover, focus) (FR-007)
- Color changes must not affect unrelated parts of the site (FR-010)

## TextbookHeading
Represents the main headings in the Textbook section that require color change from green to black

**Fields:**
- id: string (unique identifier for the heading)
- level: number (heading level: 1-6)
- normalColor: string (color when displayed normally, should be #000000)
- content: string (text content of the heading)
- selectors: array (CSS selectors used to target this heading)
- accessibilityScore: number (contrast ratio with background)

**Validation Rules:**
- normalColor must be #000000 (FR-002)
- accessibilityScore must be >4.5:1 for accessibility compliance (FR-008)
- Must only target headings in Textbook section (FR-006)
- Must maintain readability and visual consistency (FR-004)