# F1 Vue project

Vue reads saved MySQL data through the C# project in ../F1_Webservice.

Configure MySQL using that project's README, then import from its directory:

```powershell
dotnet run -- --environment Development --import 2024
```

Start the C# HTTP server separately:

```powershell
dotnet run -- --environment Development
```

Start Vue from this directory:

```powershell
npm install
npm run serve
```

Vue's /api requests are forwarded to http://localhost:5050 by vue.config.js.
The service uses DbManager.cs for reads and Controllers/F1Controller.cs for HTTP
endpoints. Starting it does not import data. For production, configure an equivalent
/api reverse proxy. Build Vue with npm run build.

## Vue component structure

The F1 views own API requests, loading state and selected years. Components receive
props and emit user actions; they do not call the backend.

- SaisonData: YearPicker, RequestState, SeasonSummary, RaceList / RaceListItem
- Race: RequestState, RaceHeader, TrackInfo, RaceResults / RaceResultItem
- FahrerData: YearSelect, DriverSearch, RequestState, DriverList / DriverCard
- TeamData: YearPicker, RequestState, StandingsTable

YearPicker submits a selected year; YearSelect updates immediately. Both support
v-model through modelValue and update:modelValue. DriverCard emits toggle, which
DriverList forwards to the view. RequestState uses a default slot to show content
only after loading finishes without an error. The quiz is unchanged.
