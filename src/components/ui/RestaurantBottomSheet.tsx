import React, { useRef, useEffect } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import { RestaurantCard } from './RestaurantCard';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Restaurant } from '@/types';

interface RestaurantBottomSheetProps {
  restaurants: Restaurant[];
  isOpen: boolean;
  onClose: () => void;
  onDirectionPress?: (restaurant: Restaurant) => void;
  onMenuPress?: (restaurant: Restaurant) => void;
}

export function RestaurantBottomSheet({
  restaurants,
  isOpen,
  onClose,
  onDirectionPress,
  onMenuPress,
}: RestaurantBottomSheetProps) {
  const refRBSheet = useRef<any>(null);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (isOpen) {
      refRBSheet.current?.open();
    } else {
      refRBSheet.current?.close();
    }
  }, [isOpen]);

  const renderRestaurant = ({ item }: { item: Restaurant }) => {
    return (
      <RestaurantCard
        restaurant={item}
        onDirectionPress={() => onDirectionPress?.(item)}
        onMenuPress={() => onMenuPress?.(item)}
      />
    );
  };

  return (
    <RBSheet
      ref={refRBSheet}
      draggable
      height={650}
      customStyles={{
        wrapper: {
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
        },
        container: {
          backgroundColor: '#F5F5F5',
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          paddingBottom: insets.bottom,
        },
        draggableIcon: {
          backgroundColor: '#CCCCCC',
          width: 40,
          height: 4,
        },
      }}
      onClose={onClose}
    >
      <View style={styles.container}>
        <FlatList
          data={restaurants}
          keyExtractor={(item) => item.id}
          renderItem={renderRestaurant}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </RBSheet>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 24,
    color: '#000000',
    fontWeight: '700',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  subtitle: {
    color: '#666666',
    marginBottom: 16,
    fontSize: 14,
  },
  listContent: {
    paddingBottom: 20,
  },
});
