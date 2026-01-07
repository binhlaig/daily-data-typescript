'use client';

import React from 'react';
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Font,
} from '@react-pdf/renderer';


Font.register({
    family: 'NotoSansJP',
    src: '/fonts/NotoSansJP-VariableFont_wght.ttf',
  });

// PDF styles (not Tailwind — these are specific to react-pdf)
const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontSize: 12,
    fontFamily: 'NotoSansJP',
    fontWeight: 'bold'
  
  },
  section: {
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    marginBottom: 10,
  },
});

interface MyPdfProps {
  title: string;
  body: string;
}

const MyPdfDocument: React.FC<MyPdfProps> = ({ title, body }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.section}>
        <Text style={styles.title}>{title}</Text>
        <Text>{body}</Text>
      </View>
    </Page>
  </Document>
);

export default MyPdfDocument;