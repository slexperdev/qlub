import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';

export const RestaurantCardSkeleton = () => {
  const shimmerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(shimmerAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(shimmerAnim, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [shimmerAnim]);

  const opacity = shimmerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.7],
  });

  return (
    <View style={styles.skeletonCard}>
      <View style={styles.skeletonImage}>
        <Animated.View
          style={[
            styles.shimmer,
            {
              opacity,
            },
          ]}
        />
      </View>
      <View style={styles.skeletonContent}>
        <View style={styles.skeletonHeader}>
          <View style={styles.skeletonTitle}>
            <Animated.View
              style={[
                styles.shimmer,
                {
                  opacity,
                },
              ]}
            />
          </View>
          <View style={styles.skeletonDiscount}>
            <Animated.View
              style={[
                styles.shimmer,
                {
                  opacity,
                },
              ]}
            />
          </View>
        </View>
        <View style={styles.skeletonRatingLocation}>
          <View style={styles.skeletonRating}>
            <Animated.View
              style={[
                styles.shimmer,
                {
                  opacity,
                },
              ]}
            />
          </View>
          <View style={styles.skeletonAddress}>
            <Animated.View
              style={[
                styles.shimmer,
                {
                  opacity,
                },
              ]}
            />
          </View>
        </View>
        <View style={styles.skeletonButtons}>
          <View style={styles.skeletonButton}>
            <Animated.View
              style={[
                styles.shimmer,
                {
                  opacity,
                },
              ]}
            />
          </View>
          <View style={styles.skeletonButton}>
            <Animated.View
              style={[
                styles.shimmer,
                {
                  opacity,
                },
              ]}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  skeletonCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  skeletonImage: {
    height: 200,
    backgroundColor: '#cccccc',
    borderRadius: 0,
    overflow: 'hidden',
    position: 'relative',
  },
  skeletonContent: {
    flexDirection: 'column',
    padding: 10,
    backgroundColor: '#FFFFFF',
  },
  skeletonHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 5,
  },
  skeletonTitle: {
    flex: 1,
    height: 20,
    backgroundColor: '#cccccc',
    borderRadius: 4,
    marginRight: 8,
    overflow: 'hidden',
    position: 'relative',
  },
  skeletonDiscount: {
    width: 100,
    height: 20,
    backgroundColor: '#cccccc',
    borderRadius: 4,
    overflow: 'hidden',
    position: 'relative',
  },
  skeletonRatingLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 8,
  },
  skeletonRating: {
    width: 40,
    height: 16,
    backgroundColor: '#cccccc',
    borderRadius: 4,
    overflow: 'hidden',
    position: 'relative',
  },
  skeletonAddress: {
    flex: 1,
    height: 16,
    backgroundColor: '#cccccc',
    borderRadius: 4,
    overflow: 'hidden',
    position: 'relative',
  },
  skeletonButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 5,
  },
  skeletonButton: {
    flex: 1,
    height: 40,
    backgroundColor: '#cccccc',
    borderRadius: 30,
    overflow: 'hidden',
    position: 'relative',
  },
  shimmer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#e0e0e0',
  },
});

