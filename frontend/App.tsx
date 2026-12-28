import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

// Set EXPO_PUBLIC_API_URL at build/run time, e.g.:
//   phone on same Wi-Fi:  http://192.168.1.10:3000
//   Dockploy web build:   https://<your-backend-domain>
// If it is empty the app still shows the welcome page with fallback text.
const API_URL = (process.env.EXPO_PUBLIC_API_URL ?? '').replace(/\/$/, '');

type Welcome = {
  message: string;
  visits: number;
  source: string;
};

type Post = {
  slug: string;
  title: string;
  category?: string;
  summary?: string;
  source_name?: string;
  source_url?: string;
  published_at: string;
};

const FALLBACK: Welcome = {
  message: 'Welcome to AI Axiss Inc',
  visits: 0,
  source: 'fallback',
};

async function fetchWelcome(path: string, init?: RequestInit): Promise<Welcome> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(`${API_URL}${path}`, { ...init, signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as Welcome;
  } finally {
    clearTimeout(timer);
  }
}

export default function App() {
  const [welcome, setWelcome] = useState<Welcome>(FALLBACK);
  const [loading, setLoading] = useState(true);
  const [checkingIn, setCheckingIn] = useState(false);
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    // News is optional: if the API is unreachable the section simply stays hidden.
    fetch(`${API_URL}/api/posts?limit=10`)
      .then((r) => (r.ok ? r.json() : { posts: [] }))
      .then((data) => setPosts(Array.isArray(data.posts) ? data.posts : []))
      .catch(() => setPosts([]));
  }, []);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setWelcome(await fetchWelcome('/api/welcome'));
    } catch {
      setWelcome(FALLBACK);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const checkIn = useCallback(async () => {
    setCheckingIn(true);
    try {
      setWelcome(await fetchWelcome('/api/welcome/visit', { method: 'POST' }));
    } catch {
      setWelcome(FALLBACK);
    } finally {
      setCheckingIn(false);
    }
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.brand}>AI AXISS INC</Text>
      <Text style={styles.title}>Welcome</Text>
      <Text style={styles.subtitle}>
        This simple welcome page is powered by our React Native app, the backend API and the
        PostgreSQL database behind it.
      </Text>

      <View style={styles.card}>
        {loading ? (
          <ActivityIndicator size="large" color="#0f766e" />
        ) : (
          <>
            <Text style={styles.message}>{welcome.message}</Text>
            <Text style={styles.meta}>
              {welcome.source === 'database'
                ? `Connected to the database`
                : `Showing fallback while the API is unreachable`}
            </Text>
            <Text style={styles.meta}>{welcome.visits} check-in{welcome.visits === 1 ? '' : 's'} so far</Text>
          </>
        )}
      </View>

      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={checkIn}
        disabled={checkingIn || loading}
      >
        {checkingIn ? (
          <ActivityIndicator color="#ffffff" />
        ) : (
          <Text style={styles.buttonText}>Say hello / Check in</Text>
        )}
      </Pressable>

      {posts.length > 0 && (
        <View style={styles.news}>
          <Text style={styles.newsHeading}>Latest HR tech and immigration news</Text>
          {posts.map((post) => (
            <View key={post.slug} style={styles.post}>
              <Text style={styles.postMeta}>
                {[post.category, new Date(post.published_at).toLocaleDateString()]
                  .filter(Boolean)
                  .join(' · ')}
              </Text>
              <Text style={styles.postTitle}>{post.title}</Text>
              {!!post.summary && <Text style={styles.postSummary}>{post.summary}</Text>}
              {!!post.source_url && (
                <Pressable onPress={() => Linking.openURL(post.source_url as string)}>
                  <Text style={styles.postLink}>Read at {post.source_name || 'the source'}</Text>
                </Pressable>
              )}
            </View>
          ))}
        </View>
      )}

      <Text style={styles.footer}>AI Axiss Inc - frontend, backend and database demo</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#f8fafc',
  },
  brand: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 3,
    color: '#0f766e',
    marginBottom: 8,
  },
  title: {
    fontSize: 42,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    color: '#475569',
    textAlign: 'center',
    maxWidth: 480,
    marginBottom: 28,
  },
  card: {
    width: '100%',
    maxWidth: 480,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#0f172a',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
    marginBottom: 24,
  },
  message: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0f172a',
    textAlign: 'center',
    marginBottom: 8,
  },
  meta: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
    marginTop: 4,
  },
  button: {
    backgroundColor: '#0f766e',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 28,
    minWidth: 220,
    alignItems: 'center',
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  news: { width: '100%', maxWidth: 480, marginTop: 40 },
  newsHeading: { fontSize: 20, fontWeight: '800', color: '#0f172a', marginBottom: 12 },
  post: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  postMeta: { fontSize: 12, color: '#64748b', marginBottom: 4 },
  postTitle: { fontSize: 16, fontWeight: '700', color: '#0f172a', marginBottom: 6 },
  postSummary: { fontSize: 14, lineHeight: 21, color: '#475569', marginBottom: 8 },
  postLink: { fontSize: 14, fontWeight: '600', color: '#0f766e' },
  footer: {
    marginTop: 32,
    fontSize: 13,
    color: '#94a3b8',
    textAlign: 'center',
  },
});
