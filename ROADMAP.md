# Two-track roadmap
| Version | Product development | Software engineering and system design |
|---|---|---|
| 1.5.3 | Existing prototype | Freeze baseline, repository package |
| 1.5.4 | Preserve behavior | Characterization tests, incremental TypeScript/Vite/React migration |
| 1.5.5 | NVV, collocations, prepositions | Validated data model, shared game contracts, IndexedDB migration |
| 1.5.6 | Quiet Play, Persian typography, full fa/en/de | Design tokens, i18n, RTL/LTR |
| 1.5.7 | Language QA and usability | Browser E2E, security, accessibility, CI |
| 1.6 | Adaptive learning, weak words, daily plan | FSRS integration and validation |
| 1.7 | Personalization and achievements | Settings and analytics contracts |
| 1.8 | Public launch | Release checks and deployment |
| 2.0 | Multiplayer | Separate architecture decision for backend, auth and synchronization |

Only the prototype and repository packaging are delivered here. Later rows are planned. Use semantic versioning for releases; roadmap numbers are provisional.

## Near-term release plan (updated for 1.7.0)
| Release | Product | Engineering |
|---|---|---|
| 1.6.5 | Visible session size, independent study cards | Bounded rounds, lighter persistence, session-policy tests |
| 1.7.0 | Separate library, activities, focused session, result and progress views | Lightweight client-side navigation, history guards, navigation tests |
| 1.8 | Multi-level thematic catalog (A1–C2) and set creation | Versioned pack metadata, provenance and licensed/original content workflow, incremental loading |
| 1.9 | Focused review and cross-session study preferences | Measured performance, browser regression, storage migration |
| 2.x | Further personalization, optional sync | Incremental modular migration; separate backend decision if needed |

The 1.7.0 package supersedes 1.6.5 and incorporates its features. Planned additional levels and topics are not bundled. Existing B2 packs are unchanged. Complete browser QA before promotion.

Maintenance release 1.7.1 adds independent English/Persian translation practice before further catalog expansion (1.8).

Maintenance release 1.7.2 separates level/topic titles from stable keys, records rights-review status and prepares the catalog for additional sources. Existing vocabulary remains unchanged; public redistribution review is pending.

The combined 1.7.4 beta includes the proposed 1.7.3 quick-start UX and 1.7.4 flashcard review. It adds direction-aware self-assessment, a heuristic review queue and the thematic B2 · An der Uni naming. Next: learner usability tests, browser QA, content rights clearance and additional topic/level sets; FSRS evaluation is still a separate future task.

Before 1.8, the 1.7.5 public beta separates demo content from personal course imports while retaining the current UX. Future additional public datasets require documented origin and permission or independent authorship. Confirm real-device/browser QA and review any previous public copies before promotion.

1.7.6 is a local content-review candidate with 266 provided entries. Verify the catalogue's remaining rights issues and review earlier published history before promoting it; public release remains blocked. Continue the product-polish track separately after the content gate.

1.7.7 restores the independent starter catalogue for public use and documents personal vocabulary import with an example workbook. The 1.7.6 review candidate is kept local, not bundled. Continue 1.8 product improvements independently; previous public history review and browser/device testing remain separate tasks.

1.8.0 adds collapsible thematic groups and whole-topic selection for existing library data, retaining the current public starter content and private import workflow. The next product step is to add new independently authored or permission-verified level/topic packs, using the existing label convention. Broader multi-level coverage, incremental loading and real-device QA are still pending.

1.8.1 adds learner-facing workbook preparation and localized prompts as a small usability release. Independent topic expansion remains a separate content track; no new catalogue data is included.

1.8.2 expands the B2 catalogue with 189 friendship/social-contact records in five semantic subtopics. Additional themes and levels remain separate content releases; no platform migration is required.

1.8.3 adds a stable display sequence for ready-made topics so subsequent topics can follow the planned study order without changing persisted selection.

1.8.4 expands the independent B2 catalogue with professional life (209 records, five subtopics), positioned second in the planned topic sequence.

1.8.5 adds two independent B2 themes, media and communication and education and career orientation (307 records in ten subtopics), third and fourth in the sequence.

1.8.6 expands the B2 catalogue with wellbeing and city life (238 records across ten subtopics), bringing the overall public-beta catalogue to seven topics and 999 records. Content expansion remains separate from platform refactoring.

1.8.7 expands the B2 catalogue with family and nutrition (271 records across ten subtopics), bringing the overall public-beta catalogue to nine topics and 1,270 records. Content expansion remains separate from platform refactoring.

1.8.8 expands the B2 catalogue with university and services (577 new records across ten subtopics). The prior university starter packs are grouped into the same university topic, bringing the overall public-beta catalogue to ten topics and 1,847 records. Content expansion remains separate from platform refactoring.

1.8.9 is a maintenance release: due-only schedule advancement, same-class quiz options, more forgiving typed-answer grading and shuffled quick start. Vocabulary is unchanged.

1.9.0 unifies flashcard and game review with FSRS. A guided daily session is next.

1.9.1 adds the guided daily session, simpler navigation and structured lexical fields. Regrouping the B2 topics remains open.

1.9.4 regroups the catalogue. Provenance review of the vocabulary remains open.

1.9.5 adds word search, local card editing and a hardest-words list.

1.9.6 checks grammar data against open dictionaries.

1.10.3 replaces the previous catalogue with independently composed starter material, refreshes practice examples, and guards outdated catalogue responses. Feature development is paused. Before public promotion: run the complete build and device checks, coordinate the cleanup of older public history, and validate progress/import behavior. Next: learner feedback and better separation of multiple-choice recognition from independent production; no new frameworks or backend are planned for this stabilization track.

1.10.4 is a Ruhig presentation-polish candidate on the independent 1.10.3 catalogue. Verify real desktop/mobile layout and learning flow before release. Priorities afterward remain learner feedback, deployment/history review and evidence-led improvements rather than adding new framework dependencies.

1.10.5 finalizes the approved Ruhig palette and activity grouping; next is browser/device QA, publication verification, user feedback and independent language/content QA. No further cosmetic churn absent usability evidence. Public vocabulary expansion remains a distinct content/legal-review track.

1.10.6 repairs the startup regression observed in the published 1.10.5 page. Prioritize a passing real-browser startup check before any further feature release; do not redesign the approved palette.

1.10.7 restores category-first disclosure while preserving the approved colour tokens and 1.10.6 bug fix. Further navigation changes require user approval.

1.10.10 adds independent adjective-ending practice and corrects optional plural articles. Next: learner feedback on case-specific practice; retain the Ruhig interface and run device QA before publication.
