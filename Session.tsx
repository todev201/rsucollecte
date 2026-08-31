import React, { useEffect, useRef, createContext, useContext, useCallback } from "react";
import { Alert, AppState, PanResponder, View } from "react-native";
import useAuth from "./src/utilities/hook/useAuth";

const INACTIVITY_LIMIT = 5 * 60 * 1000;
const WARNING_BEFORE   =  2 * 60 * 1000;

// Context pour exposer resetTimer aux ScrollViews
export const InactivityContext = createContext(() => {});
export const useInactivity = () => useContext(InactivityContext);

export default function InactivityProvider({ children }) {
  const timerRef        = useRef(null);
  const warningTimerRef = useRef(null);
  const alertShownRef   = useRef(false);
  const auth = useAuth();

  const logout = () => {
    alertShownRef.current = false;
    auth?.logout();
  };

  const resetTimer = useCallback(() => {
    //  Si l'alerte est visible → l'ignorer, l'user doit faire son choix
    if (alertShownRef.current) return;

    if (timerRef.current)        clearTimeout(timerRef.current);
    if (warningTimerRef.current) clearTimeout(warningTimerRef.current);

    // Timer d'avertissement à 8 min
    warningTimerRef.current = setTimeout(() => {
      //  Vérifie juste avant d'afficher si l'user n'est pas déjà en train d'interagir
      if (alertShownRef.current) return;
      alertShownRef.current = true;

      Alert.alert(
        "Inactivité détectée",
        "Vous serez déconnecté dans 2 minutes. Voulez-vous prolonger votre session ?",
        [
          { text: "Se déconnecter", style: "destructive", onPress: logout },
          {
            text: "Rester connecté",
            onPress: () => {
              alertShownRef.current = false;
              resetTimer();
            },
          },
        ],
        { cancelable: false }
      );
    }, INACTIVITY_LIMIT - WARNING_BEFORE);

    timerRef.current = setTimeout(logout, INACTIVITY_LIMIT);
  }, []);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => false,
      onMoveShouldSetPanResponder: () => false,
      onStartShouldSetPanResponderCapture: () => false,
      onMoveShouldSetPanResponderCapture: () => false,
      onPanResponderGrant: resetTimer,
      onPanResponderMove: resetTimer,
      onPanResponderRelease: resetTimer,
      onShouldBlockNativeResponder: () => false,
    })
  ).current;

  useEffect(() => {
    resetTimer();
    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active") resetTimer();
    });
    return () => {
      if (timerRef.current)        clearTimeout(timerRef.current);
      if (warningTimerRef.current) clearTimeout(warningTimerRef.current);
      subscription.remove();
    };
  }, []);

  return (
    <InactivityContext.Provider value={resetTimer}>
      <View style={{ flex: 1 }} {...panResponder.panHandlers}>
        {children}
      </View>
    </InactivityContext.Provider>
  );
}