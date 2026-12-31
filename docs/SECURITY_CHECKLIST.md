# FreeLane Security & Privacy Audit Checklist

Every sprint MUST pass the Security & Privacy Agent gate before advancing.

## Mandatory Controls

1. **Zero Hardcoded Secrets (`SEC-01`):**
   - No API keys, service role keys, signing keystores, or tokens committed in source or Git history.
   - Public Supabase anonymous key (Sprint 2) is injected via environment configuration and restricted strictly by RLS.
2. **Strict `.gitignore` Hygiene (`SEC-02`):**
   - `.env`, `.env.*`, `*.keystore`, `*.jks`, `*.pem`, `node_modules/`, and native build outputs are strictly excluded.
3. **Privacy by Design (`SEC-03`):**
   - GPS coordinates are processed strictly in volatile memory on-device.
   - Zero background location logging, zero trajectory history storage, zero third-party analytics SDKs.
4. **Legal & Fail-Safe Protection (`SEC-04`):**
   - Active unchecked Clickwrap disclaimer (`termsAcceptedVersion: "1.0"`) required before accessing live guidance.
   - Fail-Safe Golden Rule: missing schedule data always yields Yellow Warning — never a False Green.
5. **Minimal Android Manifest Permissions (`SEC-05`):**
   - Declare only permissions strictly necessary for live lane status, foreground execution, overlay pill, and Android Auto.
6. **Supabase RLS & Rate Limiting (`SEC-06`):**
   - Anonymous role (`anon`) has `INSERT`-only permission on the reports table; `SELECT`, `UPDATE`, and `DELETE` are denied.
   - Server-side input validation and rate limiting enforced in PostgreSQL policy/trigger.
