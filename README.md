# EIR Historical Revision Application

## Overview

- **Version:** 1.0
- **Description:** Read-only GIS application for viewing archived Multi-Dwelling Unit (MDU) design revisions for the Entegro Design & Engineering Team (EIR Project). Built with React and Vite, integrating GeoServer WMS/WFS and PostgreSQL through an Express REST API.
- **Development Status:** Active development
- **Local App URL:** http://localhost:5173/

## Features

1. **MDU Selection**
   - Retrieves MDU identifiers and available revisions from GeoServer WFS.
   - Selects the latest available revision and automatically fits the selected MDU boundary.
   - Default MDU: `EMDU0370`.
2. **Historical Version Selection**
   - Version dropdown and timeline, sorted latest first.
   - Updates WMS layers, boundary records and matching PostgreSQL metadata.
   - Preserves map centre and zoom when changing revisions of the same MDU.
3. **Interactive Web Map**
   - React-Leaflet, OpenStreetMap, zoom and pan controls.
   - WMS 1.1.1 and WFS 1.0.0 with `viewparams=revision:<version>`.
   - ITM (EPSG:2157) to WGS84 coordinate transformation using Proj4; Web Mercator basemap.
4. **Map Layers**
   - Independent visibility controls, stable pane ordering, boundary beneath other layers.
   - Loading indicators, timeout and retry handling.

   | Layer | GeoServer name |
   | --- | --- |
   | Boundary | `mdu:boundary` |
   | Cabinets | `mdu:cabinets` |
   | Cable | `mdu:cable` |
   | Conduits | `mdu:conduits` |
   | Customer Premises | `mdu:customer_premises` |
   | Fibre Drop | `mdu:fibre_drop` |
   | Splices | `mdu:splices` |
   | SW Poles | `mdu:sw_poles` |
   | Underground Routes | `mdu:underground_routes` |
   | UUBs | `mdu:uubs` |

5. **Boundary Record Panel**
   - Displays GeoServer boundary attributes: `eir_mdu_id`, `version`, `ent_id`, `fid`, `ent_creatdate`, `ent_creator`, `ent_editdate`, `ent_editor`.
   - Uses bounding box coordinates for map positioning and validates selected records.
6. **Version Comments and PostgreSQL Integration**
   - Database: `eir_build`; schema: `public`; table: `version_table`.
   - Retrieves matching revision metadata via a parameterised server-side query.
   - Displays `id`, `eir_mdu_id`, `version`, `user_`, `inserted_at`, `comments`.
   - Missing metadata does not prevent viewing valid GeoServer revisions.
7. **Feature Information and Map Events (In Progress)**
   - WMS GetFeatureInfo on map clicks; hover cursor feedback and request cancellation.
   - Inspect visible layers and display returned attributes, including overlapping features.
   - Update boundary and PostgreSQL metadata independently of dropdown selection, preserving map position.
   - Verify queryability and parent MDU relationships across all layers.
8. **Data Fetching and Caching**
   - TanStack React Query caches MDU lists, revisions, boundary records and metadata.
   - Conditional fetching, query invalidation, loading and error states.
   - WMS image caching is separate from React Query and depends on browser/server configuration.
9. **Read-Only Governance**
   - No editing or deletion through the application; read-only Express middleware.
   - Parameterised SQL and server-side credentials; read-only database permissions recommended.
10. **User Interface**
    - TopBar: MDU and version selectors; latest revision indicator.
    - LeftPanel: version timeline and layer controls.
    - MapPanel: map, loading and retry feedback.
    - RecordPanel: boundary, comments, metadata and planned feature information.

## Application Architecture

```text
React + Vite
├── GeoServer WFS: MDU IDs, revisions, boundary records
├── GeoServer WMS: historical spatial layers, GetFeatureInfo (in progress)
└── Express REST API
    └── PostgreSQL eir_build / public.version_table
```

## Technology Stack

- **Frontend:** React, Vite, JavaScript (ES6+), React Hooks
- **Styling:** Tailwind CSS v4
- **Server State:** TanStack React Query
- **HTTP Client:** Axios
- **Mapping:** Leaflet, React-Leaflet, OpenStreetMap, Proj4
- **GIS:** GeoServer WMS/WFS
- **Backend:** Node.js, Express, Helmet, CORS, dotenv
- **Database:** PostgreSQL, node-postgres (`pg`)
- **Package Management:** npm Workspaces
- **Version Control:** Git

## Project Structure

```text
eir-historical-rev-app/
├── client/
│   ├── src/
│   │   ├── components/   TopBar, LeftPanel, MapPanel, RecordPanel, etc.
│   │   ├── data/         Layer definitions
│   │   ├── lib/          Projection and formatting helpers
│   │   ├── services/     GeoServer and version metadata APIs and hooks
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── vite.config.js
│   └── package.json
├── server/
│   ├── src/              Express app, database config, routes, middleware
│   ├── .env.example
│   └── package.json
├── package.json
└── README.md
```

## Prerequisites

- Node.js compatible with the installed Vite version, npm and Git.
- Authorised access to the internal network, GeoServer and PostgreSQL.

## Installation

### Install Dependencies

```sh
npm install
```

