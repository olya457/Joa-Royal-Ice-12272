import React, { useState } from 'react';
import { Image, Share, Text } from 'react-native';
import {
  Back,
  Button,
  Chips,
  Heading,
  Page,
  Panel,
  ResponsiveGrid,
  s,
  Search,
} from '../components/ui';
import { images } from '../data/images';
import { filterResources, resources } from '../data/resources';
import { Props } from '../navigation/types';
import { perform, useApp } from '../state/AppContext';
import { openLearningResource } from '../utils/externalLinks';
export function LibraryScreen({ navigation }: Props<'Library'>) {
  const { data } = useApp();
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState('All');
  const [savedOnly, setSavedOnly] = useState(false);
  const filtered = filterResources(query, kind, savedOnly, data.savedResources);
  return (
    <Page>
      <Back label="Academy" onPress={() => navigation.goBack()} />
      <Heading title="A little knowledge. A better glide." />
      <Text style={s.body}>
        English-language articles, practical guides, and videos from skating
        organizations. Open a resource in your browser or save it for later.
      </Text>
      <Search
        value={query}
        onChangeText={setQuery}
        placeholder="Search topics, titles, or publishers"
      />
      <Chips
        items={['All', 'Article', 'Video', 'PDF Guide']}
        value={kind}
        onChange={setKind}
      />
      <Button
        secondary
        title={
          savedOnly
            ? '✓ Saved resources · Show all'
            : `Saved resources · ${data.savedResources.length}`
        }
        onPress={() => setSavedOnly(value => !value)}
      />
      {!filtered.length && (
        <Panel>
          <Text style={s.h3}>
            {savedOnly
              ? 'Your reading list starts here'
              : 'No matching resources'}
          </Text>
          <Text style={s.body}>
            {savedOnly
              ? 'Save articles and videos to find them here.'
              : 'Try a different title, topic, or filter.'}
          </Text>
        </Panel>
      )}
      <ResponsiveGrid>
        {filtered.map(item => (
          <Panel key={item.id}>
            <Image
              source={images[item.image]}
              style={[s.image, { aspectRatio: 1.9 }]}
            />
            <Text style={s.label}>{item.kind} · English</Text>
            <Text style={s.h2}>{item.title}</Text>
            <Text style={s.small}>
              {item.publisher} · {item.topic}
            </Text>
            <Text style={s.body}>{item.summary}</Text>
            <Button
              title="Explore Resource →"
              onPress={() => navigation.navigate('Resource', { id: item.id })}
            />
          </Panel>
        ))}
      </ResponsiveGrid>
    </Page>
  );
}
export function ResourceScreen({ route, navigation }: Props<'Resource'>) {
  const item = resources.find(value => value.id === route.params.id);
  const { data, update } = useApp();
  if (!item) {
    return (
      <Page>
        <Back label="Library" onPress={() => navigation.goBack()} />
        <Text style={s.h2}>Resource unavailable</Text>
      </Page>
    );
  }
  const saved = data.savedResources.includes(item.id);
  return (
    <Page>
      <Back label="Library" onPress={() => navigation.goBack()} />
      <Image source={images[item.image]} style={s.image} />
      <Text style={s.label}>
        {item.kind} · English · {item.topic}
      </Text>
      <Text style={s.title}>{item.title}</Text>
      <Text style={s.body}>{item.summary}</Text>
      <Panel>
        <Text style={s.h3}>{item.publisher}</Text>
        <Text style={s.body}>
          The original resource opens in your browser or video app. Internet
          access is needed to view it; your saved reading list stays on this
          device.
        </Text>
        <Text selectable style={s.small}>
          {item.url}
        </Text>
      </Panel>
      <Button
        title={
          item.kind === 'Video'
            ? 'Watch Video ↗'
            : item.kind === 'PDF Guide'
            ? 'Open PDF Guide ↗'
            : 'Read Article ↗'
        }
        onPress={() => openLearningResource(item.url)}
      />
      <Button
        secondary
        title={saved ? '✓ Saved · Remove Bookmark' : 'Save for Later'}
        onPress={() =>
          perform(() =>
            update(value => ({
              ...value,
              savedResources: value.savedResources.includes(item.id)
                ? value.savedResources.filter(id => id !== item.id)
                : [...value.savedResources, item.id],
            })),
          )
        }
      />
      <Button
        secondary
        title="Share Resource"
        onPress={() =>
          perform(async () => {
            await Share.share({
              message: `${item.title}\n${item.publisher}\n${item.url}`,
            });
          })
        }
      />
    </Page>
  );
}
