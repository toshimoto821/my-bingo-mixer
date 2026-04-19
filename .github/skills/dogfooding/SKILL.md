# Dogfooding Skill: Critical App Playtest

## Purpose
Help the agent test this workspace’s app as a critical dogfooder, then generate actionable feedback on whether the app feels fun, engaging, and polished.

## When to use
- When you want an honest user-first review of the running application
- When you want the agent to combine UI interaction with code inspection
- When you want a reproducible dogfooding process for future app reviews

## Workflow
1. Confirm the local app environment.
   - Check whether a development server is running.
   - If not, start it using the repository’s standard command.
2. Open the app in a browser and explore the main flows.
   - Treat the app like a real player, not a code reviewer.
   - Click, tap, scroll, and complete the primary path.
3. Evaluate the experience from a player’s perspective.
   - Is the game easy to understand on first use?
   - Does the app feel fun, social, and replayable?
   - Identify any moments that feel repetitive, unclear, or stale.
4. Inspect code and UI implementation.
   - Review the components and game logic that power the experience.
   - Confirm whether the current implementation supports the intended fun.
5. Produce a critical report.
   - Summarize strengths and weaknesses.
   - Prioritize concrete improvements.
   - Highlight whether the app feels more like a demo or a compelling game.

## Decision points
- If the app is not accessible in the browser, probe the development server and configuration.
- If interaction is blocked by a missing flow or broken UI, report that as a major usability failure.
- If the app is playable but lacks depth, emphasize engagement and replayability gaps.
- If the app is polished and fun, call out why it succeeds and where small enhancements would boost it further.

## Quality checklist
- [ ] Primary flow is obvious and easy to start.
- [ ] UI communicates next action clearly.
- [ ] Game feels rewarding and social.
- [ ] There are no major dead ends or confusion points.
- [ ] Feedback after winning or completing a task is meaningful.
- [ ] The app’s experience is not just functional but also enjoyable.

## Example prompts
- "Dogfood this app and tell me how fun it is, like a player who actually wants to keep playing." 
- "Play the running app in the browser and give me a critical report on the game flow, engagement, and replay value." 
- "Review the UI and logic, then summarize whether this mixer game feels ready for real use." 

## Notes
This skill is intended as a reusable workspace dogfooding tool for critical app testing. It should be used whenever the agent is asked to evaluate the live experience, not just read code.