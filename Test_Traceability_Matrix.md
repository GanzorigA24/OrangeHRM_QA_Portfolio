# OrangeHRM Requirements Traceability Matrix (RTM)

## 1. Project Information

| Item | Details |
|---|---|
| Project | OrangeHRM QA Portfolio |
| Application | OrangeHRM Open Source Demo |
| Testing Approach | Manual, Exploratory, UI Automation, API Testing |
| Automation Tool | Playwright |
| Programming Language | TypeScript |
| Total Scenarios | 53 |
| Total Manual Test Cases | 53 |
| Manual Results | 51 Passed, 2 Blocked |
| Automated UI Test Cases | 8 |
| Automated API Test Cases | 3 |

## 2. Purpose

This Requirements Traceability Matrix (RTM) connects the high-level test scenarios to their detailed test cases, manual execution results, evidence, and automation coverage.

It helps track which application areas were tested, identify blocked test cases, and distinguish manually executed tests from automated tests.

## 3. Traceability Matrix

### 3.1 Login and Authentication

| Scenario ID | Test Case ID | Test Case Description | Manual Status | Evidence | Automation |
|---|---|---|---|---|---|
| TS-001 | TC-001 | Log in with valid credentials | PASS | `TS-001_LoginAuthentication/TC-001_Login_Success.png` | Automated - UI |
| TS-002 | TC-002 | Log in with invalid credentials | PASS | `TS-001_LoginAuthentication/TC-002_Invalid_Username.png` | Automated - UI |
| TS-003 | TC-003 | Submit login with required fields empty | PASS | `TS-001_LoginAuthentication/TC-003_Empty_Login_Fields.png` | Automated - UI |
| TS-004 | TC-004 | Log out successfully | PASS | `TS-001_LoginAuthentication/TC-004_Logout_Success.png` | Automated - UI |
| TS-005 | TC-005 | Access protected page after logout | PASS | `TS-001_LoginAuthentication/TC-005_Protected_Page_After_Logout.png` | Automated - UI |

### 3.2 Admin User Management

| Scenario ID | Test Case ID | Test Case Description | Manual Status | Evidence | Automation |
|---|---|---|---|---|---|
| TS-006 | TC-006 | Open Admin User Management | PASS | `TS-002_Admin/TC-006_Admin_Page.png` | Automated - UI |
| TS-007 | TC-007 | Review user table and available controls | PASS | `TS-002_Admin/TC-007_User_List.png` | Manual only |
| TS-008 | TC-008 | Open a user record for review | PASS | `TS-002_Admin/TC-008_Individual_User_Record.png` | Manual only |
| TS-009 | TC-009 | Review user-record actions | PASS | `TS-002_Admin/TC-009_Available_User_Actions.png` | Manual only |
| TS-010 | TC-010 | Clear user-management filters | PASS | `TS-002_Admin/TC-010_Reset_User_Filters.png` | Manual only |

### 3.3 User Search and Filtering

| Scenario ID | Test Case ID | Test Case Description | Manual Status | Evidence | Automation |
|---|---|---|---|---|---|
| TS-011 | TC-011 | Search for a user by exact username | PASS | `TS-003_SearchFilter/TC-011_Search_Exact_Username.png` | Automated - UI |
| TS-012 | TC-012 | Search using a partial username | PASS | `TS-003_SearchFilter/TC-012_Search_Partial_Username.png` | Manual only |
| TS-013 | TC-013 | Search for a nonexistent username | PASS | `TS-003_SearchFilter/TC-013_Search_Nonexistent_Username.png` | Manual only |
| TS-014 | TC-014 | Search with no filters applied | PASS | `TS-003_SearchFilter/TC-014_Search_Empty_Filters.png` | Manual only |
| TS-015 | TC-015 | Filter users by role | PASS | `TS-003_SearchFilter/TC-015_Admin_Role_Filter.png` | Automated - UI |
| TS-016 | TC-016 | Filter users by status | PASS | `TS-003_SearchFilter/TC-016_Account_Status_Filter.png`, `TC-016_Account_Status_Filter2.png` | Manual only |
| TS-017 | TC-017 | Filter users using multiple criteria | PASS | `TS-003_SearchFilter/TC-017_Multiple_Filter_Criteria.png`, `TC-017_Multiple_Filter_Criteria2.png` | Manual only |

