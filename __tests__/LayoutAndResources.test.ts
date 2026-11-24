import { getLayout } from '../src/utils/layout';
import { filterResources, resources } from '../src/data/resources';
import { Alert, Linking } from 'react-native';
import { openLearningResource } from '../src/utils/externalLinks';

test('adapts repeatedly between narrow, expanded, and landscape windows', () => {
  expect(getLayout(320, 568)).toMatchObject({
    compact: true,
    wide: false,
    railWidth: 0,
  });
  expect(getLayout(900, 1100)).toMatchObject({
    wide: true,
    columns: 2,
    railWidth: 80,
  });
  expect(getLayout(669, 951)).toMatchObject({
    wide: true,
    columns: 2,
    railWidth: 0,
  });
  expect(getLayout(585, 951)).toMatchObject({
    wide: true,
    columns: 2,
    railWidth: 0,
  });
  expect(getLayout(466, 678)).toMatchObject({ wide: false, columns: 1 });
  expect(getLayout(375, 667)).toMatchObject({
    compact: true,
    wide: false,
    columns: 1,
  });
  expect(getLayout(900, 430)).toMatchObject({
    wide: true,
    short: true,
    railWidth: 80,
  });
  expect(getLayout(678, 466)).toMatchObject({ railWidth: 80 });
  expect(getLayout(466, 678)).toMatchObject({ railWidth: 0 });
  expect(getLayout(568, 320, 1.8)).toMatchObject({ railWidth: 80 });
  expect(getLayout(900, 1100, 1.8)).toMatchObject({ wide: false, columns: 1 });
});

test('combines search, media filters, and bookmarks', () => {
  expect(
    filterResources('  SKATES ', 'Video', false, []).map(item => item.id),
  ).toEqual(['lacing']);
  expect(
    filterResources('', 'All', true, ['first-day']).map(item => item.id),
  ).toEqual(['first-day']);
  expect(filterResources('', 'Video', true, ['first-day'])).toEqual([]);
  expect(filterResources('no such topic', 'All', false, [])).toEqual([]);
  expect(new Set(resources.map(item => item.id)).size).toBe(resources.length);
});

test('opens the original resource and reports browser failures', async () => {
  const open = jest.spyOn(Linking, 'openURL').mockResolvedValue(true);
  const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
  await openLearningResource(resources[0].url);
  expect(open).toHaveBeenCalledWith(resources[0].url);
  open.mockRejectedValueOnce(new Error('Browser unavailable'));
  await openLearningResource(resources[1].url);
  expect(alert).toHaveBeenCalledWith(
    'Unable to open resource',
    expect.any(String),
  );
  open.mockClear();
  await openLearningResource('https://unrelated.example/test');
  expect(open).not.toHaveBeenCalled();
  open.mockRestore();
  alert.mockRestore();
});
