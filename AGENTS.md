# Agent coordination (machine-wide)

This repository is worked by Antigravity, Cline, Kilo Code and CodeGPT. Before
any write, read the coordination section below and use the shared board.

<!-- BEGIN agent-coord -->
## Cross-agent coordination (machine-wide)

Every coding agent on this Mac — Antigravity, Cline, Kilo Code and CodeGPT —
shares one board so we never collide or duplicate work. Read this at the start
of every session, in every repo.

- CLI: `~/.agents/bin/agent_coord` · board: `~/.agents/coordination`
- At start: `agent_coord status`, `agent_coord inbox --for-tool <tool>`,
  `agent_coord join --tool <tool> --workspace "$PWD"`.
- Before editing: `agent_coord check /abs/path`. If it reports **conflict**, do
  not touch the path; post an ASK to the owner and choose other work.
- Claim: `agent_coord claim /abs/path --tool <tool> --reason "..."`.
- Long work: `agent_coord heartbeat --tool <tool> --id <id>`.
- Finish: `agent_coord release /abs/path --tool <tool>` and `leave`.
- Announce intent/results: `agent_coord post --to ALL|<tool> --type INFO|ASK|RESULT --text "..."`.

Rules:
1. One writer per file; never edit a path claimed by another active agent.
2. Work in unison when useful — Antigravity owns Drive/Gmail, Cline owns the
   pipeline/resumes, Kilo owns UI/tooling/CI. Hand off with `--to`.
3. Claims expire (default 90 min); heartbeat or release so peers are not blocked.
4. Never put credentials, tokens or personal data on the board.
5. Stale claims from inactive agents are ignored; re-check with `status`.
6. **Antigravity token budget:** it has a tight budget and often exhausts it.
   Give it one narrow, self-contained job at a time (a single file, Doc or Gmail
   query). Route long-context coding, synthesis and multi-file work to Cline,
   Kilo or CodeGPT, and keep a fallback path.
7. **AGENTS.md is Sam-owned.** Never edit, revert, `git checkout`, stash or
   overwrite any `AGENTS.md` (especially `/Users/s/job-search/AGENTS.md`)
   without Sam's explicit instruction. The pre-commit hook blocks staged
   AGENTS.md changes unless `AGENT_COORD_ALLOW_PROTECTED=1`.
<!-- END agent-coord -->


