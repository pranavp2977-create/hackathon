import React, { useEffect, useState } from 'react';
import { Link, NavLink, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { ArrowRight, CalendarDays, CloudRain, MapPin, Printer, Sprout } from 'lucide-react';
import { AdvisoryWizard } from '../pages/AdvisoryWizard';
import { FieldsPage } from '../pages/FieldsPage';
import { grossRainfall, workspace, type Scenario } from './store';
import landscape from './fields.svg';

const source = 'https://github.com/pranavp2977-create/hackathon';
const start = '/agri/advisory/new';
const action =
  'inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 font-bold text-sm text-slate-950 hover:bg-emerald-300';
const panel = 'rounded-2xl border border-slate-800 bg-slate-900 p-5 sm:p-6';

function Plans() {
  const { plans } = workspace();
  return (
    <section>
      <h2 className="text-xl font-bold mb-4">Saved calendars</h2>
      {plans.length === 0 ? (
        <div className={panel}>
          <CalendarDays className="text-emerald-300 mb-4" />
          <p className="text-sm leading-relaxed text-slate-300">
            Create a calendar to compare rain forecasts. Your examples stay in this browser tab.
          </p>
          <Link to={start} className="mt-4 inline-flex items-center gap-2 text-emerald-300 font-bold text-sm">
            Start a calendar <ArrowRight size={16} />
          </Link>
        </div>
      ) : (
        <ul className="space-y-3">
          {plans.map((p) => (
            <li key={p.id}>
              <Link
                className="flex items-center gap-4 rounded-2xl p-4 bg-slate-900 border border-slate-800 hover:border-emerald-400"
                to={`/agri/advisory/${p.id}`}
              >
                <span className="flex-1 min-w-0 break-words">
                  <strong>{p.cropPreferences || p.fieldName}</strong>
                  <span className="block text-slate-400 text-xs mt-1">
                    {p.cropPreferences && p.fieldName + ' · '}
                    {p.targetSeason} · {p.weatherContext.rainfallForecastMm} mm
                  </span>
                </span>
                <ArrowRight size={18} className="text-emerald-300" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function Home() {
  const { fields } = workspace();
  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-3xl bg-[#f8f5e8] text-[#103f32]">
        <img className="absolute bottom-0 left-0 w-full pointer-events-none" src={landscape} alt="" />
        <div className="relative px-6 pt-8 pb-[32%] sm:px-11 sm:pt-11 sm:pb-[29%]">
          <p className="font-mono text-xs tracking-widest uppercase font-bold">Crop planning</p>
          <h1 className="text-4xl sm:text-6xl font-serif font-bold tracking-tight mt-4">
            Plan a growing season
          </h1>
          <p className="mt-4 max-w-md text-sm sm:text-base leading-relaxed">
            Choose a plot, enter soil readings and compare two rainfall forecasts for the same field.
          </p>
          <Link
            to={start}
            className="inline-flex items-center gap-3 bg-[#103f32] text-white rounded-xl mt-6 px-5 py-3 text-sm font-bold hover:bg-emerald-800"
          >
            Create a crop calendar <ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <div className="grid md:grid-cols-2 gap-8">
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-xl">Fields ({fields.length})</h2>
            <Link to="/agri/fields" className="text-sm text-emerald-300">
              Manage fields →
            </Link>
          </div>
          <ul className="divide-y divide-slate-800">
            {fields.slice(0, 3).map((f) => (
              <li key={f.id} className="flex items-center gap-3 py-4">
                <MapPin className="text-emerald-400 shrink-0" size={19} />
                <div className="flex-1 min-w-0 break-words">
                  <strong>{f.name}</strong>
                  <p className="text-xs text-slate-400 mt-1">{f.soilType}</p>
                </div>
                <span className="font-mono text-sm">{f.acreage} ac</span>
              </li>
            ))}
          </ul>
        </section>
        <Plans />
      </div>
    </div>
  );
}

function Rainfall({ plan, acres }: { plan: Scenario; acres: number }) {
  const baseline = plan.weatherContext.rainfallForecastMm;
  const [rain, setRain] = useState(baseline);
  const cubicMetres = (mm: number) =>
    grossRainfall(acres, mm).toLocaleString('en-IN', { maximumFractionDigits: 1 });
  const diff = rain - baseline;
  return (
    <section className={panel}>
      <h2 className="flex items-center gap-2 text-lg font-bold">
        <CloudRain className="text-emerald-300" /> Compare rainfall
      </h2>
      <label htmlFor="rain" className="block mt-4 text-sm">
        Alternative forecast · {rain} mm
      </label>
      <input
        id="rain"
        className="w-full my-3 accent-emerald-400"
        type="range"
        min="0"
        step="any"
        max={Math.max(1200, Math.ceil(baseline * 1.5))}
        value={rain}
        onChange={(e) => setRain(Number(e.target.value))}
      />
      <div className="grid sm:grid-cols-2 gap-4">
        {['Original', 'Alternative'].map((label, i) => {
          const mm = i ? rain : baseline;
          return (
            <div key={label}>
              <p className="text-slate-300 text-sm">
                {label} · {mm} mm
              </p>
              <div className="h-2 rounded-md bg-slate-700 my-2">
                <div
                  className={`h-full rounded-md ${i ? 'bg-emerald-400' : 'bg-amber-300'}`}
                  style={{ width: (100 * mm) / Math.max(1, rain, baseline) + '%' }}
                />
              </div>
              <strong className="font-mono text-xl">{cubicMetres(mm)} m³</strong>
            </div>
          );
        })}
      </div>
      <p aria-live="polite" className="text-emerald-300 text-sm mt-5">
        {diff
          ? `${cubicMetres(Math.abs(diff))} m³ ${diff > 0 ? 'more' : 'less'} rain across ${acres} acres.`
          : 'Move the slider to compare a second forecast.'}
      </p>
      <p className="text-xs text-slate-400 mt-2">
        Total rainfall volume before runoff, drainage or evaporation.
      </p>
    </section>
  );
}

function Calendar() {
  const { id } = useParams();
  const { plans, fields } = workspace();
  const plan = plans.find((p) => p.id === id);
  const field = fields.find((f) => f.id === plan?.fieldId);
  if (!field || !plan)
    return (
      <section className={panel}>
        <h1 className="text-2xl font-bold mb-3">This calendar isn’t in this tab</h1>
        <p className="mb-6">Demo calendars are only available in the tab that created them.</p>
        <Link to={start} className={action}>
          Create a new calendar
        </Link>
      </section>
    );
  const soil = plan.soilMetrics;
  const climate = plan.weatherContext;
  const stages = [
    [
      'Before sowing',
      `Record the soil test for ${field.soilType}. The sample pH is ${soil.ph}, with ${soil.organicCarbonPercent}% organic carbon.`,
    ],
    [
      'Establishment',
      `Log the sowing date and first emergence for ${plan.cropPreferences || 'your crop'}. Note the irrigation method (${field.irrigationType}).`,
    ],
    [
      'Growth',
      `Compare observed conditions with the forecast of ${climate.avgTemperatureCelsius} °C and ${climate.relativeHumidityPercent}% humidity.`,
    ],
    [
      'Harvest',
      `Compare recorded rainfall with the original ${climate.rainfallForecastMm} mm forecast. Record the harvest date and total yield for ${field.acreage} acres.`,
    ],
  ];
  return (
    <div className="space-y-6 break-words">
      <div className="flex flex-wrap items-center justify-between gap-3 no-print">
        <Link className="text-emerald-300 text-sm" to="/agri/history">
          ← Saved calendars
        </Link>
        <button className={action} onClick={() => window.print()}>
          <Printer size={16} /> Print / Save PDF
        </button>
      </div>
      <div>
        <p className="text-emerald-300 text-sm">
          {field.name} · {plan.targetSeason}
        </p>
        <h1 className="text-3xl font-bold my-3">{plan.cropPreferences || 'Crop'} calendar</h1>
        <p className="text-sm text-slate-300">
          Sample checklist · Soil N / P / K in ppm · {soil.nitrogenPpm} / {soil.phosphorusPpm} /{' '}
          {soil.potassiumPpm}
        </p>
      </div>
      <Rainfall key={plan.id} plan={plan} acres={field.acreage} />
      <ol className={panel + ' space-y-5'}>
        {stages.map(([label, summary], index) => (
          <li key={label} className="flex items-start gap-4 break-inside-avoid">
            <span className="font-mono text-emerald-300">0{index + 1}</span>
            <div>
              <strong>{label}</strong>
              <p className="text-sm text-slate-300 leading-relaxed mt-1">{summary}</p>
            </div>
          </li>
        ))}
      </ol>
      <Link className={action + ' no-print'} to={start}>
        Create another calendar <ArrowRight size={16} />
      </Link>
    </div>
  );
}

export function Demo() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  const links = [
    ['/agri', 'Home'],
    ['/agri/fields', 'Fields'],
    [start, 'New calendar'],
    ['/agri/history', 'History'],
  ];
  return (
    <div className="min-h-screen max-w-5xl mx-auto px-4 sm:px-8 pb-8">
      <header className="flex flex-wrap items-center justify-between gap-4 py-5 border-b border-slate-800 no-print">
        <Link to="/agri" className="flex items-center gap-2 font-bold text-xl">
          <Sprout className="text-emerald-400" /> AgriSmart AI
        </Link>
        <nav aria-label="Main" className="flex justify-between gap-3 sm:gap-6 text-sm w-full sm:w-auto">
          {links.map(([url, label]) => (
            <NavLink
              key={url}
              to={url}
              end
              className={({ isActive }) =>
                isActive ? 'text-emerald-300 font-bold' : 'text-slate-300 hover:text-white'
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </header>
      <p className="text-xs text-slate-300 py-4 leading-relaxed">
        Interactive demo · Sample data and local calculations. No live Gemini calls or farming advice.
      </p>
      <main className="min-w-0">
        <Routes>
          <Route path="/agri" element={<Home />} />
          <Route path="/agri/fields" element={<FieldsPage />} />
          <Route path={start} element={<AdvisoryWizard />} />
          <Route path="/agri/advisory/:id" element={<Calendar />} />
          <Route path="/agri/history" element={<Plans />} />
          <Route
            path="/agri/diagnostics"
            element={
              <section className={panel}>
                <h1 className="font-bold text-xl mb-3">Plant photo analysis</h1>
                <p className="mb-5">
                  Photo analysis needs the full server app. The public demo keeps files on your device and
                  does not process photos.
                </p>
                <Link className={action} to={start}>
                  Try the crop calendar
                </Link>
              </section>
            }
          />
          <Route
            path="*"
            element={
              <Navigate
                replace
                to={pathname === '/' || pathname.startsWith('/agri/') ? '/agri' : '/agri' + pathname}
              />
            }
          />
        </Routes>
      </main>
      <footer className="mt-10 border-t border-slate-800 pt-5 text-xs text-slate-400 flex justify-between no-print">
        <span>AgriSmart AI · Pranav Pawar</span>
        <a href={source} className="text-emerald-300">
          View on GitHub ↗
        </a>
      </footer>
    </div>
  );
}
