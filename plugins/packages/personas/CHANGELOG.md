# Changelog

All notable changes to `@tupynambalucas-dev/plugin-personas` are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-30

### Added
- Initial `personas` opt-in plugin scaffold with `agents/`, `rules/personas.md`, and `skills/persona-architect/`.
- First-instance primary chat concierge (`persona-concierge`) and five specialist persona agents (`persona-stylist`, `devils-advocate`, `executive-coach`, `editorial-ghostwriter`, `rubber-duck-mentor`).
- Deterministic WhatsApp chat export stylometry parser (`analyze-chat-export.mjs`) with automatic PII redaction and strict persona validator (`validate-persona.mjs`).
