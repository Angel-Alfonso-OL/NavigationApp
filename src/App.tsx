import { SafeAreaProvider } from 'react-native-safe-area-context';
import { HomeScreen } from './presentation/screen/home/HomeScreen';

export const App = () => {
  return (
    <SafeAreaProvider>
      <HomeScreen />
    </SafeAreaProvider>
  );
};
