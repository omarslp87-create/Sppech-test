import React, { useState } from 'react';
import { View, Pressable, StyleSheet, Text } from 'react-native';
import { ScreenScrollView } from '@/components/ScreenScrollView';
import { AppColors, Spacing, BorderRadius } from '@/constants/theme';

const items = [
  { id: '1', q: 'Point to: Book', opts: [
    { id: 'a', t: 'Book', ok: true },
    { id: 'b', t: 'Pen', ok: false },
    { id: 'c', t: 'Table', ok: false },
    { id: 'd', t: 'Chair', ok: false },
  ]},
  { id: '2', q: 'Point to: Apple', opts: [
    { id: 'a', t: 'Juice', ok: false },
    { id: 'b', t: 'Apple', ok: true },
    { id: 'c', t: 'Bread', ok: false },
    { id: 'd', t: 'Banana', ok: false },
  ]},
  { id: '3', q: 'Point to: Lion', opts: [
    { id: 'a', t: 'Monkey', ok: false },
    { id: 'b', t: 'Lion', ok: true },
    { id: 'c', t: 'Elephant', ok: false },
    { id: 'd', t: 'Parrot', ok: false },
  ]},
  { id: '4', q: 'Point to: Nose', opts: [
    { id: 'a', t: 'Eye', ok: false },
    { id: 'b', t: 'Nose', ok: true },
    { id: 'c', t: 'Ear', ok: false },
    { id: 'd', t: 'Mouth', ok: false },
  ]},
  { id: '5', q: 'Point to: Sun', opts: [
    { id: 'a', t: 'Moon', ok: false },
    { id: 'b', t: 'Star', ok: false },
    { id: 'c', t: 'Sun', ok: true },
    { id: 'd', t: 'Cloud', ok: false },
  ]},
  { id: '6', q: 'Point to: Running', opts: [
    { id: 'a', t: 'Sitting', ok: false },
    { id: 'b', t: 'Running', ok: true },
    { id: 'c', t: 'Sleeping', ok: false },
    { id: 'd', t: 'Eating', ok: false },
  ]},
];

export default function ReceptiveLanguageScreen() {
  const [i, setI] = useState(0);
  const [s, setS] = useState(0);
  const [sel, setSel] = useState<string | null>(null);
  const [show, setShow] = useState(false);

  const item = items[i];
  const total = items.length;

  const handle = (oid: string, ok: boolean) => {
    setSel(oid);
    setShow(true);
    setTimeout(() => {
      if (ok) setS(s + 1);
      if (i < total - 1) {
        setTimeout(() => {
          setI(i + 1);
          setSel(null);
          setShow(false);
        }, 1000);
      }
    }, 500);
  };

  return (
    <ScreenScrollView>
      <View style={st.c}>
        <View style={st.h}>
          <Text style={st.t}>Language Receptive</Text>
          <Text style={st.p}>Item {i + 1} of {total}</Text>
        </View>
        <View style={st.pb}>
          <View style={[st.pf, { width: `${((i + 1) / total) * 100}%` }]} />
        </View>
        <View style={st.q}>
          <Text style={st.qt}>{item.q}</Text>
        </View>
        <View style={st.og}>
          {item.opts.map((o) => (
            <Pressable key={o.id} disabled={show} onPress={() => handle(o.id, o.ok)}
              style={[st.o, { borderColor: sel === o.id ? (o.ok ? AppColors.success : AppColors.error) : '#ddd', opacity: show && sel !== o.id ? 0.5 : 1 }]}>
              <Text style={st.ot}>{o.t}</Text>
            </Pressable>
          ))}
        </View>
        <View style={st.sb}>
          <Text style={st.sc}>Correct: {s}/{total}</Text>
        </View>
      </View>
    </ScreenScrollView>
  );
}

const st = StyleSheet.create({
  c: { flex: 1, padding: Spacing.lg, gap: Spacing.lg },
  h: { padding: Spacing.lg, backgroundColor: '#f0f0f0', borderRadius: BorderRadius.lg, gap: Spacing.sm },
  t: { fontSize: 24, fontWeight: '600' },
  p: { fontSize: 14, opacity: 0.7 },
  pb: { height: 8, backgroundColor: '#ddd', borderRadius: BorderRadius.full, overflow: 'hidden' },
  pf: { height: '100%', backgroundColor: AppColors.primary },
  q: { padding: Spacing.lg, backgroundColor: '#f9f9f9', borderRadius: BorderRadius.lg },
  qt: { fontSize: 18, fontWeight: '600', textAlign: 'center' },
  og: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md },
  o: { flex: 1, minWidth: 150, padding: Spacing.lg, borderRadius: BorderRadius.lg, borderWidth: 2, alignItems: 'center' },
  ot: { fontSize: 16, fontWeight: '500' },
  sb: { padding: Spacing.lg, backgroundColor: '#f9f9f9', borderRadius: BorderRadius.lg, alignItems: 'center' },
  sc: { fontSize: 16, fontWeight: '600' },
});
