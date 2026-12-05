import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../theme';
import { Animated, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { runRequest } from '../api/client';
import { pendingEmail, resendVerification, verify } from '../api/session';
import { toast } from '../components/Toast';
import { AppText } from '../components/AppText';
import { IconButton } from '../components/IconButton';
import { OtpCell } from '../components/OtpCell';
import { PhoneScreen } from '../components/PhoneScreen';
import { StepSkip } from './SignUpScreen';
import { colors } from '../tokens';

export function VerifyScreen() {
const theme = useTheme();
    const email = pendingEmail() || 'your email';
  const [code, setCode] = useState('');
  const [seconds, setSeconds] = useState(30);
  useEffect(() => {
    if (seconds <= 0) return;
    const timer = setTimeout(() => setSeconds((value) => value - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);
  const digits = code.replace(/\D/g, '').slice(0, 6);
  const caret = useRef(new Animated.Value(0)).current;
  const [rowWidth, setRowWidth] = useState(0);
  const gap = 8;
  const cellWidth = rowWidth > 0 ? (rowWidth - gap * 5) / 6 : 0;
  const activeIndex = Math.min(digits.length, 5);
  useEffect(() => {
    if (cellWidth <= 0) return;
    Animated.spring(caret, {
      toValue: activeIndex * (cellWidth + gap) + cellWidth / 2 - 1,
      useNativeDriver: true,
      damping: 16,
      stiffness: 220,
    }).start();
  }, [activeIndex, caret, cellWidth]);
  const cells = Array.from({ length: 6 }, (_, index) => {
    const digit = digits[index] ?? '';
    if (digit) return { State: 'Filled' as const, digit };
    if (index === digits.length) return { State: 'Active' as const, digit: '' };
    return { State: 'Empty' as const, digit: '' };
  });

  return (
    <PhoneScreen>
      <View style={styles.content}>
        <View style={styles.top}>
          <IconButton onPress={() => router.back()} />
          <StepSkip step="Step 2 of 2" />
        </View>
        <View style={styles.heading}>
          <AppText size={32} weight="semibold" leading={40} tracking={-0.8} color={theme.text}>
            Check your inbox
          </AppText>
          <AppText size={16} leading={24} color={theme.textSecondary}>
            Enter the 6-digit code sent to{' '}
            <AppText size={16} weight="medium" leading={24} color={theme.text}>
              {email}
            </AppText>
          </AppText>
        </View>
        <View style={styles.code} onLayout={(event) => setRowWidth(event.nativeEvent.layout.width)}>
          {cells.map((cell, index) => (
            <OtpCell key={index} State={cell.State} digit={cell.digit} />
          ))}
          {cellWidth > 0 && digits.length < 6 ? (
            <Animated.View pointerEvents="none" style={[styles.caret, { transform: [{ translateX: caret }] }]} />
          ) : null}
          <TextInput
            value={digits}
            onChangeText={(value) => setCode(value.replace(/\D/g, '').slice(0, 6))}
            keyboardType="number-pad"
            maxLength={6}
            autoFocus
            caretHidden
            style={styles.capture}
          />
        </View>
        <View style={styles.resend}>
          <AppText size={14} leading={20} color={theme.textSecondary}>
            {"Didn't get it?"}
          </AppText>
          <Pressable
            disabled={seconds > 0}
            onPress={() => {
              setSeconds(30);
              void runRequest(() => resendVerification()).then((ok) => {
                if (ok) toast('A new code is on its way');
              });
            }}
          >
            <AppText size={14} weight="semibold" leading={20} color={seconds > 0 ? theme.textTertiary : theme.link}>
              {seconds > 0 ? `Resend in ${seconds}s` : 'Resend code'}
            </AppText>
          </Pressable>
          <Pressable
            onPress={() => {
              if (digits.length !== 6) return;
              void runRequest(() => verify(digits)).then((ok) => {
                if (ok) router.replace('/profile');
              });
            }}
          >
            <AppText size={14} weight="semibold" leading={20} color={theme.link}>
              Confirm code
            </AppText>
          </Pressable>
        </View>
      </View>
    </PhoneScreen>
  );
}

const styles = StyleSheet.create({
  content: {
    height: 555,
    paddingTop: 62,
    paddingHorizontal: 24,
    gap: 28,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heading: { gap: 8 },
  code: {
    flexDirection: 'row',
    gap: 8,
    position: 'relative',
  },
  caret: {
    position: 'absolute',
    top: 16,
    left: 0,
    width: 2,
    height: 24,
    borderRadius: 1,
    backgroundColor: colors['Blue/blue-500'],
  },
  capture: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    opacity: 0.02,
  },
  resend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 16,
  },
});
