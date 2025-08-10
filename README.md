# Digital Scoresheet - Modular Version (StackBlitz)

Paste files into a React + TypeScript project in StackBlitz.

Key points:

- `App.tsx` sets up providers and toggles organizer/judge via `useAuth`.
- `AppConfigContext` stores and syncs `twoPhaseVisibility` and `twoPhaseWeights` in Firestore under `appConfig/meta`.
- `PhaseWeightsEditor` provides editable weights per base event name and persists to Firestore.
- `useTwoPhaseGroups` contains grouping logic derived from `events`.
- Exports are implemented using `jsPDF` in `utils/exports.ts`.

To run:

1. Create new StackBlitz React + TypeScript project.
2. Replace `src/` files with files above.
3. Install dependencies:
   - firebase
   - jspdf
   - jspdf-autotable
4. Start preview.
