Deloitte SPFx Assessment

SPFx React web part created as part of the Deloitte assessment.

Technologies
SharePoint Framework (SPFx) 1.20.0
React
TypeScript
SCSS
Bootstrap
Node.js 18.x
Gulp
Prerequisites
Node.js 18.x
Git
SharePoint Online tenant
Gulp CLI

Check Node.js:

node -v

Check Gulp:

gulp --version
Clone Repository
git clone -b main https://github.com/PrajaktaAhire/DeloitteTest.git
cd DeloitteTest
Install Dependencies
npm install
Configure SharePoint Tenant

Open config/serve.json.

Set the SharePoint tenant domain using the following command in Windows Command Prompt:

set SPFX_SERVE_TENANT_DOMAIN=yourtenant.sharepoint.com

Build
gulp clean
gulp build
Run Locally

If required, trust the development certificate:

gulp trust-dev-cert

Start the development server:

gulp serve

Open the SharePoint hosted workbench:

https://yourtenant.sharepoint.com/_layouts/15/workbench.aspx

Click the + button and add the DeloitteTest web part.

Project Structure
src/
└── webparts/
    └── deloitteTest/
        ├── components/
        │   ├── DeloitteTest.tsx
        │   ├── DeloitteTest.module.scss
        │   └── IDeloitteTestProps.ts
        ├── DeloitteTestWebPart.manifest.json
        └── DeloitteTestWebPart.ts


config/
├── config.json
├── package-solution.json
├── serve.json
└── write-manifests.json

The project uses SharePoint Framework 1.20.0.