# Bingo Mixer Design Spec

## Overview
Bingo Mixer is a social bingo game for in-person mixers where players find people matching questions and try to get 5 in a row.

## New Feature: Card Deck Shuffle Mode ✅ IMPLEMENTED

### Description
A new game mode where players draw random question cards instead of using a fixed bingo board.

### User Flow
1. Player opens the game
2. Selects "Card Deck Shuffle" mode from mode selection screen
3. Taps "Draw Card" button or clicks on the card area
4. Gets a random question card displayed with reveal animation
5. Can draw another card or go back to mode selection

### UI Implementation ✅
- **Mode Selection Screen**: Updated StartScreen with two mode buttons
- **Card Deck Screen**: New CardDeckScreen component with:
  - Large card display area (clickable)
  - "Draw Another Card" button
  - "Back to Menu" button
  - Reveal animation (scale and opacity transition)
  - Matrix-themed styling consistent with existing design

### Technical Implementation ✅
- Added `GameMode` type: `'bingo' | 'cardDeck'`
- Modified App.tsx to handle mode selection and routing
- Created CardDeckScreen component with random question drawing
- Random selection uses Math.random() from the existing questions array
- Maintains existing question data source
- All existing functionality preserved

### Design Rationale ✅
- Provides variety for different social contexts
- Card deck mode is simpler for quick interactions
- Maintains the social mixer aspect with question prompts
- Consistent visual theme with existing game
- Easy to extend with additional features

### Testing ✅
- Build passes without errors
- All existing tests pass (43/43)
- Linting passes
- Manual testing confirms:
  - Mode selection works
  - Card drawing shows random questions
  - Back navigation works
  - Classic bingo mode still functional

### Future Considerations
- Add card collection/progress tracking
- Multiple card decks/themes
- Share drawn cards feature
- Prevent duplicate draws in a session
- Add sound effects for card draws