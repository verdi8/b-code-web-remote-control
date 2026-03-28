<script lang="ts" setup>
import { BNavbar, BNavbarNav, BButton } from 'bootstrap-vue-next'

type BluetoothDeviceLike = {
  id?: string
  name?: string
  [key: string]: unknown
}

type BluetoothLike = {
  getDevices?: () => Promise<BluetoothDeviceLike[]>
  requestDevice: (options: { acceptAllDevices: boolean }) => Promise<BluetoothDeviceLike>
}

const handleBottomBarButtonClick = async (): Promise<void> => {
  const bluetoothNavigator = navigator as Navigator & {
    bluetooth?: BluetoothLike
  }

  if (!bluetoothNavigator.bluetooth) {
    console.error('Web Bluetooth is not supported in this browser.')
    return
  }

  try {
    const knownDevices =
      typeof bluetoothNavigator.bluetooth.getDevices === 'function'
        ? await bluetoothNavigator.bluetooth.getDevices()
        : []

    if (knownDevices.length > 0) {
      console.log('Known Bluetooth devices:', knownDevices)
    } else {
      console.log('No known Bluetooth devices found yet.')
    }

    const selectedDevice = await bluetoothNavigator.bluetooth.requestDevice({
      acceptAllDevices: true,
    })

    console.log('Selected Bluetooth device:', selectedDevice)
  } catch (error) {
    console.error('Bluetooth device listing failed:', error)
  }
}
</script>

<template>
  <BNavbar toggleable="lg" variant="secondary-subtle" style="height: 5vh">
    <BNavbarNav class="ms-auto mb-2 mb-lg-0">
      <BButton @click="handleBottomBarButtonClick">Action</BButton>
    </BNavbarNav>
  </BNavbar>
</template>
