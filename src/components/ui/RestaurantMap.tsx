import React, { useRef, useEffect, useState } from 'react';
import { StyleSheet, View, ActivityIndicator } from 'react-native';
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from 'react-native-maps';
import { Location } from '@/types';
import { colors } from '@/theme/colors';
import { ThemedText } from '@/components/ThemedText';
import { UtensilsIcon } from 'lucide-react-native';
import { FontFamily } from '@/theme/fonts';
import { getRoadRoute } from '@/services/location';

export interface RestaurantMarker {
  id: string;
  name: string;
  rating: number;
  latitude: number;
  longitude: number;
}

interface RestaurantMapProps {
  restaurants: RestaurantMarker[];
  userLocation: Location | null;
  selectedRestaurant: RestaurantMarker | null;
  directionRestaurant: RestaurantMarker | null;
  searchedLocation: Location | null;
  onMarkerPress?: (restaurant: RestaurantMarker) => void;
}

export function RestaurantMap({
  restaurants,
  userLocation,
  directionRestaurant,
  searchedLocation,
  onMarkerPress,
}: RestaurantMapProps) {
  const mapRef = useRef<MapView>(null);
  const [routeCoordinates, setRouteCoordinates] = useState<Array<{ latitude: number; longitude: number }>>([]);
  const [isLoadingRoute, setIsLoadingRoute] = useState(false);

  // Calculate region to show searched location, route, or user location
  const getRegion = () => {
    // Priority: searched location > direction route > user location
    if (searchedLocation) {
      return {
        latitude: searchedLocation.latitude,
        longitude: searchedLocation.longitude,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      };
    }
    
    if (directionRestaurant && userLocation) {
      const minLat = Math.min(userLocation.latitude, directionRestaurant.latitude);
      const maxLat = Math.max(userLocation.latitude, directionRestaurant.latitude);
      const minLon = Math.min(userLocation.longitude, directionRestaurant.longitude);
      const maxLon = Math.max(userLocation.longitude, directionRestaurant.longitude);
      
      const latDelta = Math.max((maxLat - minLat) * 1.5, 0.01);
      const lonDelta = Math.max((maxLon - minLon) * 1.5, 0.01);
      
      return {
        latitude: (minLat + maxLat) / 2,
        longitude: (minLon + maxLon) / 2,
        latitudeDelta: latDelta,
        longitudeDelta: lonDelta,
      };
    }
    
    return userLocation
      ? {
          latitude: userLocation.latitude,
          longitude: userLocation.longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }
      : {
          latitude: 6.9271, 
          longitude: 79.8612,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        };
  };

  // Fetch road route when direction restaurant changes
  useEffect(() => {
    const fetchRoute = async () => {
      if (directionRestaurant && userLocation) {
        setIsLoadingRoute(true);
        try {
          const route = await getRoadRoute(
            userLocation,
            {
              latitude: directionRestaurant.latitude,
              longitude: directionRestaurant.longitude,
            }
          );
          setRouteCoordinates(route);
        } catch (error) {
          console.log('Error fetching route:', error);
          // Fallback to straight line
          setRouteCoordinates([
            {
              latitude: userLocation.latitude,
              longitude: userLocation.longitude,
            },
            {
              latitude: directionRestaurant.latitude,
              longitude: directionRestaurant.longitude,
            },
          ]);
        } finally {
          setIsLoadingRoute(false);
        }
      } else {
        setRouteCoordinates([]);
      }
    };

    fetchRoute();
  }, [directionRestaurant, userLocation]);

  // Fit map to show searched location or route
  useEffect(() => {
    if (mapRef.current) {
      if (searchedLocation) {
        // Center on searched location
        mapRef.current.animateToRegion({
          latitude: searchedLocation.latitude,
          longitude: searchedLocation.longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }, 500);
      } else if (directionRestaurant && userLocation && routeCoordinates.length > 0) {
        // Fit to show route
        mapRef.current.fitToCoordinates(routeCoordinates, {
          edgePadding: { top: 100, right: 50, bottom: 100, left: 50 },
          animated: true,
        });
      }
    }
  }, [searchedLocation, directionRestaurant, userLocation, routeCoordinates]);

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={getRegion()}
        showsUserLocation={true}
        showsMyLocationButton={true}
        mapType="standard"
      >
        {/* Draw road route if direction is active */}
        {directionRestaurant && userLocation && routeCoordinates.length > 0 && (
          <Polyline
            coordinates={routeCoordinates}
            strokeColor={colors.primary}
            strokeWidth={5}
            lineCap="round"
            lineJoin="round"
          />
        )}

        {/* Show searched location marker */}
        {searchedLocation && (
          <Marker
            coordinate={{
              latitude: searchedLocation.latitude,
              longitude: searchedLocation.longitude,
            }}
            pinColor={colors.primary}
          >
            <View style={styles.searchedMarkerContainer}>
              <View style={styles.searchedMarkerPin} />
            </View>
          </Marker>
        )}

        {/* Loading indicator */}
        {isLoadingRoute && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="small" color={colors.primary} />
          </View>
        )}

        {restaurants.map((restaurant) => (
          <Marker
            key={restaurant.id}
            coordinate={{
              latitude: restaurant.latitude,
              longitude: restaurant.longitude,
            }}
            onPress={() => onMarkerPress?.(restaurant)}
          >
            <View
              style={[
                styles.markerContainer,
                directionRestaurant?.id === restaurant.id && styles.selectedMarker,
              ]}
            >
                <View style={styles.iconContainer}>
                    <UtensilsIcon size={15} color={colors.icon} />
                </View>
              <View style={styles.textContainer}>
                <ThemedText type="small" style={styles.rating}>
                  {restaurant.rating}
                </ThemedText>
                <ThemedText type="small" style={styles.name} numberOfLines={1}>
                  {restaurant.name}
                </ThemedText>
              </View>
            </View>
          </Marker>
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  markerContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    paddingVertical: 5,
    paddingHorizontal: 10,
    alignItems: 'center',
    elevation: 5,
    minWidth: 100,
    maxWidth: 150,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  rating: {
    color: '#000',
    fontSize: 12,
    fontFamily: FontFamily.semiBold
  },
  name: {
    color: '#000',
    fontSize: 11,
    fontFamily: FontFamily.regular
  },
  selectedMarker: {
    borderWidth: 3,
    borderColor: colors.primary,
  },
  loadingContainer: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 8,
    borderRadius: 8,
    elevation: 3,
  },
  searchedMarkerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchedMarkerPin: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.primary,
    borderWidth: 3,
    borderColor: '#FFFFFF',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
});
