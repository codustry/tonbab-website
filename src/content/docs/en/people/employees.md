---
title: "Employees, Departments and Org Chart in Tonbab"
description: "Add employees with Thai and English names, give them a login and a welcome sheet, keep documents and training records, set departments and managers, and protect sensitive and salary data."
section: people
order: 1
updated: 2026-12-30
---

The People module keeps every employee's details in one place, from name, position and department to statutory data and pay. Sensitive data has its own permissions, so only the people who need it can see it.

## Employees don't have to be users

Employees in People and users of the system are separate. An employee who never signs in to Tonbab can still have a record, take leave and be paid. Employees you can record: Starter 10, Standard 50, Business 200, Enterprise unlimited.

## Add an employee

1. Go to **People** › **Directory** and click **Add employee** (or **Import from users** to create from existing users).
2. Enter names in both languages:
   - **First name (Thai)** and last name in Thai
   - first and last name in English
   - Thai and English nicknames
3. **Display name** fills itself in if left blank. **Employee code** is generated if left blank.
4. Choose **Gender** (used for some leave types), department, position and manager.
5. Turn off **Eligible for overtime** for managers with authority over others (Labour Protection Act, section 65).
6. Click **Create employee**.

## The employee page

Each employee has tabs such as **Profile**, **Organization**, **Attendance**, **Employee documents**, **Linked docs**, **Training**, **Salary history** and **All requests**. People only see the tabs they have permission for.

- **Employee documents** holds HR files such as ID copies and contracts. Drag a file onto the box, or tap it to pick a file (phones open the normal picker).
- **Linked docs** shows pages from the Docs module linked to this person.
- Click any stored file to preview it in a pop-up: images, PDFs, text, video and audio open in place. Other files show a **Download** button.

Employee status: Active, On leave or Terminated. Former employees and **External collaborators** have their own lists.

## Give an employee a login

An employee who should sign in to Tonbab needs a user account linked to their record.

1. Open the employee and find **Create a login for this employee** (shown when the employee has no login yet).
2. Check the **Email**, pick a **Role**, then click **Create login**. You can also **Link to system user** if the person already has an account in your company.
3. Tonbab adds them as a user and emails their sign-in details with a temporary password.

You need both the HR edit permission and the user management permission to see this.

A temporary password works for 7 days. At first sign-in the person must choose their own password (at least 8 characters) on **Choose your own password**, then click **Save password and continue**. If the email can't be sent, Tonbab shows the temporary password once so you can hand it over.

### Print a welcome sheet

The **Welcome sheet** card on the **Profile** tab (also under **Settings** › **Users**) prints a one-page Thai/English hand-out with the new hire's sign-in address, email, temporary password, employee code, position and start date, plus first sign-in steps and how to install Tonbab on their phone.

1. Click **Welcome sheet**, then **Set password & open sheet**. This sets a new temporary password, so any current password stops working.
2. Click **Print / Save as PDF**. The password can't be shown again, so print it before you close.

People who sign in with Microsoft only get a sheet without a password.

## Permission tiers

| Tier | Data | Who sees it |
|---|---|---|
| General | Name, position, department, contact details | People with permission to view employees |
| Sensitive | **Thai statutory** (national ID, tax ID, social security number, dependents, provident fund), **Banking** (including PromptPay) and the Documents tab | People with the sensitive-data permission |
| Salary | **Compensation** (pay type, rate, frequency), salary history and every payroll page | People with the salary permission (admins and HR) |

Personal details such as birth date, marital status, blood type, emergency contact, HR notes and the reason for leaving are hidden when a colleague opens someone else's page. Only the person, HR editors and people with the sensitive-data permission see them.

Managers who approve leave or attendance but hold neither of the upper tiers only see their own reporting line. Set permissions in [Users, roles and permissions](/en/docs/getting-started/users-roles-permissions).

## Departments and org chart

- **Departments**: click **Add**, **Rename** or **Deactivate**. A department that still has employees can't be removed.
- **Org chart**: view by **Hierarchy** or **By department**. It's built from each employee's manager field.

## Change requests

Employees can update some personal details from **My profile**. Changes that need checking go to **Change requests** for HR to approve.

## Training and certifications

Keep each person's training and certificates on the **Training** tab of their page. This is the evidence auditors ask for, for example under ISO 9001.

1. Click **Add training**.
2. Enter the **Course or certification name**, **Provider**, **Start date**, **End date**, hours, **Cost (THB)** and the expiry date (leave it empty if it never expires). Attach the certificate file if you have it.
3. To save typing, set up a **Course catalog** on the training report. Picking a course from the catalog fills in the provider, hours and expiry date.

Certificates that expire within 60 days show **Expiring soon**, and expired ones show **Expired**. They also appear under **Certificates to renew** on the People home page and the training report. Recording a renewal clears the alert.

**People** › **Training** shows training hours per employee per year, filtered by year and department, with people who haven't been trained shown at 0. Click **Export CSV** to download it. Employees can see their own training records but not change them. Training is part of People, on every plan.

## Each employee's own pages

Under **My work**, every employee has **My profile**, **My time & leave**, **My expenses**, **My pay** and **Goals**. **My pay** has **My payslips**, **My tax allowances (ล.ย.01)** and **Tax documents** (their own 50 ทวิ, see [Payroll](/en/docs/people/payroll)).

## Performance and KPIs

**Performance** for HR has review cycles, company KPIs, scorecards and calibration. Start with **New cycle**, then follow the usual rhythm: set targets, check in mid-year, review at year end.

## Next steps

- [Leave and holidays](/en/docs/people/leave-and-holidays)
- [Time and attendance](/en/docs/people/time-attendance)
- [Payroll](/en/docs/people/payroll)
