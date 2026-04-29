import { StyleSheet } from 'react-native';

export const colors = {
  primary: '#ff006e',
  secondary: '#8338ec',
  accent: '#fb5607',
  background: '#1a1a2e',
  surface: '#16213e',
  success: '#06ffa5',
  warning: '#ffbe0b',
  error: '#ff006e',
  text: '#ffffff',
  textSecondary: '#b0b0b0',
};

export const commonStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  safeContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
  section: {
    marginVertical: 12,
    padding: 12,
    backgroundColor: colors.surface,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.secondary,
    marginBottom: 8,
  },
  text: {
    fontSize: 14,
    color: colors.text,
    marginVertical: 4,
  },
  textSecondary: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 8,
  },
  buttonText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
  buttonSecondary: {
    backgroundColor: colors.secondary,
  },
  buttonAccent: {
    backgroundColor: colors.accent,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 8,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 8,
    padding: 12,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: colors.secondary,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: colors.accent,
  },
  badgeText: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '600',
  },
  statBar: {
    height: 20,
    backgroundColor: colors.background,
    borderRadius: 10,
    overflow: 'hidden',
    marginVertical: 4,
  },
  statBarFill: {
    height: '100%',
    backgroundColor: colors.success,
  },
});
