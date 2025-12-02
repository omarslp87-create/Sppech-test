import React, { useState } from 'react';
import { View, Pressable, StyleSheet, Text } from 'react-native';
import { ScreenScrollView } from '@/components/ScreenScrollView';

export default function ReceptiveLanguageScreen() {
  const [i, setI] = useState(0);
  const [s, setS] = useState(0);
  const [sel, setSel] = useState<string | null>(null);
  const [show, setShow] = useState(false);

  const items = [
    { id: '1', q: 'Book', opts: [
      { id: 'a', t: 'Book', ok: true },
      { id: 'b', t: 'Pen', ok: false },
      { id: 'c', t: 'Table', ok: false },
      { id: 'd', t: 'Chair', ok: false },
    ]},
    { id: '2', q: 'Apple', opts: [
      { id: 'a', t: 'Juice', ok: false },
      { id: 'b', t: 'Apple', ok: true },
      { id: 'c', t: 'Bread', ok: false },
      { id: 'd', t: 'Banana', ok: false },
    ]},
  ];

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
        }, 500);
      }
    }, 500);
  };

  return (
    <ScreenScrollView>
      <View style={st.c}>
        <Text style={st.t}>Language Assessment</Text>
        <Text style={st.p}>Item {i + 1} of {total}</Text>
        <Text style={st.qt}>{item.q}</Text>
        <View style={st.og}>
          {item.opts.map((o) => (
            <Pressable key={o.id} disabled={show} onPress={() => handle(o.id, o.ok)}
              style={[st.o, { borderColor: sel === o.id ? (o.ok ? '#00AA00' : '#FF0000') : '#999' }]}>
              <Text>{o.t}</Text>
            </Pressable>
          ))}
        </View>
        <Text style={st.sc}>Correct: {s}/{total}</Text>
      </View>
    </ScreenScrollView>
  );
}

const st = StyleSheet.create({
  c: { flex: 1, padding: 20, gap: 15 },
  t: { fontSize: 20, fontWeight: '600' },
  p: { fontSize: 14, opacity: 0.6 },
  qt: { fontSize: 16, fontWeight: '600' },
  og: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  o: { flex: 1, minWidth: 100, padding: 12, borderRadius: 8, borderWidth: 2, alignItems: 'center' },
  sc: { fontSize: 14, fontWeight: '600', marginTop: 10 },
});