### 3.4 Employee Management (PIM)

| Scenario ID | Test Case ID | Test Case Description | Manual Status | Evidence | Automation |
|---|---|---|---|---|---|
| TS-018 | TC-018 | Open the Employee List | PASS | `TS-004_EmployeeManagement/TC-018_Employee_List.png` | Manual only |
| TS-019 | TC-019 | Search for an existing employee | PASS | `TS-004_EmployeeManagement/TC-019_Search_Existing_Employee.png` | Manual only |
| TS-020 | TC-020 | Search for a nonexistent employee | PASS | `TS-004_EmployeeManagement/TC-020_Search_Nonexistent_Employee.png` | Manual only |
| TS-021 | TC-021 | Filter employees | PASS | `TS-004_EmployeeManagement/TC-021_Employee_Filters.png` | Manual only |
| TS-022 | TC-022 | Open an employee record | PASS | `TS-004_EmployeeManagement/TC-022_Open_Employee_Record.png` | Manual only |
| TS-023 | TC-023 | Submit Add Employee form with required information missing | PASS | `TS-004_EmployeeManagement/TC-023_Missing_Required_Information.png` | Manual only |

### 3.5 Roles and Permissions

| Scenario ID | Test Case ID | Test Case Description | Manual Status | Evidence | Automation |
|---|---|---|---|---|---|
| TS-024 | TC-024 | Compare access available to different user roles | BLOCKED | `TS-005_RolesPermissions/TC-024_Admin_Access.png` | Not automated |
| TS-025 | TC-025 | Verify access to a restricted page or function | BLOCKED | No additional screenshot | Not automated |

### 3.6 Directory

| Scenario ID | Test Case ID | Test Case Description | Manual Status | Evidence | Automation |
|---|---|---|---|---|---|
| TS-026 | TC-026 | Open the Directory page | PASS | `TS-006_Directory/TC-026_Directory_Page.png` | Manual only |
| TS-027 | TC-027 | Search Directory by employee name | PASS | `TS-006_Directory/TC-027_Search_Directory_Page.png` | Manual only |
| TS-028 | TC-028 | Filter Directory by job title or location | PASS | `TS-006_Directory/TC-028_Directory_JobTitle_Filter.png`, `TC-028_Directory_Location_Filter.png` | Manual only |

### 3.7 Dashboard

| Scenario ID | Test Case ID | Test Case Description | Manual Status | Evidence | Automation |
|---|---|---|---|---|---|
| TS-029 | TC-029 | Open Dashboard and review visible widgets | PASS | `TS-007_Dashboard/TC-029_Dashboard_Widgets.png` | Manual only |
| TS-030 | TC-030 | Review Quick Launch shortcuts | PASS | `TS-007_Dashboard/TC-030_QuickLaunch_Timesheets.png` | Manual only |

### 3.8 Leave

| Scenario ID | Test Case ID | Test Case Description | Manual Status | Evidence | Automation |
|---|---|---|---|---|---|
| TS-031 | TC-031 | Review available Leave pages | PASS | `TS-008_Leave/TC-031_Leave_Module.png` | Manual only |
| TS-032 | TC-032 | Review leave records and entitlements | PASS | `TS-008_Leave/TC-032_My_Entitlements.png`, `TC-032_Employee_Entitlements.png` | Manual only |
| TS-033 | TC-033 | Review Leave reports and filters | PASS | `TS-008_Leave/TC-033_Leave_Entitlements_Report.png` | Manual only |

### 3.9 Time

