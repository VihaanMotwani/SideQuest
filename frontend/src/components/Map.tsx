"use client";

import * as React from 'react';
import Map, { Marker, Source, Layer, NavigationControl } from 'react-map-gl';
import { MapPin } from 'lucide-react';

interface MapComponentProps {
  start?: [number, number];
  end?: [number, number];
  routeGeometry?: any;
  midpoint?: [number, number];
}

const MapComponent: React.FC<MapComponentProps> = ({ start, end, routeGeometry, midpoint }) => {
  const mapToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

  const [viewState, setViewState] = React.useState({
    longitude: -87.6298, // Chicago default
    latitude: 41.8781,
    zoom: 11
  });

  // Update view state when start/end changes to fit bounds (simplified for now)
  React.useEffect(() => {
    if (start) {
      setViewState(prev => ({
        ...prev,
        longitude: start[0],
        latitude: start[1],
        zoom: 13
      }));
    }
  }, [start]);

  const routeLayer = {
    id: 'route',
    type: 'line',
    paint: {
      'line-color': '#ef4444', // Red-500
      'line-width': 4,
      'line-opacity': 0.75
    }
  };

  if (!mapToken) {
    return <div className="w-full h-full flex items-center justify-center bg-secondary text-secondary-foreground">Mapbox Token Missing</div>;
  }

  return (
    <div className="w-full h-full rounded-xl overflow-hidden border border-gray-800 shadow-lg relative">
      <Map
        {...viewState}
        onMove={evt => setViewState(evt.viewState)}
        style={{ width: '100%', height: '100%' }}
        mapStyle="mapbox://styles/mapbox/dark-v11" // Adventure theme: dark map
        mapboxAccessToken={mapToken}
      >
        <NavigationControl position="top-right" />

        {start && (
          <Marker longitude={start[0]} latitude={start[1]} anchor="bottom">
            <MapPin className="text-green-500 w-8 h-8 fill-current" />
          </Marker>
        )}

        {end && (
          <Marker longitude={end[0]} latitude={end[1]} anchor="bottom">
            <MapPin className="text-red-500 w-8 h-8 fill-current" />
          </Marker>
        )}

        {midpoint && (
           <Marker longitude={midpoint[0]} latitude={midpoint[1]} anchor="center">
             <div className="w-4 h-4 bg-yellow-400 rounded-full border-2 border-white shadow-md animate-pulse" />
           </Marker>
        )}

        {routeGeometry && (
          <Source id="route" type="geojson" data={{
            type: 'Feature',
            properties: {},
            geometry: routeGeometry
          }}>
            <Layer {...routeLayer as any} />
          </Source>
        )}
      </Map>
    </div>
  );
};

export default MapComponent;
