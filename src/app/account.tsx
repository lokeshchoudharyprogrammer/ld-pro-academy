import React, { useEffect, useState } from 'react';
import { TextInput } from 'react-native';
import { Stack as RouterStack } from 'expo-router';
import { CloudDownload, CloudUpload, LogOut } from 'lucide-react-native';
import { Button, Callout, Card, Stack, Text } from '@/components/ui';
import { Screen } from '@/components/ui';
import { currentUserEmail, isCloudConfigured, pullProgress, pushProgress, signIn, signOut, signUp } from '@/services/supabase';
import { useProgressStore } from '@/store/progressStore';
import { useTheme } from '@/theme/ThemeProvider';
import { fonts, radius, spacing } from '@/theme/tokens';

export default function AccountScreen() {
  const { colors } = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [user, setUser] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ tone: 'success' | 'danger'; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    currentUserEmail().then(setUser).catch(() => setUser(null));
  }, []);

  const run = async (fn: () => Promise<void>, ok: string) => {
    setBusy(true);
    setMsg(null);
    try {
      await fn();
      setMsg({ tone: 'success', text: ok });
    } catch (e) {
      setMsg({ tone: 'danger', text: e instanceof Error ? e.message : 'Something went wrong.' });
    } finally {
      setBusy(false);
    }
  };

  const snapshot = () => {
    const { hydrated: _h, ...rest } = useProgressStore.getState();
    return JSON.parse(JSON.stringify(rest));
  };

  const input = { borderWidth: 1, borderColor: colors.border, borderRadius: radius.sm, padding: spacing.md, color: colors.text, fontFamily: fonts.regular, backgroundColor: colors.card } as const;

  return (
    <Screen edges={[]}>
      <RouterStack.Screen options={{ title: 'Account & sync' }} />
      {!isCloudConfigured ? (
        <Callout tone="note" title="OFFLINE MODE">
          Cloud sync is not configured for this build. All learning, assessments and simulations work fully offline and progress is saved on this device (SQLite). To enable sync, set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY and apply supabase/schema.sql.
        </Callout>
      ) : user ? (
        <Stack gap={spacing.md}>
          <Card><Text variant="label" tone="muted">SIGNED IN AS</Text><Text variant="subheading">{user}</Text></Card>
          <Button label="Back up progress to cloud" icon={CloudUpload} disabled={busy} onPress={() => run(() => pushProgress(snapshot()), 'Progress backed up.')} />
          <Button
            label="Restore progress from cloud"
            variant="secondary"
            icon={CloudDownload}
            disabled={busy}
            onPress={() =>
              run(async () => {
                const data = await pullProgress();
                if (!data) throw new Error('No cloud backup found.');
                useProgressStore.setState(data as object);
              }, 'Progress restored.')
            }
          />
          <Button label="Sign out" variant="ghost" icon={LogOut} onPress={() => run(async () => { await signOut(); setUser(null); }, 'Signed out.')} />
        </Stack>
      ) : (
        <Card>
          <Stack gap={spacing.md}>
            <Text variant="subheading">Sign in to sync across devices</Text>
            <TextInput accessibilityLabel="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" placeholder="Email" placeholderTextColor={colors.textMuted} style={input} />
            <TextInput accessibilityLabel="Password" value={password} onChangeText={setPassword} secureTextEntry placeholder="Password" placeholderTextColor={colors.textMuted} style={input} />
            <Button label="Sign in" disabled={busy || !email || !password} onPress={() => run(async () => { await signIn(email, password); setUser(await currentUserEmail()); }, 'Signed in.')} />
            <Button label="Create account" variant="secondary" disabled={busy || !email || password.length < 8} onPress={() => run(() => signUp(email, password), 'Account created — check your email to confirm.')} />
          </Stack>
        </Card>
      )}
      {msg ? <Callout tone={msg.tone}>{msg.text}</Callout> : null}
    </Screen>
  );
}