### Run Development Server

```sh
npm run dev
```

### Run Individually

```sh
npm run dev:client
npm run dev:server
```

### Production Build

```sh
npm run build
```

## 3rd-Party Libraries & Installation

Existing projects only require the root `npm install`. The following commands are dependency references; retain compatible versions from the package manifests and lockfile.

### Client (inside client/)

```sh
npm install @tanstack/react-query @tanstack/react-query-devtools
npm install leaflet react-leaflet proj4 axios
npm install tailwindcss @tailwindcss/vite
```

### Server (inside server/)

```sh
npm install express pg dotenv helmet cors
```

## GeoServer Services

Workspace: `mdu`. Spatial schema: `legacy`.

- WMS: `/geoserver/mdu/wms`, version 1.1.1, `GetMap`, `format=image/png`, `transparent=true`.
- WFS: configured `/ows` endpoint, version 1.0.0, `GetFeature`, `typeName=mdu:boundary`, `outputFormat=application/json`.
- Revision filter: `viewparams=revision:13` (example).
- GetFeatureInfo (in progress): WMS 1.1.1, `info_format=application/json`, visible query layers, bounding box, CRS, dimensions and clicked pixel coordinates.

## REST API Endpoints

Base URL: `http://localhost:4000/api`

| Method | Endpoint | Source |
| --- | --- | --- |
| GET | `/api/health` | Express health status |
| GET | `/api/mdus` | Mock data |
| GET | `/api/mdus/:mduId/versions` | Mock data |
| GET | `/api/versions/:mduId/:version` | PostgreSQL metadata |

Mock endpoints are retained temporarily; GeoServer remains the source of available map revisions.

Example: `GET /api/versions/EMDUXXXX/1`

```json
{
  "id": 26,
  "eir_mdu_id": "EMDUXXXX",
  "version": 1,
  "user_": "Luis",
  "inserted_at": "2026-09-30T09:08:14.266Z",
  "comments": "Do not Remove. BOM testing "
}
```

EMDUXXXX is a testing record and may not have corresponding spatial data.

Response codes: 200 success, 400 invalid parameters, 404 missing record or endpoint, 405 unsupported method, 500 server/database error.

## PostgreSQL Configuration

```sql
SELECT id, eir_mdu_id, version, user_, inserted_at, comments
FROM public.version_table
WHERE eir_mdu_id = $1 AND version = $2
ORDER BY inserted_at DESC, id DESC
LIMIT 1;
```

## Environment Variables

Create `server/.env` from the existing example:

```dotenv
PORT=4000
DB_HOST=YOUR_POSTGRES_HOST
DB_PORT=5432
DB_NAME=eir_build
DB_USER=YOUR_DATABASE_USER
DB_PASSWORD=YOUR_DATABASE_PASSWORD
DB_SSL=false
```

Configure TLS according to server requirements. Never commit credentials or expose them through `VITE_` variables.

Client GeoServer configuration: `client/src/services/geoserver.js` and `client/vite.config.js`. Preserve existing GeoServer proxy settings. The `/api` development proxy targets `http://localhost:4000`.

## Development Principles

- Modular components, reusable hooks and separate service logic.
- Independent map rendering and inspection state.
- Avoid unnecessary remounts and requests; preserve working behaviour.
- Read-only access, parameterised SQL and server-side credentials.

## Development Server Info

- Client: http://localhost:5173/
- Server: http://localhost:4000/
- Health: http://localhost:4000/api/health

## Current Development Status

| Feature | Status |
| --- | --- |
| MDU and revision selection | Implemented |
| WMS/WFS and layer visibility | Implemented |
| Automatic zoom and revision viewport preservation | Implemented |
| Boundary record and React Query caching | Implemented |
| PostgreSQL connection and metadata API | Implemented |
| Version comments and details | Implemented |
| Map events and GetFeatureInfo | In progress |
| Dynamic feature information | In progress |
| ERPNext integration | Planned |
| PostgreSQL revision discovery | Planned |
| Production deployment and end-to-end testing | Pending verification |

## Future Enhancements

- Complete feature inspection, highlighting and parent MDU identification.
- Add PostgreSQL MDU/revision/latest endpoints once database coverage and relationships are confirmed.
- ERPNext deep links, e.g. `/?eir_mdu_id=EMDU0370&version=13` (proposed).
- Reduce repeated WFS discovery and review GeoWebCache configuration.
- Verify read-only permissions, API access controls and production CORS.
- Test rapid selection changes, missing records, layer visibility and viewport preservation.

## Deployment Steps

Production hosting is not yet confirmed. Proposed process:

1. Pull reviewed changes (`git fetch`, `git pull`).
2. Configure server environment variables.
3. Run `npm ci` and `npm run build`.
4. Serve the client build and configure the Express process and reverse proxy for API and GeoServer routes.
5. Configure HTTPS and access restrictions.
6. Verify health, database connectivity, map layers, revision selection and read-only controls.

## Access

- Local client: http://localhost:5173/
- Local API: http://localhost:4000/api
- Production URL: To be confirmed.

## License

Internal Entegro project; licensing and distribution terms to be confirmed under company policy.

## Contact

**Entegro - Development Team**
