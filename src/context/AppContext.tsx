"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { OddsFormat } from "@/data/mockSports";

export interface DemoUser {
  email: string;
  displayName: string;
  createdAt: string;
}

interface AppContextValue {
  user: DemoUser | null;
  signUp: (email: string, name: string) => void;
  signIn: (email: string) => void;
  signOut: () => void;
  authModal: "signin" | "signup" | null;
  openAuth: (mode: "signin" | "signup") => void;
  closeAuth: () => void;
  oddsFormat: OddsFormat;
  setOddsFormat: (f: OddsFormat) => void;
  myTeams: string[];
  toggleTeam: (abbr: string) => void;
  promoDismissed: Record<string, boolean>;
  dismissPromo: (id: string) => void;
  chatExpanded: boolean;
  setChatExpanded: (v: boolean) => void;
  chatMessages: { user: string; msg: string; time: string }[];
  sendChatMessage: (msg: string) => void;
  floatingSignupDismissed: boolean;
  dismissFloatingSignup: () => void;
  sidebarSearch: string;
  setSidebarSearch: (q: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const USER_KEY = "betmetrix-user";
const ODDS_KEY = "betmetrix-odds-format";
const TEAMS_KEY = "betmetrix-my-teams";
const PROMO_KEY = "betmetrix-promo-dismiss";
const FLOAT_KEY = "betmetrix-float-dismiss";

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function readSessionJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = sessionStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(null);
  const [authModal, setAuthModal] = useState<"signin" | "signup" | null>(null);
  const [oddsFormat, setOddsFormatState] = useState<OddsFormat>("american");
  const [myTeams, setMyTeams] = useState<string[]>([]);
  const [promoDismissed, setPromoDismissed] = useState<Record<string, boolean>>({});
  const [chatExpanded, setChatExpanded] = useState(false);
  const [floatingSignupDismissed, setFloatingSignupDismissed] = useState(false);
  const [sidebarSearch, setSidebarSearch] = useState("");
  const [chatMessages, setChatMessages] = useState([
    { user: "CryptoKing", msg: "Just hit 500x on Gates!", time: "2m" },
    { user: "SlotQueen", msg: "Wanted Dead demo is insane", time: "5m" },
  ]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setUser(readJson<DemoUser | null>(USER_KEY, null));
    setOddsFormatState(readJson<OddsFormat>(ODDS_KEY, "american"));
    setMyTeams(readJson<string[]>(TEAMS_KEY, []));
    setPromoDismissed(readSessionJson(PROMO_KEY, {}));
    setFloatingSignupDismissed(readSessionJson(FLOAT_KEY, false));
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(USER_KEY);
  }, [user, loaded]);

  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(ODDS_KEY, JSON.stringify(oddsFormat));
  }, [oddsFormat, loaded]);

  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(TEAMS_KEY, JSON.stringify(myTeams));
  }, [myTeams, loaded]);

  useEffect(() => {
    if (!loaded) return;
    sessionStorage.setItem(PROMO_KEY, JSON.stringify(promoDismissed));
  }, [promoDismissed, loaded]);

  useEffect(() => {
    if (!loaded) return;
    sessionStorage.setItem(FLOAT_KEY, JSON.stringify(floatingSignupDismissed));
  }, [floatingSignupDismissed, loaded]);

  const signUp = useCallback((email: string, name: string) => {
    setUser({ email, displayName: name || email.split("@")[0], createdAt: new Date().toISOString() });
    setAuthModal(null);
  }, []);

  const signIn = useCallback((email: string) => {
    setUser({ email, displayName: email.split("@")[0], createdAt: new Date().toISOString() });
    setAuthModal(null);
  }, []);

  const signOut = useCallback(() => setUser(null), []);

  const setOddsFormat = useCallback((f: OddsFormat) => setOddsFormatState(f), []);

  const toggleTeam = useCallback((abbr: string) => {
    setMyTeams((prev) =>
      prev.includes(abbr) ? prev.filter((t) => t !== abbr) : [...prev, abbr],
    );
  }, []);

  const dismissPromo = useCallback((id: string) => {
    setPromoDismissed((p) => ({ ...p, [id]: true }));
  }, []);

  const dismissFloatingSignup = useCallback(() => setFloatingSignupDismissed(true), []);

  const sendChatMessage = useCallback((msg: string) => {
    if (!msg.trim()) return;
    setChatMessages((m) => [
      { user: "You", msg: msg.trim(), time: "now" },
      ...m,
    ].slice(0, 20));
  }, []);

  const value = useMemo(
    () => ({
      user,
      signUp,
      signIn,
      signOut,
      authModal,
      openAuth: setAuthModal,
      closeAuth: () => setAuthModal(null),
      oddsFormat,
      setOddsFormat,
      myTeams,
      toggleTeam,
      promoDismissed,
      dismissPromo,
      chatExpanded,
      setChatExpanded,
      chatMessages,
      sendChatMessage,
      floatingSignupDismissed,
      dismissFloatingSignup,
      sidebarSearch,
      setSidebarSearch,
    }),
    [
      user, signUp, signIn, signOut, authModal, oddsFormat, setOddsFormat,
      myTeams, toggleTeam, promoDismissed, dismissPromo, chatExpanded,
      chatMessages, sendChatMessage, floatingSignupDismissed, dismissFloatingSignup,
      sidebarSearch,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