| Scenario ID | Test Case ID | Test Case Description | Manual Status | Evidence | Automation |
|---|---|---|---|---|---|
| TS-034 | TC-034 | Review the Timesheets page | PASS | `TS-009_Time/TC-034_Timesheets_Page.png` | Manual only |
| TS-035 | TC-035 | Review the Attendance page | PASS | `TS-009_Time/TC-035_Attendance_My_Records.png` | Manual only |
| TS-036 | TC-036 | Navigate between timesheet periods | PASS | `TS-009_Time/TC-036_My_Timesheets.png`, `TC-036_My_Timesheets_Previous_Period.png` | Manual only |
| TS-037 | TC-037 | Review Time reports | PASS | `TS-009_Time/TC-037_Project_Report.png`, `TC-037_Project_Report_Approved_Only.png` | Manual only |

### 3.10 Recruitment

| Scenario ID | Test Case ID | Test Case Description | Manual Status | Evidence | Automation |
|---|---|---|---|---|---|
| TS-038 | TC-038 | Open the Candidates page | PASS | `TS-010_Recruitment/TC-038_Candidates_Page.png` | Manual only |
| TS-039 | TC-039 | Search or filter candidates | PASS | `TS-010_Recruitment/TC-039_Search_Candidates.png` | Manual only |
| TS-040 | TC-040 | Review Vacancies | PASS | `TS-010_Recruitment/TC-040_Vacancies.png` | Manual only |
| TS-041 | TC-041 | Review candidate details | PASS | No separate evidence listed in the detailed test case | Manual only |

### 3.11 My Info

| Scenario ID | Test Case ID | Test Case Description | Manual Status | Evidence | Automation |
|---|---|---|---|---|---|
| TS-042 | TC-042 | Review Personal Details | PASS | `TS-011_Info/TC-042_Personal_Details.png` | Manual only |
| TS-043 | TC-043 | Review Contact Details | PASS | `TS-011_Info/TC-043_Contact_Details.png` | Manual only |
| TS-044 | TC-044 | Review Job and Salary Information | PASS | `TS-011_Info/TC-044_Job_Information.png`, `TC-044_Salary_Information.png` | Manual only |

### 3.12 Performance

| Scenario ID | Test Case ID | Test Case Description | Manual Status | Evidence | Automation |
|---|---|---|---|---|---|
| TS-045 | TC-045 | Review Manage Reviews and available filters | PASS | `TS-012_Performance/TC-045_Manage_Reviews.png` | Manual only |
| TS-046 | TC-046 | Review My Trackers and Employee Trackers | PASS | `TS-012_Performance/TC-046_My_Trackers.png`, `TC-046_Employee_Trackers.png` | Manual only |
| TS-047 | TC-047 | Review Performance configuration options | PASS | `TS-012_Performance/TC-047_Performance_Configuration.png`, `TC-047_Performance_Trackers.png` | Manual only |

### 3.13 Maintenance

| Scenario ID | Test Case ID | Test Case Description | Manual Status | Evidence | Automation |
|---|---|---|---|---|---|
| TS-048 | TC-048 | Review Maintenance access and controls | PASS | `TS-013_Maintenance/TC-048_Maintenance_Access.png` | Manual only |

### 3.14 Claim

| Scenario ID | Test Case ID | Test Case Description | Manual Status | Evidence | Automation |
|---|---|---|---|---|---|
| TS-049 | TC-049 | Review the Submit Claim form | PASS | `TS-014_Claim/TC-049_Submit_Claim_Form.png` | Manual only |
| TS-050 | TC-050 | Review My Claims and Employee Claims | PASS | `TS-014_Claim/TC-050_My_Claims.png`, `TC-050_Employee_Claims.png` | Manual only |
| TS-051 | TC-051 | Review Assign Claim and Claim Configuration | PASS | `TS-014_Claim/TC-051_Assign_Claim.png`, `TC-051_Claim_Configuration.png` | Manual only |

### 3.15 Buzz

