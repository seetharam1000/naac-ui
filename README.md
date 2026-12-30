# NaacUi

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.1.5.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Backend API

The UI connects to the GraphQL endpoint at `http://localhost:8080/graphql` by default. To use another endpoint, define `window.NAAC_API` before the Angular application loads.

The admin registration form uploads profile images with `POST /api/users/profile-image`, using the multipart field `file`. The endpoint should return JSON containing the saved image path as `{ "path": "/uploads/profile.jpg" }`; the UI stores that path with the user record.

The Departments page queries `departments` for admins and `department(id: ID!)` for regular users. The login response must include `departmentId` for regular users. The backend must enforce that a regular user can only read their assigned department; hiding other departments in the UI is not authorization.

The UI uses lazy-loaded Login, Registration, My Profile, Records, Dashboard, and menu-page modules. Each sidebar option routes to its own Angular component; the profile and evidence repository pages retain the existing profile and record CRUD workflows. Registration is admin-only. The menu-page components provide separate workspaces for institution, departments, faculty, students, NAAC criteria, IQAC, SSR/AQAR, reports, approvals, and settings. The UI connects to the backend for login, user creation, and records; the additional workspaces are ready for their module-specific data and workflows.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
