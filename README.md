# Deloitte SPFx Assessment

SPFx React web part created as part of the Deloitte assessment.

## Prerequisites

* Node.js 18.x
* Git
* SharePoint Online tenant
* Gulp CLI

Check Node.js:

```bash
node -v
```

Check Gulp:

```bash
gulp --version
```

## Clone Repository

```bash
git clone -b main https://github.com/PrajaktaAhire/DeloitteTest.git
```

## Install Dependencies

```bash
npm install
```

## Configure SharePoint Tenant

Set the SharePoint tenant domain in Windows Command Prompt:

```cmd
set SPFX_SERVE_TENANT_DOMAIN=yourtenant.sharepoint.com
```
Replace `yourtenant.sharepoint.com` with your SharePoint tenant domain.

## Build

```bash
gulp clean
gulp build
```

## Run Locally

If required, trust the SPFx development certificate:

```bash
gulp trust-dev-cert
```

Start the development server:

```bash
gulp serve
```

Open the SharePoint hosted workbench:

```text
https://yourtenant.sharepoint.com/_layouts/15/workbench.aspx
```

Click the `+` button and add the **DeloitteTest** web part.
