'use client'

import React, { useEffect, useRef, useState } from 'react'
import { Wrapper, Status } from '@googlemaps/react-wrapper'

interface LocationMapProps {
  center: { lat: number; lng: number }
  zoom?: number
  onLocationSelect?: (location: { lat: number; lng: number; address: string }) => void
  markers?: Array<{
    id: string
    position: { lat: number; lng: number }
    title: string
    type: 'user' | 'mechanic'
  }>
  height?: string
  className?: string
}

const MapComponent: React.FC<{
  center: { lat: number; lng: number }
  zoom: number
  onLocationSelect?: (location: { lat: number; lng: number; address: string }) => void
  markers?: Array<{
    id: string
    position: { lat: number; lng: number }
    title: string
    type: 'user' | 'mechanic'
  }>
}> = ({ center, zoom, onLocationSelect, markers = [] }) => {
  const ref = useRef<HTMLDivElement>(null)
  const [map, setMap] = useState<google.maps.Map | undefined>()
  const [userMarker, setUserMarker] = useState<google.maps.Marker | undefined>()
  const [mechanicMarkers, setMechanicMarkers] = useState<google.maps.Marker[]>([])

  useEffect(() => {
    if (ref.current && !map) {
      const newMap = new window.google.maps.Map(ref.current, {
        center,
        zoom,
        mapTypeControl: true,
        streetViewControl: true,
        fullscreenControl: true,
        zoomControl: true,
        styles: [
          {
            featureType: 'poi',
            elementType: 'labels',
            stylers: [{ visibility: 'off' }]
          }
        ]
      })

      // Add click listener for location selection
      if (onLocationSelect) {
        newMap.addListener('click', async (event: google.maps.MapMouseEvent) => {
          if (event.latLng) {
            const lat = event.latLng.lat()
            const lng = event.latLng.lng()
            
            // Reverse geocode the clicked location
            const geocoder = new google.maps.Geocoder()
            geocoder.geocode({ location: { lat, lng } }, (results: google.maps.GeocoderResult[] | null, status: google.maps.GeocoderStatus) => {
              if (status === 'OK' && results && results[0]) {
                onLocationSelect({
                  lat,
                  lng,
                  address: results[0].formatted_address
                })
              } else {
                onLocationSelect({
                  lat,
                  lng,
                  address: `${lat.toFixed(6)}, ${lng.toFixed(6)}`
                })
              }
            })
          }
        })
      }

      setMap(newMap)
    }
  }, [ref, map, center, zoom, onLocationSelect])

  // Update user marker
  useEffect(() => {
    if (map && markers.length > 0) {
      const userMarkerData = markers.find(m => m.type === 'user')
      if (userMarkerData) {
        if (userMarker) {
          userMarker.setMap(null)
        }
        
        const newUserMarker = new google.maps.Marker({
          position: userMarkerData.position,
          map,
          title: userMarkerData.title,
          icon: {
            path: google.maps.SymbolPath.CIRCLE,
            scale: 8,
            fillColor: '#4285F4',
            fillOpacity: 1,
            strokeColor: '#ffffff',
            strokeWeight: 2
          },
          animation: google.maps.Animation.DROP
        })
        
        setUserMarker(newUserMarker)
      }
    }
  }, [map, markers, userMarker])

  // Update mechanic markers
  useEffect(() => {
    if (map) {
      // Clear existing mechanic markers
      mechanicMarkers.forEach(marker => marker.setMap(null))
      
      const newMechanicMarkers: google.maps.Marker[] = []
      
      markers
        .filter(m => m.type === 'mechanic')
        .forEach(markerData => {
          const marker = new google.maps.Marker({
            position: markerData.position,
            map,
            title: markerData.title,
            icon: {
              path: google.maps.SymbolPath.CIRCLE,
              scale: 6,
              fillColor: '#EA4335',
              fillOpacity: 1,
              strokeColor: '#ffffff',
              strokeWeight: 2
            }
          })
          
          // Add info window
          const infoWindow = new google.maps.InfoWindow({
            content: `<div class="p-2"><strong>${markerData.title}</strong></div>`
          })
          
          marker.addListener('click', () => {
            infoWindow.open(map, marker)
          })
          
          newMechanicMarkers.push(marker)
        })
      
      setMechanicMarkers(newMechanicMarkers)
    }
  }, [map, markers])

  return <div ref={ref} className="w-full h-full" />
}

const render = (status: Status): React.ReactElement => {
  switch (status) {
    case Status.LOADING:
      return (
        <div className="flex items-center justify-center h-full bg-gray-100 rounded-lg">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
            <p className="text-sm text-gray-600">Loading map...</p>
          </div>
        </div>
      )
    case Status.FAILURE:
      return (
        <div className="flex items-center justify-center h-full bg-red-50 rounded-lg border border-red-200">
          <div className="text-center">
            <p className="text-red-600 font-medium">Failed to load map</p>
            <p className="text-sm text-red-500 mt-1">Please check your internet connection</p>
          </div>
        </div>
      )
    case Status.SUCCESS:
      return <div />
  }
}

const LocationMap: React.FC<LocationMapProps> = ({
  center,
  zoom = 15,
  onLocationSelect,
  markers = [],
  height = '400px',
  className = ''
}) => {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY

  if (!apiKey) {
    return (
      <div className={`flex items-center justify-center bg-yellow-50 rounded-lg border border-yellow-200 ${className}`} style={{ height }}>
        <div className="text-center p-4">
          <p className="text-yellow-800 font-medium">Google Maps API Key Required</p>
          <p className="text-sm text-yellow-600 mt-1">
            Please add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY to your environment variables
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className={`${className}`} style={{ height }}>
      <Wrapper apiKey={apiKey} render={render}>
        <MapComponent
          center={center}
          zoom={zoom}
          onLocationSelect={onLocationSelect}
          markers={markers}
        />
      </Wrapper>
    </div>
  )
}

export default LocationMap