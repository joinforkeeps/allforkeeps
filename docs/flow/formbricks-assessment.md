# Assessment response flow

The existing Formbricks share link is a five-star site-feedback survey on the
About page. It is not the assessment intake.

The `/assessment` page collects a respondent email address, nine single-select
answers, and one 1-to-5 cold-to-hot rating. The respondent selects **Copy
answers for email**, pastes the complete response into an email to
`hello@allforkeeps.com`, and sends it. The response is formatted in a fenced
`bash` code block for readable copy and paste. The page creates no downloads,
does not submit to Formbricks, and does not upload data to the website.

After an email arrives, manually save its full response body as a UTF-8 text
file in the private `afk/docs/Assessments` folder. Follow that folder's
README, then apply the internal scorecard. Never place real responses in the
public site repository.

## Formbricks setup

The public questionnaire is the intake flow. Do not copy it into Formbricks or
add a second assessment submission channel. Keep the existing five-star
feedback survey linked only from About.

The internal scorecard is in `afk/docs/assessment-scorecard.md`. Verify both
DocuSeal signatures before reviewing or replying. Never treat a self-reported
signature as confirmation.

## Privacy

The assessment asks for an email address so the team can respond. It does not
ask for confidential project details, free-text answers, uploads, images, or
signature fields. Respondents must complete the mutual NDA before sending
confidential information. Keep received answers in the private Assessments
folder and follow the retention policy set by the owner.
