# OrangeHRM QA Portfolio

## Project Overview

This project demonstrates my practical skills in Software Quality Assurance (QA) through manual and automated testing of the OrangeHRM Open Source Demo web application.

The project includes test planning, test scenario design, detailed test case creation, manual test execution, evidence collection, UI automation, and API testing using Playwright and TypeScript.

**Application:** OrangeHRM Open Source Demo  
**Website:** https://opensource-demo.orangehrmlive.com/  
**Testing Types:** Manual Functional Testing, Exploratory Testing, Automated UI Testing, API Testing, and Regression Testing  
**Automation Tools:** Playwright and TypeScript  
**Browsers Tested:** Chromium, Firefox, and WebKit

## Testing Scope

The project covers the following application areas:

- Login and authentication
- Admin user management
- User search and filtering
- Employee management
- Roles and permissions
- Directory
- Dashboard
- Leave management
- Time and attendance
- Recruitment
- Personal information
- Performance
- Maintenance
- Claims
- Buzz

## Project Documentation

| Document | Description |
|---|---|
| [Test Plan](Test_Plan/OrangeHRM_TestPlan.md) | Testing scope, approach, environment, and criteria |
| [Test Scenarios](Test_Scenarios/OrangeHRM_TestScenarios.md) | 53 high-level test scenarios |
| [Detailed Test Cases](Test_Cases/OrangeHRM_TestCases.md) | 53 test cases with steps and expected results |
| [Traceability Matrix](Test_Traceability_Matrix.md) | Mapping of scenarios, test cases, evidence, and automation |
| [Test Execution Report](Test_Execution_Report.md) | Manual and automated execution results |
| [Bug Reports](Bug_Reports/Bug_Report_Template.md) | Bug reporting information and testing results |

## Repository Structure

```text
OrangeHRM_QA_Portfolio/
│
├── Automation/
│   ├── api-tests/
│   │   └── orangehrm-api.spec.ts
│   ├── Pages/
│   │   ├── AdminPage.ts
│   │   └── LoginPage.ts
│   ├── tests/
│   │   ├── orangehrm-admin.spec.ts
│   │   └── orangehrm-login.spec.ts
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   └── playwright.config.ts
│
├── Bug_Reports/
│   └── Bug_Report_Template.md
│
├── Test_Cases/
│   └── OrangeHRM_TestCases.md
│
├── Test_Evidence/
│   ├── Playwright_Test_Evidence/
│   ├── TS-001_LoginAuthentication/
│   ├── TS-002_Admin/
│   ├── TS-003_SearchFilter/
│   ├── TS-004_EmployeeManagement/
│   ├── TS-005_RolesPermissions/
│   ├── TS-006_Directory/
│   ├── TS-007_Dashboard/
│   ├── TS-008_Leave/
│   ├── TS-009_Time/
│   ├── TS-010_Recruitment/
│   ├── TS-011_Info/
│   ├── TS-012_Performance/
│   ├── TS-013_Maintenance/
│   ├── TS-014_Claim/
│   └── TS-015_Buzz/
│
├── Test_Plan/
│   └── OrangeHRM_TestPlan.md
│
├── Test_Scenarios/
│   └── OrangeHRM_TestScenarios.md
│
├── Test_Execution_Report.md
├── Test_Traceability_Matrix.md
├── .gitignore
└── README.md
```

## Manual Testing

Manual testing activities include:

- Created a test plan defining the testing scope and approach.
- Designed 53 test scenarios.
- Created 53 detailed test cases.
- Executed manual functional test cases.
- Recorded actual results and test statuses.
- Captured and organized screenshots as test evidence.

### Manual Test Execution Results

A total of 53 manual test cases were documented and executed.

| Status | Test Cases |
|---|---:|
| Passed | 51 |
| Blocked | 2 |
| Failed | 0 |
| **Total** | **53** |

Two test cases were blocked because the available demo account did not provide the required access to verify role-based permissions and restricted access scenarios.

Screenshots and execution evidence are organized in the `Test_Evidence/` directory.

## Automated UI Testing

