import { Alert, Linking } from 'react-native';
export async function openLearningResource(url: string) {
  if (
    !/^https:\/\/(www\.learntoskateusa\.com|usfigureskating\.org|www\.youtube\.com)\//.test(
      url,
    )
  ) {
    Alert.alert('Link unavailable', 'This learning resource cannot be opened.');
    return;
  }
  try {
    await Linking.openURL(url);
  } catch {
    Alert.alert(
      'Unable to open resource',
      'Check your internet connection and try again.',
    );
  }
}
