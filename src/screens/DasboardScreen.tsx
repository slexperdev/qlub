import { useEffect, useState, useMemo } from "react";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import { ThemedText } from "@/components/ThemedText";
import { 
    MapPin, 
    SearchIcon, 
} from "lucide-react-native";

import { Location } from "@/types";
import { getAddressFromLocation, getCurrentLocation, calculateDistance } from "@/services/location";
import { FontFamily } from "@/theme/fonts";
import { colors } from "@/theme/colors";
import { restaurantTypes, restaurants } from "@/data/restaurants";
import { RestaurantMap, RestaurantMarker } from "@/components/ui/RestaurantMap";
import { getTypeIcon } from "@/constants";
import { RestaurantBottomSheet } from "@/components/ui/RestaurantBottomSheet";
import { config } from "@/constants/config";

export default function DasboardScreen() {
    const insets = useSafeAreaInsets();
    const [currentLocation, setCurrentLocation] = useState<Location | null>(null);
    const [currentAddress, setCurrentAddress] = useState<string | null>(null);
    const [selectedRestaurant, setSelectedRestaurant] = useState<RestaurantMarker | null>(null);
    const [directionRestaurant, setDirectionRestaurant] = useState<RestaurantMarker | null>(null);
    const [searchedLocation, setSearchedLocation] = useState<Location | null>(null);
    const [selectedType, setSelectedType] = useState<string>('all');
    const [isBottomSheetOpen, setIsBottomSheetOpen] = useState(false);

    // Detects the user's current location
    useEffect(() => {
        const getLocation = async () => {
            try {
                const location = await getCurrentLocation();
                setCurrentLocation(location);
                const address = await getAddressFromLocation(location);
                setCurrentAddress(address);

                setTimeout(() => {
                    setIsBottomSheetOpen(true);
                }, 500);
            } catch (error) {
                console.log('Error getting location:', error);
            }
        };
        getLocation();
    }, []);

    const handleMarkerPress = (restaurant: RestaurantMarker) => {
        setSelectedRestaurant(restaurant);
        // Clear direction when selecting a different restaurant
        if (directionRestaurant?.id !== restaurant.id) {
            setDirectionRestaurant(null);
        }
    };

    // Transform restaurants data and calculate distances
    const restaurantsWithDistance = useMemo(() => {
        if (!currentLocation) return [];
        
        return restaurants.map((restaurant) => ({
            ...restaurant,
            distance: calculateDistance(
                currentLocation.latitude,
                currentLocation.longitude,
                restaurant.latitude,
                restaurant.longitude
            ),
        }));
    }, [currentLocation]);

    // Filter and sort restaurants
    const filteredAndSortedRestaurants = useMemo(() => {
        let filtered = restaurantsWithDistance;

        // Filter by type
        if (selectedType !== 'all') {
            filtered = filtered.filter((restaurant) => {
                if (selectedType === 'caffe') {
                    return restaurant.type === 'cafe';
                } else if (selectedType === 'restaurant' || selectedType === 'cuisine' || selectedType === 'barsPub') {
                    return restaurant.type === 'restaurant';
                }
                return restaurant.type === selectedType;
            });
        }

        // Sort by rating (highest first)
        return [...filtered].sort((a, b) => b.rating - a.rating);
    }, [restaurantsWithDistance, selectedType]);

    // Transform for map markers
    const restaurantMarkers: RestaurantMarker[] = useMemo(() => {
        return filteredAndSortedRestaurants.map((restaurant) => ({
            id: restaurant.id,
            name: restaurant.name,
            rating: restaurant.rating,
            latitude: restaurant.latitude,
            longitude: restaurant.longitude,
        }));
    }, [filteredAndSortedRestaurants]);

    const handleTypePress = (typeValue: string) => {
        setSelectedType(typeValue);
        setIsBottomSheetOpen(true);
    };

    const handleDirectionPress = (restaurant: any) => {
        // Convert restaurant to RestaurantMarker format
        const restaurantMarker: RestaurantMarker = {
            id: restaurant.id,
            name: restaurant.name,
            rating: restaurant.rating,
            latitude: restaurant.latitude,
            longitude: restaurant.longitude,
        };
        
        setDirectionRestaurant(restaurantMarker);
        setSelectedRestaurant(restaurantMarker);
        setIsBottomSheetOpen(false); // Close bottom sheet to show map
    };


    return (
        <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
            <View style={styles.header}>
                <View style={styles.location}>
                    <MapPin size={22} color={colors.icon} />
                </View>
                <View style={styles.addressContainer}>
                    <ThemedText type="medium">Offers Near</ThemedText>
                    <ThemedText
                        style={styles.addressText}
                        type="caption"
                        numberOfLines={1}
                        ellipsizeMode="tail"
                    >
                        {currentAddress || 'Fetching location...'}
                    </ThemedText>
                </View>
            </View>
            <View style={styles.divider} />
            <View style={styles.searchBarContainer}>
                <SearchIcon size={20} color={colors.placeholder} />
                <GooglePlacesAutocomplete
                    placeholder="Search for Location You want to get offers"
                    onPress={(data, details = null) => {
                        if (details?.geometry?.location) {
                            const location: Location = {
                                latitude: details.geometry.location.lat,
                                longitude: details.geometry.location.lng,
                            };
                            setSearchedLocation(location);
                            setCurrentAddress(data.description);
                        }
                    }}
                    query={{
                        key: config.googleMapsApiKey,
                        language: 'en',
                    }}
                    fetchDetails={true}
                    enablePoweredByContainer={false}
                    styles={{
                        textInput: styles.searchInput,
                        listView: styles.listView,
                        row: styles.row,
                        description: styles.description,
                    }}
                    textInputProps={{
                        placeholderTextColor: colors.placeholder,
                        returnKeyType: 'search',
                    }}
                    debounce={300}
                />
            </View>
            <View style={styles.list}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {restaurantTypes.map((type) => {
                        const isSelected = selectedType === type.value;
                        const iconColor = isSelected ? colors.icon : colors.text;
                        const textColor = isSelected ? colors.icon : colors.text;
                        
                        if (type.value === 'all') {
                            return (
                                <TouchableOpacity 
                                    key={type.id} 
                                    style={[
                                        styles.listRoundButton,
                                        isSelected && styles.listRoundButtonSelected
                                    ]}
                                    onPress={() => handleTypePress(type.value)}
                                >
                                    {getTypeIcon(type.value, iconColor)}
                                </TouchableOpacity>
                            );
                        }
                        return (
                            <TouchableOpacity 
                                key={type.id} 
                                style={[
                                    styles.listButton,
                                    isSelected && styles.listButtonSelected
                                ]}
                                onPress={() => handleTypePress(type.value)}
                            >
                                <View style={styles.listButtonContent}>
                                    {getTypeIcon(type.value, iconColor)}
                                    <ThemedText 
                                        type="small" 
                                        style={[
                                            styles.listButtonText,
                                            { color: textColor }
                                        ]}
                                    >
                                        {type.label}
                                    </ThemedText>
                                </View>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>
            </View>
            {currentLocation && (
                <View style={styles.mapContainer}>
                    <RestaurantMap
                        restaurants={restaurantMarkers}
                        userLocation={currentLocation}
                        selectedRestaurant={selectedRestaurant}
                        directionRestaurant={directionRestaurant}
                        searchedLocation={searchedLocation}
                        onMarkerPress={handleMarkerPress}
                    />
                </View>
            )}

            <RestaurantBottomSheet
                restaurants={filteredAndSortedRestaurants}
                isOpen={isBottomSheetOpen}
                onClose={() => setIsBottomSheetOpen(false)}
                onDirectionPress={handleDirectionPress}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
        gap: 10,
        paddingHorizontal: 10,
    },
    location: {
        width: 45,
        height: 45,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.text,
        elevation: 10,
    },
    addressContainer: {
        flex: 1,
    },
    addressText: {
        color: colors.placeholder,
    },
    divider: {
        height: 1,
        backgroundColor: colors.border,
        marginBottom: 15,
    },
    searchBarContainer: {
        flexDirection: 'row',
        marginHorizontal: 10,
        marginBottom: 15,
        backgroundColor: colors.inputText,
        borderRadius: 25,
        alignItems: 'center',
        paddingHorizontal: 10
    },

    searchInput: {
        backgroundColor: 'transparent',
        color: colors.text,
        fontFamily: FontFamily.regular,
        fontSize: 14,
        marginTop: 4
    },
    listView: {
        backgroundColor: colors.inputText,
        borderRadius: 12,
        marginTop: 5,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    row: {
        backgroundColor: colors.inputText,
        padding: 12,
    },
    description: {
        color: colors.text,
        fontFamily: FontFamily.regular,
        fontSize: 14,
    },
    list: {
        paddingHorizontal: 10,
    },
    listRoundButton: {
        height: 35,
        width: 35,
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 10,
        paddingHorizontal: 10,
        marginRight: 10,
        borderWidth: 1.5,
        borderColor: colors.border,
        backgroundColor: 'transparent',
    },
    listRoundButtonSelected: {
        backgroundColor: colors.button,
        borderColor: colors.button,
    },
    listButton: {
        height: 35,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 10,
        paddingHorizontal: 12,
        marginRight: 10,
        borderWidth: 1.5,
        borderColor: colors.border,
        backgroundColor: 'transparent',
    },
    listButtonSelected: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
    },
    listButtonContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    listButtonText: {
        marginLeft: 0,
    },
    mapContainer: {
        flex: 1,
        marginHorizontal: 10,
        marginTop: 15,
        marginBottom: 10,
        borderRadius: 12,
        overflow: 'hidden',
    },
});
