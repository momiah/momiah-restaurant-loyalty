import React, { useState } from "react";
import { ActivityIndicator, Modal, KeyboardAvoidingView, Platform } from "react-native";
import styled from "styled-components/native";

// My Account → Delete account. Says what goes, asks for the password, then deletes.
export default function DeleteAccount({ restaurantName, email, onDelete }) {
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(null);

  const close = () => {
    if (busy) return;
    setOpen(false);
    setPassword("");
    setErr(null);
  };
  const confirm = async () => {
    setErr(null);
    setBusy(true);
    try {
      await onDelete(password);
      // Signed out: the app goes back to the sign-in screen.
    } catch (e) {
      setErr(e.message);
      setBusy(false);
    }
  };

  return (
    <>
      <Open onPress={() => setOpen(true)} accessibilityRole="button">
        <OpenTxt>Delete account</OpenTxt>
      </Open>
      <Modal visible={open} transparent animationType="fade" onRequestClose={close}>
        <Backdrop behavior={Platform.OS === "ios" ? "padding" : undefined}>
          <Card>
            <Title>Delete your account?</Title>
            <Body>
              This permanently deletes your {restaurantName} rewards account ({email}): your points, rewards and points history.
              Your name and phone number are removed from past orders; the restaurant keeps the order totals for its records.
              This can't be undone.
            </Body>
            <Label>Enter your password to confirm</Label>
            <Input
              testID="delete-password"
              value={password}
              onChangeText={setPassword}
              placeholder="Password"
              secureTextEntry
              autoCapitalize="none"
              editable={!busy}
            />
            {err ? <ErrTxt testID="delete-error">{err}</ErrTxt> : null}
            <Danger onPress={confirm} disabled={busy} accessibilityRole="button">
              {busy ? <ActivityIndicator color="#fff" /> : <DangerTxt>Delete my account</DangerTxt>}
            </Danger>
            <Cancel onPress={close} disabled={busy}><CancelTxt>Keep my account</CancelTxt></Cancel>
          </Card>
        </Backdrop>
      </Modal>
    </>
  );
}

const Open = styled.TouchableOpacity({ alignItems: "center", paddingVertical: 10 });
const OpenTxt = styled.Text(({ theme }) => ({ color: theme.colors.faint, fontWeight: "600", textDecorationLine: "underline" }));
const Backdrop = styled(KeyboardAvoidingView)({ flex: 1, backgroundColor: "rgba(0,0,0,0.45)", justifyContent: "center", padding: 22 });
const Card = styled.View(({ theme }) => ({ backgroundColor: theme.colors.surface, borderRadius: 18, padding: 20 }));
const Title = styled.Text(({ theme }) => ({ fontSize: 18, fontWeight: "800", color: theme.colors.text, marginBottom: 8 }));
const Body = styled.Text(({ theme }) => ({ fontSize: 14, lineHeight: 20, color: theme.colors.muted, marginBottom: 14 }));
const Label = styled.Text(({ theme }) => ({ fontSize: 13, fontWeight: "600", color: theme.colors.muted, marginBottom: 5 }));
const Input = styled.TextInput(({ theme }) => ({ borderWidth: 1, borderColor: theme.colors.line, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 11, fontSize: 15, color: theme.colors.text }));
const ErrTxt = styled.Text({ color: "#C0392B", marginTop: 10 });
const Danger = styled.TouchableOpacity({ backgroundColor: "#C0392B", borderRadius: 12, paddingVertical: 14, alignItems: "center", marginTop: 14 });
const DangerTxt = styled.Text({ color: "#fff", fontWeight: "800", fontSize: 16 });
const Cancel = styled.TouchableOpacity({ alignItems: "center", marginTop: 12, paddingVertical: 6 });
const CancelTxt = styled.Text(({ theme }) => ({ color: theme.colors.primary, fontWeight: "700" }));
