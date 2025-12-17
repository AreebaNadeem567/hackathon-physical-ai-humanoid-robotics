# Data Model: Navbar Hover Effect Enhancement

## Entities

### Navigation Bar Heading Element
- **Name**: Navbar Heading
- **Type**: DOM element
- **Selector**: Targets the navbar title element containing "Physical AI & Humanoid Robotics"
- **Attributes**: 
  - Text content: "Physical AI & Humanoid Robotics"
  - Color property (on hover): #2563eb
  - Transition duration: 0.3 seconds
  - Accessibility properties: Must respect reduced-motion preferences

### CSS Stylesheet
- **Name**: Custom CSS
- **Location**: src/css/custom.css
- **Purpose**: Contains the hover effect styles
- **Properties**:
  - Hover color: #2563eb
  - Base color: Original navbar color
  - Transition timing: 0.3 seconds
  - Media queries: for reduced motion handling

## Relationships
- The Navigation Bar Heading Element is styled via CSS rules defined in the Custom CSS Stylesheet
- The CSS Stylesheet is loaded by the Docusaurus theme as specified in docusaurus.config.js

## Validation Rules
- The hover effect must only apply to the specific "Physical AI & Humanoid Robotics" heading
- The transition must be between 0.2 and 0.5 seconds
- The implementation must respect user's reduced motion preferences
- Should not affect other navbar elements