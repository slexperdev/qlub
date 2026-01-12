import React, { useState } from 'react';
import { View, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { colors } from '@/theme/colors';
import { Restaurant } from '@/types';
import { Star, MapPin, Navigation, Menu } from 'lucide-react-native';
import { RestaurantCardSkeleton } from './RestaurantCardSkeleton';

interface RestaurantCardProps {
  restaurant: Restaurant;
  onDirectionPress?: () => void;
  onMenuPress?: () => void;
}

export function RestaurantCard({
  restaurant,
  onDirectionPress,
  onMenuPress,
}: RestaurantCardProps) {
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  return (
    <View style={styles.card}>
      {imageLoading && (
        <View style={styles.skeletonOverlay}>
          <RestaurantCardSkeleton />
        </View>
      )}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: restaurant.image }}
          style={[styles.image, imageLoading && styles.imageHidden]}
          onLoadStart={() => {
            setImageLoading(true);
            setImageError(false);
          }}
          onLoadEnd={() => {
            setImageLoading(false);
          }}
          onError={() => {
            setImageLoading(false);
            setImageError(true);
          }}
        />
        {imageError && (
          <View style={styles.errorContainer}>
            <ThemedText type="small" style={styles.errorText}>
              Failed to load image
            </ThemedText>
          </View>
        )}
      </View>
      <View style={[styles.content, imageLoading && styles.contentHidden]}>
        <View style={styles.header}>
          <ThemedText type="defaultSemiBold" style={styles.name}>
            {restaurant.name}
          </ThemedText>
          {restaurant.discount > 0 && <View style={styles.discountTag}>
            <ThemedText type="small" style={styles.discountText}>
              Discount upto {restaurant.discount}%
            </ThemedText>
          </View>}
        </View>

        <View style={styles.ratingLocation}>
          <View style={styles.ratingContainer}>
            <Star size={14} color="#FF660E" fill="#FF660E" />
            <ThemedText type="small" style={styles.rating}>
              {restaurant.rating}
            </ThemedText>
          </View>
          <View style={styles.separator} />
          <View style={styles.locationContainer}>
            <MapPin size={12} color="#666666" />
            <ThemedText type="small" style={styles.address} numberOfLines={1}>
              {restaurant.address}
            </ThemedText>
          </View>
        </View>

        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={styles.directionButton}
            onPress={(e) => {
              e.stopPropagation();
              onDirectionPress?.();
            }}
            activeOpacity={0.8}
          >
            <Navigation size={18} color={colors.primary} />
            <ThemedText type="medium" style={styles.directionButtonText}>
              Direction
            </ThemedText>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.menuButton}
            onPress={(e) => {
              e.stopPropagation();
              onMenuPress?.();
            }}
            activeOpacity={0.8}
          >
            <Menu size={18} color="#FFFFFF" />
            <ThemedText type="medium" style={styles.menuButtonText}>
              Menu
            </ThemedText>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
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
  skeletonOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 10,
  },
  imageContainer: {
    width: '100%',
    height: 200,
    position: 'relative',
    backgroundColor: colors.border,
    overflow: 'hidden',
  },
  imageHidden: {
    opacity: 0,
  },
  contentHidden: {
    opacity: 0,
  },
  image: {
    width: '100%',
    height: 200,
    backgroundColor: colors.border,
  },
  errorContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: colors.placeholder,
    textAlign: 'center',
  },
  content: {
    padding: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 5,
  },
  name: {
    flex: 1,
    fontSize: 18,
    color: '#000000',
    fontWeight: '600',
  },
  discountTag: {
    backgroundColor: colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 4,
    marginLeft: 8,
  },
  discountText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  ratingLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rating: {
    color: '#000000',
    fontSize: 14,
    fontWeight: '500',
  },
  separator: {
    width: 1,
    height: 16,
    backgroundColor: '#CCCCCC',
  },
  locationContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  address: {
    color: '#666666',
    fontSize: 12,
    flex: 1,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  directionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#F0E6FF',
    paddingVertical: 10,
    borderRadius: 30,
  },
  directionButtonText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  menuButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.primary,
    paddingVertical: 10,
    borderRadius: 30,
  },
  menuButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});
