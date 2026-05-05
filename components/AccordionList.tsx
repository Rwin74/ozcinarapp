import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, LayoutAnimation, Platform, UIManager } from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ChevronDown, ChevronUp } from 'lucide-react-native';

if (Platform.OS === 'android') {
  if (UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
  }
}

interface AccordionItemProps {
  title: string;
  content: string;
  price?: string;
}

interface AccordionListProps {
  items: AccordionItemProps[];
}

export function AccordionList({ items }: AccordionListProps) {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];
  
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleExpand = (index: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <View style={styles.container}>
      {items.map((item, index) => {
        const isExpanded = expandedIndex === index;
        
        return (
          <View key={index} style={[styles.itemContainer, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}>
            <TouchableOpacity 
              style={styles.header} 
              onPress={() => toggleExpand(index)}
              activeOpacity={0.7}
            >
              <View style={styles.headerTextContainer}>
                <Text style={[styles.title, { color: theme.text }]}>{item.title}</Text>
                {item.price && <Text style={[styles.price, { color: theme.primary }]}>{item.price}</Text>}
              </View>
              {isExpanded ? (
                <ChevronUp color={theme.icon} size={20} />
              ) : (
                <ChevronDown color={theme.icon} size={20} />
              )}
            </TouchableOpacity>
            
            {isExpanded && (
              <View style={[styles.contentContainer, { borderTopColor: theme.border }]}>
                <Text style={[styles.content, { color: theme.icon }]}>{item.content}</Text>
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  itemContainer: {
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  headerTextContainer: {
    flex: 1,
    paddingRight: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  price: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  contentContainer: {
    borderTopWidth: 1,
    padding: 16,
  },
  content: {
    fontSize: 14,
    lineHeight: 20,
  },
});
