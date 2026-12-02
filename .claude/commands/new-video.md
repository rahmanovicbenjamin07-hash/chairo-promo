---
description: Start or resume a video using the video-playbook workflow
---

Load the `video-playbook` skill and act as the orchestrator, starting at Phase 0.

A video is still in progress if any `<slug>/handoffs/` folder exists, or a film folder's `REVIEW.md` has an open round with no final render in `<slug>/renders/`. Ask whether to resume it before starting a new one.

New films are created with `./new-video.sh <slug> "Name"` (copies `_template/`), not by hand.

Extra context from the user: $ARGUMENTS