Automated UI tests were developed using Playwright and TypeScript.

The automated tests cover:

1. Successful login with valid credentials.
2. Invalid login credentials display an error.
3. Empty login fields display required validation.
4. User can log out successfully.
5. Protected dashboard redirects after logout.
6. Admin User Management page opens successfully.
7. Existing username can be searched.
8. Users can be filtered by Admin role.

### Page Object Model (POM)

The automation framework uses the Page Object Model design pattern to organize page elements and actions separately from test cases.

The current page objects include:

- **LoginPage.ts:** Handles login page navigation, input fields, and login actions.
- **AdminPage.ts:** Handles Admin navigation, user search, role filtering, and table results.

This structure improves code organization, readability, and maintainability.

### Cross-Browser Test Results

The UI automation suite was executed across three browsers.

| Browser | Passed | Failed |
|---|---:|---:|
| Chromium | 8 | 0 |
| Firefox | 8 | 0 |
| WebKit | 8 | 0 |
| **Total** | **24** | **0** |

**UI Test Result: 24/24 executions passed.**

## API Testing

API tests were developed using Playwright's API testing capabilities.

The current API tests cover:

1. Verify that requests without authentication are rejected with HTTP 401 Unauthorized.
2. Verify that requests with an invalid Bearer token are redirected to the login page.
3. Verify that unsupported DELETE requests return HTTP 405 Method Not Allowed.

### API Test Results

| Test | Expected Result | Status |
|---|---|---|
| Request without authentication | 401 Unauthorized | Passed |
| Invalid authentication token | 302 Redirect | Passed |
| Unsupported HTTP method | 405 Method Not Allowed | Passed |
| **Total** | **3 tests** | **3 Passed** |

**API Test Result: 3/3 passed.**

These tests demonstrate basic API response and authentication behavior. They do not represent complete API security testing.

## Overall Automation Results

The complete Playwright test suite was executed successfully.

| Test Category | Executions | Passed | Failed |
|---|---:|---:|---:|
| UI Tests (3 browsers) | 24 | 24 | 0 |
| API Tests | 3 | 3 | 0 |
| **Total** | **27** | **27** | **0** |

**Final Result: 27/27 automated test executions passed.**

The Playwright configuration uses one worker to provide consistent test execution against the shared hosted demo application.

## How to Run Automated Tests

### 1. Clone the repository

```bash
git clone https://github.com/GanzorigA24/OrangeHRM_QA_Portfolio.git
```

### 2. Navigate to the Automation folder

```bash
cd OrangeHRM_QA_Portfolio/Automation
```

### 3. Install dependencies

```bash
npm install
```

### 4. Install Playwright browsers

```bash
npx playwright install
```

### 5. Run all automated tests

```bash
npm test
```

### 6. Run UI tests

```bash
npx playwright test --project=chromium
```

You can also replace `chromium` with `firefox` or `webkit`.

### 7. Run API tests

```bash
npm run test:api
```

### 8. View the HTML test report

```bash
npx playwright show-report
```

## Current Project Status

- [x] Created GitHub repository and project structure
- [x] Created test plan
- [x] Designed 53 test scenarios
- [x] Created 53 detailed test cases
- [x] Executed 53 manual test cases
- [x] Recorded 51 Passed, 2 Blocked, and 0 Failed
- [x] Captured and organized test evidence
- [x] Developed Playwright automation tests using TypeScript
- [x] Implemented Page Object Model (POM)
- [x] Configured Chromium, Firefox, and WebKit
- [x] Developed API tests
- [x] Created separate API test execution script
- [x] Executed the complete automated test suite
- [x] Achieved 27/27 passing automated test executions

## Project Goals

- Develop practical manual testing skills.
- Improve test scenario and test case design.
- Understand functional and regression testing.
- Practice UI automation using Playwright and TypeScript.
- Learn API testing and HTTP response validation.
- Improve debugging and problem-solving skills.
- Build a practical QA portfolio for future job applications.

## Author

**Ganzorig Arvinbileg**  
Computer Science Student | Aspiring QA Engineer