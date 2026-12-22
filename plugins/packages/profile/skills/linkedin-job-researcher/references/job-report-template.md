# LinkedIn Job Opportunities Report Template

Use this canonical structure when generating a Markdown job report artifact (for example, `linkedin-jobs-report.md` in the conversation artifact directory):

```markdown
# LinkedIn Job Opportunities Report

- **Search Query**: <keywords>
- **Location / Model**: <location> (<workplace_type>)
- **Requested Quantity**: <total_limit>
- **Opportunities Found**: <returnedTotal> (<officialJobs> official postings, <hiringPosts> people's hiring posts)
- **Live LinkedIn Feed Search**: [View latest hiring posts on LinkedIn](<linkedinContentSearchUrl>)

---

## Summary Table

| # | Role / Post Title | Company / Author | Source | Location | Apply Link |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | <title> | <companyOrAuthor> | Official Job / Person Post | <location> | [Apply / View Post](<applyUrl>) |

---

## Detailed Opportunities

### 1. <Role Title> - <Company or Post Author>
- **Source**: Official LinkedIn Job Posting | LinkedIn Person Post
- **Location**: <location>
- **Posted**: <postedDate>
- **Application Link**: [Apply Here](<applyUrl>)

**Brief Description**
<Concise 2-3 sentence summary of the role, team context, and core responsibilities.>

**Requirements**
- <Requirement 1>
- <Requirement 2>
- <Requirement 3>
```
