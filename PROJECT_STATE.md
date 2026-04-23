# PROJECT STATE

## Current Phase
Phase 2B - Sprint 2: CPM UX/UI refinement

## Current Status
- CPM engine remains stable and is now wrapped in a clearer simulator experience.
- The CPM screen now has a stronger information hierarchy:
  - quick usage context
  - project cards
  - critical path summary
  - task overview
  - calculation feedback
- Duration input now gives clearer UX feedback when values are normalized.
- CPM is still intentionally separated from PERT and Crashing.
- `ai-lab.html` remains a placeholder by project decision.
- `debug-cpm.html` remains a scratch test file and is excluded from production status.

## Sprint 1 Completed
- Standardized the simulator back to CPM-only UI.
- Removed the accidental PERT-style table rendering from the CPM screen.
- Added `js/data-processor.js` for sample data and metadata.
- Refactored `js/simulator.js` as the CPM controller.
- Cleaned `js/cpm-logic.js` so `run()` only executes CPM flow.
- Added predecessor existence validation in the CPM engine.

## Sprint 2 Completed
- Added a clearer top-level CPM intro panel in `simulator.html`.
- Improved summary visibility with:
  - critical path summary
  - task overview
  - calculation state
- Added a `Phu thuoc` column to reduce scheduling ambiguity.
- Added user guidance near the table so the editable field and CPM meaning are explicit.
- Added input normalization feedback:
  - invalid duration values are corrected to minimum valid values
  - corrected inputs receive visible styling
  - corrected values are summarized below the table
- Improved layout readability on mobile by refining:
  - panel stacking
  - button wrapping
  - summary layout
  - table scroll behavior
- Refreshed the visual hierarchy in `css/style.css` for Sprint 2 UX polish.

## Current Structure
- `simulator.html` - CPM simulator page
- `js/cpm-logic.js` - CPM engine
- `js/data-processor.js` - sample project metadata and task data
- `js/simulator.js` - CPM state, input sync, render pipeline, feedback handling
- `css/style.css` - simulator layout, hierarchy, and responsive styling
- `css/components.css` - badges and extra component styling

## Confirmed Working Scope
- Hardcoded sample task network
- Duration input per task
- CPM calculation from browser UI
- ES / EF / LS / LF / Slack rendering
- Critical path highlighting
- Reset to initial sample data
- Input correction feedback for invalid duration values
- Clearer display of task dependencies

## Deferred Scope
- Separate PERT table and probability flow
- Gantt chart via Mermaid.js
- Crashing optimization module
- AI-Lab integration
- Library page implementation
- Landing page implementation

## Known Issues
- No automated test suite yet
- Validation is now clearer, but still only covers duration input
- Older project documents still contain historical notes from earlier phases

## Next Sprint
- Sprint 3 
### Sprint 3 targets
- design a Gantt chart via Mermaid.js
- Optimize table-footer-note because even after entering new data, the message "System is waiting for new data entry..." is still appearing.
- design a separate PERT module with PERT-specific data flow without contaminating CPM UI
- create a separate PERT table and result area
- reuse the CPM foundation where appropriate but keep modules independent
