import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useAppSelector } from '../../store/hooks';
import { colors } from '../../constants/colors';

export default function Index() {
  const router = useRouter();
  const { isAuthenticated, currentUser } = useAppSelector((state) => state.auth);

  useEffect(() => {
    // Navigation based on authentication status and role
    if (!isAuthenticated) {
      router.replace('/auth/login');
    } else if (currentUser) {
      switch (currentUser.role) {
        case 'user':
          router.replace('/(user)/dashboard');
          break;
        case 'agent':
          router.replace('/(agent)/dashboard');
          break;
        case 'admin':
          router.replace('/(admin)/dashboard');
          break;
        default:
          router.replace('/auth/login');
      }
    }
  }, [isAuthenticated, currentUser]);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={colors.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
});
