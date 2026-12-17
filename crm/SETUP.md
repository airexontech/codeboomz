# Set up the CodeBoomz CRM sheet (about 10 minutes)

Use the Google account that owns the leads sheet. Your old `Sheet1` tab is not changed.

1. Open the leads Google Sheet or go to script.google.com, then open the existing Apps Script project.
2. **Keep a backup:** copy all the old code into a Google Doc.
3. Delete the old code, paste everything from `crm/leads-crm.gs` and press **Save**.
4. Choose **setupCrm** in the function list and press **Run**. Allow the permissions Google asks for. The sheet now has two new tabs: **CRM** and **Dashboard**.
5. Choose **testLead** and press **Run**. Check that:
   - the CRM tab has a row named "TEST lead"
   - admissions@codeboomz.com received an email
6. Go to **Deploy > Manage deployments > pencil icon**. Set **Version** to **New version**, **Execute as** to **Me** and **Who has access** to **Anyone**. Press **Deploy**.
   Do not choose "New deployment": that changes the web address and the website forms would stop saving.
7. Open the web app address in a browser. It should show `"result":"ok"`.

**If testLead says you do not have permission to send email:** open Project Settings, tick
"Show appsscript.json", and check whether that file has an `oauthScopes` list. If it does, delete
the whole `oauthScopes` entry, save, and run testLead again to get the permission question.

## Using it every day

- Change **Status** from New after each call.
- Fill in **Counsellor**, **Next follow-up** and **Notes**. Follow-ups that are due turn red.
- When a student joins, set Status to **Joined** and fill in **Fees paid**.
- You can reorder columns or add your own, but do not rename the existing ones.
- Share the sheet only with staff who need it: it holds personal details.
