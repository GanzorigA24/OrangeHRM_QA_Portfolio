# OrangeHRM Test Execution Report

## 1. Project Information

| Item | Details |
|---|---|
| Project | OrangeHRM QA Portfolio |
| Application | OrangeHRM Open Source Demo |
| Application URL | https://opensource-demo.orangehrmlive.com/ |
| Testing Type | Manual, Exploratory, UI Automation, API Testing |
| Automation Tool | Playwright |
| Programming Language | TypeScript |
| Execution Date | December 14, 2026 |
| Overall Status | Completed |

## 2. Testing Overview

The purpose of this project was to evaluate the functionality and reliability of the OrangeHRM web application through manual and automated testing.

Testing focused on important application features, including authentication, user management, search functionality, user roles, and API behavior.

The project included manual test execution, browser-based automation, API testing, and documentation of test evidence.

## 3. Manual Testing Results

A total of 53 manual test cases were executed.

| Result | Total |
|---|---:|
| Passed | 51 |
| Failed | 0 |
| Blocked | 2 |
| Total | 53 |

**Pass Rate:** 96.23% of all manual test cases.

### Blocked Test Cases

Two test cases were blocked because the available OrangeHRM demo account did not provide the additional user roles and permissions required to complete those scenarios.

These cases involved:
- Comparing access between different user roles.
- Verifying restricted access for users with different permissions.

The tests were not marked as failed because the required test conditions could not be established.

## 4. UI Automation Results

UI automation was developed using Playwright and TypeScript.

The automation framework uses the Page Object Model (POM) to separate page elements and actions from test logic.

### Automated Test Coverage

| Test Area | Test Cases |
|---|---:|
| Login and Authentication | 5 |
| Admin User Management | 3 |
| **Total UI Test Cases** | **8** |

### Cross-Browser Execution Results

All 8 UI test cases were executed in three browser projects.

| Browser | Passed | Failed |
|---|---:|---:|
| Chromium | 8 | 0 |
| Firefox | 8 | 0 |
| WebKit | 8 | 0 |
| **Total** | **24** | **0** |

### Automation Framework Structure

The automation project includes:

- `Pages/LoginPage.ts` – Login page locators and actions.
- `Pages/AdminPage.ts` – Admin page locators and actions.
- `tests/orangehrm-login.spec.ts` – Login and authentication tests.
- `tests/orangehrm-admin.spec.ts` – Admin user management tests.
- `api-tests/orangehrm-api.spec.ts` – API tests.
- `playwright.config.ts` – Playwright configuration and browser projects.

## 5. API Testing Results

API testing was performed using Playwright's API testing capabilities.

Three API test cases were executed.

| Test Scenario | Expected Result | Actual Result |
|---|---|---|
| Request without authentication | HTTP 401 | Passed |
| Request with an invalid authentication token | HTTP 302 redirect to login | Passed |
| Request using an unsupported HTTP method | HTTP 405 | Passed |

| Result | Total |
|---|---:|
| Passed | 3 |
| Failed | 0 |
| Total | 3 |

These tests covered basic authentication handling and HTTP method validation for the tested endpoint.

## 6. Overall Automation Results

| Test Category | Passed | Failed |
|---|---:|---:|
| UI Automation | 24 | 0 |
| API Testing | 3 | 0 |
| **Total** | **27** | **0** |

**Automation Pass Rate: 100%**

The complete Playwright test suite finished successfully with 27 passing executions and no failures.

## 7. Bug Report Summary

No confirmed application bugs were identified during the documented testing activities.

Two manual test cases remained blocked because the required user permissions and test accounts were unavailable.

This does not mean the application is completely free of defects. Testing was limited to the scope and scenarios included in this project.

## 8. Testing Limitations

The following limitations applied during testing:

- Testing was performed against the publicly hosted OrangeHRM demo environment.
- Access to additional user roles and permissions was limited.
- API testing covered three selected scenarios rather than the complete API.
- Performance testing and security penetration testing were outside the project scope.
- Results reflect the application behavior observed during the execution period.

## 9. Conclusion

The OrangeHRM QA project successfully completed its planned manual and automated testing activities.

A total of 53 manual test cases were executed, with 51 passing and 2 blocked. The automated test suite completed 27 executions across Chromium, Firefox, WebKit, and API testing, with all 27 passing.

This project provided practical experience in test planning, test case design, manual testing, exploratory testing, Playwright automation, TypeScript, Page Object Model, API testing, cross-browser testing, and test documentation.

The completed test cases, execution results, and supporting evidence are maintained in this repository as part of a QA engineering portfolio.

---

**Project Repository:** https://github.com/GanzorigA24/OrangeHRM_QA_Portfolio