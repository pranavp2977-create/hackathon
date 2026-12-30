import test from 'node:test';
import assert from 'node:assert/strict';
import { addField, addPlan, grossRainfall, workspace } from '../client/src/demo/store';

test('rainfall volume uses plot area and depth, before runoff', () => {
  assert.equal(grossRainfall(2, 0), 0);
  assert.equal(grossRainfall(1, 1000), 4046.8564224);
  assert.equal(grossRainfall(2, 1200 - 550).toFixed(1), '5260.9');
});

test('a new field can be used by the wizard and the plan remains in history', () => {
  assert.equal(workspace().fields.length, 3);
  const plot = addField({ name: 'West plot', acreage: 2, soilType: 'Clay Loam', irrigationType: 'Drip' });
  const input = {
    fieldId: plot.id,
    targetSeason: 'Kharif / Monsoon' as const,
    soilMetrics: { nitrogenPpm: 145, phosphorusPpm: 24, potassiumPpm: 210, ph: 6.5 },
    weatherContext: { avgTemperatureCelsius: 28, rainfallForecastMm: 550, relativeHumidityPercent: 68 },
  };
  assert.throws(() => addPlan({ ...input, fieldId: '10000000-0000-4000-8000-000000000099' }));
  assert.throws(() =>
    addPlan({ ...input, weatherContext: { ...input.weatherContext, rainfallForecastMm: -1 } }),
  );
  const plan = addPlan(input);
  assert.equal(plan.fieldName, 'West plot');
  assert.deepEqual(workspace().plans, [plan]);
});
