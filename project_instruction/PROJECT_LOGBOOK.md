# PROJECT LOGBOOK - SOLAR SEMINAR WEB

## Session Summary

### Session 1
- Initialized project structure and instruction documents
- Defined project context, bootstrap material, and algorithm scope

### Session 2
- Built and debugged the CPM engine
- Confirmed the CPM pipeline:
  - topological sort
  - forward pass
  - backward pass
  - slack calculation
  - critical path detection

## Sprint Log

### Sprint 1 - CPM architecture cleanup and alignment
Status: Done

#### Goal
- Clean the current CPM implementation
- Align simulator UI with the actual CPM logic
- Remove architecture drift before moving to Sprint 2

#### Completed
- Refactored `js/cpm-logic.js` into a CPM-only engine for the active simulator flow
- Added predecessor validation to prevent invalid task references
- Created `js/data-processor.js` to centralize:
  - project metadata
  - sample tasks
  - duration sanitization
- Rebuilt `js/simulator.js` into a clearer controller for:
  - state
  - UI sync
  - CPM execution
  - summary render
  - table render
  - reset behavior
- Fixed the mismatch between `simulator.html` and `js/simulator.js`
- Restored the CPM table to the correct columns:
  - ID
  - task name
  - duration
  - ES
  - EF
  - LS
  - LF
  - Slack
  - status
- Added visible UI blocks for:
  - critical path
  - calculation feedback
- Updated simulator styling to support the new summary section

### Sprint 2 - CPM UX/UI refinement
Status: Done

#### Goal
- Make the CPM screen easier to understand and safer to edit
- Improve feedback quality before starting the PERT module
- Improve readability on mobile and narrow screens

#### Completed
- Added a top CPM guidance panel in `simulator.html`
- Strengthened UI hierarchy with:
  - hero explanation
  - dashboard cards
  - critical path summary
  - task overview
  - calculation state
- Added a `Phu thuoc` column so users can read task dependencies without guessing
- Added CPM usage notes above and below the table
- Improved duration input behavior in `js/simulator.js`:
  - invalid values are normalized
  - corrected fields are visually marked
  - normalized values are summarized after calculation
- Added a task overview summary to show critical tasks versus total tasks
- Updated `css/style.css` to improve:
  - panel rhythm
  - hierarchy
  - button layout
  - table readability
  - mobile stacking

#### Explicitly deferred
- `debug-cpm.html` remains a draft test file and was not normalized in this sprint
- `ai-lab.html` remains a placeholder and was not implemented in this sprint
- PERT, Gantt, and Crashing remain outside Sprint 2 scope

#### Outcome
- The CPM simulator is now easier to read, edit, and explain during the seminar flow
- User-facing ambiguity is lower
- The project is ready to begin a separate PERT module without reworking the CPM screen again

## Current Project Status
- CPM simulator foundation: stable
- CPM UI alignment: completed
- CPM UX/UI refinement: completed
- PERT module: pending
- Gantt module: pending
- Crashing module: pending
- Landing page: skeleton
- Library page: skeleton
- AI-Lab: placeholder

## Next Action
Sprint 3 - begin the separate PERT module

### Sprint 3 focus
- define the PERT-specific UI and data flow
- separate PERT from CPM at both table and controller level
- prepare later probability calculations without polluting the CPM module