| Scenario ID | Test Case ID | Test Case Description | Manual Status | Evidence | Automation |
|---|---|---|---|---|---|
| TS-052 | TC-052 | Open Buzz feed and review sorting options | PASS | `TS-015_Buzz/TC-052_Most_Recent_Posts.png`, `TC-052_Most_Liked_Posts.png`, `TC-052_Most_Commented_Posts.png` | Manual only |
| TS-053 | TC-053 | Review post creation and media attachment | PASS | `TS-015_Buzz/TC-053_Share_Photos.png`, `TC-053_Share_Video.png` | Manual only |

## 4. Automation Coverage Summary

### UI Automation

Eight manual test cases have corresponding UI automation coverage.

| Test Case ID | Automated Test | Browser Coverage |
|---|---|---|
| TC-001 | Login page loads and valid login | Chromium, Firefox, WebKit |
| TC-002 | Invalid login credentials | Chromium, Firefox, WebKit |
| TC-003 | Empty login fields validation | Chromium, Firefox, WebKit |
| TC-004 | Successful logout | Chromium, Firefox, WebKit |
| TC-005 | Protected page access after logout | Chromium, Firefox, WebKit |
| TC-006 | Open Admin User Management | Chromium, Firefox, WebKit |
| TC-011 | Search for an existing username | Chromium, Firefox, WebKit |
| TC-015 | Filter users by Admin role | Chromium, Firefox, WebKit |

**UI automation results:**

| Browser | Passed | Failed |
|---|---:|---:|
| Chromium | 8 | 0 |
| Firefox | 8 | 0 |
| WebKit | 8 | 0 |
| **Total** | **24** | **0** |

### API Automation

The following API tests are additional automated tests. They do not correspond to the 53 manual UI scenarios.

| API Test | Description | Result |
|---|---|---|
| API-001 | Reject requests without authentication | PASS |
| API-002 | Redirect requests with an invalid authentication token to login | PASS |
| API-003 | Reject unsupported HTTP methods | PASS |

**API automation results:** 3 passed, 0 failed.

## 5. Overall Execution Summary

| Category | Total | Passed | Blocked | Failed |
|---|---:|---:|---:|---:|
| Manual Test Cases | 53 | 51 | 2 | 0 |
| UI Automation Executions | 24 | 24 | 0 | 0 |
| API Automation Executions | 3 | 3 | 0 | 0 |
| **Automated Executions** | **27** | **27** | **0** | **0** |

Note: Manual test cases and automated executions are different measurement units. The automated executions include the same UI tests running in three browsers, plus three API tests.

## 6. Blocked Test Cases

Two manual test cases could not be completed:

| Test Case ID | Scenario ID | Reason | Impact |
|---|---|---|---|
| TC-024 | TS-024 | Separate ESS credentials were unavailable. | Admin and ESS access comparison could not be completed. |
| TC-025 | TS-025 | A restricted user account was unavailable. | Restricted-access behavior could not be verified. |

These cases remain blocked rather than failed because the required test accounts were unavailable.

## 7. Traceability Limitations

- Eight manual test cases have corresponding UI automation.
- Three additional API tests cover selected API behaviors.
- The remaining manual test cases were not automated.
- The two blocked permission test cases require suitable test accounts.
- Evidence references point to the evidence paths recorded in the detailed test case document.
- The hosted demo uses shared test data, so records and results may change over time.

## 8. Conclusion

The traceability matrix connects all 53 documented test scenarios with their corresponding manual test cases.

The project completed 53 manual test executions, with 51 passed, 2 blocked, and no failed cases. UI automation covered eight test cases across three browsers, producing 24 passing executions. Three additional API tests also passed.

This matrix provides a clear record of test coverage, execution status, evidence, and automation coverage for the OrangeHRM QA Portfolio.

---

**Related Documents:**
- `Test_Plan/OrangeHRM_TestPlan.md`
- `Test_Scenarios/OrangeHRM_TestScenarios.md`
- `Test_Cases/OrangeHRM_TestCases.md`
- `Test_Execution_Report.md`
- `Bug_Reports/Bug_Report_Template.md`

**Repository:** https://github.com/GanzorigA24/OrangeHRM_QA_Portfolio