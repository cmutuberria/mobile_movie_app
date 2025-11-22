import { Tabs } from 'expo-router'
import React from 'react'

const _Layout = () => {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarPosition: 'bottom' }} >
      <Tabs.Screen name="index" options={{ title: 'Home'  }} />
      <Tabs.Screen name="search" options={{ title: 'Search' }} />
      <Tabs.Screen name="saved" options={{ title: 'Saved' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
    </Tabs>
  )
}

export default _Layout