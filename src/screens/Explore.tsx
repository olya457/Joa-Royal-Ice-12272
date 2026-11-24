import { MotionPressable as Pressable } from '../components/motion';
import { ResponsiveGrid } from '../components/ui';
import React, { useState } from 'react';
import { Image, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  Back,
  Button,
  Chips,
  colors,
  Heading,
  Hero,
  Icon,
  Page,
  Panel,
  s,
} from '../components/ui';
import activities from '../data/activities.json';
import lessons from '../data/lessons.json';
import { images } from '../data/images';
import { Props, Routes } from '../navigation/types';
import { perform, useApp } from '../state/AppContext';
export function ActivitiesScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<Routes>>();
  const [category, setCategory] = useState('All');
  return (
    <Page>
      <Heading title={'A little more\nwinter wonder.'} />
      <Hero
        image="royal-ice-winter-park.png"
        badge="Extraordinary winter moments"
        title="Beyond the ordinary."
        description="Discover magical attractions around every corner."
        onPress={() =>
          navigation.navigate('Activity', { id: activities[0].id })
        }
      />
      <Text style={s.label}>More to discover</Text>
      <Text style={s.h2}>Explore winter attractions</Text>
      <Text style={s.body}>
        A palace full of wonder, beyond the skating rink.
      </Text>
      <Chips
        items={['All', ...activities.map(item => item.category)]}
        value={category}
        onChange={setCategory}
      />
      <ResponsiveGrid>
        {activities
          .filter(item => category === 'All' || item.category === category)
          .map(item => (
            <Pressable
              key={item.id}
              style={s.card}
              onPress={() => navigation.navigate('Activity', { id: item.id })}
            >
              <Image
                source={images[item.image]}
                style={{ width: '100%', height: 180 }}
              />
              <View style={{ padding: 20, gap: 12 }}>
                <Text style={s.small}>{item.category}</Text>
                <Text style={s.h2}>{item.name}</Text>
                <Text style={s.body} numberOfLines={2}>
                  {item.description}
                </Text>
                <Text style={s.body}>View Details →</Text>
              </View>
            </Pressable>
          ))}
      </ResponsiveGrid>
    </Page>
  );
}
export function ActivityScreen({ route, navigation }: Props<'Activity'>) {
  const item = activities.find(value => value.id === route.params.id)!;
  return (
    <Page>
      <Back label="Activities" onPress={() => navigation.goBack()} />
      <Image source={images[item.image]} style={s.image} />
      <Text style={s.label}>{item.category}</Text>
      <Text style={s.h2}>{item.name}</Text>
      <Text style={s.body}>{item.description}</Text>
      <Panel>
        <Text style={s.h3}>{item.subtitle}</Text>
        {item.highlights.map(text => (
          <Text key={text} style={s.body}>
            ✓ {text}
          </Text>
        ))}
        <Text style={s.body}>
          Suggested visit: {item.duration} · Ages {item.age}
        </Text>
        <Text style={s.body}>{item.safety}</Text>
        <Text style={s.body}>Location: {item.location}</Text>
      </Panel>
      <Button
        title="Show on Map"
        onPress={() =>
          navigation.popTo('Tabs', {
            screen: 'Map',
            params: { selectedId: item.id },
          })
        }
      />
    </Page>
  );
}
const groups = [
  {
    category: 'Beginner',
    title: 'Beginner Lessons',
    description:
      'Build confidence with essential techniques and your first smooth glide.',
  },
  {
    category: 'Intermediate',
    title: 'Intermediate Techniques',
    description: 'Improve your coordination, turning, and movement control.',
  },
  {
    category: 'Advanced',
    title: 'Advanced Skills',
    description:
      'Explore the foundations of figure skating with qualified supervision.',
  },
];
export function AcademyScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<Routes>>();
  const { data } = useApp();
  const completed = lessons.filter(item =>
    data.completed.includes(item.id),
  ).length;
  const percent = Math.round((completed / lessons.length) * 100);
  return (
    <Page>
      <Heading title={'Master the art of\nskating.'} />
      <Button
        secondary
        title="Articles & Videos · Explore the Library →"
        onPress={() => navigation.navigate('Library')}
      />
      <Hero
        image="royal-grand-rink.png"
        badge="Confidence starts on the ice"
        title="Find your feet. Find your freedom."
        description="Your next great skill starts with one small glide."
        onPress={() =>
          navigation.navigate('Lesson', {
            id:
              lessons.find(item => !data.completed.includes(item.id))?.id ||
              lessons[0].id,
          })
        }
      />
      <Panel style={{ borderWidth: 1, borderColor: '#513470' }}>
        <Text style={s.h3}>Your skating progress</Text>
        <View style={s.between}>
          <Text style={s.title}>{percent}%</Text>
          <Text style={s.body}>
            {completed} of {lessons.length} lessons completed
          </Text>
        </View>
        <View
          style={{ height: 7, backgroundColor: '#382a4c', borderRadius: 8 }}
        >
          <View
            style={{
              height: 7,
              width: `${percent}%`,
              backgroundColor: colors.accent,
              borderRadius: 8,
            }}
          />
        </View>
        <Pressable onPress={() => navigation.navigate('Saved')}>
          <Text style={s.small}>{data.saved.length} saved lessons →</Text>
        </Pressable>
      </Panel>
      <ResponsiveGrid>
        {groups.map((group, index) => (
          <View key={group.category} style={{ gap: 14 }}>
            <Text style={s.label}>0{index + 1} · Your learning journey</Text>
            <Text style={s.h2}>{group.title}</Text>
            <Text style={s.body}>{group.description}</Text>
            {lessons
              .filter(item => item.category === group.category)
              .map(item => (
                <LessonRow
                  key={item.id}
                  id={item.id}
                  onPress={() => navigation.navigate('Lesson', { id: item.id })}
                />
              ))}
          </View>
        ))}
      </ResponsiveGrid>
    </Page>
  );
}
function LessonRow({ id, onPress }: { id: string; onPress: () => void }) {
  const item = lessons.find(value => value.id === id)!;
  const { data } = useApp();
  return (
    <Pressable style={[s.card, s.row, { padding: 16 }]} onPress={onPress}>
      <View
        style={{ padding: 13, backgroundColor: '#30204b', borderRadius: 12 }}
      >
        <Icon name={data.completed.includes(id) ? 'check' : 'Academy'} />
      </View>
      <View style={s.flex}>
        <Text style={s.h3}>{item.name}</Text>
        <Text style={s.body}>
          {item.duration} min · {item.category}
        </Text>
      </View>
      <Icon name="arrow" size={18} />
    </Pressable>
  );
}
export function LessonScreen({ route, navigation }: Props<'Lesson'>) {
  const item = lessons.find(value => value.id === route.params.id)!;
  const { data, update } = useApp();
  const completed = data.completed.includes(item.id);
  const saved = data.saved.includes(item.id);
  const next = lessons[lessons.indexOf(item) + 1];
  const toggle = (field: 'completed' | 'saved') =>
    perform(() =>
      update(value => ({
        ...value,
        [field]: value[field].includes(item.id)
          ? value[field].filter(id => id !== item.id)
          : [...value[field], item.id],
      })),
    );
  return (
    <Page>
      <Back label="Academy" onPress={() => navigation.goBack()} />
      <Image source={images['royal-grand-rink.png']} style={s.image} />
      <Text style={s.label}>
        {item.category} lessons · {item.duration} min
      </Text>
      <Text style={s.h2}>{item.name}</Text>
      <Text style={s.body}>{item.description}</Text>
      <Panel>
        <Text style={s.h3}>What you will learn</Text>
        {item.learn.map(text => (
          <Text key={text} style={s.body}>
            ✓ {text}
          </Text>
        ))}
      </Panel>
      <ResponsiveGrid>
        {item.steps.map((step, index) => (
          <Panel key={step.title}>
            <Text style={s.h3}>
              0{index + 1} · {step.title}
            </Text>
            <Text style={s.body}>{step.body}</Text>
          </Panel>
        ))}
      </ResponsiveGrid>
      <Panel>
        <Text style={s.h3}>Common mistakes</Text>
        {item.mistakes.map(text => (
          <Text key={text} style={s.body}>
            · {text}
          </Text>
        ))}
      </Panel>
      <Panel>
        <Text style={s.h3}>Practice & safety</Text>
        <Button
          secondary
          title="Explore Related Articles & Videos"
          onPress={() => navigation.navigate('Library')}
        />
        <Text style={s.body}>{item.safety}</Text>
      </Panel>
      <Button
        title={completed ? '✓ Completed · Undo' : 'Mark as Completed'}
        onPress={() => toggle('completed')}
      />
      <Button
        secondary
        title={saved ? 'Saved · Remove' : 'Save Lesson'}
        onPress={() => toggle('saved')}
      />
      {next && (
        <Button
          secondary
          title="Next Lesson →"
          onPress={() => navigation.replace('Lesson', { id: next.id })}
        />
      )}
    </Page>
  );
}
export function SavedScreen({ navigation }: Props<'Saved'>) {
  const { data } = useApp();
  return (
    <Page>
      <Back label="Academy" onPress={() => navigation.goBack()} />
      <Text style={s.h2}>Saved Lessons</Text>
      {!data.saved.length && (
        <Text style={s.body}>Save a lesson to find it here.</Text>
      )}
      <ResponsiveGrid>
        {lessons
          .filter(item => data.saved.includes(item.id))
          .map(item => (
            <LessonRow
              key={item.id}
              id={item.id}
              onPress={() => navigation.navigate('Lesson', { id: item.id })}
            />
          ))}
      </ResponsiveGrid>
    </Page>
  );
}
