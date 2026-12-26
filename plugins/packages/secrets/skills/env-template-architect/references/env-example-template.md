# Canonical `.env.example` & `.gitignore` Reference

## Root `.gitignore` Block
```gitignore
# Environment and Secrets
.env
.env.*
*.env.*
.dev.vars
.dev.vars.*
!.env.example
!.env.*.example
!*.env.example
!.dev.vars.example
!.dev.vars.*.example
*.pem
*.key

# Local CLI Caches
.cloudflare/
```

## Enterprise `.env.example` Skeleton
```dotenv
# ============================================================================== #
#                 <package-or-repo> - ENVIRONMENT CONFIGURATION TEMPLATE         #
# ============================================================================== #
# ------------------------------------------------------------------------------ #
# 1. <DOMAIN OR SUBSYSTEM NAME>
# ------------------------------------------------------------------------------ #
# -- <Concise Variable Title>
# Operational purpose and where to obtain the value.
MY_SECRET_KEY=<YOUR_MY_SECRET_KEY>
```
